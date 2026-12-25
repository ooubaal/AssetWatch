import { initializeApp, deleteApp, getApps, FirebaseApp } from 'firebase/app';
import { getFirestore, Firestore } from 'firebase/firestore';
import { getStorage, FirebaseStorage } from 'firebase/storage';
import { getAuth, Auth } from 'firebase/auth';

export interface FirebaseConfig {
  apiKey: string;
  authDomain: string;
  projectId: string;
  storageBucket: string;
  messagingSenderId: string;
  appId: string;
}

let app: FirebaseApp | null = null;
let db: Firestore | null = null;
let storage: FirebaseStorage | null = null;
let auth: Auth | null = null;

// Get config from localStorage
export const getStoredFirebaseConfig = (): FirebaseConfig | null => {
  const stored = localStorage.getItem('assetwatch_firebase_config');
  if (!stored) return null;
  try {
    const config = JSON.parse(stored);
    if (config && config.apiKey && config.projectId) {
      return config;
    }
  } catch (e) {
    console.error('Error parsing stored Firebase config:', e);
  }
  return null;
};

// Save config to localStorage
export const saveFirebaseConfig = (config: FirebaseConfig): boolean => {
  try {
    localStorage.setItem('assetwatch_firebase_config', JSON.stringify(config));
    // Default to forcing Base64 Fast Mode when connecting to Firebase to avoid slow uploads
    localStorage.setItem('assetwatch_force_base64_images', 'true');
    // Test if we can initialize
    return initializeFirebase(config);
  } catch (e) {
    console.error('Error saving Firebase config:', e);
    return false;
  }
};

// Clear config from localStorage
export const clearFirebaseConfig = () => {
  localStorage.removeItem('assetwatch_firebase_config');
  localStorage.removeItem('assetwatch_force_base64_images');
  app = null;
  db = null;
  storage = null;
  auth = null;
};

// Initialize Firebase dynamically
export const initializeFirebase = (config: FirebaseConfig): boolean => {
  try {
    const existingApp = getApps().find(a => a.name === 'AssetWatchApp');
    if (existingApp) {
      const sameConfig =
        existingApp.options.apiKey === config.apiKey &&
        existingApp.options.projectId === config.projectId &&
        existingApp.options.appId === config.appId;
      if (sameConfig) {
        app = existingApp;
      } else {
        deleteApp(existingApp).catch(err => console.warn('Failed to delete previous Firebase app:', err));
        app = initializeApp(config, `AssetWatchApp_${Date.now()}`);
      }
    } else {
      app = initializeApp(config, 'AssetWatchApp');
    }

    db = getFirestore(app);
    storage = getStorage(app);
    auth = getAuth(app);
    return true;
  } catch (e) {
    console.error('Firebase initialization failed:', e);
    return false;
  }
};

// Auto initialize on load if config exists
const initialConfig = getStoredFirebaseConfig();
if (initialConfig) {
  // If config exists, make sure force_base64_images defaults to true if not set
  if (localStorage.getItem('assetwatch_force_base64_images') === null) {
    localStorage.setItem('assetwatch_force_base64_images', 'true');
  }
  initializeFirebase(initialConfig);
}

export const getFirebaseServices = () => {
  return {
    isConfigured: !!db,
    db,
    storage,
    auth,
    app
  };
};
