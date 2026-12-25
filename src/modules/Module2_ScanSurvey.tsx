import React, { useState, useEffect, useMemo, useRef } from 'react';
import { createPortal } from 'react-dom';
import { 
  QrCode, 
  CheckCircle2, 
  AlertTriangle, 
  Camera, 
  MapPin, 
  User, 
  FileImage,
  RefreshCw,
  Sparkles,
  TrendingUp,
  ListTodo,
  CheckCircle,
  Clock,
  ArrowRight,
  ChevronRight,
  ClipboardList,
  Printer,
  Lock,
  PlusCircle,
  Calendar,
  History,
  FileText,
  CheckSquare,
  RotateCcw,
  Search,
  Trash2,
  RotateCw,
  FileSpreadsheet,
  Download,
  ExternalLink,
  CameraOff,
  ImageOff,
  X,
  Save,
  Map as MapIcon
} from 'lucide-react';
import { Asset, SurveyRecord, SurveyRound, UserAccount, DepartmentLocationConfig } from '../utils/mockData';
import { BarcodeScanner } from '../components/BarcodeScanner';
import { SearchableSelect } from '../components/SearchableSelect';
import { uploadImage, compressFileOrPdf, isDefaultPlaceholder, isFirestoreQuotaError, fetchAssetImageOnDemand, cleanAssetNote } from '../services/dbService';
import { KNOWN_PHOTO_ASSET_IDS, getAssetPhotoUrl } from '../utils/assetPhotoRegistry';
import { InAppCameraModal } from '../components/InAppCameraModal';
import { DepartmentMapModal } from '../components/DepartmentMapModal';

interface Module2ScanSurveyProps {
  assets: Asset[];
  surveys: SurveyRecord[];
  rounds: SurveyRound[];
  activeRound: SurveyRound | null;
  departments?: DepartmentLocationConfig[];
  onAddSurvey: (survey: Omit<SurveyRecord, 'id'>) => Promise<void>;
  onUpdateAssetStatus: (id: string, status: Asset['status'], updates?: Partial<Asset>) => Promise<void>;
  onLogAudit: (trail: { assetId: string; assetName: string; action: any; operator: string; details: string }) => Promise<void>;
  onRedirectToAdd: (prefilledId: string) => void;
  onCreateSurveyRound: (name: string, operator: string) => Promise<void>;
  onCloseActiveRound: (operator: string) => Promise<void>;
  onDepartmentSignoff?: (department: string, operatorName: string) => Promise<void>;
  onReopenSurveyRound?: (roundId: string, operatorName: string, reason?: string) => Promise<void>;
  currentUser: UserAccount | null;
  onRefreshDevice?: () => Promise<void> | void;
  isRefreshing?: boolean;
  onUpdateDeptMap?: (id: string, mapUrl: string, mapName?: string) => Promise<void>;
}

export const Module2_ScanSurvey: React.FC<Module2ScanSurveyProps> = ({
  assets,
  surveys,
  rounds,
  activeRound,
  departments = [],
  onAddSurvey,
  onUpdateAssetStatus,
  onLogAudit,
  onRedirectToAdd,
  onCreateSurveyRound,
  onCloseActiveRound,
  onDepartmentSignoff,
  onReopenSurveyRound,
  currentUser,
  onRefreshDevice,
  isRefreshing = false,
  onUpdateDeptMap
}) => {
  const [operator, setOperator] = useState(() => localStorage.getItem('assetwatch_operator') || 'ผู้ตรวจการทั่วไป');

  useEffect(() => {
    if (currentUser) {
      setOperator(currentUser.name);
    }
  }, [currentUser]);
  
  // Checklist-Driven State
  const [selectedDept, setSelectedDept] = useState<string>(() => localStorage.getItem('assetwatch_selected_dept') || 'all');
  const [checklistTab, setChecklistTab] = useState<'pending' | 'completed'>('pending');

  const SURVEY_DRAFT_KEY = 'assetwatch_survey_active_draft_v2';

  // Read saved survey draft (persists across Android OS background memory kills)
  const getInitialDraft = () => {
    try {
      const saved = localStorage.getItem(SURVEY_DRAFT_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.assetId && Date.now() - (parsed.savedAt || 0) < 3 * 3600 * 1000) {
          return parsed;
        }
      }
      const sessionOld = sessionStorage.getItem('assetwatch_draft_survey_id');
      if (sessionOld) return { assetId: sessionOld };
    } catch {
      return null;
    }
    return null;
  };

  const initialDraft = useMemo(() => getInitialDraft(), []);

  const [scannedId, setScannedId] = useState<string | null>(() => initialDraft?.assetId || null);
  const [scannedAsset, setScannedAsset] = useState<Asset | null>(null);

  // Check if current scanned asset has an existing image in DB/surveys/asset/registry
  const hasExistingImage = useMemo(() => {
    if (!scannedAsset) return false;
    if (scannedAsset.imageUrl && !isDefaultPlaceholder(scannedAsset.imageUrl)) return true;
    if ((scannedAsset as any).imageDeleted === true || scannedAsset.hasImage === false) return false;
    if ((scannedAsset as any).hasImage) return true;
    if (KNOWN_PHOTO_ASSET_IDS.has(scannedAsset.id)) return true;
    const withPhoto = surveys.some(
      s => s.assetId === scannedAsset.id && s.imageUrl && s.imageUrl.trim() && !isDefaultPlaceholder(s.imageUrl)
    );
    return withPhoto;
  }, [scannedAsset, surveys]);

  // On-demand Photo Preview Lightbox States for Scanned Asset
  const [viewingImageAsset, setViewingImageAsset] = useState<Asset | null>(null);
  const [loadedImage, setLoadedImage] = useState<string | null>(null);
  const [imageSource, setImageSource] = useState<'survey' | 'asset' | null>(null);
  const [isLoadingImage, setIsLoadingImage] = useState(false);

  const handleOpenAssetImageModal = async (asset: Asset) => {
    setViewingImageAsset(asset);
    setIsLoadingImage(true);
    setLoadedImage(null);
    setImageSource(null);

    try {
      // 1. Check local surveys first
      const withPhoto = surveys
        .filter(s => s.assetId === asset.id && s.imageUrl && s.imageUrl.trim() && !isDefaultPlaceholder(s.imageUrl))
        .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

      if (withPhoto.length > 0 && withPhoto[0].imageUrl) {
        setLoadedImage(withPhoto[0].imageUrl);
        setImageSource('survey');
        setIsLoadingImage(false);
        return;
      }

      // 2. Check asset imageUrl
      if (asset.imageUrl && !isDefaultPlaceholder(asset.imageUrl)) {
        setLoadedImage(asset.imageUrl);
        setImageSource('asset');
        setIsLoadingImage(false);
        return;
      }

      // 2.2 Respect explicit deleted-photo marker before falling back to bundled registry
      if ((asset as any).imageDeleted === true || asset.hasImage === false) {
        setLoadedImage(null);
        setImageSource(null);
        setIsLoadingImage(false);
        return;
      }

      // 2.5 Check static bundled asset photo registry (0 ms, 0 cloud reads, offline ready!)
      const registryUrl = getAssetPhotoUrl(asset.id);
      if (registryUrl) {
        setLoadedImage(registryUrl);
        setImageSource('survey');
        setIsLoadingImage(false);
        return;
      }

      // 3. On-demand fetch from Firebase Firestore (1 read)
      const res = await fetchAssetImageOnDemand(asset.id);
      if (res && res.imageUrl) {
        setLoadedImage(res.imageUrl);
        setImageSource(res.source);
      } else {
        setLoadedImage(null);
        setImageSource(null);
      }
    } catch (err) {
      console.warn('Failed to load asset image on demand:', err);
      setLoadedImage(null);
    } finally {
      setIsLoadingImage(false);
    }
  };
  
  // Survey Form States
  const [selectedStatus, setSelectedStatus] = useState<Asset['status']>(() => initialDraft?.selectedStatus || 'ใช้งานได้');
  const [selectedLocation, setSelectedLocation] = useState<string>(() => initialDraft?.selectedLocation || '');
  const [customLocation, setCustomLocation] = useState<string>(() => initialDraft?.customLocation || '');
  const [surveyNote, setSurveyNote] = useState<string>(() => initialDraft?.note || '');
  const [isSavingQuickNote, setIsSavingQuickNote] = useState(false);
  const [attachImageFile, setAttachImageFile] = useState<File | null>(null);
  const [attachImagePreview, setAttachImagePreview] = useState<string | null>(null);
  const attachImagePreviewRef = useRef<string | null>(null);

  useEffect(() => {
    attachImagePreviewRef.current = attachImagePreview;
  }, [attachImagePreview]);

  useEffect(() => {
    return () => {
      if (attachImagePreviewRef.current && attachImagePreviewRef.current.startsWith('blob:')) {
        URL.revokeObjectURL(attachImagePreviewRef.current);
      }
    };
  }, []);
  
  const [saving, setSaving] = useState(false);
  const [surveySuccess, setSurveySuccess] = useState(false);
  const [isNewScanNeeded, setIsNewScanNeeded] = useState<boolean>(() => !initialDraft?.assetId);
  const [isDraftRestoredNotice, setIsDraftRestoredNotice] = useState<boolean>(() => Boolean(initialDraft?.assetId));
  const [isInAppCameraOpen, setIsInAppCameraOpen] = useState(false);
  const [viewingDeptMap, setViewingDeptMap] = useState<DepartmentLocationConfig | null>(null);

  // Look up department config for currently scanned asset
  const scannedDeptConfig = useMemo(() => {
    if (!scannedAsset?.department) return null;
    return departments.find(d => (d.name || '').toLowerCase() === (scannedAsset.department || '').toLowerCase()) || null;
  }, [scannedAsset?.department, departments]);

  // Survey Round Manager States
  const [newRoundName, setNewRoundName] = useState('');
  const [showCloseConfirm, setShowCloseConfirm] = useState(false);
  const [closeOperator, setCloseOperator] = useState(operator);
  const [printingRound, setPrintingRound] = useState<SurveyRound | null>(null);
  const [roundHistoryTab, setRoundHistoryTab] = useState<'active' | 'history'>('active');
  const [selectedRoundDept, setSelectedRoundDept] = useState('all');

  const [isCameraActive, setIsCameraActive] = useState(false);

  // Lock selectedDept and selectedRoundDept on currentUser load (for user, operator, and head roles)
  useEffect(() => {
    if (currentUser) {
      if (currentUser.role === 'user' || currentUser.role === 'operator' || currentUser.role === 'head') {
        setSelectedDept(currentUser.department);
        setSelectedRoundDept(currentUser.department);
      } else {
        const savedDept = localStorage.getItem('assetwatch_selected_dept') || 'all';
        setSelectedDept(savedDept);
      }
    }
  }, [currentUser]);

  // Checklist Searching, Filtering, and Sorting States
  const [checklistSearch, setChecklistSearch] = useState('');
  const [checklistLocationFilter, setChecklistLocationFilter] = useState('all');
  const [checklistSortBy, setChecklistSortBy] = useState<'latest' | 'location' | 'id' | 'name'>('latest');

  // Reset filter/search on department change
  useEffect(() => {
    setChecklistSearch('');
    setChecklistLocationFilter('all');
  }, [selectedDept]);

  // Extract unique departments for dropdown
  const uniqueDepts = useMemo(
    () => Array.from(new Set(assets.map(a => a.department).filter(Boolean))),
    [assets]
  );

  // Save selected department to localstorage
  const handleDeptChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    setSelectedDept(val);
    localStorage.setItem('assetwatch_selected_dept', val);
  };

  // Save operator name to localStorage on change
  const handleOperatorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setOperator(val);
    localStorage.setItem('assetwatch_operator', val);
  };

  // Helpers to check if asset was surveyed in active round
  const isAssetSurveyedInRound = (assetId: string) => {
    if (!activeRound) return false;
    return surveys.some(s => s.assetId === assetId && (!s.roundId || s.roundId === activeRound.id || (activeRound.id === 'round-default' && (!s.roundId || s.roundId === 'round-default'))));
  };

  // Calculate filtered checklist based on selected department
  const filteredChecklist = useMemo(() => {
    return assets.filter((asset: Asset) => {
      if (selectedDept === 'all') return true;
      return asset.department === selectedDept;
    });
  }, [assets, selectedDept]);

  // Unique locations within the selected department (for filter dropdown)
  const uniqueLocationsInList = useMemo(() => {
    const locs = filteredChecklist.map((item: Asset) => item.location).filter(Boolean);
    return Array.from(new Set(locs)).sort();
  }, [filteredChecklist]);

  // Formatted options for searchable room filter
  const locationFilterOptions = useMemo(() => {
    return [
      { value: 'all', label: 'ทุกห้อง/สถานที่' },
      ...uniqueLocationsInList.map((loc: string) => ({
        value: loc,
        label: `📍 ${loc}`
      }))
    ];
  }, [uniqueLocationsInList]);

  // Map of assetId -> latest survey timestamp in active round for high-performance sorting
  const surveyTimestampMap = useMemo(() => {
    const map = new Map<string, number>();
    if (!activeRound) return map;
    for (const s of surveys) {
      const sRound = s.roundId || 'round-default';
      if (sRound === activeRound.id || (activeRound.id === 'round-default' && (!s.roundId || s.roundId === 'round-default'))) {
        const time = new Date(s.timestamp).getTime();
        const prev = map.get(s.assetId) || 0;
        if (time > prev) {
          map.set(s.assetId, time);
        }
      }
    }
    return map;
  }, [surveys, activeRound]);

  // Helper to get survey information for scanned timestamp
  const getSurveyInfo = (assetId: string) => {
    if (!activeRound) return null;
    return surveys.find(s => s.assetId === assetId && (!s.roundId || s.roundId === activeRound.id || (activeRound.id === 'round-default' && (!s.roundId || s.roundId === 'round-default'))));
  };

  // Filtered and sorted checklist list
  const processedList = useMemo(() => {
    let list = [...filteredChecklist];

    // 1. Apply search filter
    if (checklistSearch.trim()) {
      const q = checklistSearch.toLowerCase().trim();
      list = list.filter((item: Asset) => 
        (item.name || '').toLowerCase().includes(q) || 
        (item.id || '').toLowerCase().includes(q) || 
        (item.location && item.location.toLowerCase().includes(q)) ||
        (item.note && item.note.toLowerCase().includes(q))
      );
    }

    // 2. Apply location/room filter
    if (checklistLocationFilter !== 'all') {
      list = list.filter((item: Asset) => item.location === checklistLocationFilter);
    }

    // 3. Apply sorting (with 'latest' putting newly scanned items at top)
    list.sort((a: Asset, b: Asset) => {
      if (checklistSortBy === 'latest') {
        const timeA = surveyTimestampMap.get(a.id) || 0;
        const timeB = surveyTimestampMap.get(b.id) || 0;
        if (timeB !== timeA) {
          return timeB - timeA; // Most recently surveyed first!
        }
        // If neither was surveyed in this round (e.g. pending items), sort by updatedAt
        const upA = new Date(a.updatedAt || 0).getTime();
        const upB = new Date(b.updatedAt || 0).getTime();
        if (upB !== upA) {
          return upB - upA;
        }
        return a.id.localeCompare(b.id, 'th');
      }
      if (checklistSortBy === 'location') {
        const locA = a.location || '';
        const locB = b.location || '';
        return locA.localeCompare(locB, 'th');
      }
      if (checklistSortBy === 'name') {
        return a.name.localeCompare(b.name, 'th');
      }
      // default: sort by id
      return a.id.localeCompare(b.id, 'th');
    });

    return list;
  }, [filteredChecklist, checklistSearch, checklistLocationFilter, checklistSortBy, surveyTimestampMap]);

  const pendingList = useMemo(() => {
    return processedList.filter((asset: Asset) => !surveyTimestampMap.has(asset.id));
  }, [processedList, surveyTimestampMap]);

  const completedList = useMemo(() => {
    return processedList.filter((asset: Asset) => surveyTimestampMap.has(asset.id));
  }, [processedList, surveyTimestampMap]);

  const totalInList = filteredChecklist.length;
  const surveyedInList = useMemo(() => {
    return filteredChecklist.filter((asset: Asset) => surveyTimestampMap.has(asset.id)).length;
  }, [filteredChecklist, surveyTimestampMap]);

  const progressPercent = totalInList > 0 ? Math.round((surveyedInList / totalInList) * 100) : 0;

  const handleScanSuccess = async (decodedId: string) => {
    const cleanedId = (decodedId || '').trim();
    if (!cleanedId) return;

    // Intercept Firebase Config QR code scanned from Settings page
    if (cleanedId.includes('apiKey') && cleanedId.includes('projectId') && cleanedId.includes('{')) {
      try {
        const config = JSON.parse(cleanedId);
        if (config && config.apiKey && config.projectId) {
          const confirmConnect = window.confirm(
            '⚠️ พบ QR Code เชื่อมต่อระบบคลาวด์ร่วม (Cloud Database Configuration)\n\n' +
            'ต้องการตั้งค่าและเชื่อมต่ออุปกรณ์เครื่องนี้เข้ากับฐานข้อมูลคลาวด์ส่วนกลางเดียวกับเครื่องหลักหรือไม่?'
          );
          if (confirmConnect) {
            localStorage.setItem('assetwatch_firebase_config', JSON.stringify(config));
            localStorage.setItem('assetwatch_db_mode', 'firebase');
            localStorage.setItem('assetwatch_force_base64_images', 'true');
            
            alert('เชื่อมต่อระบบคลาวด์สำเร็จ! ระบบจะทำการรีโหลดแอปพลิเคชันเพื่อซิงค์ข้อมูลใหม่...');
            window.location.reload();
            return;
          }
        }
      } catch (e) {
        console.error('Failed to parse QR config:', e);
      }
      setIsNewScanNeeded(true);
      setScannedId(null);
      return;
    }

    // Look up in assets list
    const found = assets.find(a => (a.id || '').toLowerCase() === cleanedId.toLowerCase());

    setIsNewScanNeeded(false);
    setScannedId(cleanedId);
    const initialNote = found ? cleanAssetNote(found.note || '') : '';
    saveSurveyDraft(cleanedId, found ? found.status : 'ใช้งานได้', found ? (found.location || '') : '', '', initialNote);
    
    if (found) {
      setScannedAsset(found);
      setSelectedStatus(found.status);
      setSelectedLocation(found.location || '');
      setCustomLocation('');
      setSurveyNote(initialNote);
      setSurveySuccess(false);
    } else {
      setScannedAsset(null);
      setSelectedLocation('');
      setCustomLocation('');
      setSurveyNote('');
      setSurveySuccess(false);
    }
  };

  // Helper to persist draft across mobile OS kills
  const saveSurveyDraft = (id: string, status?: Asset['status'], loc?: string, custLoc?: string, note?: string) => {
    try {
      localStorage.setItem(SURVEY_DRAFT_KEY, JSON.stringify({
        assetId: id,
        selectedStatus: status !== undefined ? status : selectedStatus,
        selectedLocation: loc !== undefined ? loc : selectedLocation,
        customLocation: custLoc !== undefined ? custLoc : customLocation,
        note: note !== undefined ? note : surveyNote,
        savedAt: Date.now()
      }));
      sessionStorage.setItem('assetwatch_draft_survey_id', id);
    } catch {}
  };

  const clearSurveyDraft = () => {
    try {
      localStorage.removeItem(SURVEY_DRAFT_KEY);
      sessionStorage.removeItem('assetwatch_draft_survey_id');
    } catch {}
    setIsDraftRestoredNotice(false);
  };

  // Auto-sync survey draft changes to localStorage
  useEffect(() => {
    if (scannedId) {
      saveSurveyDraft(scannedId, selectedStatus, selectedLocation, customLocation, surveyNote);
    }
  }, [scannedId, selectedStatus, selectedLocation, customLocation, surveyNote]);

  // Sync scannedAsset if restored from draft on page reload
  useEffect(() => {
    if (scannedId && !scannedAsset && assets.length > 0) {
      const found = assets.find(a => (a.id || '').toLowerCase() === (scannedId || '').toLowerCase());
      if (found) {
        setScannedAsset(found);
        if (!initialDraft?.selectedStatus) {
          setSelectedStatus(found.status);
        }
        if (!initialDraft?.selectedLocation) {
          setSelectedLocation(found.location || '');
        }
        if (initialDraft?.note === undefined) {
          setSurveyNote(cleanAssetNote(found.note || ''));
        }
      }
    }
  }, [scannedId, scannedAsset, assets, initialDraft]);

  const handleManualCountSelect = (asset: Asset) => {
    setIsNewScanNeeded(false);
    setScannedId(asset.id);
    const initialNote = cleanAssetNote(asset.note || '');
    saveSurveyDraft(asset.id, asset.status, asset.location || '', '', initialNote);
    setScannedAsset(asset);
    setSelectedStatus(asset.status);
    setSelectedLocation(asset.location || '');
    setCustomLocation('');
    setSurveyNote(initialNote);
    setSurveySuccess(false);
  };

  const handleQuickSaveNoteOnly = async () => {
    if (!scannedAsset) return;
    const finalNote = cleanAssetNote(surveyNote.trim());
    setIsSavingQuickNote(true);
    try {
      await onUpdateAssetStatus(scannedAsset.id, selectedStatus, { note: finalNote });
      setScannedAsset(prev => prev ? { ...prev, note: finalNote } : null);
      saveSurveyDraft(scannedAsset.id, selectedStatus, selectedLocation, customLocation, finalNote);
      await onLogAudit({
        assetId: scannedAsset.id,
        assetName: scannedAsset.name,
        action: 'edit',
        operator: operator || 'ผู้ตรวจการทั่วไป',
        details: `บันทึกข้อมูลโน้ต/ชื่อเล่นเครื่องมือ: "${finalNote || '-'}"`
      });
      alert('บันทึกโน้ต/ชื่อเล่นเรียบร้อยแล้ว');
    } catch (err: any) {
      console.error('Failed to quick save note:', err);
      alert('เกิดข้อผิดพลาดในการบันทึกโน้ต: ' + (err?.message || 'กรุณาลองใหม่อีกครั้ง'));
    } finally {
      setIsSavingQuickNote(false);
    }
  };

  const surveyCameraInputRef = useRef<HTMLInputElement>(null);
  const surveyDocInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      try {
        // High efficiency mobile compression: 800x800, quality 0.65 (~20-35KB per photo)
        const compressed = await compressFileOrPdf(file, 800, 800, 0.65);
        setAttachImageFile(compressed);
        
        // Clean up previous blob URL to prevent mobile WebKit RAM leak
        if (attachImagePreview && attachImagePreview.startsWith('blob:')) {
          URL.revokeObjectURL(attachImagePreview);
        }
        const previewUrl = URL.createObjectURL(compressed);
        setAttachImagePreview(previewUrl);
      } catch (err) {
        console.warn('Compression failed, using raw file:', err);
        setAttachImageFile(file);
        if (attachImagePreview && attachImagePreview.startsWith('blob:')) {
          URL.revokeObjectURL(attachImagePreview);
        }
        const previewUrl = URL.createObjectURL(file);
        setAttachImagePreview(previewUrl);
      }
      // Reset input value so re-selecting or taking another photo works seamlessly
      e.target.value = '';
    }
  };

  const handleClearAttachedImage = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (attachImagePreview && attachImagePreview.startsWith('blob:')) {
      URL.revokeObjectURL(attachImagePreview);
    }
    setAttachImageFile(null);
    setAttachImagePreview(null);
    if (surveyCameraInputRef.current) {
      surveyCameraInputRef.current.value = '';
    }
    if (surveyDocInputRef.current) {
      surveyDocInputRef.current.value = '';
    }
  };

  const handleSurveySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (currentUser?.role === 'manager') {
      alert('ผู้บริหาร (Manager) มีสิทธิ์เฉพาะการดูข้อมูลและรายงาน ไม่สามารถบันทึกผลการสำรวจได้');
      return;
    }
    if (!scannedId) return;

    setSaving(true);
    try {
      let uploadedUrl = '';
      if (attachImageFile) {
        try {
          uploadedUrl = await uploadImage(attachImageFile, 'surveys');
        } catch (imgErr) {
          console.warn('Image upload/compression warning, continuing survey submission:', imgErr);
        }
      }

      // Determine final location & note
      const finalLocation = selectedLocation === 'custom' ? customLocation.trim() : selectedLocation;
      const finalNote = cleanAssetNote(surveyNote.trim());

      // 1. Add survey log record
      try {
        await onAddSurvey({
          assetId: scannedId,
          status: selectedStatus,
          imageUrl: uploadedUrl || undefined,
          operator: operator || 'ผู้ตรวจการทั่วไป',
          timestamp: new Date().toISOString(),
          roundId: activeRound?.id || 'round-default',
          note: finalNote || undefined
        });
      } catch (surveyErr) {
        console.warn('Survey cloud sync warning (saved locally):', surveyErr);
      }

      // 2. If status, location, note, OR new image is attached, update the asset in the main database
      const hasStatusChanged = scannedAsset && scannedAsset.status !== selectedStatus;
      const hasLocationChanged = scannedAsset && scannedAsset.location !== finalLocation;
      const oldNote = scannedAsset ? cleanAssetNote(scannedAsset.note || '') : '';
      const hasNoteChanged = scannedAsset && (oldNote !== finalNote);
      const hasNewImage = Boolean(uploadedUrl);

      if (scannedAsset && (hasStatusChanged || hasLocationChanged || hasNoteChanged || hasNewImage)) {
        const assetUpdates: Partial<Asset> = {
          location: finalLocation,
          note: finalNote,
          ...(hasNewImage ? { imageUrl: uploadedUrl } : {})
        };
        try {
          await onUpdateAssetStatus(scannedId, selectedStatus, assetUpdates);
        } catch (assetErr) {
          console.warn('Asset update cloud sync warning (saved locally):', assetErr);
        }
        
        let details = 'สแกนสำรวจตรวจนับ';
        if (hasNewImage) {
          details += ' พร้อมอัปเดตภาพถ่ายสภาพครุภัณฑ์ล่าสุด';
        }
        if (hasNoteChanged) {
          details += ` และบันทึกโน้ต/ชื่อเล่น: "${finalNote || '-'}"`;
        }
        if (hasStatusChanged && hasLocationChanged) {
          details += ` และอัปเดตเปลี่ยนสถานะพัสดุ จาก "${scannedAsset.status}" เป็น "${selectedStatus}" พร้อมย้ายห้องที่ตั้ง จาก "${scannedAsset.location || '-'}" เป็น "${finalLocation}"`;
        } else if (hasStatusChanged) {
          details += ` และอัปเดตเปลี่ยนสถานะพัสดุ จาก "${scannedAsset.status}" เป็น "${selectedStatus}"`;
        } else if (hasLocationChanged) {
          details += ` และย้ายห้องจัดเก็บพัสดุ จาก "${scannedAsset.location || '-'}" เป็น "${finalLocation}"`;
        }

        // Log status change audit trail
        try {
          await onLogAudit({
            assetId: scannedId,
            assetName: scannedAsset.name,
            action: 'survey',
            operator,
            details
          });
        } catch (auditErr) {
          console.warn('Audit trail log warning (saved locally):', auditErr);
        }
      } else if (scannedAsset) {
        // Log simple verification survey audit trail
        try {
          await onLogAudit({
            assetId: scannedId,
            assetName: scannedAsset.name,
            action: 'survey',
            operator,
            details: `สแกนสำรวจตรวจนับแล้ว สภาพยังคง "${selectedStatus}" ตั้งอยู่ที่ "${finalLocation}" ตามปกติ`
          });
        } catch (auditErr) {
          console.warn('Audit trail log warning (saved locally):', auditErr);
        }
      } else {
        // Unregistered asset checked
        try {
          await onLogAudit({
            assetId: scannedId,
            assetName: 'ครุภัณฑ์ไม่ได้ลงทะเบียน',
            action: 'survey',
            operator,
            details: `สแกนพบและตรวจนับรหัสที่ยังไม่เคยมีในคลังระบบ: "${scannedId}"`
          });
        } catch (auditErr) {
          console.warn('Audit trail log warning (saved locally):', auditErr);
        }
      }

      setSurveySuccess(true);
      if (attachImagePreview && attachImagePreview.startsWith('blob:')) {
        URL.revokeObjectURL(attachImagePreview);
      }
      setAttachImageFile(null);
      setAttachImagePreview(null);
      clearSurveyDraft();
    } catch (e: any) {
      console.error('Survey submit error:', e);
      if (isFirestoreQuotaError(e)) {
        // Quota error! Handled by global quota sentinel popup
        return;
      }
      alert('เกิดข้อผิดพลาดในการบันทึกผลการสำรวจ: ' + (e?.message || 'กรุณาลองใหม่อีกครั้ง'));
    } finally {
      setSaving(false);
    }
  };

  const handleResetScan = () => {
    if (attachImagePreview && attachImagePreview.startsWith('blob:')) {
      URL.revokeObjectURL(attachImagePreview);
    }
    setScannedId(null);
    setScannedAsset(null);
    setAttachImageFile(null);
    setAttachImagePreview(null);
    setSelectedLocation('');
    setCustomLocation('');
    setSurveyNote('');
    setSurveySuccess(false);
    setIsNewScanNeeded(true);
    clearSurveyDraft();
  };

  // Export survey round data to CSV (Excel-ready with UTF-8 BOM, supports room filtering & analysis)
  const handleExportRoundCSV = (targetRound: SurveyRound | null) => {
    if (!targetRound) return;

    // Filter assets by selected department in the rounds manager view
    const roundAssets = assets.filter(a => selectedRoundDept === 'all' || a.department === selectedRoundDept);

    if (roundAssets.length === 0) {
      alert('ไม่พบรายการครุภัณฑ์สำหรับส่งออกรายงาน');
      return;
    }

    const headers = [
      'ลำดับ',
      'รหัสครุภัณฑ์',
      'ชื่อรายการครุภัณฑ์',
      'หน่วยงาน/ฝ่าย',
      'ห้อง/สถานที่จัดเก็บตามระบบ',
      'สถานะการตรวจนับในรอบนี้',
      'สภาพครุภัณฑ์ที่ยืนยัน',
      'วันที่-เวลาที่สแกนตรวจนับ',
      'ผู้ตรวจสอบนับ',
      'มีรูปภาพแนบ',
      'ลิงก์รูปภาพสภาพครุภัณฑ์',
      'ชื่องานรอบการสำรวจ'
    ];

    const escapeCsv = (val: any) => {
      if (val === null || val === undefined) return '""';
      const str = String(val).replace(/"/g, '""');
      return `"${str}"`;
    };

    const rows = roundAssets.map((asset, idx) => {
      const survey = surveys.find(s => s.roundId === targetRound.id && s.assetId === asset.id);
      const isSurveyed = Boolean(survey);

      const progressStatus = isSurveyed ? 'สำรวจแล้ว' : 'ค้างสำรวจ (ยังไม่ได้ตรวจนับ)';
      const condition = isSurveyed ? (survey?.status || asset.status) : asset.status;
      const surveyTime = survey ? new Date(survey.timestamp).toLocaleString('th-TH') : '-';
      const surveyor = survey?.operator || (isSurveyed ? targetRound.operator : '-');
      const hasImage = survey?.imageUrl ? 'มีรูปภาพ' : (asset.imageUrl ? 'มีรูปภาพเดิม' : 'ไม่มี');
      const imageUrl = survey?.imageUrl || asset.imageUrl || '-';

      return [
        idx + 1,
        escapeCsv(asset.id),
        escapeCsv(asset.name),
        escapeCsv(asset.department),
        escapeCsv(asset.location || '-'),
        escapeCsv(progressStatus),
        escapeCsv(condition),
        escapeCsv(surveyTime),
        escapeCsv(surveyor),
        escapeCsv(hasImage),
        escapeCsv(imageUrl),
        escapeCsv(targetRound.name)
      ].join(',');
    });

    const csvContent = '\uFEFF' + [headers.map(escapeCsv).join(','), ...rows].join('\r\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;

    const deptSuffix = selectedRoundDept !== 'all' ? `_${selectedRoundDept}` : '_ทุกฝ่าย';
    const cleanRoundName = targetRound.name.replace(/[/\\?%*:|"<>]/g, '_');
    const dateStr = new Date().toISOString().slice(0, 10);
    link.setAttribute('download', `รายงานผลสำรวจครุภัณฑ์_${cleanRoundName}${deptSuffix}_${dateStr}.csv`);

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const statusColors: Record<string, string> = {
    'ใช้งานได้': 'badge-success',
    'ชำรุด': 'badge-danger',
    'รอจำหน่าย': 'badge-warning',
    'ขอป้ายรหัสใหม่': 'badge-info',
    'รอโอน': 'badge-primary',
    'อื่นๆ': 'badge-muted'
  };

  return (
    <div className="module-container animate-fade-in">
      <div className="module-title-section">
        <h2>ระบบตรวจนับตามลิสต์และสแกนพัสดุรายหน่วยงาน (Module 2)</h2>
        <p>เลือกแผนงานเป้าหมาย คัดลอกและเปิดกล้องเดินสแกนเช็คเป้าหมายพัสดุค้างตรวจนับพร้อมแถบความก้าวหน้าเรียลไทม์</p>
      </div>

      {/* Setup configuration bar */}
      <div className="survey-setup-bar glass-panel">
        <div className="form-group flex-1" style={{ marginBottom: 0 }}>
          <label className="form-label">✍️ ชื่อผู้ตรวจสอบนับครุภัณฑ์</label>
          <input 
            type="text" 
            className="form-input" 
            placeholder="ป้อนชื่อผู้ตรวจนับ..." 
            value={operator}
            onChange={handleOperatorChange}
          />
        </div>
        
        <div className="form-group flex-1" style={{ marginBottom: 0 }}>
          <label className="form-label">🏢 เลือกแผนงาน / หน่วยงานที่ต้องการลงพื้นที่สำรวจ</label>
          <select 
            className="form-select select-survey-target"
            value={selectedDept}
            onChange={handleDeptChange}
            disabled={currentUser?.role === 'user' || currentUser?.role === 'operator' || currentUser?.role === 'head'}
          >
            {!(currentUser?.role === 'user' || currentUser?.role === 'operator' || currentUser?.role === 'head') && (
              <option value="all">ทุกหน่วยงาน (ครุภัณฑ์ทั้งหมดในคลัง)</option>
            )}
            {currentUser?.role === 'user' || currentUser?.role === 'operator' || currentUser?.role === 'head' ? (
              <option value={currentUser.department}>{currentUser.department}</option>
            ) : (
              uniqueDepts.map(dept => (
                <option key={dept} value={dept}>{dept}</option>
              ))
            )}
          </select>
        </div>
      </div>

      {/* Progress display dashboard for the selected checklist */}
      <div className="checklist-progress-panel glass-panel">
        <div className="progress-meta-info">
          <div className="progress-label-group">
            <ClipboardList size={20} className="text-blue" />
            <div>
              <h3>
                เป้าหมาย: {selectedDept === 'all' ? 'ทุกหน่วยงานรวมกัน' : selectedDept}
              </h3>
              {isRefreshing || (assets.length === 0 && !surveySuccess) ? (
                <p className="progress-sub" style={{ color: 'var(--primary)', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                  <RotateCw size={12} className="animate-spin" /> กำลังซิงค์ข้อมูลความก้าวหน้าล่าสุดจากคลาวด์...
                </p>
              ) : (
                <p className="progress-sub">สำรวจพัสดุเสร็จแล้ว <strong>{surveyedInList}</strong> จากทั้งหมด <strong>{totalInList}</strong> รายการ</p>
              )}
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            {onRefreshDevice && (
              <button 
                type="button" 
                className="btn btn-secondary btn-xs" 
                onClick={() => onRefreshDevice()}
                disabled={isRefreshing}
                title="รีเฟรชและซิงค์ข้อมูลเครื่องนี้กับระบบกลาง"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  fontSize: '0.75rem',
                  padding: '0.35rem 0.65rem',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--border)',
                  background: 'var(--bg-secondary)',
                  color: 'var(--primary)',
                  cursor: isRefreshing ? 'wait' : 'pointer'
                }}
              >
                <RotateCw size={13} className={isRefreshing ? 'animate-spin' : ''} />
                <span>{isRefreshing ? 'กำลังซิงค์...' : '🔄 ซิงค์เครื่องนี้'}</span>
              </button>
            )}
            <div className="progress-percent-large" style={{ fontSize: isRefreshing || (assets.length === 0 && !surveySuccess) ? '0.95rem' : '1.5rem', minWidth: '48px', textAlign: 'right' }}>
              {isRefreshing || (assets.length === 0 && !surveySuccess) ? (
                <span style={{ color: 'var(--primary)', display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
                  <RotateCw size={12} className="animate-spin" /> ซิงค์...
                </span>
              ) : (
                `${progressPercent}%`
              )}
            </div>
          </div>
        </div>

        <div className="progress-bar-bg" style={{ height: '12px', marginTop: '0.75rem' }}>
          <div 
            className="progress-bar-fill fill-primary"
            style={{ 
              width: isRefreshing || (assets.length === 0 && !surveySuccess) ? '100%' : `${progressPercent}%`, 
              height: '100%', 
              borderRadius: 'inherit',
              opacity: isRefreshing || (assets.length === 0 && !surveySuccess) ? 0.6 : 1,
              transition: 'width 0.4s ease'
            }}
          ></div>
        </div>
      </div>

      {/* Main scanning & checklist dashboard */}
      <div className="survey-layout-grid">
        
        {/* Left Column: Barcode scanner camera */}
        <div className="scanner-column">
          {!isCameraActive || isInAppCameraOpen ? (
            <div className="scan-placeholder glass-panel" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '0.85rem' }}>
              <Camera size={44} color="var(--text-muted)" style={{ opacity: 0.6 }} />
              <h3>{isInAppCameraOpen ? 'กำลังเปิดกล้องถ่ายภาพสภาพครุภัณฑ์' : 'กล้องสแกนเนอร์ปิดทำงานอยู่'}</h3>
              <p style={{ maxWidth: '280px', fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.5rem', lineHeight: 1.4 }}>
                {isInAppCameraOpen
                  ? 'ระบบพักกล้องสแกนบาร์โค้ดชั่วคราว เพื่อคืนสิทธิ์ฮาร์ดแวร์กล้องให้ระบบถ่ายภาพด่วน'
                  : 'สแตนด์บายกล้องปิดไว้ชั่วคราวเพื่อประหยัดแบตเตอรี่และความเป็นส่วนตัว คุณสามารถเปิดกล้องเมื่อพร้อมเดินสายสแกนบาร์โค้ดครุภัณฑ์'}
              </p>
              {!isInAppCameraOpen && (
                <button 
                  type="button" 
                  className="btn btn-primary animate-pulse" 
                  onClick={() => setIsCameraActive(true)}
                  style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.8rem' }}
                >
                  <Camera size={14} /> 📸 เปิดใช้งานกล้องตรวจนับ
                </button>
              )}

              {localStorage.getItem('assetwatch_db_mode') !== 'firebase' && (
                <div style={{
                  marginTop: '0.5rem',
                  padding: '0.65rem 0.85rem',
                  backgroundColor: 'rgba(99, 102, 241, 0.06)',
                  border: '1px dashed var(--primary)',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.7rem',
                  color: 'var(--text-primary)',
                  maxWidth: '300px',
                  lineHeight: 1.4,
                  textAlign: 'left'
                }}>
                  💡 <strong>ซิงค์ข้อมูลกับคอมพิวเตอร์หลัก:</strong> เปิดกล้องแล้วสแกน <strong>QR Code ในหน้า "ตั้งค่า"</strong> ของคอมพิวเตอร์ เพื่อซิงค์รอบการสำรวจและการตรวจนับขึ้นคลาวด์โดยตรง!
                </div>
              )}
            </div>
          ) : (
            <div className="scan-frame glass-panel" style={{ position: 'relative' }}>
              <BarcodeScanner 
                onScanSuccess={handleScanSuccess} 
                onCloseCamera={() => setIsCameraActive(false)}
                isPaused={!isNewScanNeeded}
              />

              {/* Status info displayed below camera when scanned in inspect mode */}
              {!isNewScanNeeded && (
                <div className="scan-standby-info animate-fade-in" style={{
                  marginTop: '0.75rem',
                  padding: '0.85rem',
                  background: 'var(--bg-secondary)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border)',
                  textAlign: 'center'
                }}>
                  {(() => {
                    const isSurveyed = scannedAsset ? isAssetSurveyedInRound(scannedAsset.id) : false;
                    const surveyRecord = scannedAsset ? getSurveyInfo(scannedAsset.id) : null;

                    if (isSurveyed) {
                      return (
                        <>
                          <CheckCircle2 size={36} color="var(--success)" className="success-bounce" style={{ margin: '0 auto 0.25rem' }} />
                          <h4 style={{ color: 'var(--success)', fontSize: '0.9rem', margin: '0.2rem 0' }}>ครุภัณฑ์ถูกสำรวจเรียบร้อยแล้ว</h4>
                          <div className="scanned-code-pill" style={{ borderColor: 'var(--success)', background: 'rgba(34, 197, 94, 0.1)', display: 'inline-block', margin: '0.25rem auto' }}>
                            <code style={{ color: 'var(--success)' }}>{scannedId}</code>
                          </div>
                          {surveyRecord && (
                            <div style={{ fontSize: '0.725rem', color: 'var(--text-muted)' }}>
                              ✓ สำรวจแล้วเมื่อ {new Date(surveyRecord.timestamp).toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' })} น.
                            </div>
                          )}
                        </>
                      );
                    }

                    return (
                      <>
                        <AlertTriangle size={36} color="var(--warning)" className="warning-shake" style={{ margin: '0 auto 0.25rem' }} />
                        <h4 style={{ color: 'var(--warning)', fontSize: '0.9rem', margin: '0.2rem 0' }}>ตรวจพบรหัสพัสดุ</h4>
                        <div className="scanned-code-pill" style={{ borderColor: 'var(--warning)', background: 'rgba(234, 179, 8, 0.1)', display: 'inline-block', margin: '0.25rem auto' }}>
                          <code style={{ color: 'var(--warning)' }}>{scannedId}</code>
                        </div>
                        <div style={{ fontSize: '0.725rem', color: 'var(--text-secondary)' }}>
                          กรุณายืนยันสถานะในฟอร์มด้านขวาเพื่อบันทึก
                        </div>
                      </>
                    );
                  })()}

                  {scannedAsset && selectedDept !== 'all' && scannedAsset.department !== selectedDept && (
                    <div className="alert alert-danger" style={{ padding: '0.5rem 0.75rem', fontSize: '0.75rem', margin: '0.5rem 0' }}>
                      <AlertTriangle size={14} />
                      <span><strong>คำเตือน:</strong> อยู่แผนก "{scannedAsset.department}" ไม่ตรงกับที่เลือก!</span>
                    </div>
                  )}

                  <button 
                    className="btn btn-secondary w-full" 
                    onClick={handleResetScan} 
                    style={{ marginTop: '0.5rem', fontSize: '0.775rem' }}
                  >
                    <RefreshCw size={13} /> ข้าม / สแกนชิ้นถัดไป
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Column: Dynamic Form or Checklist view */}
        <div className="form-column">
          
          {/* CASE 1: Normal state (Scan is running, display checklist board below scanner) */}
          {isNewScanNeeded && !scannedId && (
            <div className="checklist-board-card glass-panel">
              <div className="checklist-header-tabs">
                <button 
                  type="button"
                  className={`checklist-tab-btn ${checklistTab === 'pending' ? 'tab-active' : ''}`}
                  onClick={() => setChecklistTab('pending')}
                >
                  🔴 ค้างตรวจนับ ({pendingList.length})
                </button>
                <button 
                  type="button"
                  className={`checklist-tab-btn ${checklistTab === 'completed' ? 'tab-active' : ''}`}
                  onClick={() => setChecklistTab('completed')}
                >
                  🟢 ตรวจแล้ว ({completedList.length})
                </button>
              </div>

              {/* Checklist Search, Filter, Sort Controls */}
              <div className="checklist-controls-row">
                {/* Search Bar */}
                <div className="checklist-search-box">
                  <Search size={13} color="var(--text-muted)" style={{ position: 'absolute', left: '0.65rem', top: '50%', transform: 'translateY(-50%)' }} />
                  <input
                    type="text"
                    className="form-input"
                    style={{
                      width: '100%',
                      padding: '0.35rem 0.5rem 0.35rem 1.7rem',
                      fontSize: '0.75rem',
                      borderRadius: 'var(--radius-sm)',
                      background: 'var(--bg-secondary)',
                      height: '32px'
                    }}
                    placeholder="ค้นหาชื่อ / รหัสครุภัณฑ์..."
                    value={checklistSearch}
                    onChange={(e) => setChecklistSearch(e.target.value)}
                  />
                </div>

                <div className="checklist-filter-group">
                  {/* Filter by Room / Location (Searchable Dropdown) */}
                  <div className="checklist-filter-item" style={{ minWidth: '135px' }}>
                    <SearchableSelect
                      options={locationFilterOptions}
                      value={checklistLocationFilter}
                      onChange={(val) => setChecklistLocationFilter(val || 'all')}
                      placeholder="ทุกห้อง/สถานที่"
                      compact={true}
                      allowCustom={false}
                      clearable={checklistLocationFilter !== 'all'}
                      containerStyle={{ width: '100%' }}
                      triggerStyle={{
                        height: '32px',
                        padding: '0.2rem 0.5rem',
                        fontSize: '0.75rem',
                        background: 'var(--bg-secondary)',
                        borderColor: checklistLocationFilter !== 'all' ? 'var(--primary)' : 'var(--border)'
                      }}
                      dropdownWidth="260px"
                    />
                  </div>

                  {/* Sorting Select */}
                  <div className="checklist-filter-item" style={{ minWidth: '115px' }}>
                    <select
                      className="form-select"
                      style={{
                        width: '100%',
                        padding: '0.35rem 0.5rem',
                        fontSize: '0.75rem',
                        borderRadius: 'var(--radius-sm)',
                        background: 'var(--bg-secondary)',
                        height: '32px',
                        cursor: 'pointer'
                      }}
                      value={checklistSortBy}
                      onChange={(e) => setChecklistSortBy(e.target.value as any)}
                    >
                      <option value="latest">เรียง: ล่าสุด ⏱️</option>
                      <option value="location">เรียง: ห้อง 📍</option>
                      <option value="id">เรียง: รหัส 🔢</option>
                      <option value="name">เรียง: ชื่อ 🔤</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="checklist-items-scroll">
                {isRefreshing || (assets.length === 0 && !surveySuccess) ? (
                  <div className="empty-checklist-state">
                    <RotateCw size={36} className="animate-spin text-primary" style={{ opacity: 0.8 }} />
                    <h4 style={{ color: 'var(--primary)', marginTop: '0.5rem' }}>กำลังเชื่อมต่อและซิงค์ข้อมูลล่าสุด...</h4>
                    <p>ระบบกำลังดึงข้อมูลบัญชีครุภัณฑ์และผลการสำรวจจากคลาวด์ โปรดรอสักครู่</p>
                  </div>
                ) : checklistTab === 'pending' ? (
                  pendingList.length === 0 ? (
                    <div className="empty-checklist-state">
                      <CheckCircle2 size={36} color="var(--success)" />
                      <h4>สแกนเสร็จสิ้นครบ 100% แล้ว!</h4>
                      <p>ครุภัณฑ์ทั้งหมดของหน่วยงานนี้ได้รับการยืนยันประวัติเรียบร้อยแล้วในรอบนี้</p>
                    </div>
                  ) : (
                    pendingList.map((item: Asset) => (
                      <div key={item.id} className="checklist-item-row animate-fade-in" style={{ padding: '0.5rem 0.75rem' }}>
                        <div className="item-meta" style={{ maxWidth: '70%' }}>
                          <code className="item-code" style={{ fontSize: '0.65rem' }}>{item.id}</code>
                          <h4 className="item-title" style={{ fontSize: '0.8rem', margin: '0.1rem 0' }}>{item.name}</h4>
                          <span className="item-loc" style={{ fontSize: '0.675rem' }}>📍 {item.location}</span>
                          {cleanAssetNote(item.note) && (
                            <span style={{ fontSize: '0.675rem', color: 'var(--primary)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.2rem', marginTop: '0.1rem' }}>
                              📝 {cleanAssetNote(item.note)}
                            </span>
                          )}
                        </div>
                        <button 
                          type="button"
                          className="btn btn-secondary btn-xs btn-quick-survey"
                          onClick={() => handleManualCountSelect(item)}
                          title="กดเพื่อตรวจนับพัสดุชิ้นนี้ทันทีโดยไม่ต้องสแกนบาร์โค้ด"
                          style={{ fontSize: '0.65rem', padding: '0.2rem 0.4rem' }}
                        >
                          ตรวจนับด้วยมือ <ChevronRight size={12} />
                        </button>
                      </div>
                    ))
                  )
                ) : (
                  completedList.length === 0 ? (
                    <div className="empty-checklist-state">
                      <Clock size={36} color="var(--text-muted)" />
                      <h4>ยังไม่มีการตรวจนับครุภัณฑ์</h4>
                      <p>สแกนป้ายบาร์โค้ด หรือกดสแกนด้วยมือข้างลิสต์เพื่อทำรายการตรวจรับชิ้นแรก</p>
                    </div>
                  ) : (
                    completedList.map((item: Asset) => {
                      const survey = getSurveyInfo(item.id);
                      const timeStr = survey ? new Date(survey.timestamp).toLocaleString('th-TH', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      }) + ' น.' : '';

                      return (
                        <div key={item.id} className="checklist-item-row item-row-completed animate-fade-in" style={{ padding: '0.5rem 0.75rem' }}>
                          <div className="item-meta" style={{ maxWidth: '70%' }}>
                            <code className="item-code" style={{ fontSize: '0.65rem' }}>{item.id}</code>
                            <h4 className="item-title" style={{ textDecoration: 'line-through', color: 'var(--text-muted)', fontSize: '0.8rem', margin: '0.1rem 0' }}>{item.name}</h4>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.1rem' }}>
                              <span className="item-loc" style={{ color: 'var(--text-muted)', fontSize: '0.675rem' }}>📍 {item.location}</span>
                              {cleanAssetNote(item.note) && (
                                <span style={{ fontSize: '0.65rem', color: 'var(--primary)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.2rem' }}>
                                  📝 {cleanAssetNote(item.note)}
                                </span>
                              )}
                              {timeStr && (
                                <span style={{ color: 'var(--success)', fontSize: '0.625rem', fontWeight: 600 }}>
                                  ⏱️ สแกนเมื่อ: {timeStr}
                                </span>
                              )}
                            </div>
                          </div>
                          <span className="badge badge-success check-mark-completed" style={{ fontSize: '0.65rem', padding: '0.2rem 0.4rem' }}>
                            ✓ เช็คแล้ว ({item.status})
                          </span>
                        </div>
                      );
                    })
                  )
                )}
              </div>
            </div>
          )}

          {/* CASE 2: Scanned ID but asset NOT registered in system */}
          {scannedId && !scannedAsset && !surveySuccess && (
            <div className="survey-unregistered-card glass-panel">
              <AlertTriangle size={48} color="var(--warning)" className="warning-shake" />
              <h3>ไม่พบข้อมูลครุภัณฑ์รหัสนี้ในระบบ!</h3>
              <div className="scanned-code-pill pill-warning">
                รหัส: <code>{scannedId}</code>
              </div>
              <p className="card-desc-warn">
                รหัสที่คุณแสกนพบยังไม่เคยได้รับการขึ้นทะเบียนพัสดุในฐานข้อมูล AssetWatch มาก่อน
              </p>
              
              <div className="warning-actions">
                <button className="btn btn-secondary" onClick={handleResetScan}>
                  สแกนรหัสอื่น
                </button>
                <button className="btn btn-warning" onClick={() => onRedirectToAdd(scannedId)}>
                  ขึ้นทะเบียนครุภัณฑ์รหัสนี้ใหม่ (Module 3)
                </button>
              </div>
            </div>
          )}

          {/* CASE 3: Asset Scanned Successfully, displaying Confirm Form */}
          {scannedId && scannedAsset && !surveySuccess && (
            <form onSubmit={handleSurveySubmit} className="survey-form-panel glass-panel">
              {/* Auto-Draft Restored Notice Banner */}
              {isDraftRestoredNotice && (
                <div className="survey-draft-restored-banner animate-fade-in">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flex: 1 }}>
                    <span style={{ fontSize: '1rem' }}>🛡️</span>
                    <span>
                      <strong>กู้คืนรายการตรวจนับอัตโนมัติ:</strong> ระบบบันทึกข้อมูลครุภัณฑ์นี้ไว้ให้เรียบร้อยแล้ว แม้สลับถ่ายภาพหรือเบราว์เซอร์รีเฟรช ข้อมูลก็ไม่สูญหาย
                    </span>
                  </div>
                  <button 
                    type="button" 
                    onClick={() => setIsDraftRestoredNotice(false)}
                    className="btn-dismiss-banner"
                    title="ปิดข้อความแจ้งเตือน"
                  >
                    ✕
                  </button>
                </div>
              )}

              <div className="survey-asset-brief">
                <div className="brief-details" style={{ width: '100%' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.4rem' }}>
                    <span className="brief-id">{scannedAsset.id}</span>
                    <button
                      type="button"
                      className="btn btn-secondary btn-xs"
                      onClick={() => handleOpenAssetImageModal(scannedAsset)}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        fontWeight: 650,
                        padding: '0.3rem 0.65rem',
                        borderRadius: 'var(--radius-sm)',
                        color: 'var(--primary)',
                        background: 'var(--bg-secondary)',
                        border: '1px solid var(--border)',
                        cursor: 'pointer'
                      }}
                      title="คลิกเพื่อดูรูปภาพของครุภัณฑ์นี้ (โหลด On-demand)"
                    >
                      <Camera size={14} /> ดูรูปภาพครุภัณฑ์
                    </button>
                  </div>
                  <h3 style={{ margin: '0.15rem 0 0.4rem 0', fontSize: '1.1rem', fontWeight: 750, color: 'var(--text-primary)', lineHeight: 1.35 }}>
                    {scannedAsset.name}
                  </h3>
                  {cleanAssetNote(scannedAsset.note) && (
                    <div style={{ fontSize: '0.78rem', color: 'var(--primary)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.25rem', marginBottom: '0.35rem' }}>
                      📝 {cleanAssetNote(scannedAsset.note)}
                    </div>
                  )}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    <span>🏢 แผนก: {scannedAsset.department}</span>
                    <span>📍 ที่ตั้ง: {scannedAsset.location}</span>
                  </div>
                </div>
              </div>

               <div className="form-group">
                <label className="form-label">🔍 ยืนยันสถานะที่พบในขณะสำรวจ</label>
                <select 
                  className="form-select status-confirm-select"
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value as Asset['status'])}
                  required
                >
                  <option value="ใช้งานได้">ใช้งานได้ (ปกติ/สภาพสมบูรณ์)</option>
                  <option value="ชำรุด">ชำรุด (มีปัญหาขัดข้องขณะทดลอง)</option>
                  <option value="รอจำหน่าย">รอจำหน่าย (เก่าเสื่อมสภาพ)</option>
                  <option value="ขอป้ายรหัสใหม่">ขอป้ายรหัสใหม่ (ป้ายเดิมหลุดลอก/จางหาย)</option>
                  <option value="รอโอน">รอโอน (เตรียมย้ายไปกองอื่น)</option>
                  <option value="อื่นๆ">อื่นๆ</option>
                </select>
              </div>

              <div className="form-group">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.35rem', flexWrap: 'wrap', gap: '0.35rem' }}>
                  <label className="form-label" style={{ margin: 0 }}>📍 ยืนยันสถานที่จัดเก็บ/ติดตั้ง (เปลี่ยนได้หากพัสดุย้ายห้อง)</label>
                  {scannedDeptConfig && (
                    <button
                      type="button"
                      className="btn btn-xs"
                      onClick={() => setViewingDeptMap(scannedDeptConfig)}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.3rem',
                        fontSize: '0.7rem',
                        padding: '0.15rem 0.5rem',
                        borderRadius: 'var(--radius-sm)',
                        background: scannedDeptConfig.mapUrl ? 'rgba(59, 130, 246, 0.15)' : 'var(--bg-secondary)',
                        color: scannedDeptConfig.mapUrl ? 'var(--primary)' : 'var(--text-secondary)',
                        border: scannedDeptConfig.mapUrl ? '1px solid rgba(59, 130, 246, 0.4)' : '1px dashed var(--border)',
                        fontWeight: 650,
                        cursor: 'pointer'
                      }}
                      title="คลิกเพื่อดูรูปภาพแผนผังและตำแหน่งห้องของฝ่ายนี้"
                    >
                      <MapIcon size={12} />
                      <span>{scannedDeptConfig.mapUrl ? '🗺️ ดูผังห้อง' : '🗺️ แผนผังห้อง'}</span>
                      {scannedDeptConfig.mapUrl && (
                        <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#10b981', display: 'inline-block' }} />
                      )}
                    </button>
                  )}
                </div>
                <SearchableSelect
                  options={uniqueLocationsInList}
                  value={selectedLocation}
                  onChange={(val) => {
                    setSelectedLocation(val);
                    if (val !== 'custom') setCustomLocation('');
                  }}
                  placeholder="พิมพ์ค้นหา หรือเลือกห้อง/ที่ตั้ง..."
                  allowCustom={true}
                  icon={<MapPin size={15} color="var(--primary)" />}
                  required
                />
              </div>

              {/* Note / Nickname input field */}
              <div className="form-group">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
                  <label className="form-label" style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    📝 บันทึกข้อมูลโน้ต / ชื่อเล่นเครื่องมือ (Note / Nickname)
                  </label>
                  {scannedAsset && cleanAssetNote(scannedAsset.note || '') !== cleanAssetNote(surveyNote.trim()) && (
                    <button
                      type="button"
                      className="btn btn-secondary btn-xs"
                      onClick={handleQuickSaveNoteOnly}
                      disabled={isSavingQuickNote}
                      style={{
                        fontSize: '0.7rem',
                        padding: '0.2rem 0.5rem',
                        borderRadius: 'var(--radius-sm)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.25rem',
                        color: 'var(--primary)',
                        borderColor: 'var(--primary)'
                      }}
                      title="บันทึกเฉพาะโน้ต/ชื่อเล่นลงฐานข้อมูลทันที"
                    >
                      <Save size={12} /> {isSavingQuickNote ? 'กำลังบันทึก...' : 'บันทึกโน้ตทันที'}
                    </button>
                  )}
                </div>
                <textarea
                  className="form-input"
                  value={surveyNote}
                  onChange={(e) => setSurveyNote(e.target.value)}
                  placeholder="พิมพ์บันทึกโน้ต ชื่อเล่นเครื่องมือ เช่น ตู้นึ่ง AR-2, ปั๊มหลักตึก 5 หรือข้อสังเกต..."
                  rows={2}
                  style={{
                    width: '100%',
                    minHeight: '68px',
                    fontSize: '0.85rem',
                    padding: '0.55rem 0.75rem',
                    borderRadius: 'var(--radius-sm)',
                    background: 'var(--bg-secondary)',
                    color: 'var(--text-primary)',
                    border: '1px solid var(--border)',
                    resize: 'vertical',
                    lineHeight: '1.4'
                  }}
                />
              </div>

              {/* Picture upload area for documenting asset damage */}
              <div className="form-group">
                <label className="form-label">📸 แนบรูปภาพ หรือ เอกสาร PDF ถ่ายตรวจสอบสภาพ (ตัวเลือกกรณีมีปัญหา)</label>
                <div className="survey-upload-trigger">
                  {/* Direct Rear Camera Input (Fallback) */}
                  <input 
                    ref={surveyCameraInputRef}
                    type="file" 
                    id="survey-camera-capture" 
                    accept="image/*" 
                    capture="environment"
                    className="file-hidden-input"
                    onChange={handleImageChange}
                  />
                  {/* Document & File Picker Input */}
                  <input 
                    ref={surveyDocInputRef}
                    type="file" 
                    id="survey-doc-picker" 
                    accept="image/*,application/pdf,.pdf" 
                    className="file-hidden-input"
                    onChange={handleImageChange}
                  />

                  {attachImagePreview ? (
                    <div className="preview-image-card">
                      <div className="preview-image-box">
                        <img src={attachImagePreview} alt="damage report preview" />
                      </div>
                      <div className="preview-action-row">
                        <button
                          type="button"
                          className="btn-preview-action"
                          onClick={() => setIsInAppCameraOpen(true)}
                          title="เปิดกล้องถ่ายภาพใหม่ (In-App Camera)"
                        >
                          <Camera size={13} color="#10b981" /> ถ่ายใหม่ (กล้องด่วน)
                        </button>
                        <button
                          type="button"
                          className="btn-preview-action"
                          onClick={() => surveyDocInputRef.current?.click()}
                          title="เลือกเอกสารหรือรูปภาพใหม่จากเครื่อง"
                        >
                          <FileText size={13} color="#3b82f6" /> เปลี่ยนไฟล์ (เอกสาร/คลังภาพ)
                        </button>
                        <button
                          type="button"
                          className="btn-preview-action btn-preview-delete"
                          onClick={handleClearAttachedImage}
                          title="ลบไฟล์ที่แนบ"
                        >
                          <Trash2 size={13} /> ลบไฟล์
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="upload-choice-grid">
                      {/* Option 1: In-App Camera directly (No app switching, zero crash, ultra low RAM) */}
                      <button 
                        type="button"
                        className="upload-choice-card upload-choice-inapp"
                        onClick={() => setIsInAppCameraOpen(true)}
                        title="เปิดกล้องถ่ายในหน้าเว็บโดยตรง ไม่สลับแอป หมดปัญหาแอปหลุดหรือหน่วยความจำไม่พอ 100%"
                      >
                        <div className="upload-choice-icon-bubble camera-bubble inapp-bubble">
                          <Camera size={24} />
                        </div>
                        <div className="upload-choice-info">
                          <span className="upload-choice-main">ถ่ายภาพด่วน (แนะนำ) ⚡</span>
                          <span className="upload-choice-sub">กล้องในเว็บ ไม่สลับแอป ไม่เด้ง</span>
                        </div>
                      </button>

                      {/* Option 2: Attach File / Document */}
                      <button 
                        type="button"
                        className="upload-choice-card"
                        onClick={() => surveyDocInputRef.current?.click()}
                        title="เลือกรูปภาพจากคลังเครื่อง หรือ แนบเอกสาร PDF"
                      >
                        <div className="upload-choice-icon-bubble doc-bubble">
                          <FileText size={24} />
                        </div>
                        <div className="upload-choice-info">
                          <span className="upload-choice-main">แนบเอกสาร / คลังภาพ</span>
                          <span className="upload-choice-sub">PDF หรือ คลังภาพในเครื่อง</span>
                        </div>
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <div className="form-actions">
                <button type="button" className="btn btn-secondary" onClick={handleResetScan}>
                  ยกเลิก
                </button>
                {currentUser?.role === 'manager' ? (
                  <button type="button" className="btn btn-muted" disabled style={{ cursor: 'not-allowed', opacity: 0.65 }}>
                    🔒 ผู้จัดการ (Manager) — อ่านอย่างเดียว
                  </button>
                ) : (
                  <button type="submit" className="btn btn-primary" disabled={saving}>
                    {saving ? 'กำลังบันทึก...' : '✅ ยืนยันความถูกต้องพัสดุ'}
                  </button>
                )}
              </div>
            </form>
          )}

          {/* CASE 4: Survey Success Screen */}
          {surveySuccess && (
            <div className="survey-success-card glass-panel">
              <div className="success-check-badge">
                <CheckCircle2 size={42} color="var(--success)" />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginTop: '0.25rem' }}>บันทึกผลการสำรวจสำเร็จ</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>ข้อมูลการตรวจสอบสภาพครุภัณฑ์จาก <strong>{operator}</strong> ได้รับการบันทึกและซิงค์เรียบร้อยแล้ว</p>
              
              <div className="survey-summary-success-pill">
                <span>รหัสครุภัณฑ์ที่ตรวจนับ:</span>
                <code>{scannedId}</code>
              </div>

              {progressPercent === 100 && totalInList > 0 ? (
                <div className="alert alert-success animate-fade-in" style={{ width: '100%', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <CheckCircle2 size={20} color="var(--success)" />
                  <span><strong>เสร็จสมบูรณ์:</strong> สำรวจครบ 100% ตามเป้าหมายแผนงานนี้เรียบร้อยแล้ว</span>
                </div>
              ) : null}

              <button className="btn btn-primary w-full" onClick={handleResetScan}>
                สแกนชิ้นถัดไป
              </button>
            </div>
          )}

        </div>

      </div>

      {/* SECTION: ANNUAL SURVEY ROUND MANAGER & ARCHIVES */}
      <div className="rounds-manager-card glass-panel" style={{ marginTop: '1.75rem', padding: '1.5rem' }}>
        <div className="rounds-manager-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <History size={22} className="text-primary" />
            <div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 800 }}>จัดการรอบการตรวจสอบพัสดุประจำปี</h3>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>ปิดรอบการตรวจสอบ ล็อคข้อมูลสถิติประวัติเพื่อรายงาน และเริ่มการตรวจรอบถัดไป</p>
            </div>
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            {/* Department Dropdown Filter inside Rounds Manager */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'var(--bg-secondary)', padding: '0.25rem 0.65rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)' }}>
              <span style={{ fontSize: '0.725rem', fontWeight: 750, color: 'var(--text-muted)' }}>🏢 หน่วยงาน:</span>
              <select 
                className="form-select select-survey-target" 
                value={selectedRoundDept} 
                onChange={(e) => setSelectedRoundDept(e.target.value)}
                disabled={currentUser?.role === 'user' || currentUser?.role === 'operator' || currentUser?.role === 'head'}
                style={{ padding: '0.15rem 1.5rem 0.15rem 0.35rem', fontSize: '0.75rem', border: 'none', background: 'transparent', width: 'auto', fontWeight: 'bold', color: 'var(--primary)', height: 'auto', outline: 'none', boxShadow: 'none' }}
              >
                {!(currentUser?.role === 'user' || currentUser?.role === 'operator' || currentUser?.role === 'head') && (
                  <option value="all">ทุกหน่วยงาน</option>
                )}
                {currentUser?.role === 'user' || currentUser?.role === 'operator' || currentUser?.role === 'head' ? (
                  <option value={currentUser.department}>{currentUser.department}</option>
                ) : (
                  uniqueDepts.map(dept => (
                    <option key={dept} value={dept}>{dept}</option>
                  ))
                )}
              </select>
            </div>

            <div className="tab-pill-group" style={{ display: 'flex', background: 'var(--bg-secondary)', padding: '0.2rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)' }}>
              <button 
                type="button" 
                className={`btn btn-xs ${roundHistoryTab === 'active' ? 'btn-primary' : 'btn-ghost'}`}
                onClick={() => setRoundHistoryTab('active')}
                style={{ padding: '0.35rem 0.75rem', borderRadius: 'calc(var(--radius-sm) - 2px)' }}
              >
                🎯 รอบปัจจุบัน
              </button>
              <button 
                type="button" 
                className={`btn btn-xs ${roundHistoryTab === 'history' ? 'btn-primary' : 'btn-ghost'}`}
                onClick={() => setRoundHistoryTab('history')}
                style={{ padding: '0.35rem 0.75rem', borderRadius: 'calc(var(--radius-sm) - 2px)' }}
              >
                📜 ประวัติรอบที่ปิดแล้ว ({rounds.filter(r => r.status === 'closed').length})
              </button>
            </div>
          </div>
        </div>

        {roundHistoryTab === 'active' ? (
          <div>
            {activeRound ? (() => {
              const activeRoundAssets = assets.filter(a => selectedRoundDept === 'all' || a.department === selectedRoundDept);
              const activeRoundSurveys = surveys.filter(s => {
                const sRound = s.roundId || 'round-default';
                if (sRound !== activeRound.id && !(activeRound.id === 'round-default' && (!s.roundId || s.roundId === 'round-default'))) return false;
                if (selectedRoundDept === 'all') return true;
                const asset = assets.find(a => a.id === s.assetId);
                return asset?.department === selectedRoundDept;
              });
              
              const totalCount = activeRoundAssets.length;
              const surveyedCount = activeRoundSurveys.length;
              const rate = totalCount > 0 ? Math.round((surveyedCount / totalCount) * 100) : 0;
              
              return (
                <div className="active-round-dashboard">
                  <div className="active-round-main-col">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                      <span className="badge badge-success" style={{ animation: 'pulse 1.5s infinite alternate' }}>✓ กำลังดำเนินการ (Active)</span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>เริ่มรอบเมื่อ: {new Date(activeRound.dateCreated).toLocaleDateString('th-TH', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })} น.</span>
                    </div>
                    
                    <h4 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--primary)', marginBottom: '0.75rem' }}>{activeRound.name}</h4>
                    
                    <div className="stats-mini-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '0.75rem', marginBottom: '1.25rem' }}>
                      <div style={{ background: 'var(--bg-secondary)', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)' }}>
                        <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>ครุภัณฑ์ทั้งหมด {selectedRoundDept !== 'all' ? `(${selectedRoundDept})` : ''}</span>
                        <div style={{ fontSize: '1.35rem', fontWeight: 900 }}>{totalCount} รายการ</div>
                      </div>
                      <div style={{ background: 'var(--bg-secondary)', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)' }}>
                        <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>สแกนตรวจนับแล้ว</span>
                        <div style={{ fontSize: '1.35rem', fontWeight: 900, color: 'var(--success)' }}>{surveyedCount} รายการ</div>
                      </div>
                      <div style={{ background: 'var(--bg-secondary)', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)' }}>
                        <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>อัตราความก้าวหน้า</span>
                        <div style={{ fontSize: '1.35rem', fontWeight: 900, color: 'var(--primary)' }}>{rate}%</div>
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '0.5rem', marginBottom: '0.5rem' }}>
                      <button 
                        type="button" 
                        className="btn btn-success"
                        onClick={() => handleExportRoundCSV(activeRound)}
                        style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontWeight: 700 }}
                        title="ดาวน์โหลดข้อมูลรอบปัจจุบันเป็นไฟล์ CSV (เปิดใน Excel ได้ทันที ฟิลเตอร์ดูห้องที่ยังไม่ครบได้ง่าย)"
                      >
                        <FileSpreadsheet size={16} /> 📊 ส่งออกรายงานรอบปัจจุบัน (CSV / Excel)
                      </button>

                      <button 
                        type="button" 
                        className="btn btn-secondary"
                        onClick={() => setPrintingRound(activeRound)}
                        style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}
                        title="ดูตัวอย่างเอกสารทางการแบบหน้ากระดาษ A4"
                      >
                        <Printer size={15} /> พิมพ์รายงาน A4 (PDF)
                      </button>

                      {/* Head: Department level signoff/close */}
                      {currentUser?.role === 'head' && (
                        (() => {
                          const userDept = currentUser.department || '';
                          const isSigned = activeRound.departmentSignoffs?.[userDept]?.status === 'signed';
                          const deptAssetsCount = assets.filter(a => a.department === userDept).length;
                          const deptSurveysCount = surveys.filter(s => {
                            if (s.roundId !== activeRound.id) return false;
                            const asset = assets.find(a => a.id === s.assetId);
                            return asset?.department === userDept;
                          }).length;
                          const isComplete = deptAssetsCount > 0 && deptSurveysCount >= deptAssetsCount;

                          if (isSigned) {
                            return (
                              <button type="button" className="btn btn-success" disabled style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', opacity: 0.9 }}>
                                <CheckCircle size={15} /> ✓ ฝ่าย{userDept} ยืนยันปิดรอบแล้ว ({deptSurveysCount}/{deptAssetsCount})
                              </button>
                            );
                          }

                          return (
                            <button 
                              type="button" 
                              className="btn btn-warning"
                              disabled={!isComplete}
                              title={!isComplete ? `ต้องสแกนครุภัณฑ์ของฝ่าย ${userDept} ให้ครบ 100% ก่อน (${deptSurveysCount}/${deptAssetsCount})` : ''}
                              onClick={async () => {
                                if (onDepartmentSignoff && userDept) {
                                  await onDepartmentSignoff(userDept, currentUser.name || operator);
                                }
                              }}
                              style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}
                            >
                              <Lock size={15} /> ✍️ หัวหน้าฝ่ายยืนยันปิดรอบ ({userDept}) {!isComplete ? `(${Math.round((deptSurveysCount/deptAssetsCount)*100 || 0)}%)` : '✓ ครบ 100%'}
                            </button>
                          );
                        })()
                      )}

                      {/* Manager & Admin: Final round close */}
                      {(currentUser?.role === 'admin' || currentUser?.role === 'manager') && !showCloseConfirm && (
                        <button 
                          type="button" 
                          className="btn btn-danger"
                          onClick={() => {
                            setShowCloseConfirm(true);
                            setCloseOperator(operator);
                          }}
                          style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}
                        >
                          <Lock size={15} /> 🔒 ผู้บริหารกดปิดรอบสำรวจพัสดุ (องค์กร)
                        </button>
                      )}
                    </div>

                    {currentUser?.role === 'operator' && (
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontStyle: 'italic', display: 'flex', alignItems: 'center', gap: '0.25rem', marginTop: '0.5rem' }}>
                        <Lock size={14} /> บัญชีผู้ปฏิบัติงาน ({currentUser.department || 'Operator'}) — สแกนครุภัณฑ์ของฝ่ายเมื่อครบ 100% แล้ว ให้ Head ฝ่ายกดยืนยันปิดรอบ
                      </div>
                    )}

                    {showCloseConfirm && (
                      <div className="close-confirm-card" style={{ background: 'rgba(239, 68, 68, 0.03)', border: '1.5px solid var(--danger)', padding: '1rem', borderRadius: 'var(--radius-md)', display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '0.5rem' }}>
                        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                          <AlertTriangle color="var(--danger)" size={18} />
                          <h5 style={{ fontWeight: 800, color: 'var(--danger)' }}>ยืนยันการปิดรอบการสำรวจพัสดุประจำปี?</h5>
                        </div>
                        
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                          การปิดรอบจะทำการ **แช่แข็งสถิติ** (อัตราความก้าวหน้า และจำนวนสถานะ) เก็บเข้าสารบบประวัติของรอบนี้ และ **รีเซ็ตเช็คลิสต์ตรวจนับ** ของครุภัณฑ์ทุกชิ้นกลับเป็น "ค้างตรวจนับ" เพื่อเริ่มปีงบประมาณรอบใหม่
                        </p>

                        <div className="form-group" style={{ marginBottom: 0 }}>
                          <label className="form-label" style={{ color: 'var(--text-primary)' }}>👤 ลงลายมือชื่อแอดมินผู้ปิดรอบ / ตรวจสอบความถูกต้อง</label>
                          <input 
                            type="text" 
                            className="form-input" 
                            placeholder="พิมพ์ชื่อของคุณเพื่อยืนยัน..." 
                            value={closeOperator}
                            onChange={(e) => setCloseOperator(e.target.value)}
                            required
                            style={{ border: '1.5px solid var(--danger)' }}
                          />
                        </div>

                        <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end', marginTop: '0.25rem' }}>
                          <button type="button" className="btn btn-secondary btn-sm" onClick={() => setShowCloseConfirm(false)}>
                            ยกเลิก
                          </button>
                          <button 
                            type="button" 
                            className="btn btn-danger btn-sm" 
                            disabled={!closeOperator.trim()}
                            onClick={async () => {
                              if (!closeOperator.trim()) return;
                              await onCloseActiveRound(closeOperator);
                              setShowCloseConfirm(false);
                            }}
                          >
                            ยืนยันการปิดรอบและรีเซ็ตระบบ
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="active-round-status-box" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)', padding: '1.25rem', borderRadius: 'var(--radius-md)' }}>
                    <h4 style={{ fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.9rem', marginBottom: '0.75rem' }}>
                      <TrendingUp size={16} color="var(--primary)" /> สถิติสถานะเรียลไทม์ (Active Breakdown)
                    </h4>
                    
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                      {Object.keys(statusColors).map(statusKey => {
                        const count = activeRoundSurveys.filter(s => s.status === statusKey).length;
                        return (
                          <div key={statusKey} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem' }}>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                              <span className={`badge ${statusColors[statusKey]}`} style={{ width: '10px', height: '10px', padding: 0, borderRadius: '50%' }}></span>
                              <span>{statusKey}</span>
                            </span>
                            <strong style={{ fontSize: '0.95rem' }}>{count} ชิ้น</strong>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* If selectedRoundDept is 'all' and user is admin/manager, show side-by-side department breakdown */}
                  {selectedRoundDept === 'all' && (currentUser?.role === 'admin' || currentUser?.role === 'manager') && (
                    <div className="active-round-dept-box" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)', padding: '1.25rem', borderRadius: 'var(--radius-md)', display: 'flex', flexDirection: 'column' }}>
                      <h4 style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                        <ClipboardList size={16} color="var(--primary)" />
                        📊 ความก้าวหน้าแยกรายฝ่าย/หน่วยงาน
                      </h4>
                      
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxHeight: '220px', overflowY: 'auto', paddingRight: '0.25rem' }}>
                        {uniqueDepts.map(dept => {
                          const deptAssets = assets.filter(a => a.department === dept);
                          const deptSurveys = surveys.filter(s => {
                            if (s.roundId !== activeRound.id) return false;
                            const asset = assets.find(a => a.id === s.assetId);
                            return asset?.department === dept;
                          });
                          const total = deptAssets.length;
                          const completed = deptSurveys.length;
                          const rate = total > 0 ? Math.round((completed / total) * 100) : 0;
                          
                          return (
                            <div key={dept} style={{ background: 'var(--bg-primary)', padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)' }}>
                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
                                <span style={{ fontSize: '0.8rem', fontWeight: 750, color: 'var(--text-primary)' }}>{dept}</span>
                                <span style={{ fontSize: '0.8rem', fontWeight: 850, color: rate === 100 ? 'var(--success)' : 'var(--primary)' }}>{rate}%</span>
                              </div>
                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.675rem', color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>
                                <span>เช็คแล้ว {completed} จาก {total} ชิ้น</span>
                                <span>{total - completed} ชิ้นค้างตรวจ</span>
                              </div>
                              <div className="progress-bar-bg" style={{ height: '6px', background: 'var(--bg-secondary)' }}>
                                <div 
                                  className="progress-bar-fill"
                                  style={{ 
                                    width: `${rate}%`, 
                                    height: '100%', 
                                    borderRadius: 'inherit',
                                    background: rate === 100 ? 'var(--success)' : 'var(--primary)'
                                  }}
                                ></div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })() : (
              <div className="no-active-round-box" style={{ textAlign: 'center', padding: '2.5rem 1.5rem', background: 'rgba(59, 130, 246, 0.02)', border: '2px dashed var(--border)', borderRadius: 'var(--radius-md)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem' }}>
                <AlertTriangle size={36} color="var(--primary)" style={{ animation: 'bounce 1s infinite alternate' }} />
                <h4 style={{ fontWeight: 800 }}>ยังไม่มีรอบการตรวจนับครุภัณฑ์ที่เปิดใช้งาน</h4>
                <p style={{ fontSize: '0.825rem', color: 'var(--text-secondary)', maxWidth: '420px' }}>
                  เมื่อเริ่มเปิดรอบใหม่ ครุภัณฑ์ทั้งหมดจะอยู่ในสถานะ "ค้างสแกน" เพื่อเริ่มดำเนินการเดินสายสแกนตรวจสอบประจำปีใหม่
                </p>

                <div className="new-round-wizard" style={{ display: 'flex', gap: '0.5rem', width: '100%', maxWidth: '500px', marginTop: '0.5rem', flexWrap: 'wrap' }}>
                  {(currentUser?.role === 'admin' || currentUser?.role === 'manager') ? (
                    <>
                      <input 
                        type="text" 
                        className="form-input" 
                        placeholder="เช่น รอบสำรวจประจำปีงบประมาณ 2570..." 
                        value={newRoundName}
                        onChange={(e) => setNewRoundName(e.target.value)}
                        style={{ flex: 1, minWidth: '220px' }}
                      />
                      <button 
                        type="button" 
                        className="btn btn-primary"
                        disabled={!newRoundName.trim()}
                        onClick={async () => {
                          if (!newRoundName.trim()) return;
                          await onCreateSurveyRound(newRoundName, operator);
                          setNewRoundName('');
                        }}
                        style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}
                      >
                        <PlusCircle size={15} /> 🚀 ผู้บริหารเปิดรอบการสำรวจใหม่
                      </button>
                    </>
                  ) : (
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontStyle: 'italic', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      <Lock size={15} /> เฉพาะระดับผู้บริหาร (Manager / Admin) เท่านั้นที่มีสิทธิ์เปิดรอบการสำรวจพัสดุใหม่
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="closed-rounds-history">
            {rounds.filter(r => r.status === 'closed').length === 0 ? (
              <div style={{ textAlign: 'center', padding: '2.5rem', color: 'var(--text-muted)' }}>
                <Clock size={36} style={{ marginBottom: '0.5rem', opacity: 0.6 }} />
                <p style={{ fontSize: '0.85rem' }}>ยังไม่พบประวัติรอบการสำรวจที่เคยปิดเสร็จสิ้นในอดีต</p>
              </div>
            ) : (
              <div className="table-responsive" style={{ maxHeight: '350px', overflowY: 'auto' }}>
                <table className="table" style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.825rem' }}>
                  <thead>
                    <tr style={{ textAlign: 'left', borderBottom: '2px solid var(--border)' }}>
                      <th style={{ padding: '0.65rem 0.5rem' }}>🎯 ชื่องานรอบสำรวจ</th>
                      <th style={{ padding: '0.65rem 0.5rem' }}>📅 วันที่เริ่มต้น - ปิดรอบ</th>
                      <th style={{ padding: '0.65rem 0.5rem', textAlign: 'center' }}>ความคืบหน้า</th>
                      <th style={{ padding: '0.65rem 0.5rem' }}>📊 รายละเอียดสภาพที่พบ</th>
                      <th style={{ padding: '0.65rem 0.5rem' }}>👤 ผู้ดำเนินการ</th>
                      <th style={{ padding: '0.65rem 0.5rem', textAlign: 'center' }}>รายงาน</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rounds.filter(r => r.status === 'closed').map(round => {
                      const roundAssets = assets.filter(a => selectedRoundDept === 'all' || a.department === selectedRoundDept);
                      const roundSurveys = surveys.filter(s => {
                        if (s.roundId !== round.id) return false;
                        if (selectedRoundDept === 'all') return true;
                        const asset = assets.find(a => a.id === s.assetId);
                        return asset?.department === selectedRoundDept;
                      });

                      const totalCount = roundAssets.length;
                      const surveyedCount = roundSurveys.length;
                      const rate = totalCount > 0 ? Math.round((surveyedCount / totalCount) * 100) : 0;

                      const countBreakdown = (statusKey: string) => {
                        return roundSurveys.filter(s => s.status === statusKey).length;
                      };

                      return (
                        <tr key={round.id} style={{ borderBottom: '1px solid var(--border)' }}>
                          <td style={{ padding: '0.75rem 0.5rem', fontWeight: 700 }}>{round.name}</td>
                          <td style={{ padding: '0.75rem 0.5rem', color: 'var(--text-secondary)' }}>
                            <div>เริ่ม: {new Date(round.dateCreated).toLocaleDateString('th-TH')}</div>
                            <div>ปิด: {round.dateClosed ? new Date(round.dateClosed).toLocaleDateString('th-TH') : '-'}</div>
                          </td>
                          <td style={{ padding: '0.75rem 0.5rem', textAlign: 'center' }}>
                            <span className="badge badge-success" style={{ fontWeight: 900 }}>
                              {rate}%
                            </span>
                            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
                              ({surveyedCount}/{totalCount})
                            </div>
                          </td>
                          <td style={{ padding: '0.75rem 0.5rem' }}>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25rem', fontSize: '0.7rem' }}>
                              <span className="badge badge-success">ใช้งานได้: {countBreakdown('ใช้งานได้')}</span>
                              <span className="badge badge-danger">ชำรุด: {countBreakdown('ชำรุด')}</span>
                              <span className="badge badge-warning">รอจำหน่าย: {countBreakdown('รอจำหน่าย')}</span>
                              <span className="badge badge-info">ป้ายใหม่: {countBreakdown('ขอป้ายรหัสใหม่')}</span>
                            </div>
                          </td>
                          <td style={{ padding: '0.75rem 0.5rem' }}>{round.operator}</td>
                          <td style={{ padding: '0.75rem 0.5rem', textAlign: 'center' }}>
                            <div style={{ display: 'flex', gap: '0.35rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                              <button 
                                type="button" 
                                className="btn btn-success btn-xs"
                                onClick={() => handleExportRoundCSV(round)}
                                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', padding: '0.25rem 0.5rem', fontSize: '0.75rem', fontWeight: 600 }}
                                title="ดาวน์โหลดไฟล์ CSV (Excel)"
                              >
                                <FileSpreadsheet size={12} /> ส่งออก CSV
                              </button>

                              <button 
                                type="button" 
                                className="btn btn-secondary btn-xs"
                                onClick={() => setPrintingRound(round)}
                                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', padding: '0.25rem 0.5rem', fontSize: '0.75rem' }}
                              >
                                <Printer size={12} /> พิมพ์รายงาน
                              </button>

                              {(currentUser?.role === 'admin' || currentUser?.role === 'manager') && (
                                <button 
                                  type="button" 
                                  className="btn btn-warning btn-xs"
                                  onClick={async () => {
                                    const reason = prompt('กรุณาระบุเหตุผลในการดึงรอบกลับมาแก้ไข:', 'พบข้อมูลต้องตรวจนับเพิ่มเติม');
                                    if (reason !== null && onReopenSurveyRound) {
                                      await onReopenSurveyRound(round.id, currentUser.name || operator, reason);
                                    }
                                  }}
                                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', padding: '0.25rem 0.5rem', fontSize: '0.75rem' }}
                                >
                                  <RotateCcw size={12} /> 🔄 ดึงรอบกลับมาแก้ไข
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>

      {/* FULLSCREEN PRINT PREVIEW OVERLAY */}
      {printingRound && (
        <div className="print-preview-overlay animate-fade-in" style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.85)', zIndex: 9999, overflowY: 'auto', display: 'flex', flexDirection: 'column', padding: '2rem 1rem' }}>
          
          <div className="print-actions-bar glass-panel" style={{ maxWidth: '800px', width: '100%', margin: '0 auto 1.5rem auto', padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 10000 }}>
            <div>
              <h4 style={{ fontWeight: 800, color: 'var(--primary)' }}>🖨️ ตัวอย่างก่อนพิมพ์รายงานราชการ (A4 Preview)</h4>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>เอกสารทางการจัดรูปแบบตามมาตรฐาน สำหรับเสนอรายงานผู้บริหารหรือพิมพ์ลงกระดาษ A4</p>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <button 
                type="button" 
                className="btn btn-success" 
                onClick={() => handleExportRoundCSV(printingRound)}
                style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 600 }}
                title="ส่งออกรายงานรอบนี้เป็นไฟล์ CSV (Excel)"
              >
                <FileSpreadsheet size={16} /> ส่งออก CSV (Excel)
              </button>
              <button 
                type="button" 
                className="btn btn-secondary" 
                onClick={() => setPrintingRound(null)}
              >
                ย้อนกลับ
              </button>
              <button 
                type="button" 
                className="btn btn-primary" 
                onClick={() => window.print()}
                style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}
              >
                <Printer size={16} /> สั่งพิมพ์ / บันทึก PDF
              </button>
            </div>
          </div>

          <div className="print-paper-a4 printable-a4-document" style={{ background: '#ffffff', color: '#000000', maxWidth: '800px', width: '100%', margin: '0 auto', padding: '2.5rem 3rem', minHeight: '11.28in', boxShadow: '0 10px 30px rgba(0,0,0,0.5)', fontFamily: "'Sarabun', 'Noto Sans Thai', sans-serif", fontSize: '13px', lineHeight: '1.6', colorScheme: 'light', borderRadius: '4px' }}>
            
            {(() => {
              // Recalculating round statistics dynamically for selectedRoundDept in print preview
              const printAssets = assets.filter(a => selectedRoundDept === 'all' || a.department === selectedRoundDept);
              const printSurveys = surveys.filter(s => {
                if (s.roundId !== printingRound.id) return false;
                if (selectedRoundDept === 'all') return true;
                const asset = assets.find(a => a.id === s.assetId);
                return asset?.department === selectedRoundDept;
              });

              const printTotal = printAssets.length;
              const printSurveyed = printSurveys.length;
              const printRate = printTotal > 0 ? Math.round((printSurveyed / printTotal) * 100) : 0;

              // Generate breakdown dynamically
              const breakdown = {
                'ใช้งานได้': 0,
                'ชำรุด': 0,
                'รอจำหน่าย': 0,
                'ขอป้ายรหัสใหม่': 0,
                'รอโอน': 0,
                'อื่นๆ': 0
              };
              printSurveys.forEach(s => {
                const key = s.status as keyof typeof breakdown;
                if (key in breakdown) {
                  breakdown[key]++;
                } else {
                  breakdown['อื่นๆ']++;
                }
              });

              const surveyedAssetIds = printSurveys.map(s => s.assetId);
              const printMissed = printAssets.filter(a => !surveyedAssetIds.includes(a.id));

              return (
                <>
                  {/* Government Stylized Header */}
                  <div style={{ textAlign: 'center', position: 'relative', marginBottom: '2.5rem' }}>
                    <div style={{ fontSize: '28px', color: '#000000', marginBottom: '0.5rem' }}>🇹🇭</div>
                    <h1 style={{ fontSize: '1.65rem', fontWeight: 800, color: '#000000', margin: '0.2rem 0' }}>
                      รายงานสรุปผลการตรวจนับครุภัณฑ์ประจำปี
                      {selectedRoundDept !== 'all' ? ` (หน่วยงาน: ${selectedRoundDept})` : ''}
                    </h1>
                    <h2 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#333333', margin: '0.2rem 0' }}>ชื่องาน: {printingRound.name}</h2>
                    <div style={{ fontSize: '0.85rem', color: '#666666', marginTop: '0.5rem' }}>
                      หน่วยงาน: คลังข้อมูลพัสดุและครุภัณฑ์กลางระบบ AssetWatch
                    </div>
                  </div>

                  <hr style={{ border: '0', borderTop: '2px double #333333', margin: '1rem 0 1.5rem 0' }} />

                  {/* Document Meta Section */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem', background: '#f8f9fa', padding: '1rem', border: '1px solid #dddddd', borderRadius: '4px' }}>
                    <div>
                      <div><strong>📅 วันที่ตรวจสอบเริ่มรอบ:</strong> {new Date(printingRound.dateCreated).toLocaleDateString('th-TH')}</div>
                      <div><strong>📅 วันที่เสร็จสิ้นปิดรอบ:</strong> {printingRound.dateClosed ? new Date(printingRound.dateClosed).toLocaleDateString('th-TH') : '-'}</div>
                      <div><strong>👤 เจ้าหน้าที่แอดมินผู้ประมวลผล:</strong> {printingRound.operator}</div>
                    </div>
                    <div style={{ borderLeft: '1px solid #dddddd', paddingLeft: '1rem' }}>
                      <div><strong>📦 ครุภัณฑ์ทั้งหมด {selectedRoundDept !== 'all' ? `(${selectedRoundDept})` : 'ในคลังระบบ'}:</strong> {printTotal} รายการ</div>
                      <div><strong>✅ สแกนตรวจสอบความถูกต้องแล้ว:</strong> {printSurveyed} รายการ</div>
                      <div><strong>📊 อัตราความก้าวหน้าการสำรวจ:</strong> {printRate}%</div>
                    </div>
                  </div>

                  {/* Section 1: Summary Table */}
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 800, borderBottom: '1px solid #000000', paddingBottom: '0.25rem', marginBottom: '0.75rem', marginTop: '1.5rem' }}>
                    ๑. รายงานสรุปผลจำแนกตามสภาพครุภัณฑ์ที่สแกนพบ (Condition Breakdown Summary)
                  </h3>
                  
                  <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '2rem' }}>
                    <thead>
                      <tr style={{ background: '#f2f2f2', borderBottom: '1.5px solid #000000', borderTop: '1px solid #dddddd' }}>
                        <th style={{ padding: '0.5rem', textAlign: 'left', border: '1px solid #dddddd' }}>ลำดับที่</th>
                        <th style={{ padding: '0.5rem', textAlign: 'left', border: '1px solid #dddddd' }}>สภาพ/สถานะพัสดุ</th>
                        <th style={{ padding: '0.5rem', textAlign: 'right', border: '1px solid #dddddd' }}>จำนวน (ชิ้น)</th>
                        <th style={{ padding: '0.5rem', textAlign: 'right', border: '1px solid #dddddd' }}>ร้อยละ (%) ของผู้ตรวจรับ</th>
                      </tr>
                    </thead>
                    <tbody>
                      {Object.keys(breakdown).map((statusKey, idx) => {
                        const count = (breakdown as any)[statusKey] || 0;
                        const percent = printSurveyed > 0 ? Math.round((count / printSurveyed) * 100) : 0;
                        return (
                          <tr key={statusKey} style={{ borderBottom: '1px solid #dddddd' }}>
                            <td style={{ padding: '0.5rem', border: '1px solid #dddddd' }}>{idx + 1}</td>
                            <td style={{ padding: '0.5rem', border: '1px solid #dddddd', fontWeight: 'bold' }}>{statusKey}</td>
                            <td style={{ padding: '0.5rem', textAlign: 'right', border: '1px solid #dddddd' }}>{count}</td>
                            <td style={{ padding: '0.5rem', textAlign: 'right', border: '1px solid #dddddd' }}>{percent}%</td>
                          </tr>
                        );
                      })}
                      <tr style={{ background: '#f8f9fa', borderTop: '1.5px solid #000000', borderBottom: '2px solid #000000', fontWeight: 'bold' }}>
                        <td style={{ padding: '0.5rem', border: '1px solid #dddddd' }} colSpan={2}>รวมรายการครุภัณฑ์ที่ตรวจนับได้สำเร็จในรอบนี้</td>
                        <td style={{ padding: '0.5rem', textAlign: 'right', border: '1px solid #dddddd' }}>{printSurveyed}</td>
                        <td style={{ padding: '0.5rem', textAlign: 'right', border: '1px solid #dddddd' }}>100%</td>
                      </tr>
                    </tbody>
                  </table>

                  {/* Section 2: Surveyed List */}
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 800, borderBottom: '1px solid #000000', paddingBottom: '0.25rem', marginBottom: '0.75rem', marginTop: '1.5rem' }}>
                    ๒. รายละเอียดครุภัณฑ์ที่ได้รับการสแกนยืนยันตัวตนสำเร็จ (Surveyed Assets List)
                  </h3>
                  
                  <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '2rem', fontSize: '12px' }}>
                    <thead>
                      <tr style={{ background: '#f2f2f2', borderBottom: '1.5px solid #000000', borderTop: '1px solid #dddddd' }}>
                        <th style={{ padding: '0.45rem', textAlign: 'left', border: '1px solid #dddddd' }}>รหัสครุภัณฑ์</th>
                        <th style={{ padding: '0.45rem', textAlign: 'left', border: '1px solid #dddddd' }}>ชื่อรายการครุภัณฑ์</th>
                        <th style={{ padding: '0.45rem', textAlign: 'left', border: '1px solid #dddddd' }}>ฝ่าย/แผนก</th>
                        <th style={{ padding: '0.45rem', textAlign: 'left', border: '1px solid #dddddd' }}>สถานที่</th>
                        <th style={{ padding: '0.45rem', textAlign: 'center', border: '1px solid #dddddd' }}>สภาพที่พบ</th>
                        <th style={{ padding: '0.45rem', textAlign: 'left', border: '1px solid #dddddd' }}>ผู้ตรวจ</th>
                        <th style={{ padding: '0.45rem', textAlign: 'left', border: '1px solid #dddddd' }}>เวลาเช็ค</th>
                      </tr>
                    </thead>
                    <tbody>
                      {printSurveys.length === 0 ? (
                        <tr>
                          <td colSpan={7} style={{ padding: '1rem', textAlign: 'center', border: '1px solid #dddddd', color: '#666666' }}>ไม่มีรายการครุภัณฑ์ที่ตรวจนับในรอบนี้</td>
                        </tr>
                      ) : (
                        printSurveys.map(record => {
                          const matchedAsset = assets.find(a => a.id === record.assetId);
                          return (
                            <tr key={record.id} style={{ borderBottom: '1px solid #dddddd' }}>
                              <td style={{ padding: '0.45rem', border: '1px solid #dddddd', fontFamily: 'monospace', fontWeight: 'bold' }}>{record.assetId}</td>
                              <td style={{ padding: '0.45rem', border: '1px solid #dddddd' }}>{matchedAsset?.name || 'ไม่มีชื่อรหัสพัสดุ'}</td>
                              <td style={{ padding: '0.45rem', border: '1px solid #dddddd' }}>{matchedAsset?.department || '-'}</td>
                              <td style={{ padding: '0.45rem', border: '1px solid #dddddd' }}>{matchedAsset?.location || '-'}</td>
                              <td style={{ padding: '0.45rem', textAlign: 'center', border: '1px solid #dddddd', fontWeight: 'bold', color: record.status === 'ชำรุด' ? '#d9534f' : '#22bb33' }}>
                                {record.status}
                              </td>
                              <td style={{ padding: '0.45rem', border: '1px solid #dddddd' }}>{record.operator}</td>
                              <td style={{ padding: '0.45rem', border: '1px solid #dddddd', whiteSpace: 'nowrap' }}>
                                {new Date(record.timestamp).toLocaleDateString('th-TH')}
                              </td>
                            </tr>
                          );
                        })
                      )}
                    </tbody>
                  </table>

                  {/* Section 3: Missed Assets List */}
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 800, borderBottom: '1px solid #000000', paddingBottom: '0.25rem', marginBottom: '0.75rem', marginTop: '1.5rem' }}>
                    ๓. สรุปรายการครุภัณฑ์ที่ขาดหาย / ค้างการแสกนตรวจสอบ (Missed / Unsurveyed Assets List)
                  </h3>

                  <div>
                    <div style={{ marginBottom: '0.5rem' }}>ตรวจพบค้างสำรวจทั้งสิ้น <strong>{printMissed.length}</strong> รายการ ดังนี้:</div>
                    <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '2rem', fontSize: '12px' }}>
                      <thead>
                        <tr style={{ background: '#fff0f0', borderBottom: '1.5px solid #ffcccc', borderTop: '1px solid #ffcccc' }}>
                          <th style={{ padding: '0.45rem', textAlign: 'left', border: '1px solid #ffcccc', color: '#c9302c' }}>รหัสครุภัณฑ์</th>
                          <th style={{ padding: '0.45rem', textAlign: 'left', border: '1px solid #ffcccc', color: '#c9302c' }}>ชื่อรายการครุภัณฑ์</th>
                          <th style={{ padding: '0.45rem', textAlign: 'left', border: '1px solid #ffcccc', color: '#c9302c' }}>ฝ่าย/แผนก</th>
                          <th style={{ padding: '0.45rem', textAlign: 'left', border: '1px solid #ffcccc', color: '#c9302c' }}>สถานที่จัดเก็บตามระบบ</th>
                          <th style={{ padding: '0.45rem', textAlign: 'center', border: '1px solid #ffcccc', color: '#c9302c' }}>ผู้รับผิดชอบ</th>
                        </tr>
                      </thead>
                      <tbody>
                        {printMissed.length === 0 ? (
                          <tr>
                            <td colSpan={5} style={{ padding: '1rem', textAlign: 'center', border: '1px solid #ffcccc', color: '#22bb33', fontWeight: 'bold' }}>✓ ตรวจสอบครบสมบูรณ์ทุกรายการ ไม่มีครุภัณฑ์สูญหาย/ค้างตรวจสอบ</td>
                          </tr>
                        ) : (
                          printMissed.map(asset => (
                            <tr key={asset.id} style={{ borderBottom: '1px solid #ffcccc', background: '#fffafa' }}>
                              <td style={{ padding: '0.45rem', border: '1px solid #ffcccc', fontFamily: 'monospace', fontWeight: 'bold', color: '#c9302c' }}>{asset.id}</td>
                              <td style={{ padding: '0.45rem', border: '1px solid #ffcccc', color: '#333333' }}>{asset.name}</td>
                              <td style={{ padding: '0.45rem', border: '1px solid #ffcccc' }}>{asset.department}</td>
                              <td style={{ padding: '0.45rem', border: '1px solid #ffcccc' }}>{asset.location}</td>
                              <td style={{ padding: '0.45rem', textAlign: 'center', border: '1px solid #ffcccc' }}>{asset.responsiblePerson}</td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </>
              );
            })()}

            {/* Signature Block */}
            <div style={{ marginTop: '5rem', display: 'flex', justifyContent: 'flex-end' }}>
              <div style={{ textAlign: 'center', width: '280px' }}>
                <div style={{ marginBottom: '3rem' }}>ลงชื่อ.................................................................. ผู้รายงานผล</div>
                <div>( {printingRound.operator} )</div>
                <div style={{ fontSize: '0.85rem', color: '#666666', marginTop: '0.35rem' }}>ตำแหน่ง: แอดมินคลังพัสดุและครุภัณฑ์</div>
                <div style={{ fontSize: '0.85rem', color: '#666666' }}>วันที่ {printingRound.dateClosed ? new Date(printingRound.dateClosed).toLocaleDateString('th-TH', { year: 'numeric', month: 'long', day: 'numeric' }) : '-'}</div>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* 🛠️ Diagnostic Panel (Collapsible) */}
      <div style={{ marginTop: '2rem', padding: '1rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', background: 'var(--bg-secondary)', width: '100%', boxSizing: 'border-box' }}>
        <details>
          <summary style={{ cursor: 'pointer', fontWeight: 700, fontSize: '0.85rem' }}>🔧 Diagnostic Logs & Debugging</summary>
          <div style={{ fontSize: '0.75rem', marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <div><strong>Active Round ID:</strong> <code>{activeRound?.id || 'null'}</code></div>
            <div><strong>Total Surveys:</strong> <code>{surveys.length}</code></div>
            <div><strong>Surveys in Active Round:</strong> <code>{surveys.filter(s => s.roundId === activeRound?.id).length}</code></div>
            <div style={{ maxHeight: '150px', overflowY: 'auto', background: 'var(--bg-primary)', padding: '0.5rem', borderRadius: '4px' }}>
              <strong>Recent Surveys:</strong>
              {surveys.slice(0, 5).map(s => (
                <div key={s.id}>- Asset ID: <code>{s.assetId}</code> | Round ID: <code>{s.roundId}</code> | Status: <code>{s.status}</code></div>
              ))}
            </div>
          </div>
        </details>
      </div>

      <style>{`
        .module-container {
          width: 100%;
          max-width: 100%;
          box-sizing: border-box;
          overflow-x: hidden;
        }

        .survey-setup-bar {
          padding: 1.25rem;
          margin-bottom: 1.25rem;
          display: flex;
          align-items: center;
          gap: 1.5rem;
          flex-wrap: wrap;
          width: 100%;
          box-sizing: border-box;
        }

        .select-survey-target {
          font-size: 0.95rem;
          font-weight: 600;
          color: var(--primary);
          border-color: var(--primary);
        }

        /* Progress Panel */
        .checklist-progress-panel {
          padding: 1.25rem 1.5rem;
          margin-bottom: 1.5rem;
          width: 100%;
          box-sizing: border-box;
        }

        .progress-meta-info {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 0.75rem;
        }

        .progress-label-group {
          display: flex;
          align-items: center;
          gap: 0.85rem;
          min-width: 0;
        }

        .progress-label-group h3 {
          font-size: 1.05rem;
          font-weight: 750;
          line-height: 1.2;
          word-break: break-word;
        }

        .progress-sub {
          font-size: 0.775rem;
          color: var(--text-secondary);
          margin-top: 0.15rem;
        }

        .progress-percent-large {
          font-size: 1.85rem;
          font-weight: 900;
          color: var(--primary);
          line-height: 1;
          flex-shrink: 0;
        }

        /* Checklist board styles */
        .checklist-board-card {
          padding: 1.25rem;
          display: flex;
          flex-direction: column;
          height: 500px; /* Expanded height for visual balance and larger viewport */
          width: 100%;
          box-sizing: border-box;
          min-width: 0;
        }

        .checklist-controls-row {
          display: flex;
          gap: 0.4rem;
          margin-bottom: 0.75rem;
          width: 100%;
          box-sizing: border-box;
        }

        .checklist-search-box {
          position: relative;
          flex: 1.2;
          min-width: 0;
        }

        .checklist-filter-group {
          display: flex;
          gap: 0.4rem;
          flex: 1.4;
          min-width: 0;
        }

        .checklist-filter-item {
          flex: 1;
          min-width: 0;
        }

        .scan-frame {
          height: 500px; /* Matching height */
          display: flex;
          flex-direction: column;
          overflow: hidden;
          width: 100%;
          box-sizing: border-box;
          min-width: 0;
        }

        .scan-frame .scanner-wrapper {
          height: 100%;
          display: flex;
          flex-direction: column;
        }

        .scan-frame .video-container {
          aspect-ratio: auto !important; /* Forces scanner to fill height stretch */
          flex: 1 !important;
          height: auto !important;
        }

        .checklist-header-tabs {
          display: flex;
          border-bottom: 1.5px solid var(--border);
          margin-bottom: 0.75rem;
          gap: 0.5rem;
          padding-bottom: 0.25rem;
          width: 100%;
          box-sizing: border-box;
        }

        .checklist-tab-btn {
          flex: 1;
          padding: 0.65rem 0.5rem;
          border: none;
          background: transparent;
          font-family: var(--font-family);
          font-size: 0.85rem;
          font-weight: 650;
          color: var(--text-secondary);
          cursor: pointer;
          border-bottom: 2.5px solid transparent;
          transition: all var(--transition-fast);
          text-align: center;
          min-width: 0;
        }

        .checklist-tab-btn:hover {
          color: var(--text-primary);
        }

        .checklist-tab-btn.tab-active {
          color: var(--primary);
          border-bottom-color: var(--primary);
        }

        .checklist-items-scroll {
          overflow-y: auto;
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 0.65rem;
          padding-bottom: 1.5rem;
          padding-right: 0.25rem;
          width: 100%;
          box-sizing: border-box;
        }

        .checklist-item-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0.65rem 0.85rem;
          background-color: var(--bg-primary);
          border: 1px solid var(--border);
          border-radius: var(--radius-sm);
          transition: all var(--transition-fast);
          width: 100%;
          box-sizing: border-box;
          gap: 0.5rem;
        }

        .checklist-item-row:hover {
          border-color: var(--primary);
          background-color: var(--bg-secondary);
        }

        .item-row-completed {
          background-color: rgba(16, 185, 129, 0.01);
          border-color: rgba(16, 185, 129, 0.15);
        }

        .item-meta {
          display: flex;
          flex-direction: column;
          gap: 0.1rem;
          flex: 1;
          min-width: 0;
        }

        .item-code {
          font-size: 0.7rem;
          font-family: monospace;
          color: var(--text-muted);
          font-weight: 550;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .item-title {
          font-size: 0.825rem;
          font-weight: 700;
          color: var(--text-primary);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .item-loc {
          font-size: 0.725rem;
          color: var(--text-secondary);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .btn-quick-survey {
          padding: 0.35rem 0.6rem;
          font-size: 0.75rem;
          border-radius: var(--radius-sm);
          flex-shrink: 0;
        }

        .check-mark-completed {
          font-size: 0.725rem;
          padding: 0.25rem 0.5rem;
          flex-shrink: 0;
        }

        .empty-checklist-state {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 3rem 1.5rem;
          gap: 0.75rem;
          color: var(--text-muted);
          width: 100%;
          box-sizing: border-box;
        }

        .empty-checklist-state h4 {
          font-size: 0.9rem;
          font-weight: 750;
          color: var(--text-primary);
        }

        .empty-checklist-state p {
          font-size: 0.775rem;
          max-width: 240px;
        }

        .operator-card {
          padding: 1.25rem;
          margin-bottom: 1.5rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 2rem;
          flex-wrap: wrap;
          width: 100%;
          box-sizing: border-box;
        }

        .operator-survey-tip {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.775rem;
          color: var(--text-secondary);
          font-weight: 550;
          max-width: 320px;
        }

        .survey-layout-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
          align-items: start;
          width: 100%;
          box-sizing: border-box;
        }

        .scanner-column, .form-column {
          width: 100%;
          min-width: 0;
          box-sizing: border-box;
        }

        .scan-placeholder {
          height: 500px; /* Matching height */
          padding: 2rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 1rem;
          text-align: center;
          width: 100%;
          box-sizing: border-box;
          min-width: 0;
        }

        .scanned-code-pill {
          padding: 0.5rem 1.25rem;
          background-color: var(--success-light);
          border-radius: var(--radius-full);
          border: 1px solid var(--success);
          color: var(--success);
          font-weight: 600;
          max-width: 100%;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .pill-warning {
          background-color: var(--warning-light);
          border-color: var(--warning);
          color: var(--warning);
        }

        .success-bounce {
          animation: bounce 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }

        @keyframes bounce {
          0% { transform: scale(0.3); }
          50% { transform: scale(1.1); }
          100% { transform: scale(1); }
        }

        .survey-wait-card {
          padding: 5rem 2rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.25rem;
          text-align: center;
          width: 100%;
          box-sizing: border-box;
        }

        .pulse-scanning {
          animation: scan-pulsate 1.8s infinite alternate;
        }

        @keyframes scan-pulsate {
          0% { transform: scale(1); filter: drop-shadow(0 0 2px var(--text-muted)); }
          100% { transform: scale(1.15); filter: drop-shadow(0 0 10px var(--primary)); }
        }

        .survey-unregistered-card {
          padding: 3rem 2rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.25rem;
          text-align: center;
          width: 100%;
          box-sizing: border-box;
        }

        .warning-shake {
          animation: shake 0.5s infinite alternate;
        }

        @keyframes shake {
          0% { transform: rotate(-5deg); }
          100% { transform: rotate(5deg); }
        }

        .card-desc-warn {
          font-size: 0.85rem;
          color: var(--text-secondary);
          max-width: 380px;
          line-height: 1.5;
        }

        .warning-actions {
          display: flex;
          gap: 1rem;
          width: 100%;
          flex-wrap: wrap;
        }

        .warning-actions button {
          flex: 1;
          min-width: 120px;
        }

        .survey-form-panel {
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
          width: 100%;
          box-sizing: border-box;
          min-width: 0;
        }

        .survey-asset-brief {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          border-bottom: 1px solid var(--border);
          padding-bottom: 1rem;
          width: 100%;
          box-sizing: border-box;
        }

        .brief-details {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
          flex: 1;
          min-width: 0;
        }

        .brief-id {
          font-size: 0.725rem;
          font-family: monospace;
          color: var(--text-muted);
          font-weight: 550;
        }

        .brief-details h3 {
          font-size: 0.95rem;
          font-weight: 750;
          color: var(--text-primary);
          word-break: break-word;
        }

        .brief-details span {
          font-size: 0.75rem;
          color: var(--text-secondary);
        }

        .status-confirm-select {
          font-size: 1rem;
          font-weight: 600;
          color: var(--primary);
          border-color: var(--primary);
        }

        /* Attached image styles */
        .survey-upload-trigger {
          width: 100%;
        }

        .file-hidden-input {
          position: absolute !important;
          width: 1px !important;
          height: 1px !important;
          padding: 0 !important;
          margin: -1px !important;
          overflow: hidden !important;
          clip: rect(0, 0, 0, 0) !important;
          white-space: nowrap !important;
          border: 0 !important;
          opacity: 0 !important;
          pointer-events: none !important;
        }

        /* Upload Choice Cards (Camera vs Document) */
        .upload-choice-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.65rem;
          width: 100%;
          box-sizing: border-box;
        }

        .upload-choice-card {
          background: var(--bg-primary);
          border: 1.5px dashed var(--border);
          border-radius: var(--radius-md);
          padding: 1.15rem 0.65rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 0.65rem;
          cursor: pointer;
          transition: all var(--transition-fast);
          text-align: center;
          width: 100%;
          color: inherit;
          box-sizing: border-box;
        }

        .upload-choice-card:hover {
          border-color: var(--primary);
          background: rgba(59, 130, 246, 0.04);
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
        }

        .upload-choice-card:active {
          transform: translateY(0);
        }

        .upload-choice-icon-bubble {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: transform var(--transition-fast);
        }

        .camera-bubble {
          background: rgba(16, 185, 129, 0.12);
          color: #10b981;
          border: 1px solid rgba(16, 185, 129, 0.3);
        }

        .doc-bubble {
          background: rgba(59, 130, 246, 0.12);
          color: #3b82f6;
          border: 1px solid rgba(59, 130, 246, 0.3);
        }

        .upload-choice-card:hover .upload-choice-icon-bubble {
          transform: scale(1.08);
        }

        .upload-choice-info {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .upload-choice-main {
          font-size: 0.825rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .upload-choice-sub {
          font-size: 0.7rem;
          color: var(--text-muted);
        }

        /* Preview Image Card with actions */
        .preview-image-card {
          background: var(--bg-primary);
          border: 1px solid var(--border);
          border-radius: var(--radius-md);
          padding: 0.85rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.75rem;
          width: 100%;
          box-sizing: border-box;
        }

        .preview-image-box {
          position: relative;
          width: 100%;
          max-width: 260px;
          aspect-ratio: 4/3;
          border-radius: var(--radius-sm);
          overflow: hidden;
          border: 1px solid var(--border);
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.08);
        }

        .preview-image-box img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .preview-action-row {
          display: flex;
          flex-wrap: wrap;
          gap: 0.45rem;
          justify-content: center;
          width: 100%;
        }

        .btn-preview-action {
          background: var(--bg-secondary);
          border: 1px solid var(--border);
          color: var(--text-primary);
          padding: 0.35rem 0.65rem;
          border-radius: var(--radius-sm);
          font-size: 0.725rem;
          font-weight: 600;
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .btn-preview-action:hover {
          background: var(--bg-card);
          border-color: var(--primary);
        }

        .btn-preview-delete {
          color: #ef4444;
          border-color: rgba(239, 68, 68, 0.3);
          background: rgba(239, 68, 68, 0.08);
        }

        .btn-preview-delete:hover {
          background: rgba(239, 68, 68, 0.16);
          border-color: #ef4444;
        }

        /* Success screen card */
        .survey-success-card {
          padding: 3.5rem 2rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.25rem;
          text-align: center;
          width: 100%;
          box-sizing: border-box;
        }

        .success-check-badge {
          width: 72px;
          height: 72px;
          border-radius: 50%;
          background: linear-gradient(135deg, rgba(16, 185, 129, 0.12), rgba(16, 185, 129, 0.22));
          border: 2px solid rgba(16, 185, 129, 0.35);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 18px rgba(16, 185, 129, 0.18);
          animation: badgePulse 2s infinite ease-in-out;
        }

        @keyframes badgePulse {
          0% {
            box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.25);
          }
          70% {
            box-shadow: 0 0 0 10px rgba(16, 185, 129, 0);
          }
          100% {
            box-shadow: 0 0 0 0 rgba(16, 185, 129, 0);
          }
        }

        .survey-summary-success-pill {
          padding: 0.5rem 1rem;
          background-color: var(--bg-tertiary);
          border: 1px solid var(--border);
          border-radius: var(--radius-sm);
          display: flex;
          gap: 0.5rem;
          font-size: 0.85rem;
          margin-bottom: 0.5rem;
          max-width: 100%;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .survey-summary-success-pill span {
          color: var(--text-muted);
        }

        .survey-summary-success-pill code {
          font-weight: 600;
          color: var(--text-primary);
        }

        /* Rounds Manager & Active Dashboard */
        .rounds-manager-card {
          width: 100%;
          box-sizing: border-box;
        }

        .active-round-dashboard {
          display: flex;
          gap: 1.5rem;
          flex-wrap: wrap;
          width: 100%;
          box-sizing: border-box;
        }

        .active-round-main-col {
          flex: 1 1 300px;
          min-width: 0;
          box-sizing: border-box;
        }

        .active-round-status-box {
          flex: 0.8 1 240px;
          min-width: 0;
          box-sizing: border-box;
        }

        .active-round-dept-box {
          flex: 1.2 1 280px;
          min-width: 0;
          box-sizing: border-box;
        }

        @media (max-width: 768px) {
          .survey-setup-bar {
            padding: 1rem;
            gap: 0.75rem;
          }
          .survey-setup-bar .form-group {
            flex: 1 1 100% !important;
            min-width: 100% !important;
            width: 100% !important;
          }
          .checklist-progress-panel {
            padding: 1rem;
          }
          .survey-layout-grid {
            grid-template-columns: 1fr;
            gap: 1rem;
          }
          .scan-frame {
            height: 380px;
          }
          .scan-placeholder {
            height: auto;
            min-height: 260px;
            padding: 1.5rem 1rem;
          }
          .checklist-board-card {
            height: 440px;
            padding: 1rem;
          }
          .checklist-controls-row {
            flex-direction: column;
            gap: 0.45rem;
          }
          .checklist-search-box {
            width: 100% !important;
            flex: 1 1 100% !important;
          }
          .checklist-filter-group {
            width: 100% !important;
            flex: 1 1 100% !important;
          }
          .operator-card {
            flex-direction: column;
            align-items: stretch;
            gap: 1rem;
            padding: 1rem;
          }
          .operator-survey-tip {
            max-width: 100%;
          }
          .rounds-manager-card {
            padding: 1rem !important;
            margin-top: 1.25rem !important;
          }
          .rounds-manager-header {
            flex-direction: column;
            align-items: stretch !important;
            gap: 0.75rem !important;
          }
          .rounds-manager-header > div:last-child {
            width: 100%;
            display: flex;
            flex-wrap: wrap;
            justify-content: space-between;
          }
          .active-round-dashboard {
            flex-direction: column;
            gap: 1rem;
          }
          .active-round-main-col,
          .active-round-status-box,
          .active-round-dept-box {
            flex: 1 1 100% !important;
            min-width: 100% !important;
            width: 100% !important;
          }
          .survey-form-panel {
            padding: 1rem;
          }
          .survey-success-card {
            padding: 2rem 1rem;
          }
        }

        @media (max-width: 480px) {
          .progress-meta-info {
            flex-direction: column;
            align-items: flex-start;
            gap: 0.4rem;
          }
          .progress-percent-large {
            align-self: flex-end;
          }
          .checklist-filter-group {
            flex-direction: column;
            gap: 0.35rem;
          }
          .checklist-filter-item {
            width: 100%;
          }
        }

        /* GOVERNMENT A4 DOCUMENT PRINT STYLES */
        @media print {
          html, body {
            background: #ffffff !important;
            color: #000000 !important;
            height: auto !important;
            overflow: visible !important;
          }
          /* Hide surrounding app elements */
          .sidebar-container,
          .header-bar,
          .survey-setup-bar,
          .checklist-progress-panel,
          .survey-layout-grid,
          .rounds-manager-card,
          .print-actions-bar,
          .inapp-camera-modal-overlay {
            display: none !important;
          }
          .print-preview-overlay {
            position: static !important;
            background: transparent !important;
            padding: 0 !important;
            margin: 0 !important;
            width: 100% !important;
            height: auto !important;
            overflow: visible !important;
            display: block !important;
            z-index: auto !important;
          }
          .printable-a4-document {
            box-shadow: none !important;
            margin: 0 auto !important;
            padding: 1.5rem !important;
            border: none !important;
            width: 100% !important;
            max-width: 100% !important;
            background: #ffffff !important;
            color: #000000 !important;
          }
        }

        /* Auto-Draft Restored Banner */
        .survey-draft-restored-banner {
          background: rgba(59, 130, 246, 0.12);
          border: 1px solid rgba(59, 130, 246, 0.35);
          color: var(--text-primary);
          padding: 0.65rem 0.85rem;
          border-radius: var(--radius-md);
          font-size: 0.775rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.5rem;
          margin-bottom: 0.9rem;
        }

        .btn-dismiss-banner {
          background: transparent;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          font-size: 0.85rem;
          padding: 2px 6px;
          border-radius: 4px;
        }

        .btn-dismiss-banner:hover {
          color: var(--text-primary);
          background: rgba(255, 255, 255, 0.1);
        }

        .upload-choice-inapp {
          border-color: rgba(16, 185, 129, 0.45);
          background: rgba(16, 185, 129, 0.03);
        }

        .upload-choice-inapp:hover {
          border-color: #10b981;
          background: rgba(16, 185, 129, 0.08);
        }

        .inapp-bubble {
          background: rgba(16, 185, 129, 0.16) !important;
          color: #10b981 !important;
          border-color: rgba(16, 185, 129, 0.4) !important;
        }
      `}</style>

      {/* In-App Camera Modal for Crash-Proof Photo Capture */}
      <InAppCameraModal
        isOpen={isInAppCameraOpen}
        onClose={() => setIsInAppCameraOpen(false)}
        onCapture={(file) => {
          if (attachImagePreview && attachImagePreview.startsWith('blob:')) {
            URL.revokeObjectURL(attachImagePreview);
          }
          setAttachImageFile(file);
          const previewUrl = URL.createObjectURL(file);
          setAttachImagePreview(previewUrl);
        }}
        title={`ถ่ายภาพสภาพครุภัณฑ์ (${scannedAsset?.id || scannedId || ''})`}
        subtitle="ถ่ายผ่านหน้าเว็บโดยตรง ไม่สลับแอป ป้องกันปัญหาแอปหลุดหรือหน่วยความจำไม่พอ 100%"
      />

      {/* On-demand Photo Preview Lightbox Modal for Scanned Asset */}
      {viewingImageAsset && createPortal(
        <div 
          className="modal-backdrop" 
          onClick={() => setViewingImageAsset(null)} 
          style={{ zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          <div 
            className="modal-card glass-panel animate-fade-in" 
            onClick={(e) => e.stopPropagation()}
            style={{ maxWidth: '640px', width: '92vw', padding: '1.5rem', maxHeight: '90vh', overflowY: 'auto' }}
          >
            {/* Modal Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                  <span style={{ fontSize: '0.8rem', fontFamily: 'monospace', color: 'var(--text-muted)', fontWeight: 600 }}>
                    {viewingImageAsset.id}
                  </span>
                  <span className={`badge ${statusColors[viewingImageAsset.status] || 'badge-muted'}`} style={{ fontSize: '0.7rem' }}>
                    {viewingImageAsset.status}
                  </span>
                </div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>
                  {viewingImageAsset.name}
                </h3>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: '0.2rem 0 0 0' }}>
                  📍 {viewingImageAsset.location || '-'} &nbsp;•&nbsp; 🏢 {viewingImageAsset.department || '-'}
                </p>
              </div>
              <button 
                type="button" 
                className="btn btn-ghost btn-xs" 
                onClick={() => setViewingImageAsset(null)}
                style={{ padding: '0.35rem', borderRadius: '50%' }}
                title="ปิดหน้าต่าง"
              >
                <X size={18} />
              </button>
            </div>

            {/* Modal Content */}
            {isLoadingImage ? (
              <div style={{ minHeight: '260px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '0.75rem', color: 'var(--text-muted)' }}>
                <div style={{ width: '36px', height: '36px', border: '3px solid var(--border)', borderTopColor: 'var(--primary)', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
                <span style={{ fontSize: '0.875rem', fontWeight: 550 }}>กำลังโหลดรูปภาพครุภัณฑ์แบบ On-demand จากคลาวด์...</span>
              </div>
            ) : loadedImage ? (
              <div>
                <div style={{ 
                  borderRadius: '10px', 
                  overflow: 'hidden', 
                  border: '1px solid var(--border)', 
                  backgroundColor: 'rgba(0, 0, 0, 0.05)',
                  maxHeight: '60vh',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <img 
                    src={loadedImage} 
                    alt={viewingImageAsset.name} 
                    style={{ width: '100%', height: 'auto', maxHeight: '58vh', objectFit: 'contain' }}
                  />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.85rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <span style={{ fontSize: '0.775rem', color: 'var(--text-secondary)', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                    {imageSource === 'survey' ? '📷 รูปถ่ายจากการตรวจนับสภาพจริงล่าสุด' : '📦 รูปภาพประจำรายการครุภัณฑ์'}
                  </span>
                  <a 
                    href={loadedImage} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="btn btn-secondary btn-xs"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
                  >
                    <ExternalLink size={13} /> เปิดภาพขนาดเต็ม
                  </a>
                </div>
              </div>
            ) : (
              <div style={{ minHeight: '230px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '0.85rem', padding: '1.5rem', textAlign: 'center' }}>
                <div style={{ width: '56px', height: '56px', borderRadius: '50%', backgroundColor: 'var(--bg-tertiary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
                  <CameraOff size={28} />
                </div>
                <div>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-primary)', margin: '0 0 0.25rem 0' }}>
                    ยังไม่มีการแนบรูปภาพสำหรับครุภัณฑ์นี้
                  </h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', maxWidth: '380px', margin: '0 auto 0.5rem auto', lineHeight: 1.45 }}>
                    💡 <strong>หมายเหตุ:</strong> การสแกนบาร์โค้ดเป็นการอ่านรหัสตรวจนับพัสดุ หากต้องการบันทึกภาพสภาพจริง สามารถกดปุ่ม <strong>"ถ่ายภาพด่วน ⚡"</strong> หรือเลือกไฟล์ในแบบฟอร์มตรวจนับนี้ได้ทันที
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>,
        document.body
      )}
      {/* Department Map Lightbox / Viewer Modal (for inspecting room layouts during survey) */}
      {viewingDeptMap && (
        <DepartmentMapModal
          isOpen={Boolean(viewingDeptMap)}
          onClose={() => setViewingDeptMap(null)}
          department={departments?.find(d => d.id === viewingDeptMap.id) || viewingDeptMap}
          canManageMap={currentUser?.role === 'admin' || currentUser?.role === 'manager' || (currentUser?.role === 'head' && (viewingDeptMap.name || '').toLowerCase() === (currentUser?.department || '').toLowerCase())}
          onUpdateMap={onUpdateDeptMap}
          onSelectRoom={(room) => {
            setSelectedLocation(room);
            setCustomLocation('');
          }}
        />
      )}
    </div>
  );
};
