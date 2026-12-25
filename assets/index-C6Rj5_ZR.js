const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./Module1_Database-BSKXUbyw.js","./rolldown-runtime-BHe-jwch.js","./vendor-icons-C5Gk2-fg.js","./vendor-react-BteX7ufG.js","./Module2_ScanSurvey-D_ksmh8o.js","./DepartmentMapModal-CFqBSALl.js","./Module3_AddAsset-T3bCCKxY.js","./vendor-excel-DH20LHZs.js","./Module4_Dispose-KOGRCSES.js","./Module5_Transfer-BEp32Psj.js","./Module6_AuditTrail-BRyrzuyt.js","./Module7_Settings-BMweQbDg.js","./Module8_Departments-D_rPixBN.js","./Module9_AccessControl-BOGVoCQl.js","./Module10_Maintenance-B_h6ks6J.js","./Module11_QualityDocs-BeauZB1s.js","./Module12_SpareParts-C6Bdauay.js"])))=>i.map(i=>d[i]);
import{r as e}from"./rolldown-runtime-BHe-jwch.js";import{At as t,Bt as n,D as r,E as i,Et as a,F as o,H as s,K as c,M as l,N as u,P as d,R as f,S as p,Tt as m,U as h,X as g,Y as _,_ as v,a as ee,at as y,dt as b,ft as x,g as te,h as ne,ht as S,i as C,k as re,l as ie,m as w,mt as T,n as E,o as ae,p as oe,pt as se,r as ce,rt as le,s as ue,w as de,wt as fe,x as pe,xt as me,z as he}from"./vendor-icons-C5Gk2-fg.js";import{n as D,r as ge}from"./vendor-react-BteX7ufG.js";import{C as O,S as k,_ as _e,a as A,b as ve,c as ye,d as j,f as M,g as N,h as P,i as be,l as F,m as xe,n as Se,o as I,p as Ce,r as we,s as Te,t as L,u as R,v as z,x as Ee,y as B}from"./vendor-firebase-BXCY2e_4.js";import{a as De,c as Oe,i as ke,l as V,n as Ae,o as je,r as Me,s as Ne,t as Pe}from"./vendor-scanner-Bltl6Akg.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var H=e(n(),1),Fe=ge(),U=D(),Ie=({currentTab:e,setCurrentTab:t,theme:n,setTheme:i,isFirebaseConfigured:f,currentUser:p,onLogout:h,onRefreshDevice:_,isRefreshing:v=!1})=>{let[y,x]=H.useState(!1),S=[{id:`dashboard`,label:`แผงควบคุม (Dashboard)`,icon:s},{id:`module1`,label:`ฐานข้อมูลครุภัณฑ์`,icon:le},{id:`module2`,label:`แสกนตรวจนับครุภัณฑ์`,icon:r}];p?.role!==`manager`&&S.push({id:`module3`,label:`ลงทะเบียนใหม่`,icon:b}),p?.role===`admin`&&S.push({id:`module4`,label:`จำหน่ายครุภัณฑ์`,icon:ne}),p?.role!==`manager`&&S.push({id:`module5_transfer`,label:`โอนย้ายครุภัณฑ์`,icon:u}),S.push({id:`module10_pm`,label:`บำรุงรักษา (PM/CM)`,icon:m},{id:`module11_quality`,label:`เอกสารคุณภาพ`,icon:g},{id:`module12_spareparts`,label:`คลังอะไหล่`,icon:l},{id:`module6`,label:`ประวัติกิจกรรม (Audit)`,icon:c},{id:`module8`,label:`ตั้งค่าหน่วยงาน & ห้อง`,icon:a}),p?.role===`admin`&&S.push({id:`module9`,label:`สิทธิ์การเข้าถึง (RBAC)`,icon:he}),S.push({id:`module7`,label:`ตั้งค่า & คู่มือการใช้งาน`,icon:pe});let C=()=>{i(n===`light`?`dark`:`light`)};return(0,U.jsxs)(U.Fragment,{children:[(0,U.jsxs)(`header`,{className:`mobile-header`,children:[(0,U.jsxs)(`div`,{className:`logo-container`,children:[(0,U.jsx)(`div`,{className:`logo-icon-pulse`}),(0,U.jsx)(`span`,{className:`logo-text`,children:`AMIS`})]}),(0,U.jsxs)(`div`,{className:`mobile-header-actions`,children:[_&&(0,U.jsx)(`button`,{className:`theme-toggle-btn`,onClick:()=>_(),disabled:v,title:v?`กำลังซิงค์ข้อมูล...`:`รีเฟรชและซิงค์ข้อมูลเครื่องนี้`,"aria-label":`Refresh and sync device`,style:{color:`var(--primary)`,cursor:v?`not-allowed`:`pointer`,opacity:v?.7:1},children:(0,U.jsx)(de,{size:18,className:v?`animate-spin`:``})}),(0,U.jsx)(`button`,{className:`theme-toggle-btn`,onClick:C,"aria-label":`Toggle theme`,children:n===`light`?(0,U.jsx)(d,{size:20}):(0,U.jsx)(te,{size:20})}),(0,U.jsx)(`button`,{className:`menu-btn`,onClick:()=>x(!y),"aria-label":`Open menu`,children:y?(0,U.jsx)(ee,{size:24}):(0,U.jsx)(o,{size:24})})]})]}),(0,U.jsxs)(`aside`,{className:`sidebar-container ${y?`sidebar-open`:``}`,children:[(0,U.jsxs)(`div`,{className:`sidebar-logo`,children:[(0,U.jsx)(`div`,{className:`logo-symbol`,children:(0,U.jsx)(r,{size:24,color:`#ffffff`})}),(0,U.jsxs)(`div`,{children:[(0,U.jsx)(`h2`,{className:`logo-title`,children:`AMIS`}),(0,U.jsx)(`span`,{className:`logo-subtitle`,children:`ระบบจัดการครุภัณฑ์`})]})]}),(0,U.jsxs)(`div`,{className:`firebase-badge-container`,children:[(0,U.jsx)(`div`,{className:`firebase-status-dot ${f?`status-online`:`status-demo`}`}),(0,U.jsx)(`span`,{className:`firebase-status-text`,children:f?`เชื่อมต่อ Cloud`:`ทดสอบออฟไลน์ (Demo)`})]}),p&&(0,U.jsxs)(`div`,{className:`sidebar-user-profile glass-panel`,children:[(0,U.jsx)(`div`,{className:`user-profile-avatar`,style:{background:p.role===`admin`?`linear-gradient(135deg, #6366f1, #8b5cf6)`:p.role===`manager`?`linear-gradient(135deg, #8b5cf6, #ec4899)`:p.role===`head`?`linear-gradient(135deg, #f59e0b, #ef4444)`:`linear-gradient(135deg, #3b82f6, #06b6d4)`},children:p.name.slice(0,2).toUpperCase()}),(0,U.jsxs)(`div`,{className:`user-profile-info`,children:[(0,U.jsx)(`span`,{className:`profile-name`,children:p.name}),(0,U.jsxs)(`div`,{className:`profile-badges`,children:[(0,U.jsx)(`span`,{className:`profile-role-badge ${p.role===`admin`?`badge-admin`:p.role===`manager`?`badge-manager`:p.role===`head`?`badge-warning`:`badge-user`}`,children:p.role===`admin`?`👑 แอดมินสูงสุด`:p.role===`manager`?`💼 ผู้บริหาร`:p.role===`head`?`👔 หัวหน้าฝ่าย`:`🔧 ผู้ปฏิบัติงาน`}),p.department&&(0,U.jsx)(`span`,{className:`profile-dept-badge`,title:p.department,children:p.department.replace(`ฝ่าย`,``).replace(`กลุ่มงาน`,``).slice(0,10)})]})]})]}),(0,U.jsx)(`nav`,{className:`sidebar-nav`,children:(0,U.jsx)(`ul`,{children:S.map(n=>{let r=n.icon,i=e===n.id;return(0,U.jsx)(`li`,{children:(0,U.jsxs)(`button`,{className:`nav-link ${i?`nav-link-active`:``}`,onClick:()=>{t(n.id),x(!1)},children:[(0,U.jsx)(r,{size:20,className:`nav-icon ${i?`nav-icon-active`:``}`}),(0,U.jsx)(`span`,{className:`nav-label`,children:n.label})]})},n.id)})})}),(0,U.jsxs)(`div`,{className:`sidebar-footer`,children:[_&&(0,U.jsxs)(`button`,{className:`theme-switch`,onClick:()=>_(),disabled:v,style:{marginBottom:`0.4rem`,borderColor:`var(--primary)`,color:`var(--primary)`,cursor:v?`not-allowed`:`pointer`,opacity:v?.75:1},children:[(0,U.jsx)(de,{size:16,className:v?`animate-spin`:``}),(0,U.jsx)(`span`,{children:v?`กำลังซิงค์ข้อมูล (Loading)...`:`🔄 ซิงค์ข้อมูลเครื่องนี้`})]}),(0,U.jsx)(`button`,{className:`theme-switch`,onClick:C,children:n===`light`?(0,U.jsxs)(U.Fragment,{children:[(0,U.jsx)(d,{size:18}),(0,U.jsx)(`span`,{children:`โหมดกลางคืน (Dark)`})]}):(0,U.jsxs)(U.Fragment,{children:[(0,U.jsx)(te,{size:18}),(0,U.jsx)(`span`,{children:`โหมดกลางวัน (Light)`})]})}),p&&(0,U.jsx)(`button`,{className:`theme-switch btn-logout-footer`,onClick:h,style:{marginTop:`0.4rem`,borderColor:`rgba(239, 68, 68, 0.25)`,color:`var(--danger)`,background:`rgba(239, 68, 68, 0.03)`},children:`🚪 ออกจากระบบ (Logout)`}),(0,U.jsx)(`div`,{className:`footer-copyright`,children:`v1.7.0 © ooubaal / AMIS`})]})]}),y&&(0,U.jsx)(`div`,{className:`sidebar-overlay`,onClick:()=>x(!1)}),(0,U.jsxs)(`nav`,{className:`mobile-bottom-nav`,children:[(0,U.jsxs)(`button`,{className:`bottom-nav-item ${e===`dashboard`?`bottom-nav-active`:``}`,onClick:()=>t(`dashboard`),children:[(0,U.jsx)(s,{size:20}),(0,U.jsx)(`span`,{children:`แผงควบคุม`})]}),(0,U.jsxs)(`button`,{className:`bottom-nav-item ${e===`module1`?`bottom-nav-active`:``}`,onClick:()=>t(`module1`),children:[(0,U.jsx)(le,{size:20}),(0,U.jsx)(`span`,{children:`ครุภัณฑ์`})]}),(0,U.jsx)(`button`,{className:`bottom-nav-item scanner-fab`,onClick:()=>t(`module2`),children:(0,U.jsx)(`div`,{className:`fab-inner`,children:(0,U.jsx)(r,{size:24,color:`#ffffff`})})}),(0,U.jsxs)(`button`,{className:`bottom-nav-item ${e===`module5_repair`?`bottom-nav-active`:``}`,onClick:()=>t(`module5_repair`),children:[(0,U.jsx)(ae,{size:20}),(0,U.jsx)(`span`,{children:`งานซ่อม`})]}),(0,U.jsxs)(`button`,{className:`bottom-nav-item ${e===`module7`?`bottom-nav-active`:``}`,onClick:()=>t(`module7`),children:[(0,U.jsx)(pe,{size:20}),(0,U.jsx)(`span`,{children:`ตั้งค่า`})]})]}),(0,U.jsx)(`style`,{children:`
        /* Sidebar styles */
        .sidebar-container {
          width: 260px;
          height: 100vh;
          position: fixed;
          left: 0;
          top: 0;
          background-color: var(--bg-secondary);
          border-right: 1px solid var(--border);
          display: flex;
          flex-direction: column;
          z-index: 100;
          transition: transform var(--transition-normal);
        }

        .sidebar-logo {
          padding: 1.5rem;
          display: flex;
          align-items: center;
          gap: 0.85rem;
          border-bottom: 1px solid var(--border);
        }

        .logo-symbol {
          width: 42px;
          height: 42px;
          background: linear-gradient(135deg, var(--primary), var(--info));
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 10px rgba(59, 130, 246, 0.2);
        }

        .logo-title {
          font-size: 1.2rem;
          font-weight: 800;
          line-height: 1.1;
          background: linear-gradient(120deg, var(--primary), var(--info));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .logo-subtitle {
          font-size: 0.75rem;
          color: var(--text-muted);
          font-weight: 500;
        }

        .firebase-badge-container {
          margin: 1rem 1.25rem 0.5rem 1.25rem;
          padding: 0.5rem 0.75rem;
          background-color: var(--bg-primary);
          border-radius: var(--radius-sm);
          border: 1px solid var(--border);
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .firebase-status-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
        }

        .status-online {
          background-color: var(--success);
          box-shadow: 0 0 8px var(--success);
        }

        .status-demo {
          background-color: var(--warning);
          box-shadow: 0 0 8px var(--warning);
        }

        .firebase-status-text {
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--text-secondary);
        }

        .sidebar-nav {
          flex: 1;
          padding: 1.25rem;
          overflow-y: auto;
        }

        .sidebar-nav ul {
          list-style: none;
        }

        .sidebar-nav li {
          margin-bottom: 0.35rem;
        }

        .nav-link {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.75rem 1rem;
          border-radius: var(--radius-md);
          background: transparent;
          border: none;
          color: var(--text-secondary);
          font-family: var(--font-family);
          font-size: 0.925rem;
          font-weight: 500;
          text-align: left;
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .nav-link:hover {
          background-color: var(--bg-tertiary);
          color: var(--text-primary);
        }

        .nav-link-active {
          background-color: var(--primary-light);
          color: var(--primary);
          font-weight: 600;
        }

        .nav-icon {
          color: var(--text-muted);
          transition: color var(--transition-fast);
        }

        .nav-icon-active {
          color: var(--primary);
        }

        .sidebar-footer {
          padding: 1.25rem;
          border-top: 1px solid var(--border);
          background-color: var(--bg-secondary);
        }

        .theme-switch {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          padding: 0.65rem;
          border-radius: var(--radius-sm);
          background-color: var(--bg-primary);
          border: 1px solid var(--border);
          color: var(--text-secondary);
          font-family: var(--font-family);
          font-size: 0.85rem;
          font-weight: 600;
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .theme-switch:hover {
          background-color: var(--border);
          color: var(--text-primary);
        }

        .footer-copyright {
          font-size: 0.7rem;
          color: var(--text-muted);
          text-align: center;
          margin-top: 0.75rem;
          font-weight: 500;
        }

        /* Mobile top bar and bottom nav styles */
        .mobile-header {
          display: none;
          height: 60px;
          background-color: var(--bg-secondary);
          border-bottom: 1px solid var(--border);
          padding: 0 1.25rem;
          align-items: center;
          justify-content: space-between;
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 100;
        }

        .logo-container {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .logo-icon-pulse {
          width: 10px;
          height: 10px;
          background-color: var(--primary);
          border-radius: 50%;
          position: relative;
        }

        .logo-icon-pulse::after {
          content: '';
          position: absolute;
          width: 100%;
          height: 100%;
          border-radius: 50%;
          background-color: var(--primary);
          animation: pulse 2s infinite;
          left: 0;
          top: 0;
        }

        @keyframes pulse {
          0% { transform: scale(1); opacity: 0.5; }
          100% { transform: scale(2.5); opacity: 0; }
        }

        .logo-text {
          font-size: 1.15rem;
          font-weight: 800;
          color: var(--text-primary);
        }

        .mobile-header-actions {
          display: flex;
          gap: 0.75rem;
        }

        .theme-toggle-btn, .menu-btn {
          background: none;
          border: none;
          color: var(--text-primary);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0.25rem;
        }

        .mobile-bottom-nav {
          display: none;
          position: fixed;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 64px;
          background-color: var(--bg-secondary);
          border-top: 1px solid var(--border);
          z-index: 100;
          justify-content: space-around;
          align-items: center;
          padding: 0 0.5rem;
          box-shadow: 0 -4px 15px rgba(0, 0, 0, 0.05);
        }

        .bottom-nav-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          background: none;
          border: none;
          color: var(--text-muted);
          font-size: 0.7rem;
          font-family: var(--font-family);
          gap: 0.2rem;
          cursor: pointer;
          flex: 1;
        }

        .bottom-nav-active {
          color: var(--primary);
          font-weight: 600;
        }

        /* Scanner Floating Action Button */
        .scanner-fab {
          position: relative;
          top: -15px;
          z-index: 101;
        }

        .fab-inner {
          width: 54px;
          height: 54px;
          background: linear-gradient(135deg, var(--primary), var(--info));
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 15px rgba(59, 130, 246, 0.4);
          border: 4px solid var(--bg-secondary);
          transition: transform 0.2s;
        }

        .fab-inner:active {
          transform: scale(0.9);
        }

        @media (max-width: 768px) {
          .sidebar-container {
            transform: translateX(-100%);
          }
          
          .sidebar-open {
            transform: translateX(0);
          }

          .sidebar-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100vw;
            height: 100vh;
            background: rgba(0, 0, 0, 0.4);
            backdrop-filter: blur(4px);
            z-index: 99;
          }

          .mobile-header {
            display: flex;
          }

          .mobile-bottom-nav {
            display: flex;
          }
          
          body {
            padding-top: 60px; /* Offset for top bar */
          }
        }

        /* Profile Card premium CSS styling */
        .sidebar-user-profile {
          margin: 0.75rem 1.25rem 0.25rem 1.25rem;
          padding: 0.65rem;
          background-color: var(--bg-primary);
          border-radius: var(--radius-md);
          border: 1px solid var(--border);
          display: flex;
          align-items: center;
          gap: 0.65rem;
        }

        .user-profile-avatar {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #ffffff;
          font-weight: 700;
          font-size: 0.8rem;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
          flex-shrink: 0;
          font-family: monospace;
        }

        .user-profile-info {
          display: flex;
          flex-direction: column;
          gap: 0.15rem;
          overflow: hidden;
        }

        .profile-name {
          font-size: 0.8rem;
          font-weight: 700;
          color: var(--text-primary);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .profile-badges {
          display: flex;
          gap: 0.25rem;
          align-items: center;
        }

        .profile-role-badge {
          font-size: 0.58rem;
          font-weight: 650;
          padding: 0.02rem 0.3rem;
          border-radius: var(--radius-sm);
        }

        .badge-admin {
          background-color: rgba(99, 102, 241, 0.12);
          color: #6366f1;
        }

        .badge-manager {
          background-color: rgba(139, 92, 246, 0.12);
          color: #8b5cf6;
        }

        .badge-user {
          background-color: rgba(6, 182, 212, 0.12);
          color: var(--cyan);
        }

        .profile-dept-badge {
          font-size: 0.55rem;
          font-weight: 500;
          background-color: var(--bg-tertiary);
          border: 1px solid var(--border);
          color: var(--text-muted);
          padding: 0.02rem 0.25rem;
          border-radius: var(--radius-sm);
        }

        .btn-logout-footer:hover {
          background-color: rgba(239, 68, 68, 0.08) !important;
          border-color: var(--danger) !important;
        }
      `})]})},Le=null,Re=null,ze=null,Be=null,Ve=()=>{let e=localStorage.getItem(`assetwatch_firebase_config`);if(!e)return null;try{let t=JSON.parse(e);if(t&&t.apiKey&&t.projectId)return t}catch(e){console.error(`Error parsing stored Firebase config:`,e)}return null},He=e=>{try{return localStorage.setItem(`assetwatch_firebase_config`,JSON.stringify(e)),localStorage.setItem(`assetwatch_force_base64_images`,`true`),We(e)}catch(e){return console.error(`Error saving Firebase config:`,e),!1}},Ue=()=>{localStorage.removeItem(`assetwatch_firebase_config`),localStorage.removeItem(`assetwatch_force_base64_images`),Le=null,Re=null,ze=null,Be=null},We=e=>{try{let t=k().find(e=>e.name===`AssetWatchApp`);return t?t.options.apiKey===e.apiKey&&t.options.projectId===e.projectId&&t.options.appId===e.appId?Le=t:(Ee(t).catch(e=>console.warn(`Failed to delete previous Firebase app:`,e)),Le=O(e,`AssetWatchApp_${Date.now()}`)):Le=O(e,`AssetWatchApp`),Re=ve(Le),ze=Te(Le),Be=Se(Le),!0}catch(e){return console.error(`Firebase initialization failed:`,e),!1}},Ge=Ve();Ge&&(localStorage.getItem(`assetwatch_force_base64_images`)===null&&localStorage.setItem(`assetwatch_force_base64_images`,`true`),We(Ge));var Ke=()=>({isConfigured:!!Re,db:Re,storage:ze,auth:Be,app:Le}),qe=null,Je=async()=>{if(qe)try{await qe}catch{}try{document.querySelectorAll(`[id^="assetwatch-qr-reader"] video`).forEach(e=>{try{e.pause()}catch{}if(e.srcObject)try{e.srcObject.getTracks().forEach(e=>{try{e.stop()}catch{}}),e.srcObject=null}catch{}})}catch{}},Ye=null,Xe=()=>{try{let e=window.AudioContext||window.webkitAudioContext;return e?((!Ye||Ye.state===`closed`)&&(Ye=new e),Ye.state===`suspended`&&Ye.resume().catch(()=>{}),Ye):null}catch{return null}},Ze=(e=!0)=>{try{let t=Xe();if(!t)return;let n=t.createOscillator(),r=t.createGain();n.type=`sine`,e?(n.frequency.setValueAtTime(2050,t.currentTime),r.gain.setValueAtTime(.18,t.currentTime),r.gain.exponentialRampToValueAtTime(.001,t.currentTime+.08),n.connect(r),r.connect(t.destination),n.start(),n.stop(t.currentTime+.08)):(n.frequency.setValueAtTime(350,t.currentTime),r.gain.setValueAtTime(.2,t.currentTime),r.gain.exponentialRampToValueAtTime(.001,t.currentTime+.2),n.connect(r),r.connect(t.destination),n.start(),n.stop(t.currentTime+.2))}catch{}},Qe=({onScanSuccess:e,onScanFailure:t,onCloseCamera:n,isPaused:r=!1})=>{let[a,o]=(0,H.useState)(null),[s,c]=(0,H.useState)(!1),[l,u]=(0,H.useState)(``),[d,f]=(0,H.useState)(null),[p,m]=(0,H.useState)(!0),[g,ee]=(0,H.useState)(0),[y,b]=(0,H.useState)(1),[te,ne]=(0,H.useState)(!1),[S,re]=(0,H.useState)(!1),[,ie]=(0,H.useState)(!1),[w,T]=(0,H.useState)(null),[ae,le]=(0,H.useState)(!0),[de,pe]=(0,H.useState)(null),[me,he]=(0,H.useState)(!1),D=(0,H.useRef)(null),ge=(0,H.useRef)(null),O=(0,H.useRef)(null),k=(0,H.useRef)(0),_e=(0,H.useRef)(!1),A=(0,H.useRef)(!0),ve=(0,H.useRef)(r),ye=(0,H.useRef)(e),j=(0,H.useRef)(t),M=(0,H.useRef)(new Set),N=(0,H.useCallback)((e,t)=>{let n=setTimeout(()=>{M.current.delete(n),e()},t);return M.current.add(n),n},[]);(0,H.useEffect)(()=>{ve.current=r},[r]),(0,H.useEffect)(()=>{ye.current=e},[e]),(0,H.useEffect)(()=>{j.current=t},[t]),(0,H.useEffect)(()=>{let e=M.current;return()=>{e.forEach(e=>clearTimeout(e)),e.clear()}},[]);let P=(0,H.useRef)(`assetwatch-qr-reader-${Math.random().toString(36).slice(2,7)}`).current,be=(0,H.useCallback)((e,t)=>({width:Math.min(Math.floor(e*.84),480),height:Math.min(Math.floor(t*.48),240)}),[]),F=(0,H.useCallback)(e=>{if(!(ve.current||_e.current)){_e.current=!0,pe(e),Ze(!0);try{typeof navigator<`u`&&navigator.vibrate&&navigator.vibrate([45,30,45])}catch{}ye.current(e),N(()=>{A.current&&(_e.current=!1,pe(null))},1200)}},[N]),xe=(0,H.useCallback)(async(e,t)=>{try{let n=document.querySelector(`#${P} video`);if(!n||!n.srcObject)return;let r=n.srcObject.getVideoTracks()[0];if(!r)return;ge.current=r;let i=r.getCapabilities?r.getCapabilities():{};i.torch!==void 0&&ie(!0),i.zoom&&ne(!0);let a={};if(i.focusMode&&Array.isArray(i.focusMode)&&i.focusMode.includes(`continuous`)&&(a.focusMode=`continuous`),i.exposureMode&&Array.isArray(i.exposureMode)&&i.exposureMode.includes(`continuous`)&&(a.exposureMode=`continuous`),i.whiteBalanceMode&&Array.isArray(i.whiteBalanceMode)&&i.whiteBalanceMode.includes(`continuous`)&&(a.whiteBalanceMode=`continuous`),i.zoom){let t=i.zoom.min||1,n=i.zoom.max||5;a.zoom=Math.min(Math.max(e,t),n)}i.torch!==void 0&&(a.torch=t),Object.keys(a).length>0&&await r.applyConstraints({advanced:[a]})}catch(e){console.warn(`Hardware track constraints adjustment:`,e)}},[P]),Se=async e=>{b(e),await xe(e,S)},I=async()=>{let e=!S;re(e),await xe(y,e)},Ce=async e=>{let t=e.currentTarget.getBoundingClientRect();T({x:e.clientX-t.left,y:e.clientY-t.top}),N(()=>{A.current&&T(null)},1e3);try{if(ge.current){let e=ge.current,t=e.getCapabilities?e.getCapabilities():{};t.focusMode&&t.focusMode.includes(`continuous`)&&await e.applyConstraints({advanced:[{focusMode:`continuous`}]})}}catch(e){console.warn(`Tap-to-focus trigger:`,e)}},we=e=>{let t=e.videoWidth,n=e.videoHeight;if(!t||!n)return null;let r=e.closest(`.video-container`),i=r&&r.offsetWidth>0?r.offsetWidth:360,a=r&&r.offsetHeight>0?r.offsetHeight:360,o=Math.max(i/t,a/n),s=t*o,c=n*o,l=(s-i)/2,u=(c-a)/2,d=Math.min(i*.84,480),f=Math.min(a*.48,240),p=(i-d)/2,m=(a-f)/2,h=Math.max(0,Math.floor((p+l)/o)),g=Math.max(0,Math.floor((m+u)/o));return{cropX:h,cropY:g,cropW:Math.min(t-h,Math.floor(d/o)),cropH:Math.min(n-g,Math.floor(f/o))}},Te=(0,H.useCallback)(async e=>{let t=null,n=!1;if(typeof window<`u`&&`BarcodeDetector`in window)try{let e=window.BarcodeDetector,r=[`code_128`,`code_39`,`qr_code`,`ean_13`,`ean_8`];if(typeof e.getSupportedFormats==`function`){let t=await e.getSupportedFormats();r=r.filter(e=>t.includes(e)),n=t.includes(`code_128`)}r.length>0&&(t=new e({formats:r}))}catch{t=null}let r=new Map;r.set(je.POSSIBLE_FORMATS,[Ae.CODE_128,Ae.CODE_39,Ae.QR_CODE,Ae.EAN_13,Ae.EAN_8]),r.set(je.TRY_HARDER,!0);let i=new Pe;i.setHints(r);let a=document.createElement(`canvas`);a.width=720,a.height=360;let o=a.getContext(`2d`,{willReadFrequently:!0});he(!0);let s=!1,c=async r=>{if(A.current){if(!e||e.paused||e.ended||ve.current||_e.current){O.current=requestAnimationFrame(c);return}if(r-k.current>=75&&(k.current=r,!s&&e.readyState>=2)){s=!0;try{if(o){let r=we(e);if(r&&r.cropW>0&&r.cropH>0){if(o.drawImage(e,r.cropX,r.cropY,r.cropW,r.cropH,0,0,720,360),t&&n)try{let e=await t.detect(a);if(e&&e.length>0&&e[0].rawValue){F(e[0].rawValue),s=!1,O.current=requestAnimationFrame(c);return}}catch{}try{let e=new Ne(new ke(new Me(a))),t=i.decode(e);if(t&&t.getText()){F(t.getText()),s=!1,O.current=requestAnimationFrame(c);return}}catch{try{let e=new Ne(new De(new Me(a))),t=i.decode(e);if(t&&t.getText()){F(t.getText()),s=!1,O.current=requestAnimationFrame(c);return}}catch{}}if(t&&!n)try{let e=await t.detect(a);if(e&&e.length>0&&e[0].rawValue){F(e[0].rawValue),s=!1,O.current=requestAnimationFrame(c);return}}catch{}}}}catch{}finally{s=!1}}O.current=requestAnimationFrame(c)}};O.current=requestAnimationFrame(c)},[F]),L=(0,H.useCallback)(async()=>{O.current&&=(cancelAnimationFrame(O.current),null);let e=D.current;if(D.current=null,e)try{e.isScanning&&await e.stop(),await e.clear()}catch{}try{ge.current&&=(ge.current.stop(),null);let e=document.querySelector(`#${P} video`);e&&(e.pause(),e.srcObject&&=(e.srcObject.getTracks().forEach(e=>{try{e.stop()}catch{}}),null))}catch(e){console.warn(`Error releasing media tracks:`,e)}let t=document.getElementById(P);t&&(t.innerHTML=``)},[P]);return(0,H.useEffect)(()=>{A.current=!0;let e=!1,t=async(n=0)=>{if(!(e||!A.current)){if(m(!0),ee(n),qe)try{await qe}catch{}try{let t={facingMode:`environment`};try{let e=await Oe.getCameras();if(e&&e.length>0){let n=e.find(e=>e.label.toLowerCase().includes(`back`)||e.label.toLowerCase().includes(`environment`)||e.label.toLowerCase().includes(`rear`)||e.label.toLowerCase().includes(`0, facing back`)||e.label.toLowerCase().includes(`main`));n&&(t=n.id,f(n.id))}}catch{t={facingMode:`environment`}}if(e||!A.current)return;o(!0);let r=new Oe(P,{verbose:!1,formatsToSupport:[V.CODE_128,V.CODE_39,V.QR_CODE,V.EAN_13,V.EAN_8],experimentalFeatures:{useBarCodeDetectorIfSupported:!1}});D.current=r;let i=n===0?{facingMode:`environment`,width:{ideal:1920},height:{ideal:1080}}:n===1?{facingMode:`environment`,width:{ideal:1280},height:{ideal:720}}:{facingMode:`environment`};if(await r.start(t,{fps:12,qrbox:be,videoConstraints:i},e=>{F(e)},e=>{j.current&&j.current(e)}),e||!A.current){await L();return}m(!1),N(()=>{if(!A.current||e)return;xe(1,!1);let t=document.querySelector(`#${P} video`);t&&Te(t)},350)}catch(r){if(console.warn(`Camera startup error (attempt ${n+1}):`,r),n<3&&r?.name!==`NotAllowedError`&&(await new Promise(e=>setTimeout(e,400*(n+1))),!e&&A.current))return t(n+1);!e&&A.current&&(o(!1),c(!0),m(!1))}}},n=async()=>{if(document.visibilityState===`visible`&&A.current&&!s){let e=document.querySelector(`#${P} video`);if(e&&e.paused)try{await e.play()}catch{D.current&&!D.current.isScanning&&t(0)}}};if(document.addEventListener(`visibilitychange`,n),!s){let r=setTimeout(()=>{t(0)},150);return()=>{e=!0,A.current=!1,clearTimeout(r),document.removeEventListener(`visibilitychange`,n),qe=L().then(()=>new Promise(e=>setTimeout(e,150)))}}return()=>{e=!0,A.current=!1,document.removeEventListener(`visibilitychange`,n),qe=L()}},[s,xe,F,Te,L,P]),s?(0,U.jsxs)(`div`,{className:`scanner-fallback-container`,children:[(0,U.jsx)(h,{size:32,className:`fallback-icon`}),(0,U.jsx)(`h4`,{children:`โหมดป้อนรหัสด้วยตัวเอง`}),(0,U.jsx)(`p`,{className:`fallback-desc`,children:`กล้องไม่พร้อมใช้งานชั่วคราว หรืออุปกรณ์ไม่อนุญาตการเปิดกล้องผ่านเบราว์เซอร์ โปรดป้อนรหัสครุภัณฑ์เพื่อตรวจงาน`}),(0,U.jsxs)(`form`,{onSubmit:e=>{e.preventDefault(),l.trim()&&(F(l.trim()),u(``))},className:`manual-scan-form`,children:[(0,U.jsx)(`input`,{type:`text`,className:`form-input manual-scan-input`,placeholder:`เช่น 6901-001-0001`,value:l,onChange:e=>u(e.target.value),autoFocus:!0,required:!0}),(0,U.jsx)(`button`,{type:`submit`,className:`btn btn-primary manual-scan-btn`,children:`ค้นหาและตรวจงาน`})]}),(0,U.jsxs)(`button`,{type:`button`,className:`btn-retry-camera`,onClick:()=>{c(!1),o(null)},children:[(0,U.jsx)(fe,{size:14}),` 🔄 ลองเปิดกล้องอีกครั้ง`]})]}):(0,U.jsxs)(`div`,{className:`scanner-wrapper ${r?`scanner-is-paused`:``}`,children:[(0,U.jsxs)(`div`,{className:`scanner-header-bar`,children:[(0,U.jsx)(`div`,{className:`scanner-title-group`,children:r?(0,U.jsxs)(`span`,{style:{fontSize:`0.78rem`,color:`#fbbf24`,display:`flex`,alignItems:`center`,gap:`5px`},children:[(0,U.jsx)(x,{size:13}),` พักกล้องชั่วคราว (สแตนด์บาย)`]}):(0,U.jsxs)(U.Fragment,{children:[(0,U.jsx)(`div`,{className:`live-dot-pulse`}),(0,U.jsx)(`span`,{style:{fontSize:`0.78rem`},children:`กล้องสแกนพร้อมทำงาน`}),me&&(0,U.jsxs)(`span`,{className:`badge-ai-engine`,title:`ระบบใช้ Neural Engine ตรวจจับบาร์โค้ดระดับฮาร์ดแวร์ความเร็วสูง`,children:[(0,U.jsx)(v,{size:11}),` AI Hardware Mode`]})]})}),(0,U.jsxs)(`div`,{className:`scanner-controls`,children:[(0,U.jsx)(`button`,{type:`button`,className:`scanner-control-btn ${S?`active-torch`:``}`,onClick:I,title:S?`ปิดไฟฉาย`:`เปิดไฟฉายช่วยสแกนในที่มืด`,style:{background:S?`rgba(234, 179, 8, 0.35)`:`rgba(255, 255, 255, 0.1)`},children:S?(0,U.jsx)(ce,{size:15,color:`#eab308`}):(0,U.jsx)(C,{size:15,color:`#ffffff`})}),(0,U.jsx)(`button`,{type:`button`,className:`scanner-control-btn`,onClick:async()=>{if(D.current)try{let e=await Oe.getCameras();if(!A.current)return;if(e&&e.length>1){if(await L(),!A.current)return;let t=e[(e.findIndex(e=>e.id===d)+1)%e.length].id;f(t);let n=new Oe(P,{verbose:!1,formatsToSupport:[V.CODE_128,V.CODE_39,V.QR_CODE,V.EAN_13,V.EAN_8],experimentalFeatures:{useBarCodeDetectorIfSupported:!1}});if(D.current=n,await n.start(t,{fps:12,qrbox:be,videoConstraints:{width:{ideal:1920},height:{ideal:1080}}},e=>F(e),e=>{j.current&&j.current(e)}),!A.current){await L();return}N(()=>{if(!A.current)return;xe(y,S);let e=document.querySelector(`#${P} video`);e&&Te(e)},350)}}catch(e){console.error(`Error switching camera:`,e)}},title:`สลับกล้อง / เลนส์`,children:(0,U.jsx)(i,{size:15,color:`#ffffff`})}),(0,U.jsx)(`button`,{type:`button`,className:`scanner-control-btn`,onClick:()=>{L(),c(!0)},title:`ป้อนรหัสด้วยมือ`,children:(0,U.jsx)(h,{size:15,color:`#ffffff`})}),n&&(0,U.jsx)(`button`,{type:`button`,className:`scanner-control-btn btn-close-cam`,onClick:n,title:`ปิดกล้องสแกนเนอร์`,style:{background:`rgba(239, 68, 68, 0.2)`},children:(0,U.jsx)(ue,{size:15,color:`#ef4444`})})]})]}),(0,U.jsxs)(`div`,{className:`video-container`,onClick:Ce,children:[(0,U.jsx)(`div`,{id:P,className:`scanner-view`}),p&&(0,U.jsxs)(`div`,{className:`scanner-connecting-overlay`,children:[(0,U.jsx)(i,{size:24,className:`animate-spin text-primary`}),(0,U.jsx)(`span`,{children:g>0?`กำลังเชื่อมต่อกล้องใหม่... (ครั้งที่ ${g+1}/3)`:`กำลังเริ่มการทำงานกล้อง...`})]}),r&&(0,U.jsxs)(`div`,{className:`scanner-paused-overlay`,children:[(0,U.jsx)(x,{size:36,color:`#fbbf24`,style:{opacity:.8}}),(0,U.jsx)(`span`,{children:`สแตนด์บาย — ระบบพร้อมสแกนทันทีเมื่อกดชิ้นถัดไป`})]}),!r&&(0,U.jsxs)(`div`,{className:`scanner-overlay-aim`,children:[(0,U.jsx)(`div`,{className:`aim-corner top-left`}),(0,U.jsx)(`div`,{className:`aim-corner top-right`}),(0,U.jsx)(`div`,{className:`aim-corner bottom-left`}),(0,U.jsx)(`div`,{className:`aim-corner bottom-right`}),(0,U.jsx)(`div`,{className:`scan-laser-line`}),de&&(0,U.jsxs)(`div`,{className:`scan-locked-badge animate-fade-in`,children:[(0,U.jsx)(se,{size:18,color:`#10b981`}),(0,U.jsxs)(`span`,{children:[`ตรวจพบ: `,de]})]})]}),w&&(0,U.jsx)(`div`,{className:`focus-ring-pulse`,style:{left:w.x,top:w.y},children:(0,U.jsx)(_,{size:32,color:`#fbbf24`})}),!r&&te&&(0,U.jsxs)(`div`,{className:`zoom-selector-pill`,onClick:e=>e.stopPropagation(),children:[(0,U.jsxs)(`div`,{className:`zoom-label`,children:[(0,U.jsx)(E,{size:12}),` ซูม`]}),[1,1.5,2,2.5,3].map(e=>(0,U.jsxs)(`button`,{type:`button`,className:`zoom-opt-btn ${y===e?`active`:``}`,onClick:()=>Se(e),children:[e,`x`]},e))]})]}),ae&&!r&&(0,U.jsxs)(`div`,{className:`scanner-focus-tip`,children:[(0,U.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`0.45rem`,flex:1},children:[(0,U.jsx)(`span`,{style:{fontSize:`1rem`},children:`💡`}),(0,U.jsxs)(`span`,{children:[(0,U.jsx)(`strong`,{children:`คำแนะนำการสแกน:`}),` วางบาร์โค้ดให้อยู่ใน `,(0,U.jsx)(`strong`,{children:`กรอบสีฟ้าตรงกลาง`}),` เท่านั้น (ระบบจะตัดส่วนรอบนอกออกเพื่อป้องกันการสแกนผิดตัว) ระยะห่าง 15–20 ซม. หากเบลอแตะหน้าจอ 1 ครั้งเพื่อโฟกัส`]})]}),(0,U.jsx)(`button`,{type:`button`,onClick:()=>le(!1),style:{background:`none`,border:`none`,color:`rgba(255,255,255,0.6)`,cursor:`pointer`,fontSize:`0.75rem`,padding:`2px`},children:`✕`})]}),a===!1&&(0,U.jsxs)(`div`,{className:`scanner-permission-alert`,children:[(0,U.jsx)(oe,{size:18}),(0,U.jsx)(`span`,{children:`ไม่ได้รับอนุญาตให้เข้าถึงกล้อง โปรดตั้งค่าอนุญาตเบราว์เซอร์ของคุณ`})]}),(0,U.jsx)(`style`,{children:`
        .scanner-wrapper {
          width: 100%;
          background-color: #0b0f19;
          border-radius: var(--radius-md);
          overflow: hidden;
          position: relative;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.4);
        }

        .scanner-header-bar {
          background-color: rgba(17, 24, 39, 0.95);
          padding: 0.65rem 0.9rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        }

        .scanner-title-group {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.8rem;
          color: #ffffff;
          font-weight: 600;
          flex-wrap: wrap;
        }

        .badge-ai-engine {
          background: rgba(16, 185, 129, 0.2);
          color: #10b981;
          border: 1px solid rgba(16, 185, 129, 0.4);
          padding: 2px 6px;
          border-radius: 10px;
          font-size: 0.65rem;
          font-weight: 700;
          display: inline-flex;
          align-items: center;
          gap: 3px;
        }

        .live-dot-pulse {
          width: 6px;
          height: 6px;
          background-color: var(--danger);
          border-radius: 50%;
          animation: scanner-dot-pulse 1.2s infinite;
        }

        @keyframes scanner-dot-pulse {
          0% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.6); opacity: 0.4; }
          100% { transform: scale(1); opacity: 1; }
        }

        .scanner-controls {
          display: flex;
          gap: 0.4rem;
        }

        .scanner-control-btn {
          background: rgba(255, 255, 255, 0.1);
          border: none;
          width: 30px;
          height: 30px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: background-color var(--transition-fast);
        }

        .scanner-control-btn:hover {
          background: rgba(255, 255, 255, 0.25);
        }

        .video-container {
          position: relative;
          width: 100%;
          background-color: #000000;
          aspect-ratio: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: crosshair;
          overflow: hidden;
        }

        .scanner-connecting-overlay,
        .scanner-paused-overlay {
          position: absolute;
          inset: 0;
          background: rgba(11, 15, 25, 0.85);
          backdrop-filter: blur(4px);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
          z-index: 20;
          color: #ffffff;
          font-size: 0.8rem;
          font-weight: 600;
          text-align: center;
          padding: 1rem;
        }

        .scanner-view {
          width: 100% !important;
          height: 100% !important;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .scanner-view > div {
          width: 100% !important;
          height: 100% !important;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .scanner-view video {
          width: 100% !important;
          height: 100% !important;
          object-fit: cover !important;
          will-change: transform;
        }

        /* Target Reticle Styles */
        .scanner-overlay-aim {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 84%;
          height: 48%;
          max-width: 480px;
          max-height: 240px;
          border: 1.5px solid rgba(59, 130, 246, 0.65);
          border-radius: var(--radius-sm);
          pointer-events: none;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 10;
          box-shadow: 0 0 0 9999px rgba(0, 0, 0, 0.52);
        }

        #qr-shaded-region {
          display: none !important;
        }

        .aim-corner {
          position: absolute;
          width: 24px;
          height: 24px;
          border-color: #3b82f6;
          border-style: solid;
          pointer-events: none;
        }

        .top-left { top: -2px; left: -2px; border-width: 4px 0 0 4px; border-top-left-radius: 6px; }
        .top-right { top: -2px; right: -2px; border-width: 4px 4px 0 0; border-top-right-radius: 6px; }
        .bottom-left { bottom: -2px; left: -2px; border-width: 0 0 4px 4px; border-bottom-left-radius: 6px; }
        .bottom-right { bottom: -2px; right: -2px; border-width: 0 4px 4px 0; border-bottom-right-radius: 6px; }

        .scan-laser-line {
          position: absolute;
          width: 96%;
          height: 3px;
          background: linear-gradient(90deg, transparent, #38bdf8, transparent);
          box-shadow: 0 0 12px #38bdf8;
          animation: scan-laser 1.8s ease-in-out infinite;
        }

        @keyframes scan-laser {
          0% { top: 8%; }
          50% { top: 90%; }
          100% { top: 8%; }
        }

        .scan-locked-badge {
          background: rgba(16, 185, 129, 0.9);
          color: #ffffff;
          padding: 0.35rem 0.75rem;
          border-radius: 20px;
          font-size: 0.75rem;
          font-weight: 700;
          display: flex;
          align-items: center;
          gap: 0.35rem;
          box-shadow: 0 4px 12px rgba(0,0,0,0.4);
          backdrop-filter: blur(4px);
        }

        /* Tap to Focus Ring */
        .focus-ring-pulse {
          position: absolute;
          transform: translate(-50%, -50%);
          pointer-events: none;
          z-index: 15;
          animation: focus-ring-anim 0.8s ease-out forwards;
        }

        @keyframes focus-ring-anim {
          0% { transform: translate(-50%, -50%) scale(1.6); opacity: 0; }
          40% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
          80% { transform: translate(-50%, -50%) scale(0.95); opacity: 0.9; }
          100% { transform: translate(-50%, -50%) scale(1); opacity: 0; }
        }

        /* Zoom Selector Pill Overlaid */
        .zoom-selector-pill {
          position: absolute;
          bottom: 12px;
          left: 50%;
          transform: translateX(-50%);
          background: rgba(15, 23, 42, 0.88);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.18);
          border-radius: 22px;
          padding: 3px 6px;
          display: flex;
          align-items: center;
          gap: 4px;
          z-index: 12;
          box-shadow: 0 4px 14px rgba(0,0,0,0.45);
        }

        .zoom-label {
          font-size: 0.68rem;
          color: rgba(255, 255, 255, 0.75);
          display: flex;
          align-items: center;
          gap: 3px;
          padding: 0 4px;
          font-weight: 600;
        }

        .zoom-opt-btn {
          background: transparent;
          border: none;
          color: #ffffff;
          font-size: 0.725rem;
          font-weight: 700;
          padding: 3px 8px;
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.15s ease;
        }

        .zoom-opt-btn.active {
          background: #3b82f6;
          color: #ffffff;
          box-shadow: 0 2px 8px rgba(59, 130, 246, 0.6);
        }

        .zoom-opt-btn:hover:not(.active) {
          background: rgba(255, 255, 255, 0.18);
        }

        /* Focus Tip Banner */
        .scanner-focus-tip {
          background: rgba(15, 23, 42, 0.95);
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          padding: 0.55rem 0.85rem;
          font-size: 0.75rem;
          line-height: 1.45;
          color: #e2e8f0;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.5rem;
        }

        .scanner-focus-tip strong {
          color: #fbbf24;
        }

        .scanner-permission-alert {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          padding: 0.75rem;
          background-color: rgba(239, 68, 68, 0.95);
          color: #ffffff;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.775rem;
          font-weight: 600;
          justify-content: center;
          z-index: 12;
        }

        /* Fallback Styles */
        .scanner-fallback-container {
          padding: 2.5rem 1.5rem;
          background-color: var(--bg-secondary);
          border: 1px solid var(--border);
          border-radius: var(--radius-md);
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          box-shadow: var(--glass-shadow);
        }

        .fallback-icon {
          color: var(--text-muted);
          margin-bottom: 1rem;
        }

        .fallback-desc {
          font-size: 0.85rem;
          color: var(--text-secondary);
          margin: 0.25rem 0 1.5rem 0;
          max-width: 320px;
          line-height: 1.5;
        }

        .manual-scan-form {
          width: 100%;
          max-width: 340px;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          margin-bottom: 1.5rem;
        }

        .manual-scan-input {
          text-align: center;
          font-size: 1.15rem;
          font-weight: 700;
          letter-spacing: 0.05em;
          text-transform: uppercase;
        }

        .manual-scan-btn {
          width: 100%;
        }

        .btn-retry-camera {
          background: none;
          border: none;
          color: var(--primary);
          font-size: 0.8rem;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 0.35rem;
          text-decoration: underline;
        }
      `})]})},$e=({onSetupComplete:e})=>{let[t,n]=(0,H.useState)(`welcome`),[i,a]=(0,H.useState)(``),[o,s]=(0,H.useState)(null),[c,l]=(0,H.useState)(!1);return(0,U.jsxs)(`div`,{className:`wizard-backdrop`,children:[(0,U.jsxs)(`div`,{className:`wizard-card glass-panel animate-fade-in`,children:[t===`welcome`&&(0,U.jsxs)(`div`,{className:`wizard-content`,children:[(0,U.jsx)(`div`,{className:`wizard-hero-icon`,children:(0,U.jsx)(v,{size:40,className:`glow-icon`})}),(0,U.jsx)(`h1`,{className:`wizard-title`,children:`ยินดีต้อนรับสู่ระบบจัดการครุภัณฑ์ AMIS`}),(0,U.jsx)(`p`,{className:`wizard-desc`,children:`ระบบสแกนตรวจนับและจัดการครุภัณฑ์ผ่านเว็บแอปพลิเคชัน ช่วยอำนวยความสะดวกให้ฝ่ายพัสดุตรวจนับครุภัณฑ์ผ่านมือถือได้พร้อมกันหลายคน`}),(0,U.jsxs)(`div`,{className:`wizard-choices`,children:[(0,U.jsxs)(`button`,{className:`choice-card`,onClick:()=>n(`firebase`),children:[(0,U.jsx)(`div`,{className:`choice-icon primary-gradient`,children:(0,U.jsx)(y,{size:24,color:`#ffffff`})}),(0,U.jsxs)(`div`,{className:`choice-text`,children:[(0,U.jsx)(`h3`,{children:`เชื่อมต่อ Firebase Cloud Database`}),(0,U.jsx)(`p`,{children:`เก็บข้อมูลออนไลน์ร่วมกันแบบเรียลไทม์ เหมาะสำหรับการใช้งานจริงแบบกลุ่ม`})]})]}),(0,U.jsxs)(`button`,{className:`choice-card`,onClick:()=>n(`qr`),children:[(0,U.jsx)(`div`,{className:`choice-icon success-gradient`,children:(0,U.jsx)(r,{size:24,color:`#ffffff`})}),(0,U.jsxs)(`div`,{className:`choice-text`,children:[(0,U.jsx)(`h3`,{children:`สแกนเข้าร่วมฐานข้อมูลด้วย QR Code`}),(0,U.jsx)(`p`,{children:`สำหรับโทรศัพท์มือถือของทีมงาน สแกน QR Code จากหน้าจอแอดมินเพื่อเชื่อมต่อทันที`})]})]}),(0,U.jsxs)(`button`,{className:`choice-card choice-demo`,onClick:()=>{e()},children:[(0,U.jsx)(`div`,{className:`choice-icon warning-gradient`,children:(0,U.jsx)(le,{size:24,color:`#ffffff`})}),(0,U.jsxs)(`div`,{className:`choice-text`,children:[(0,U.jsx)(`h3`,{children:`ทดลองใช้งานออฟไลน์ (Demo Mode)`}),(0,U.jsx)(`p`,{children:`เล่นได้ทันทีแบบไม่มีค่าใช้จ่าย ข้อมูลจะบันทึกชั่วคราวในบราวเซอร์นี้เท่านั้น`})]})]})]}),(0,U.jsx)(`div`,{className:`wizard-footer-note`,children:`พัฒนาเพื่อติดตั้งและโฮสต์ผ่าน GitHub Pages ได้อย่างปลอดภัย 100%`})]}),t===`firebase`&&(0,U.jsxs)(`div`,{className:`wizard-content`,children:[(0,U.jsx)(`h2`,{className:`wizard-title`,children:`ตั้งค่าการเชื่อมต่อ Firebase`}),(0,U.jsx)(`p`,{className:`wizard-desc`,children:`วางข้อมูลการตั้งค่า **Firebase SDK Configuration** เพื่อเปิดใช้งานฐานข้อมูลแบบออนไลน์ร่วมกัน`}),(0,U.jsxs)(`form`,{onSubmit:t=>{t.preventDefault(),s(null),l(!0);try{let t=i.trim();if(t.includes(`const firebaseConfig =`)){let e=t.match(/const firebaseConfig = ({[\s\S]+?});/);e&&e[1]&&(t=e[1])}let n=(e=>Function(`return ${e};`)())(t);n&&n.apiKey&&n.projectId?He({apiKey:n.apiKey,authDomain:n.authDomain||`${n.projectId}.firebaseapp.com`,projectId:n.projectId,storageBucket:n.storageBucket||`${n.projectId}.appspot.com`,messagingSenderId:n.messagingSenderId||``,appId:n.appId||``})?e():s(`การตั้งค่าล้มเหลว โปรดตรวจสอบสิทธิ์การอ่านเขียนของ Firebase Credentials`):s(`รูปแบบข้อมูลไม่ถูกต้อง โปรดตรวจสอบว่ามีช่อง "apiKey" และ "projectId"`)}catch(e){console.error(e),s(`ไม่สามารถอ่านข้อมูล Config ได้: ${e.message||`โปรดตรวจสอบความถูกต้องของวงเล็บปีกกาและเครื่องหมายจุลภาค`}`)}finally{l(!1)}},className:`wizard-form`,children:[(0,U.jsxs)(`div`,{className:`form-group`,children:[(0,U.jsx)(`label`,{className:`form-label`,children:`Firebase Config Snippet (JS หรือ JSON)`}),(0,U.jsx)(`textarea`,{className:`form-textarea config-textarea`,placeholder:`{
  apiKey: "AIzaSy...",
  authDomain: "...",
  projectId: "assetwatch-...",
  storageBucket: "...",
  messagingSenderId: "...",
  appId: "..."
}`,value:i,onChange:e=>a(e.target.value),required:!0})]}),o&&(0,U.jsxs)(`div`,{className:`alert alert-danger animate-fade-in`,children:[(0,U.jsx)(S,{size:20}),(0,U.jsx)(`span`,{children:o})]}),(0,U.jsxs)(`div`,{className:`wizard-helper-box`,children:[(0,U.jsx)(`h4`,{children:`💡 วิธีเปิดใช้งาน Firebase ของตัวเอง:`}),(0,U.jsxs)(`ol`,{children:[(0,U.jsxs)(`li`,{children:[`สร้างโปรเจกต์ใหม่ใน `,(0,U.jsx)(`a`,{href:`https://console.firebase.google.com/`,target:`_blank`,rel:`noreferrer`,children:`Firebase Console`})]}),(0,U.jsxs)(`li`,{children:[`สร้าง `,(0,U.jsx)(`strong`,{children:`Web App`}),` ในโปรเจกต์ของคุณ`]}),(0,U.jsxs)(`li`,{children:[`คัดลอกส่วน `,(0,U.jsx)(`code`,{children:`firebaseConfig`}),` มาวางลงในกล่องด้านบน`]}),(0,U.jsxs)(`li`,{children:[`เปิดบริการ `,(0,U.jsx)(`strong`,{children:`Cloud Firestore`}),` และ `,(0,U.jsx)(`strong`,{children:`Cloud Storage`}),` ในคอนโซล`]})]})]}),(0,U.jsxs)(`div`,{className:`form-actions`,children:[(0,U.jsx)(`button`,{type:`button`,className:`btn btn-secondary`,onClick:()=>n(`welcome`),children:`ย้อนกลับ`}),(0,U.jsx)(`button`,{type:`submit`,className:`btn btn-primary`,disabled:c,children:c?`กำลังเชื่อมต่อ...`:`บันทึกและเชื่อมต่อ Cloud`})]})]})]}),t===`qr`&&(0,U.jsxs)(`div`,{className:`wizard-content`,children:[(0,U.jsx)(`h2`,{className:`wizard-title`,children:`สแกนเชื่อมต่อ`}),(0,U.jsxs)(`p`,{className:`wizard-desc`,children:[`อนุญาตให้ใช้กล้องมือถือแล้วสแกน `,(0,U.jsx)(`strong`,{children:`QR Code การตั้งค่าคลาวด์`}),` จากหน้าจอคอมพิวเตอร์ของหัวหน้างาน`]}),(0,U.jsx)(`div`,{className:`qr-scanner-box`,children:(0,U.jsx)(Qe,{onScanSuccess:t=>{s(null);try{let n=JSON.parse(t);n&&n.apiKey&&n.projectId?He(n)?e():s(`การเชื่อมต่อผ่าน QR Code ล้มเหลว โปรดสแกน QR Code ที่ถูกต้อง`):s(`QR Code นี้ไม่ใช่การตั้งค่าของ AMIS`)}catch{s(`ไม่สามารถถอดรหัส QR Code ได้ โปรดสแกนการแชร์ข้อมูลจากหน้าตั้งค่าของเครื่องอื่น`)}}})}),o&&(0,U.jsxs)(`div`,{className:`alert alert-danger animate-fade-in`,style:{marginTop:`1rem`},children:[(0,U.jsx)(S,{size:20}),(0,U.jsx)(`span`,{children:o})]}),(0,U.jsx)(`div`,{className:`form-actions`,style:{marginTop:`1.5rem`},children:(0,U.jsx)(`button`,{type:`button`,className:`btn btn-secondary`,onClick:()=>n(`welcome`),children:`ย้อนกลับ`})})]})]}),(0,U.jsx)(`style`,{children:`
        .wizard-backdrop {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background: radial-gradient(circle at top right, rgba(59,130,246,0.1), transparent 40%),
                      radial-gradient(circle at bottom left, rgba(6,182,212,0.1), transparent 40%),
                      var(--bg-primary);
          z-index: 1000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1.5rem;
          overflow-y: auto;
        }

        .wizard-card {
          width: 100%;
          max-width: 600px;
          padding: 2.5rem;
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.1);
        }

        .wizard-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
        }

        .wizard-hero-icon {
          width: 80px;
          height: 80px;
          border-radius: var(--radius-lg);
          background: linear-gradient(135deg, var(--primary-light), var(--info-light));
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1.5rem;
          box-shadow: 0 10px 25px rgba(59, 130, 246, 0.1);
          border: 1px solid var(--border);
        }

        .glow-icon {
          color: var(--primary);
          animation: logo-glow 3s infinite alternate;
        }

        @keyframes logo-glow {
          0% { transform: scale(1); filter: drop-shadow(0 0 2px var(--primary)); }
          100% { transform: scale(1.15); filter: drop-shadow(0 0 12px var(--info)); }
        }

        .wizard-title {
          font-size: 1.75rem;
          font-weight: 800;
          margin-bottom: 0.75rem;
        }

        .wizard-desc {
          font-size: 0.95rem;
          color: var(--text-secondary);
          margin-bottom: 2rem;
          max-width: 480px;
          line-height: 1.6;
        }

        .wizard-choices {
          width: 100%;
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .choice-card {
          width: 100%;
          padding: 1rem 1.25rem;
          border-radius: var(--radius-md);
          background-color: var(--bg-secondary);
          border: 1.5px solid var(--border);
          display: flex;
          align-items: center;
          gap: 1.25rem;
          cursor: pointer;
          text-align: left;
          transition: all var(--transition-fast);
        }

        .choice-card:hover {
          border-color: var(--primary);
          transform: translateY(-2px);
          box-shadow: 0 4px 15px rgba(59, 130, 246, 0.05);
        }

        .choice-demo:hover {
          border-color: var(--warning);
          box-shadow: 0 4px 15px rgba(245, 158, 11, 0.05);
        }

        .choice-icon {
          width: 48px;
          height: 48px;
          border-radius: var(--radius-sm);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .primary-gradient { background: linear-gradient(135deg, var(--primary), #2563eb); }
        .success-gradient { background: linear-gradient(135deg, var(--success), #059669); }
        .warning-gradient { background: linear-gradient(135deg, var(--warning), #d97706); }

        .choice-text h3 {
          font-size: 1rem;
          font-weight: 700;
          margin-bottom: 0.15rem;
        }

        .choice-text p {
          font-size: 0.825rem;
          color: var(--text-muted);
          line-height: 1.4;
        }

        .wizard-footer-note {
          font-size: 0.775rem;
          color: var(--text-muted);
          margin-top: 1rem;
        }

        .wizard-form {
          width: 100%;
          text-align: left;
        }

        .config-textarea {
          font-family: monospace;
          font-size: 0.85rem;
          min-height: 180px;
          background-color: var(--bg-primary);
        }

        .alert {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 1rem;
          border-radius: var(--radius-md);
          font-size: 0.9rem;
          font-weight: 550;
          margin-bottom: 1.5rem;
        }

        .alert-danger {
          background-color: var(--danger-light);
          color: var(--danger);
          border: 1px solid var(--danger);
        }

        .wizard-helper-box {
          background-color: var(--bg-tertiary);
          border: 1px solid var(--border);
          border-radius: var(--radius-md);
          padding: 1.25rem;
          margin-bottom: 1.5rem;
          font-size: 0.85rem;
        }

        .wizard-helper-box h4 {
          font-size: 0.9rem;
          font-weight: 700;
          margin-bottom: 0.5rem;
        }

        .wizard-helper-box ol {
          padding-left: 1.25rem;
          color: var(--text-secondary);
          line-height: 1.6;
        }

        .wizard-helper-box a {
          color: var(--primary);
          text-decoration: underline;
        }

        .form-actions {
          display: flex;
          justify-content: flex-end;
          gap: 1rem;
          width: 100%;
        }

        .qr-scanner-box {
          width: 100%;
          max-width: 380px;
          border-radius: var(--radius-md);
          overflow: hidden;
          border: 2px solid var(--border);
          background-color: #000000;
        }

        @media (max-width: 576px) {
          .wizard-card {
            padding: 1.5rem;
          }
          .wizard-title {
            font-size: 1.4rem;
          }
          .choice-card {
            gap: 0.75rem;
            padding: 0.75rem;
          }
          .choice-icon {
            width: 40px;
            height: 40px;
          }
        }
      `})]})},et=({assets:e,repairs:t,surveys:n,setCurrentTab:i,currentUser:a})=>{let o=a?.role===`admin`||a?.role===`manager`,s=a?.department,c=(0,H.useMemo)(()=>{let t=new Map;for(let n of e)t.set(n.id,n);return t},[e]),l=e=>`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`,{totalAssets:u,activeRepairs:d,surveysToday:f,totalSurveyed:p,surveyPercent:m,statusCounts:h,recentRepairs:g}=(0,H.useMemo)(()=>{let r=o?e:e.filter(e=>e.department===s),i=o?t:t.filter(e=>c.get(e.assetId)?.department===s),a=o?n:n.filter(e=>c.get(e.assetId)?.department===s),u=r.length,d=i.filter(e=>e.status!==`completed`).length,f=l(new Date),p=0,m=new Set;for(let e of a){m.add(e.assetId);try{l(new Date(e.timestamp))===f&&p++}catch{}}let h=m.size,g=u>0?Math.round(h/u*100):0,_={};for(let e of r)_[e.status]=(_[e.status]||0)+1;let v=i.slice(0,3);return{totalAssets:u,activeRepairs:d,surveysToday:p,totalSurveyed:h,surveyPercent:g,statusCounts:_,recentRepairs:v}},[o,s,e,t,n,c]),_={ใช้งานได้:`success`,ชำรุด:`danger`,รอจำหน่าย:`warning`,ขอป้ายรหัสใหม่:`info`,รอโอน:`primary`,อื่นๆ:`muted`};return(0,U.jsxs)(`div`,{className:`dashboard-wrapper animate-fade-in`,children:[(0,U.jsxs)(`div`,{className:`dashboard-header`,children:[(0,U.jsxs)(`div`,{children:[(0,U.jsx)(`h1`,{children:`แผงควบคุมหลัก (Dashboard)`}),(0,U.jsx)(`p`,{className:`subtitle`,children:o?`ภาพรวมสถิติมูลค่าและการสำรวจครุภัณฑ์ขององค์กรในปัจจุบัน`:`ข้อมูลเฉพาะฝ่าย: ${s||`ไม่ระบุ`}`})]}),(0,U.jsx)(`div`,{className:`dashboard-header-actions`,children:(0,U.jsxs)(`button`,{className:`btn btn-primary btn-sm`,onClick:()=>i(`module3`),children:[(0,U.jsx)(re,{size:16}),` เพิ่มครุภัณฑ์ใหม่`]})})]}),(0,U.jsxs)(`div`,{className:`stats-grid`,children:[(0,U.jsxs)(`div`,{className:`stat-card glass-panel`,children:[(0,U.jsx)(`div`,{className:`stat-icon-wrapper bg-blue-light`,children:(0,U.jsx)(le,{size:24,className:`text-blue`})}),(0,U.jsxs)(`div`,{className:`stat-info`,children:[(0,U.jsx)(`span`,{className:`stat-label`,children:`ครุภัณฑ์ในระบบทั้งหมด`}),(0,U.jsxs)(`h3`,{className:`stat-value`,children:[u,` `,(0,U.jsx)(`span`,{className:`stat-unit`,children:`รายการ`})]})]})]}),(0,U.jsxs)(`div`,{className:`stat-card glass-panel`,children:[(0,U.jsx)(`div`,{className:`stat-icon-wrapper bg-red-light`,children:(0,U.jsx)(ae,{size:24,className:`text-red`})}),(0,U.jsxs)(`div`,{className:`stat-info`,children:[(0,U.jsx)(`span`,{className:`stat-label`,children:`อยู่ระหว่างการส่งซ่อม`}),(0,U.jsxs)(`h3`,{className:`stat-value`,children:[d,` `,(0,U.jsx)(`span`,{className:`stat-unit`,children:`รายการ`})]})]})]}),(0,U.jsxs)(`div`,{className:`stat-card glass-panel`,children:[(0,U.jsx)(`div`,{className:`stat-icon-wrapper bg-emerald-light`,children:(0,U.jsx)(r,{size:24,className:`text-emerald`})}),(0,U.jsxs)(`div`,{className:`stat-info`,children:[(0,U.jsx)(`span`,{className:`stat-label`,children:`แสกนสำรวจพบแล้ววันนี้`}),(0,U.jsxs)(`h3`,{className:`stat-value`,children:[f,` `,(0,U.jsx)(`span`,{className:`stat-unit`,children:`ครั้ง`})]})]})]}),(0,U.jsxs)(`div`,{className:`stat-card glass-panel`,children:[(0,U.jsx)(`div`,{className:`stat-icon-wrapper bg-cyan-light`,children:(0,U.jsx)(w,{size:24,className:`text-cyan`})}),(0,U.jsxs)(`div`,{className:`stat-info`,children:[(0,U.jsx)(`span`,{className:`stat-label`,children:`ความคืบหน้าการสำรวจปีนี้`}),(0,U.jsxs)(`h3`,{className:`stat-value`,children:[m,`% `,(0,U.jsxs)(`span`,{className:`stat-unit`,children:[`(`,p,`/`,u,`)`]})]})]})]})]}),(0,U.jsxs)(`div`,{className:`dashboard-content-grid`,children:[(0,U.jsxs)(`div`,{className:`grid-card glass-panel col-span-7`,children:[(0,U.jsxs)(`div`,{className:`card-header`,children:[(0,U.jsx)(`h3`,{children:`สัดส่วนสถานะครุภัณฑ์ปัจจุบัน`}),(0,U.jsx)(`span`,{className:`card-header-sub`,children:`สถิติแบ่งตามประเภทความพร้อมการใช้งาน`})]}),(0,U.jsx)(`div`,{className:`status-bars-container`,children:Object.keys(_).map(e=>{let t=h[e]||0,n=u>0?Math.round(t/u*100):0,r=_[e];return(0,U.jsxs)(`div`,{className:`status-bar-row`,children:[(0,U.jsxs)(`div`,{className:`status-bar-label-group`,children:[(0,U.jsxs)(`span`,{className:`status-bar-name`,children:[(0,U.jsx)(`span`,{className:`status-dot dot-${r}`}),e]}),(0,U.jsxs)(`span`,{className:`status-bar-values`,children:[(0,U.jsx)(`strong`,{children:t}),` รายการ (`,n,`%)`]})]}),(0,U.jsx)(`div`,{className:`progress-bar-bg`,children:(0,U.jsx)(`div`,{className:`progress-bar-fill fill-${r}`,style:{width:`${n}%`}})})]},e)})}),(0,U.jsxs)(`div`,{className:`survey-progress-box`,children:[(0,U.jsxs)(`div`,{className:`survey-progress-text`,children:[(0,U.jsx)(`h4`,{children:`🎯 การสำรวจครุภัณฑ์พร้อมกันแบบกลุ่ม (Multi-user Survey)`}),(0,U.jsx)(`p`,{children:`ระบบอนุญาตให้เปิดเว็บโปรแกรมผ่านโทรศัพท์มือถือหลายเครื่องพร้อมกันเพื่อสแกนบาร์โค้ดตรวจนับได้แบบเรียลไทม์`})]}),(0,U.jsxs)(`button`,{className:`btn btn-secondary`,onClick:()=>i(`module2`),children:[(0,U.jsx)(r,{size:16}),` เริ่มแสกนสำรวจพัสดุ`]})]})]}),(0,U.jsxs)(`div`,{className:`grid-card glass-panel col-span-5`,children:[(0,U.jsxs)(`div`,{className:`card-header`,children:[(0,U.jsx)(`h3`,{children:`ประวัติการแจ้งซ่อมล่าสุด`}),(0,U.jsx)(`span`,{className:`card-header-sub`,children:`เคสซ่อมแซมที่ต้องการการติดตาม`})]}),(0,U.jsx)(`div`,{className:`recent-repairs-list`,children:g.length===0?(0,U.jsxs)(`div`,{className:`empty-repairs-state`,children:[(0,U.jsx)(T,{size:32,color:`var(--success)`}),(0,U.jsx)(`p`,{children:`ไม่มีรายการแจ้งซ่อมค้างในขณะนี้`})]}):g.map(e=>(0,U.jsxs)(`div`,{className:`mini-repair-card`,children:[(0,U.jsxs)(`div`,{className:`mini-repair-meta`,children:[(0,U.jsx)(`span`,{className:`badge ${e.status===`open`?`badge-danger`:e.status===`sent`?`badge-warning`:`badge-success`}`,children:e.status===`open`?`แจ้งซ่อมใหม่`:e.status===`sent`?`ส่งร้านซ่อมแล้ว`:`ซ่อมเสร็จแล้ว`}),(0,U.jsx)(`span`,{className:`mini-repair-date`,children:e.dateOpened})]}),(0,U.jsx)(`h4`,{className:`mini-repair-title`,children:e.assetName}),(0,U.jsx)(`p`,{className:`mini-repair-desc`,children:e.symptom})]},e.id))}),(0,U.jsx)(`button`,{className:`btn btn-secondary w-full`,style:{marginTop:`1.25rem`},onClick:()=>i(`module5_repair`),children:`ดูรายการส่งซ่อมทั้งหมด`})]})]}),(0,U.jsx)(`style`,{children:`
        .dashboard-wrapper {
          display: flex;
          flex-direction: column;
          gap: 1.75rem;
        }

        .dashboard-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .dashboard-header h1 {
          font-size: 1.6rem;
          font-weight: 800;
        }

        .dashboard-header .subtitle {
          font-size: 0.9rem;
          color: var(--text-secondary);
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.25rem;
        }

        .stat-card {
          padding: 1.25rem;
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .stat-icon-wrapper {
          width: 52px;
          height: 52px;
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        /* Color classes */
        .bg-blue-light { background-color: var(--primary-light); }
        .text-blue { color: var(--primary); }
        
        .bg-red-light { background-color: var(--danger-light); }
        .text-red { color: var(--danger); }
        
        .bg-emerald-light { background-color: var(--success-light); }
        .text-emerald { color: var(--success); }
        
        .bg-cyan-light { background-color: var(--info-light); }
        .text-cyan { color: var(--info); }

        .stat-info {
          display: flex;
          flex-direction: column;
        }

        .stat-label {
          font-size: 0.775rem;
          color: var(--text-secondary);
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.02em;
        }

        .stat-value {
          font-size: 1.35rem;
          font-weight: 800;
          line-height: 1.2;
        }

        .stat-unit {
          font-size: 0.85rem;
          color: var(--text-muted);
          font-weight: 500;
        }

        .dashboard-content-grid {
          display: grid;
          grid-template-columns: repeat(12, 1fr);
          gap: 1.5rem;
        }

        .col-span-7 { grid-column: span 7; }
        .col-span-5 { grid-column: span 5; }

        .grid-card {
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
        }

        .card-header {
          margin-bottom: 1.5rem;
          border-bottom: 1px solid var(--border);
          padding-bottom: 0.75rem;
        }

        .card-header h3 {
          font-size: 1.1rem;
          font-weight: 750;
        }

        .card-header-sub {
          font-size: 0.775rem;
          color: var(--text-muted);
        }

        /* Status Bars */
        .status-bars-container {
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
          flex: 1;
        }

        .status-bar-row {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .status-bar-label-group {
          display: flex;
          justify-content: space-between;
          font-size: 0.85rem;
          color: var(--text-secondary);
        }

        .status-bar-name {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-weight: 550;
        }

        .status-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
        }

        .dot-success { background-color: var(--success); }
        .dot-danger { background-color: var(--danger); }
        .dot-warning { background-color: var(--warning); }
        .dot-info { background-color: var(--info); }
        .dot-primary { background-color: var(--primary); }
        .dot-muted { background-color: var(--text-muted); }

        .progress-bar-bg {
          width: 100%;
          height: 8px;
          background-color: var(--bg-tertiary);
          border-radius: var(--radius-full);
          overflow: hidden;
        }

        .progress-bar-fill {
          height: 100%;
          border-radius: var(--radius-full);
          transition: width 0.8s ease-out;
        }

        .fill-success { background-color: var(--success); }
        .fill-danger { background-color: var(--danger); }
        .fill-warning { background-color: var(--warning); }
        .fill-info { background-color: var(--info); }
        .fill-primary { background-color: var(--primary); }
        .fill-muted { background-color: var(--text-muted); }

        .survey-progress-box {
          margin-top: 1.5rem;
          padding: 1rem 1.25rem;
          background-color: var(--primary-light);
          border: 1px solid rgba(59, 130, 246, 0.15);
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1.5rem;
        }

        .survey-progress-text h4 {
          font-size: 0.9rem;
          font-weight: 700;
          color: var(--primary);
        }

        .survey-progress-text p {
          font-size: 0.775rem;
          color: var(--text-secondary);
          margin-top: 0.15rem;
          line-height: 1.4;
        }

        /* Recent repairs list */
        .recent-repairs-list {
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
          flex: 1;
        }

        .empty-repairs-state {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 3rem 1.5rem;
          gap: 0.75rem;
          color: var(--text-muted);
          font-size: 0.85rem;
        }

        .mini-repair-card {
          padding: 0.85rem 1rem;
          background-color: var(--bg-tertiary);
          border: 1px solid var(--border);
          border-radius: var(--radius-md);
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .mini-repair-meta {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .mini-repair-date {
          font-size: 0.7rem;
          color: var(--text-muted);
          font-weight: 500;
        }

        .mini-repair-title {
          font-size: 0.9rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .mini-repair-desc {
          font-size: 0.775rem;
          color: var(--text-secondary);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .w-full {
          width: 100%;
        }

        @media (max-width: 992px) {
          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .dashboard-content-grid {
            grid-template-columns: 1fr;
          }
          .col-span-7, .col-span-5 {
            grid-column: span 12;
          }
        }

        @media (max-width: 576px) {
          .stats-grid {
            grid-template-columns: 1fr;
          }
          .dashboard-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 1rem;
          }
          .dashboard-header-actions {
            width: 100%;
          }
          .dashboard-header-actions button {
            width: 100%;
          }
          .survey-progress-box {
            flex-direction: column;
            align-items: stretch;
            gap: 0.75rem;
          }
          .survey-progress-box button {
            width: 100%;
          }
        }
      `})]})},tt=class extends H.Component{state={hasError:!1,error:null};static getDerivedStateFromError(e){return{hasError:!0,error:e}}componentDidCatch(e,t){console.error(`Uncaught error in component:`,e,t)}handleReset=()=>{this.setState({hasError:!1,error:null}),window.location.reload()};render(){return this.state.hasError?(0,U.jsxs)(`div`,{style:{padding:`2.5rem 1.5rem`,maxWidth:`560px`,margin:`2rem auto`,background:`var(--bg-secondary, #1e293b)`,border:`1px solid var(--border, rgba(255,255,255,0.1))`,borderRadius:`12px`,textAlign:`center`,boxShadow:`0 10px 25px rgba(0,0,0,0.3)`,color:`var(--text-primary, #ffffff)`},children:[(0,U.jsx)(`div`,{style:{display:`inline-flex`,padding:`0.75rem`,background:`rgba(239, 68, 68, 0.15)`,borderRadius:`50%`,marginBottom:`1rem`,color:`#ef4444`},children:(0,U.jsx)(oe,{size:36})}),(0,U.jsx)(`h3`,{style:{fontSize:`1.25rem`,fontWeight:800,margin:`0 0 0.5rem 0`},children:this.props.fallbackTitle||`เกิดข้อผิดพลาดในการแสดงผล`}),(0,U.jsx)(`p`,{style:{fontSize:`0.85rem`,color:`var(--text-secondary, #94a3b8)`,margin:`0 0 1.5rem 0`,lineHeight:1.5},children:this.state.error?.message||`ระบบพบปัญหาชั่วคราวในการประมวลผลข้อมูลหน้านี้`}),(0,U.jsxs)(`div`,{style:{display:`flex`,justifyContent:`center`,gap:`0.75rem`},children:[(0,U.jsx)(`button`,{type:`button`,className:`btn btn-primary`,onClick:()=>this.setState({hasError:!1,error:null}),style:{display:`inline-flex`,alignItems:`center`,gap:`0.4rem`,padding:`0.5rem 1.25rem`},children:`ลองใหม่อีกครั้ง`}),(0,U.jsxs)(`button`,{type:`button`,className:`btn btn-secondary`,onClick:this.handleReset,style:{display:`inline-flex`,alignItems:`center`,gap:`0.4rem`,padding:`0.5rem 1.25rem`},children:[(0,U.jsx)(i,{size:15}),` รีโหลดหน้าเว็บ`]})]})]}):this.props.children}},nt=({options:e,value:t,onChange:n,placeholder:r=`พิมพ์เพื่อค้นหาหรือเลือก...`,searchPlaceholder:i,disabled:a=!1,label:o,icon:s,required:c=!1,compact:l=!1,clearable:u=!1,allowCustom:d=!0,containerStyle:f,triggerStyle:m,className:h=``,dropdownWidth:g,autoFocusSearch:_=!0})=>{let[v,y]=(0,H.useState)(!1),[b,x]=(0,H.useState)(``),[te,ne]=(0,H.useState)(0),S=(0,H.useRef)(null),C=(0,H.useRef)(null),ie=(0,H.useRef)(null),w=(0,H.useMemo)(()=>e.map(e=>typeof e==`string`?{value:e,label:e}:e),[e]),T=(0,H.useMemo)(()=>w.find(e=>e.value===t)||(t&&t.trim()?{value:t,label:t}:null),[w,t]),E=(0,H.useMemo)(()=>{let e=b.toLowerCase().trim();return e?w.filter(t=>t.label.toLowerCase().includes(e)||t.value.toLowerCase().includes(e)||t.sublabel&&t.sublabel.toLowerCase().includes(e)||t.badge&&t.badge.toLowerCase().includes(e)):w},[w,b]),ae=(0,H.useMemo)(()=>{let e=b.toLowerCase().trim();return e?w.some(t=>t.value.toLowerCase()===e||t.label.toLowerCase()===e):!0},[w,b]);(0,H.useEffect)(()=>{let e=e=>{S.current&&!S.current.contains(e.target)&&y(!1)};return document.addEventListener(`mousedown`,e),()=>document.removeEventListener(`mousedown`,e)},[]),(0,H.useEffect)(()=>{v?(ne(0),_&&setTimeout(()=>{C.current?.focus()},50)):(x(``),ne(0))},[v,_]),(0,H.useEffect)(()=>{ne(0)},[b]);let oe=Math.min(Math.max(0,te),Math.max(0,E.length-1));(0,H.useEffect)(()=>{if(v&&ie.current&&ie.current.children[oe]){let e=ie.current.children[oe];e&&typeof e.scrollIntoView==`function`&&e.scrollIntoView({block:`nearest`})}},[oe,v]);let se=e=>{n(e),y(!1)},ce=e=>{e.stopPropagation(),n(``)},le=e=>{e.key===`ArrowDown`?(e.preventDefault(),ne(e=>E.length>0?(e+1)%E.length:0)):e.key===`ArrowUp`?(e.preventDefault(),ne(e=>E.length>0?(e-1+E.length)%E.length:0)):e.key===`Enter`?(e.preventDefault(),E.length>0&&oe<E.length?se(E[oe].value):d&&b.trim()&&se(b.trim())):(e.key===`Escape`||e.key===`Tab`)&&y(!1)};return(0,U.jsxs)(`div`,{className:`searchable-select-container ${l?``:`form-group`} ${h}`,style:{position:`relative`,marginBottom:l?0:void 0,...f},ref:S,children:[o&&(0,U.jsxs)(`label`,{className:`form-label`,style:{display:`block`,marginBottom:`0.35rem`},children:[o,` `,c&&(0,U.jsx)(`span`,{style:{color:`var(--danger)`},children:`*`})]}),(0,U.jsxs)(`div`,{tabIndex:a?-1:0,onClick:()=>!a&&y(!v),onKeyDown:e=>{!a&&(e.key===`Enter`||e.key===` `||e.key===`ArrowDown`)&&(e.preventDefault(),y(!0))},className:`form-input`,style:{display:`flex`,justifyContent:`space-between`,alignItems:`center`,cursor:a?`not-allowed`:`pointer`,background:a?`var(--bg-tertiary)`:`var(--bg-secondary)`,borderColor:v?`var(--primary)`:`var(--border)`,boxShadow:v?`0 0 0 4px rgba(79, 70, 229, 0.12)`:void 0,opacity:a?.65:1,padding:l?`0.35rem 0.65rem`:`0.65rem 0.85rem`,height:l?`36px`:void 0,borderRadius:`var(--radius-md)`,userSelect:`none`,fontSize:l?`0.825rem`:void 0,outline:`none`,...m},children:[(0,U.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`0.45rem`,overflow:`hidden`,flex:1,minWidth:0},children:[s&&(0,U.jsx)(`span`,{style:{display:`flex`,alignItems:`center`,flexShrink:0},children:s}),(0,U.jsxs)(`div`,{style:{color:T&&T.value!==``?`var(--text-primary)`:`var(--text-muted)`,fontWeight:T&&T.value!==``?600:400,textOverflow:`ellipsis`,overflow:`hidden`,whiteSpace:`nowrap`,display:`flex`,alignItems:`center`,gap:`0.4rem`,minWidth:0,flex:1},children:[(0,U.jsx)(`span`,{style:{overflow:`hidden`,textOverflow:`ellipsis`,whiteSpace:`nowrap`},children:T&&T.value!==``?T.label:r}),T&&T.value!==``&&T.sublabel&&(0,U.jsxs)(`span`,{style:{fontSize:`0.78rem`,color:`var(--text-muted)`,fontWeight:400,overflow:`hidden`,textOverflow:`ellipsis`,whiteSpace:`nowrap`,flexShrink:1},children:[`— `,T.sublabel]})]})]}),(0,U.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`0.25rem`,flexShrink:0,marginLeft:`0.35rem`},children:[u&&t&&!a&&(0,U.jsx)(`span`,{onClick:ce,title:`ล้างค่าที่เลือก`,style:{display:`flex`,alignItems:`center`,justifyContent:`center`,padding:`0.15rem`,borderRadius:`50%`,color:`var(--text-muted)`,cursor:`pointer`},onMouseEnter:e=>{e.currentTarget.style.color=`var(--danger)`},onMouseLeave:e=>{e.currentTarget.style.color=`var(--text-muted)`},children:(0,U.jsx)(ee,{size:13})}),(0,U.jsx)(me,{size:14,color:`var(--text-muted)`,style:{transition:`transform 0.2s`,transform:v?`rotate(180deg)`:`none`}})]})]}),v&&(0,U.jsxs)(`div`,{className:`glass-panel`,style:{position:`absolute`,top:`100%`,left:0,right:g?void 0:0,width:g||`100%`,minWidth:`220px`,marginTop:`0.35rem`,maxHeight:`280px`,overflowY:`auto`,zIndex:1e3,padding:`0.4rem`,borderRadius:`var(--radius-md)`,border:`1px solid var(--border)`,boxShadow:`var(--shadow-lg)`,background:`var(--bg-secondary)`},children:[(0,U.jsxs)(`div`,{style:{position:`relative`,marginBottom:`0.4rem`},children:[(0,U.jsx)(p,{size:13,color:`var(--text-muted)`,style:{position:`absolute`,left:`0.6rem`,top:`50%`,transform:`translateY(-50%)`}}),(0,U.jsx)(`input`,{ref:C,type:`text`,className:`form-input`,style:{width:`100%`,padding:`0.35rem 1.6rem 0.35rem 1.7rem`,fontSize:`0.8rem`,borderRadius:`var(--radius-sm)`,height:`32px`},placeholder:i||(d?`พิมพ์เพื่อค้นหา หรือพิมพ์ชื่อใหม่...`:`พิมพ์เพื่อค้นหา...`),value:b,onChange:e=>x(e.target.value),onKeyDown:le,onClick:e=>e.stopPropagation()}),b&&(0,U.jsx)(`span`,{onClick:e=>{e.stopPropagation(),x(``),C.current?.focus()},title:`ล้างข้อความค้นหา`,style:{position:`absolute`,right:`0.55rem`,top:`50%`,transform:`translateY(-50%)`,cursor:`pointer`,color:`var(--text-muted)`,display:`flex`,alignItems:`center`,padding:`2px`},children:(0,U.jsx)(ee,{size:12})})]}),d&&b.trim()&&!ae&&(0,U.jsxs)(`div`,{onClick:()=>se(b.trim()),style:{padding:`0.45rem 0.65rem`,fontSize:`0.8rem`,borderRadius:`var(--radius-sm)`,cursor:`pointer`,background:`rgba(59, 130, 246, 0.12)`,color:`var(--primary)`,fontWeight:700,display:`flex`,alignItems:`center`,gap:`0.35rem`,border:`1px dashed var(--primary)`,marginBottom:`0.35rem`,transition:`all 0.15s ease`},onMouseEnter:e=>{e.currentTarget.style.background=`rgba(59, 130, 246, 0.2)`},onMouseLeave:e=>{e.currentTarget.style.background=`rgba(59, 130, 246, 0.12)`},children:[(0,U.jsx)(re,{size:14}),(0,U.jsxs)(`span`,{children:[`ใช้ค่าที่พิมพ์: "`,(0,U.jsx)(`strong`,{children:b.trim()}),`"`]})]}),(0,U.jsx)(`div`,{ref:ie,style:{display:`flex`,flexDirection:`column`,gap:`0.15rem`},children:E.length===0&&(!d||!b.trim())?(0,U.jsx)(`div`,{style:{fontSize:`0.8rem`,color:`var(--text-muted)`,textAlign:`center`,padding:`0.85rem`},children:`❌ ไม่พบตัวเลือกที่ตรงกัน`}):E.map((e,n)=>{let r=e.value===t,i=n===oe;return(0,U.jsxs)(`div`,{onClick:()=>se(e.value),onMouseEnter:()=>ne(n),style:{padding:e.sublabel?`0.45rem 0.65rem`:`0.4rem 0.65rem`,fontSize:`0.8rem`,borderRadius:`var(--radius-sm)`,cursor:`pointer`,background:r?`rgba(59, 130, 246, 0.15)`:i?`var(--bg-tertiary)`:`transparent`,color:r?`var(--primary)`:`var(--text-secondary)`,fontWeight:r?700:500,transition:`all 0.1s ease`,display:`flex`,alignItems:`center`,justifyContent:`space-between`,gap:`0.5rem`},children:[(0,U.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`0.1rem`,overflow:`hidden`,flex:1,minWidth:0},children:[(0,U.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`0.35rem`,overflow:`hidden`},children:[(0,U.jsx)(`span`,{style:{textOverflow:`ellipsis`,overflow:`hidden`,whiteSpace:`nowrap`,fontWeight:r?700:600,color:r?`var(--primary)`:`var(--text-primary)`},children:e.label}),e.badge&&(0,U.jsx)(`span`,{style:{fontSize:`0.68rem`,padding:`0.1rem 0.35rem`,borderRadius:`var(--radius-sm)`,background:`rgba(239, 68, 68, 0.15)`,color:`var(--danger)`,fontWeight:600,flexShrink:0},children:e.badge})]}),e.sublabel&&(0,U.jsx)(`span`,{style:{fontSize:`0.72rem`,color:`var(--text-muted)`,textOverflow:`ellipsis`,overflow:`hidden`,whiteSpace:`nowrap`},children:e.sublabel})]}),r&&(0,U.jsx)(`span`,{style:{fontSize:`0.8rem`,color:`var(--primary)`,flexShrink:0,fontWeight:700},children:`✓`})]},e.value)})})]})]})},rt=[{id:`6901-001-0001`,name:`คอมพิวเตอร์ All-in-One Dell Inspiron 5415`,imageUrl:`https://images.unsplash.com/photo-1588508065123-287b28e013da?w=600&auto=format&fit=crop&q=60`,receivedDate:`2024-05-10`,source:`เงินงบประมาณแผ่นดินปี 2567`,location:`ห้องทำงานไอที ชั้น 3`,department:`ฝ่ายเทคโนโลยีสารสนเทศ`,responsiblePerson:`นายสมชาย ใจดี`,note:`ใช้งานทั่วไปในสำนักงาน รหัสครุภัณฑ์หลักของกลุ่มงานพัฒนาเว็บบอร์ด`,status:`ใช้งานได้`,createdAt:`2024-05-10T09:00:00.000Z`,updatedAt:`2024-05-10T09:00:00.000Z`},{id:`6901-001-0002`,name:`เครื่องปรับอากาศ Daikin Inverter 18,000 BTU`,imageUrl:`https://images.unsplash.com/photo-1621905252507-b354bc25edac?w=600&auto=format&fit=crop&q=60`,receivedDate:`2023-03-15`,source:`เงินงบประมาณแผ่นดินปี 2566`,location:`ห้องประชุมใหญ่ ชั้น 4`,department:`ฝ่ายบริหารทั่วไป`,responsiblePerson:`นางสาวศิริพร บุญพรม`,note:`บำรุงรักษาล่าสุดเมื่อวันที่ 12 ธ.ค. 2568`,status:`ใช้งานได้`,createdAt:`2023-03-15T10:30:00.000Z`,updatedAt:`2023-03-15T10:30:00.000Z`},{id:`6901-002-0015`,name:`เก้าอี้ทำงานเพื่อสุขภาพ Ergonomic Steelcase Gesture`,imageUrl:`https://images.unsplash.com/photo-1505797149-43b0069ec26b?w=600&auto=format&fit=crop&q=60`,receivedDate:`2025-01-20`,source:`เงินรายได้สะสมหน่วยงาน`,location:`ห้องผู้อำนวยการ ชั้น 5`,department:`ฝ่ายบริหารทั่วไป`,responsiblePerson:`ดร.วิชัย รักษ์ดี`,note:`เบาะหุ้มผ้าสีเทา โครงพลาสติกดำ ปรับระดับได้ทุกทิศทาง`,status:`ใช้งานได้`,createdAt:`2025-01-20T08:15:00.000Z`,updatedAt:`2025-01-20T08:15:00.000Z`},{id:`6901-003-0044`,name:`เครื่องพิมพ์เลเซอร์มัลติฟังก์ชัน HP LaserJet Enterprise`,imageUrl:`https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?w=600&auto=format&fit=crop&q=60`,receivedDate:`2022-11-05`,source:`เงินงบประมาณแผ่นดินปี 2565`,location:`ห้องธุรการ ชั้น 2`,department:`ฝ่ายธุรการและสารบรรณ`,responsiblePerson:`นางมณีรัตน์ เรียนรู้`,note:`มีอาการกระดาษติดบ่อยครั้ง รอการตรวจซ่อมอย่างเป็นทางการ`,status:`ชำรุด`,createdAt:`2022-11-05T14:20:00.000Z`,updatedAt:`2022-11-05T14:20:00.000Z`},{id:`6901-004-0010`,name:`โต๊ะทำงานไม้สักทอง 4 ลิ้นชัก`,imageUrl:`https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=600&auto=format&fit=crop&q=60`,receivedDate:`2018-06-01`,source:`บริจาคโดย ศิษย์เก่าสมาคม`,location:`ห้องเก็บของ ชั้น 1`,department:`ฝ่ายบริหารทั่วไป`,responsiblePerson:`นายสมชาย ใจดี`,note:`สภาพเก่ามาก กุญแจลิ้นชักหาย ขาโต๊ะชำรุดผุพัง รอเสนอจำหน่ายออกจากคลัง`,status:`รอจำหน่าย`,createdAt:`2018-06-01T09:00:00.000Z`,updatedAt:`2026-05-28T09:00:00.000Z`}],it=[{id:`audit-1`,assetId:`6901-001-0001`,assetName:`คอมพิวเตอร์ All-in-One Dell Inspiron 5415`,action:`create`,operator:`แอดมิน สมชาย`,timestamp:`2024-05-10T09:00:00.000Z`,details:`ลงทะเบียนครุภัณฑ์ใหม่เข้าสู่ฐานข้อมูล`},{id:`audit-2`,assetId:`6901-004-0010`,assetName:`โต๊ะทำงานไม้สักทอง 4 ลิ้นชัก`,action:`edit`,operator:`หัวหน้าฝ่าย บริหาร`,timestamp:`2026-05-28T09:00:00.000Z`,changes:{status:{old:`ใช้งานได้`,new:`รอจำหน่าย`},location:{old:`ห้องธุรการ ชั้น 2`,new:`ห้องเก็บของ ชั้น 1`}},details:`เปลี่ยนสถานะครุภัณฑ์เป็น รอจำหน่าย และย้ายสถานที่จัดเก็บไปยังห้องเก็บของเนื่องจากโครงสร้างเสื่อมสภาพ`}],at=[{id:`rep-20260528-001`,assetId:`6901-003-0044`,assetName:`เครื่องพิมพ์เลเซอร์มัลติฟังก์ชัน HP LaserJet Enterprise`,symptom:`ลูกยางดึงกระดาษเสื่อมสภาพ ดึงกระดาษเบี้ยวและกระดาษติดเกือบทุกครั้งที่สั่งพิมพ์มากกว่า 5 แผ่น`,symptomImageUrl:`https://images.unsplash.com/photo-1563168817-21a415a774b7?w=600&auto=format&fit=crop&q=60`,dateOpened:`2026-05-28`,status:`open`,operator:`สมชาย ผู้แจ้ง`,updatedAt:`2026-05-28T15:00:00.000Z`}],ot=[{id:`dept-1`,name:`ฝ่ายเทคโนโลยีสารสนเทศ`,locations:[`ห้องทำงานไอที ชั้น 3`,`ห้องเซิร์ฟเวอร์ ชั้น 3`,`ห้องเก็บของไอที ชั้น 3`]},{id:`dept-2`,name:`ฝ่ายบริหารทั่วไป`,locations:[`ห้องประชุมใหญ่ ชั้น 4`,`ห้องผู้อำนวยการ ชั้น 5`,`ห้องธุรการ ชั้น 2`,`ห้องเก็บของ ชั้น 1`]},{id:`dept-3`,name:`ฝ่ายธุรการและสารบรรณ`,locations:[`ห้องธุรการ ชั้น 2`,`ห้องเก็บเอกสาร ชั้น 2`]},{id:`dept-4`,name:`ฝ่ายผลิตถุงบรรจุโลหิต อุปกรณ์และน้ำยา`,locations:`BR 00 Cleanroom.BR 1 Air lock 1.BR 2 Changing room 1 (women).BR 3 Changing room 2 (women).BR 4 Changing room 1 (men).BR 5 Changing room 2 (men).BR 6 Air lock 2.BR 7 Air shower.BR 8 Corridor 1.BR 9 Raw material entrance 1.BR 10 Raw material entrance 2.BR 11 Tube printing and cutting room.BR 12 Raw material storage.BR 13 Welding room.BR 14 Tube assembly room.BR 15 Completed empty set storage.BR 16 Air lock 3.BR 17 Corridor 2.BR 18 Laundry 1.BR 19 Laundry 2.BR 20 Equipment sterilizing room.BR 21 Equipment cleaning room.BR 22 Chemical storage.BR 23 Weighing room.BR 24 Mixing room.BR 25 Air lock 4.BR 26 Filling room.BR 27 Pre-sterilization room.BR 28 Air lock 5.BR 29 Air lock 6.BR 30 Changing room (men).BR 31 Changing room (women).BR 31 Changing room (women) (ห้องเปลี่ยนชุดหญิง).BR 32 Autoclave room.BR 33 Inspection room.BR 34 Packaging room.BR 35 Label printing room.BR 36 Pasteurization room.BR 37 Air lock 7.BR 38 Air lock 8.BR 40 Corridor 3.BR 40 Corridor 3 (โถงทางเดิน 3).BR 41 Final packing room.BR 42 Equipment maintenance storage room.BR 43 Air compressor room.BR 44 Pharmacist room.BR 44 Pharmacist room (ห้องเภสัชกร).BR 45 Chief's room.BR 45 Chief's room (ห้องหัวหน้า).BR 46 Office.BR 46 Office (ห้องธุรการ).BR 47 Staff room.BR 47 Staff room (ห้องพักเจ้าหน้าที่).BR 48 Cleanroom surrounding.BR 49 AHU-F room.BR 50 Raw material storage 2.BR 51 Storage area 1.BR 52 Female restroom 1.BR 53 Staff room 2.BR 54 Male restroom 1.BR 55 Electric room.BR 56 Corridor 4.BR 57 Front department 1.BR 58 Entrance.BR 59 Maintenance floor.BR 60 Corridor 6.BR 61 Entrance 2.BR 62 Raw Material Storage 3.BR 63 Equipment Cleaning Room.BR 64 Equipment Preparation Room 1.BR 65 Equipment Preparation Room 2.BR 66 AHU Room.BR 67 Repair & Maintenance Room.BR 68 Water Distillation Room.BR 69 Autoclave Room.BR 70 Corridor 7.BR 70 Corridor 7 (โถงทางเดิน 7).BR 71 Finished Product Room 1.BR 72 Solution Preparation Room.BR 73 Finished Product Room 2.BR 74 Retain, Reject, and Recall Product Room.BR 75 Staff room 3.BR 76 Storage area 2.BR 77 Female restroom 2.BR 78 Staff room 4.BR 79 Male restroom 2.BR 80 Corridor 8.BR 81 Front Department 2.BR 90 Water Treatment floor.BR 91 Plasma Building Storage Room.BR 98 Cleanroom C.BR 99 Cleanroom D`.split(`.`)}],st=[{id:`user-admin`,username:`admin`,password:`admin`,name:`แอดมินสูงสุด (System Admin)`,role:`admin`,department:``,isBlocked:!1,createdAt:`2026-01-01T00:00:00.000Z`},{id:`user-manager`,username:`manager`,password:`123`,name:`ผู้อำนวยการศูนย์ฯ (Manager Executive)`,role:`manager`,department:``,isBlocked:!1,createdAt:`2026-02-01T00:00:00.000Z`},{id:`user-head-blood`,username:`head_blood`,password:`123`,name:`หัวหน้าฝ่ายผลิตผลิตภัณฑ์เลือด (Head)`,role:`head`,department:`ฝ่ายผลิตผลิตภัณฑ์เลือด`,isBlocked:!1,createdAt:`2026-02-10T00:00:00.000Z`},{id:`user-op-blood`,username:`op_blood`,password:`123`,name:`เจ้าหน้าที่ปฏิบัติงานฝ่ายผลิตเลือด (Operator)`,role:`operator`,department:`ฝ่ายผลิตผลิตภัณฑ์เลือด`,isBlocked:!1,createdAt:`2026-02-15T00:00:00.000Z`},{id:`user-head-qa`,username:`head_qa`,password:`123`,name:`หัวหน้าฝ่ายประกันคุณภาพ (Head QA)`,role:`head`,department:`ฝ่ายตรวจตราและประกันคุณภาพ`,isBlocked:!1,createdAt:`2026-03-01T00:00:00.000Z`},{id:`user-op-qa`,username:`op_qa`,password:`123`,name:`เจ้าหน้าที่ฝ่ายประกันคุณภาพ (Operator QA)`,role:`operator`,department:`ฝ่ายตรวจตราและประกันคุณภาพ`,isBlocked:!1,createdAt:`2026-03-05T00:00:00.000Z`},{id:`user-blocked`,username:`blocked`,password:`123`,name:`ผู้ใช้ที่ถูกระงับสิทธิ์`,role:`operator`,department:`ฝ่ายบริหารทั่วไป`,isBlocked:!0,createdAt:`2026-04-10T00:00:00.000Z`}],ct=[{id:`contract-1`,contractNumber:`PM-IT-2569-01`,title:`สัญญาจ้างบริการซ่อมบำรุงรักษาคอมพิวเตอร์และเครื่องพิมพ์ประจำปี`,vendorName:`บริษัท ซิสเต็มส์เซอร์วิส แอนด์ โซลูชัน จำกัด`,startDate:`2026-01-01`,endDate:`2026-12-31`,pmFrequency:`quarterly`,assetIds:[`6901-001-0001`,`6901-003-0044`],contactPerson:`คุณอนุรักษ์ ไอทีแมน`,contactPhone:`089-123-4567`},{id:`contract-2`,contractNumber:`PM-AC-2569-02`,title:`สัญญาจ้างบริการบำรุงรักษาและล้างเครื่องปรับอากาศประจำปี`,vendorName:`บริษัท ไทยคูลลิ่ง เซอร์วิส จำกัด`,startDate:`2026-01-01`,endDate:`2026-12-31`,pmFrequency:`semi-annually`,assetIds:[`6901-001-0002`],contactPerson:`ช่างสมยศ ลมเย็น`,contactPhone:`081-987-6543`}],lt=[{id:`sched-1`,contractId:`contract-1`,assetId:`6901-001-0001`,assetName:`คอมพิวเตอร์ All-in-One Dell Inspiron 5415`,plannedDate:`2026-03-15`,status:`completed`,completedDate:`2026-03-14`,details:`1. เป่าฝุ่นทำความสะอาดอุปกรณ์ฮาร์ดแวร์ภายนอก
2. ตรวจสอบสถานะการเชื่อมต่อเครือข่าย
3. อัปเดตแพตช์ความปลอดภัยระบบปฏิบัติการ Windows ล่าสุด`,operator:`เจ้าหน้าที่ไอที`,proofImageUrl:`https://images.unsplash.com/photo-1588508065123-287b28e013da?w=600&auto=format&fit=crop&q=60`,notes:`เครื่องทำงานได้ปกติดี พัดลมระบายความร้อนเสียงไม่ดัง`},{id:`sched-2`,contractId:`contract-1`,assetId:`6901-001-0001`,assetName:`คอมพิวเตอร์ All-in-One Dell Inspiron 5415`,plannedDate:`2026-06-15`,status:`completed`,completedDate:`2026-06-12`,details:`1. สแกนตรวจสอบมัลแวร์และไวรัสในระบบ
2. ตรวจเช็คพื้นที่จัดเก็บ SSD
3. ล้างทำความสะอาดแผงคีย์บอร์ดและหน้าจอ`,operator:`เจ้าหน้าที่ไอที`,proofImageUrl:`https://images.unsplash.com/photo-1588508065123-287b28e013da?w=600&auto=format&fit=crop&q=60`,notes:`ลบไฟล์ขยะเพิ่มพื้นที่ได้ 45GB`},{id:`sched-3`,contractId:`contract-1`,assetId:`6901-001-0001`,assetName:`คอมพิวเตอร์ All-in-One Dell Inspiron 5415`,plannedDate:`2026-09-15`,status:`pending`},{id:`sched-4`,contractId:`contract-2`,assetId:`6901-001-0002`,assetName:`เครื่องปรับอากาศ Daikin Inverter 18,000 BTU`,plannedDate:`2026-05-10`,status:`completed`,completedDate:`2026-05-09`,details:`1. ล้างแผ่นกรองอากาศ (Filter)
2. วัดระดับน้ำยาแอร์ (R32) และเติมส่วนขาด
3. ล้างคอยล์ร้อนคอยล์เย็น`,operator:`เจ้าหน้าที่บริหารทั่วไป`,proofImageUrl:`https://images.unsplash.com/photo-1621905252507-b354bc25edac?w=600&auto=format&fit=crop&q=60`,notes:`กระแสไฟและน้ำยาอยู่ในเกณฑ์ปกติ ลมเย็นฉ่ำดี`},{id:`sched-5`,contractId:`contract-2`,assetId:`6901-001-0002`,assetName:`เครื่องปรับอากาศ Daikin Inverter 18,000 BTU`,plannedDate:`2026-11-10`,status:`pending`}],W=[{id:`sp-pump-01`,assetId:`0725634310001030003`,partCode:`SP-PUMP-FLT01`,name:`ไส้กรองอากาศและแผ่นกรองฝุ่นไอดี (Air Intake Filter)`,specification:`Atlas Copco OEM No. 1613-8720-00 (Grade High-Efficiency)`,brand:`Atlas Copco`,storageLocation:`ตู้เก็บอะไหล่ ช่างบำรุงรักษา ชั้น 2 (BR 43 Air Compressor Room)`,quantity:6,minQuantity:2,unit:`ชิ้น`,unitPrice:1450,supplier:`บริษัท โอซาร่า วิศวกรรม จำกัด / Atlas Copco Thailand`,supplierContact:`02-762-8000`,notes:`เปลี่ยนทุกๆ 2,000 ชั่วโมงการทำงาน หรือทุกรอบ PM 6 เดือน`,imageUrl:`https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600&auto=format&fit=crop&q=60`,updatedAt:`2026-06-15T10:00:00.000Z`,transactions:[{id:`tx-pump-01`,partId:`sp-pump-01`,assetId:`0725634310001030003`,date:`2026-01-15`,type:`in`,quantity:8,balanceAfter:8,unitPrice:1450,totalPrice:11600,referenceDoc:`PO-6901-14 / ใบรับพัสดุ 014/69`,operator:`นายช่างสมชาย`,note:`สั่งซื้ออะไหล่สต็อกสำรองประจำปีงบประมาณ 2569`,createdAt:`2026-01-15T09:30:00.000Z`},{id:`tx-pump-02`,partId:`sp-pump-01`,assetId:`0725634310001030003`,date:`2026-06-15`,type:`out`,quantity:-2,balanceAfter:6,referenceDoc:`PM รอบที่ 1 (มิ.ย. 69)`,operator:`ประเสริฐพงษ์`,note:`เบิกเปลี่ยนไส้กรองรอบบำรุงรักษาเชิงป้องกันประจำปี`,createdAt:`2026-06-15T14:20:00.000Z`}]},{id:`sp-pump-02`,assetId:`0725634310001030003`,partCode:`SP-PUMP-OIL46`,name:`น้ำมันหล่อลื่นคอมเพรสเซอร์ Roto-Inject Fluid (5L)`,specification:`Atlas Copco Synthetic Lubricant ISO VG 46 (High Temp 100°C)`,brand:`Atlas Copco Genuine Fluid`,storageLocation:`ห้องสโตร์สารหล่อลื่น ชั้น 1 อาคารบำรุงรักษา`,quantity:4,minQuantity:2,unit:`แกลลอน`,unitPrice:2850,supplier:`บริษัท โอซาร่า วิศวกรรม จำกัด`,supplierContact:`081-987-6543`,notes:`ใช้สำหรับถ่ายเปลี่ยนน้ำมันเครื่องปั๊มลมหล่อเย็น`,imageUrl:`https://images.unsplash.com/photo-1617788138017-80ad40651399?w=600&auto=format&fit=crop&q=60`,updatedAt:`2026-06-20T11:00:00.000Z`,transactions:[{id:`tx-pump-03`,partId:`sp-pump-02`,assetId:`0725634310001030003`,date:`2026-02-20`,type:`in`,quantity:5,balanceAfter:5,unitPrice:2850,totalPrice:14250,referenceDoc:`PO-6902-09`,operator:`เจ้าหน้าที่พัสดุ`,note:`รับเข้าสต็อกสำรอง 5 แกลลอน`,createdAt:`2026-02-20T10:00:00.000Z`},{id:`tx-pump-04`,partId:`sp-pump-02`,assetId:`0725634310001030003`,date:`2026-06-20`,type:`out`,quantity:-1,balanceAfter:4,referenceDoc:`PM รอบเปลี่ยนถ่ายน้ำมันหล่อลื่น`,operator:`ประเสริฐพงษ์`,note:`เบิกเติม 1 แกลลอน ระดับน้ำมันเต็มเกจ์วัดปกติ`,createdAt:`2026-06-20T11:00:00.000Z`}]},{id:`sp-pump-03`,assetId:`0725634310001030003`,partCode:`SP-PUMP-SEAL02`,name:`ชุดซีลโอริงและปะเก็นฝาครอบ (Gasket & O-Ring Kit)`,specification:`Viton High-Temp Resistance Set (Kit 2901-0999-00)`,brand:`Atlas Copco`,storageLocation:`ตู้เก็บอะไหล่ ช่างบำรุงรักษา ชั้น 2 (BR 43)`,quantity:3,minQuantity:1,unit:`ชุด`,unitPrice:1850,supplier:`Atlas Copco Thailand`,supplierContact:`02-762-8000`,notes:`ชุดซ่อมกันรั่วซึมฝาครอบวาล์วไอดี/ไอเสีย`,imageUrl:`https://images.unsplash.com/photo-1581092335397-9583fe92d232?w=600&auto=format&fit=crop&q=60`,updatedAt:`2026-03-01T09:00:00.000Z`,transactions:[{id:`tx-pump-05`,partId:`sp-pump-03`,assetId:`0725634310001030003`,date:`2026-03-01`,type:`in`,quantity:3,balanceAfter:3,unitPrice:1850,totalPrice:5550,referenceDoc:`PO-6903-12`,operator:`เจ้าหน้าที่พัสดุ`,note:`สั่งซื้อชุดซีลสำรอง 3 ชุด`,createdAt:`2026-03-01T09:00:00.000Z`}]},{id:`sp-pump-04`,assetId:`0725634310001030003`,partCode:`SP-PUMP-VLV04`,name:`โซลินอยด์วาล์วระบายแรงดัน (Solenoid Blow-off Valve 24V)`,specification:`24VDC 0.8 MPa Brass Body (NC Type)`,brand:`SMC Pneumatics`,storageLocation:`ชั้นวางอะไหล่ระบบนิวเมติกส์ ตู้ A-04`,quantity:2,minQuantity:1,unit:`ชิ้น`,unitPrice:3200,supplier:`SMC Thailand`,supplierContact:`02-019-5656`,notes:`สำหรับควบคุมการคายแรงดันตกค้างช่วง Unload`,imageUrl:`https://images.unsplash.com/photo-1581092162384-8987c1d64718?w=600&auto=format&fit=crop&q=60`,updatedAt:`2026-04-12T14:00:00.000Z`,transactions:[{id:`tx-pump-06`,partId:`sp-pump-04`,assetId:`0725634310001030003`,date:`2026-04-12`,type:`in`,quantity:2,balanceAfter:2,unitPrice:3200,totalPrice:6400,referenceDoc:`PO-6904-05`,operator:`นายช่างสมชาย`,note:`รับเข้าสต็อก 2 ชิ้น`,createdAt:`2026-04-12T14:00:00.000Z`}]},{id:`sp-water-01`,assetId:`0725499999001990002`,partCode:`SP-WATER-RO01`,name:`ไส้กรองเมมเบรนกรองน้ำ RO Membrane 8040 (Filmtec)`,specification:`Dow Filmtec BW30-400 (High Rejection 99.5%)`,brand:`DuPont / Filmtec`,storageLocation:`ห้องเก็บไส้กรองระบบบำบัดน้ำ ชั้น 1`,quantity:4,minQuantity:2,unit:`ท่อน`,unitPrice:8500,supplier:`บริษัท วอเตอร์ทรีทเม้นท์ เอ็นจิเนียริ่ง จำกัด`,supplierContact:`02-555-1234`,notes:`เปลี่ยนทุก 2 ปี หรือเมื่อค่า TDS หลังกรองสูงเกิน 15 ppm`,updatedAt:`2026-05-01T09:00:00.000Z`,transactions:[{id:`tx-water-01`,partId:`sp-water-01`,assetId:`0725499999001990002`,date:`2026-05-01`,type:`in`,quantity:4,balanceAfter:4,unitPrice:8500,totalPrice:34e3,referenceDoc:`PO-6905-20`,operator:`เจ้าหน้าที่พัสดุ`,note:`รับเข้าสต็อกสำรอง 4 ท่อน`,createdAt:`2026-05-01T09:00:00.000Z`}]},{id:`sp-water-02`,assetId:`0725499999001990002`,partCode:`SP-WATER-RESIN`,name:`สารกรองเรซินแลกเปลี่ยนไอออน Cation Resin (25L)`,specification:`Strong Acid Cation Exchange Resin (Food Grade Na+ form)`,brand:`Purolite C100E`,storageLocation:`คลังเก็บสารเคมีและสารกรองน้ำ`,quantity:8,minQuantity:3,unit:`ถุง`,unitPrice:1950,supplier:`บริษัท วอเตอร์ทรีทเม้นท์ เอ็นจิเนียริ่ง จำกัด`,supplierContact:`02-555-1234`,notes:`ใช้สำหรับฟื้นฟูและเปลี่ยนสารกรองถัง Softener`,updatedAt:`2026-05-10T10:00:00.000Z`,transactions:[{id:`tx-water-02`,partId:`sp-water-02`,assetId:`0725499999001990002`,date:`2026-05-10`,type:`in`,quantity:10,balanceAfter:10,unitPrice:1950,totalPrice:19500,referenceDoc:`PO-6905-22`,operator:`เจ้าหน้าที่พัสดุ`,note:`รับเข้าสต็อก 10 ถุง`,createdAt:`2026-05-10T10:00:00.000Z`},{id:`tx-water-03`,partId:`sp-water-02`,assetId:`0725499999001990002`,date:`2026-07-01`,type:`out`,quantity:-2,balanceAfter:8,referenceDoc:`PM ล้างถัง Softener`,operator:`ประเสริฐพงษ์`,note:`เติมสารกรอง Softener ถัง A`,createdAt:`2026-07-01T15:00:00.000Z`}]}],ut=()=>{try{let e=localStorage.getItem(`assetwatch_spare_parts`);if(e){let t=JSON.parse(e);if(Array.isArray(t)&&t.length>0)return t}}catch(e){console.error(`Failed to load spare parts from storage:`,e)}return W},G=e=>{try{localStorage.setItem(`assetwatch_spare_parts`,JSON.stringify(e))}catch(e){console.error(`Failed to save spare parts to storage:`,e)}},dt=[{id:`notif-1`,title:`📅 มีกำหนดการบำรุงรักษาคอมพิวเตอร์ (Dell AIO)`,message:`ครุภัณฑ์รหัส 6901-001-0001 มีแผนกำหนดเข้าทำ PM ไตรมาสที่ 3 ในวันที่ 2026-09-15 โปรดนัดหมายบริษัทช่างรับจ้างเข้าดำเนินการ`,targetDate:`2026-09-08`,isRead:!1,type:`pm_upcoming`,linkTo:`pm_cm`,assetId:`6901-001-0001`,department:`ฝ่ายเทคโนโลยีสารสนเทศ`}],ft=new Set(`0725596670003020002.0725604140001010031.0725605805001010006.0725634310001030003.0725694510015980008.0725694510015980009.0725694510015980010.0725694510015980011.0725694510015980012.0725694510015980013.0725694510015980014.0725694510015980015.0725694510015980016.0725694510015980017.0725694510015980018.0725694510015980019.0725697110006020139.0725697110006020140.0725697110006020142.0725697110007020049.0725697110007020050.0725697110007020051.0725697110007020052.0725697110007020053.0725697110007020054.0725697110007020055.0725697110007020057.0725697110007020058.0725697110007020060.0725697110007020061.0725697110007030005.0725697110007030006.0725697110007160043.0725697110007240014.0725697110007240015.0725697110007240016.0725697110007240017.0725697110007240018.0725697110007240019.0725697110007240020.0725697110007240021.0725697110007240022.0725697110007240023.0725697110007240024.0725697110007240026.0725697110007240027.0725697110013010017.0725697110013010018.0725697110013010020.0725697110013010021.0725697110013010022.0725697110013010023.0725697110013010024.0725697110013010025.0725697110013010026.0725697110013010027.0725697110013010028.0725697110013010030.0725697110013010031.0725697110013010032.0725697110013010033.0725697110013010034.0725697110013010035.0725697110013010036.0725697110013010037.0725697110013010038.0725697110013010039.0725697110013010040.0725697110013010041.0725697110013010042.0725697110013010043.0725697110013010044.0725697110013010045.0725697110013010046.0725697110013010047.0725697110013010048.0725697110013040012.0725697110013040013.0725697110013040014.0725697110013040015.0725697110013040016.0725697110013040017.0725697110013040018.0725697110013040019.0725697110013040020.0725697110013040021.0725697110013040022.0725697110013040023.0725697110013040024.0725697110013040025.0725697110013040026.0725697110013060002.0725697110013060003.0725697110013060004.0725697110013060005.0725697125004050007.0725697125004050008.0725697125004050009.0725697125004050010.0725697125004050011.0725697125004050012.0725697125004050013.0725697125004050014.0725697125004050015.0725697125004050016.0725697125004050017.0725697125004050018.0725697125004050019.0725697125004050020.0725697125004050021.0725697125004050022.0725697125004050023.0725697125004050024.0725697125004050025.0725697125004050026.0725697125004050027.0725697125004050028.0725697125004050029.0725697125004050030.0725697125004050031.0725697125004050032.0725697125004050033.0725697125004050034.0725697125004050035.0725697125004050036.0725697125004050037.0725697125004050038.0725697125004050039.0725697125004050040.0725697125004050041.0725697125004050042.0725697125004050043.0725697125004050044.0725697125004050045.0725697125004050046.0725697125004050047.0725697125004050048.0725697125004050049.0725697125004050050.0725697125004050051.0725697125004050052.0725697125004050053.0725697125004050054.0725697125004050055.0725697125004050056.0725697125004050057.0725697125004050058.0725697125004050059.0725697125004050060.0725697125004050061.0725697125004050062.0725697125004050063.0725697125004050064.0725697125004050065.0725697125004050066.0725697125004050067.0725697125004050068.0725697125004050069.0725697125004050070.0725697125004050071.0725697125004050072.0725697125004050073.0725697125004050074.0725697125004050081.0725697125004990002.0725697125004990003.0725697195004040001.0725697195004040002.0725697195004040003.0725697195004040004.1234567890.123456798.8850718801381.7NUT0669.0725697110006020138.0725697110006020137.0725697110006020136.0725697110006020134.0725597440010010118.0725637125004050002.0725634140003990001.0725607440001020068.0725607440009090015.0725607110007160019.0725627490008010002.0725666640026020124.0725607440001020018.0725643650005200002.0725557440010990001.0725614320002090001.0725564310004010001.0725694140003110003.0725686515045320048.0725686670003010090.0725633650005200001.0725665805001020007.0725384140003990001.0725614120001990072.0725637125004110002.0725519999001990001.0725607110006130202.0725607110006130203.0725607125002990010.0725627110006040086.0725604510007030004.0725607110013040031.0725604510007030002.0725607110013040030.0725519999007990002.0725607110013040027.0725604510007030001.0725607110013040028.0725637110016050002.0725603920005260022.0725626530021070006.0725634110008030002.0725637320021010001.0725604140001010034.0725614120001990071.0725607110007020021.0725607110013110007.0725607110013110012.0725406530009220001.0725627110006040097.0725604140002010001.0725603920005990019.0725604140002010002.0725623930001030016.0725603611001010001.0725594110001010001.0725602320010990009.0725606640026030047.0725604140003990005.0725684520001010004.0725684520001010003.0725607440035020019.0725677310001040002.0725613920005110055.0725607440010010001.0725617110007020009.0725646515019020182.0725634610007160001.0725536515999990007.0725636530021150005.0725637440011020002.0725604510007030009.0725647440010010016.0725654610009020001.0725664310001020002.0725666515045320072.0725666515050140001.0725666530016410001.0725686515045320049.0725666530036050001.0725627440029010053.0725654120001020031.0725666515045320076.0725594120001030010.0725594120001030009.0725499999001990002.0725356530021120001.0725626530021070005.0725604140003990001.0725489999002990001.0725637440001020090.0725457440001020007.0725637440001020089.0725604320002170001.0725607110006130029.0725624510007030001.0725647310001040004.0725607110007160025.0725647440011020012.0725687440015010004.0725696530021190010.0725614140002020044.0725614140002020045.0725607110007160016.0725627310017020002.0725686670003010091.0725627310017020001.0725606515045360001.0725686670003010124.0725686670003010123.0725616530023030001.0725516530009220001.0725614120001990142.0725614120001990141.0725614120001990143.0725614120001990144.0725624510007030002.0725614120001990145.0725627110006040116.0725607125004990013.0725603920005990028.0725607110006130026.0725536530021160001.0725607125004990014.0725627110006040092.0725636515047250001.0725686670002060001.0725606640026010006.0725607110007160028.0725687110007240002.0725687110007240001.0725607520018010001.0725694140003110002.0725606515003340001.0725626530021060008.0725666530021060019.0725626530021060031.0725646530021060021.0725617440010010011.0725607110007160034.0725627125004110004.0725607110007160018.0725627110006040094.0725614120001990146.0725617110007160001.0725627110006040064.0725656515047250001.0725633694002040001.0725607110006130040.0725607110006130039.0725607110006130034.0725614140002020040.0725607110007160021.0725627110006040071.0725627110006040108.0725607110006130033.0725686670004060001.0725603920005260019.0725673650005160001.0725606515047150001.0725526515999990004.0725633650005300003.0725606530020020001.0725603650005150001.0725603920005260020.0725636670002060002.0725617110007020016.0725637440010990002.0725606515003340004.0725634310001030002.0725627125004110003.0725627125004110001.0725627125004110002.0725606530025210063.0725593650005200003.0725593650005200001.0725604510007030008.0725603694005010001.0725593694005010008.0725643650005200001.0725593694005010007.0725607110006130017.0725607110006130024.0725627110006040099.0725627110006040081.0725606530025210059.0725623920005120003.0725643920005090007.0725643920005090006.0725406515999990002.0725607110006130014.0725456515999990005.0725607110006130015.0725627110006040110.0725607110006130038.0725607110006130032.0725626530021040003.0725603920005990023.0725603920005990022.0725607110006130025.0725627110006040070.0725547440001030009.0725627490008010001.0725607110006130022.0725607110013010175.0725607110013010174.0725636530021150004.0725627110006040101.0725604510007030007.0725627110006040074.0725643650005200003.0725627110006040104.0725604510007030006.0725593650005200004.0725593650005200002.0725604510007030003.0725627110006040065.0725643650005200004.0725685805001020035.0725603920005990025.0725606530025210062.0725627110006040139.0725627110006040140.0725627110006040114.0725604510007030005.0725346530021050001.0725627110006040109.0725696530021190002.0725627110006040088.0725627110006040079.0725696530021190004.0725627110006040102.0725627110006040078.0725627110006040106.0725627110006040084.0725696530021190008.0725696530021190001.0725696530021190007.0725467910003990001.0725547910003990001.0725614310004010001.0725516515047250001.0725556530018020002.0725603650007160001.0725656515050070003.0725653920005110010.0725627110006040100.0725607110007160022.0725496530022180001.0725607110013010173.0725576670004060001.0725607110013010019.0725606530025210061.0725607125004990015.0725606530025210060.0725627110006040066.0725607110006130020.0725636530021190004.0725676530014080002.0725627110006040134.0725607110006130028.0725636530021190003.0725607110007160015.0725527195004990001.0725644140006050021.0725607110006130037.0725607110007160027.0725627110006040105.0725607110007160029.0725607110007160014.0725564140006990001.0725607110007020027.0725603920005110066.0725607110007160030.0725607125001070001.0725607110006130030.0725676640035010002.0725627110006040118.0725627110006040093.0725627110006040111.0725627110006040073.0725676640035010001.0725627110006040067.0725627110006040113.0725615805001020029.0725627110006040103.0725607110007020025.0725607110007160026.0725446515999990005.0725696530021190005.0725696530021190009.0725636530021190001.0725636530021190006.0725636530021190005.0725696530021190006.0725696530021190003.0725636530021190002.0725406515999990004.0725607110007160017.0725683920005090003.0725603920005110067.0725603920005990024.0725683920005090001.0725627110006040080.0725627110006040112.0725627110006040117.0725683920005090002.0725637125004050006.0725627110006040075.0725637125004110003.0725607110006130036.0725627110006040095.0725653510003020001.0725673510012010001.0725603920005990027.0725603920005260018.0725653650005300001.0725653650005150002.0725685805001020024.0725606515045360002.0725607110007020024.0725607110006130031.0725627110006040072.0725603920005260014.0725603920005260015.0725603920005260016.0725603920005990020.0725603920005990021.0725456530003010001.0725607440010990010.0725406530003010001.0725607440010010020.0725627110006040083.0725627110006040115.0725607110007020026.0725607110006130027.0725667730003090001.0725685820016010013.0725645805001030025.0725615805001010014.0725604240012020002.0725607440011990001.0725596730008990005.0725607110007020028.0725616530021070099.0725496515045360001.0725476515999990006.0725694140003110005.0725685965001020006.0725675820009040001.0725627105003090001.0725607110013160001.0725607110006130018.0725615805001020028.0725606515003340005.0725615805001010016.0725606515003340006.0725607910003990003.0725604510007030010.0725637125004050004.0725637125004050003.0725603920005260017.0725666515045320073.0725627110006040087.0725666710005020016.0725666710005020015.0725666710005020014.0725666710005020013.0725666710005020012.0725666710005020011.0725666710005020010.0725666710005020009.0725666710005020008.0725666710005020007.0725666710005020006.0725666710005020005.0725666710005020004.0725666710005020001.0725666710005020002.0725666710005020003.0725683740004010016.0725607125002990009.0725627110013040009.0725607110006130019.0725595805001020044.0725556530018020001.0725536530022180003.0725607110006130035.0725513540009990001.0725673540009020001.0725536530022180002.0725637110013010016.0725604140001010007.0725607110007020017.0725607110007020023.0725686515047990001.0725627110006040085.0725627110006040096.0725627110006040091.0725636530014030004.0725603920005260021.0725603920005260024.0725686515050030001.0725686710005050026.0725607110007160023.0725603920005260013.0725646640026020005.0725686710005030003.0725627110006040138.0725646530003010001.0725556530003010002.0725627110006040137.0725607110006130021.0725607110007160024.0725509999002990001.0725604140001010035.0725396515047250001.0725603650005150002.0725546515047990001.0725607110007020020.0725627110006040089.0725665805001020006.0725606515003340002.0725606515003340003.0725696710005030007.0725666515045320075.0725627110006040090.0725607110007020019.0725617125004050005.0725617125004050006.0725617125004050007.0725617125004050008.0725603920005260023.0725666515045320074.0725603740004010002.0725603740004010001.0725607110014990001.0725647440001030005.0725697110007020048.0725606530014130020.0725606530014130019.0725627110006040136.0725614120001990069.0725509999001990002.0725634310001030001.0725604410004020001.0725607110013110010.0725614120001990073.0725686530021040001.0725637125004110001.0725603920005990018.0725633920005080009.0725637125004050001.0725633920005080010.0725627125004110005.0725637125004050005.0725623540009040001.0725627110006040107.0725607110007020018.0725607110013040033.0725614120001990074.0725607110013010016.0725607110013010017.0725607110013010018.0725607110013040026.0725614120001990068.0725627110006040077.0725627110006040082.0725627110006040069.0725615805001010015.0725667440022010001.0725606515014050001.0725604140001010006.0725614120001990070.0725607110013010014.0725607110013010015.0725666710005090001.0725635805001020022.0725647110013040002.0725606110008990001.0725607110007050007.0725623930001030017.0725697110007030003.0725697110013010019`.split(`.`)),pt=e=>ft.has(e)?`./photos/${e}.jpg`:null,mt=`modulepreload`,ht=function(e,t){return new URL(e,t).href},gt={},K=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e=document.getElementsByTagName(`link`),i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}r=o(t.map(t=>{if(t=ht(t,n),t in gt)return;gt[t]=!0;let r=t.endsWith(`.css`),i=r?`[rel="stylesheet"]`:``;if(n)for(let n=e.length-1;n>=0;n--){let i=e[n];if(i.href===t&&(!r||i.rel===`stylesheet`))return}else if(document.querySelector(`link[href="${t}"]${i}`))return;let o=document.createElement(`link`);if(o.rel=r?`stylesheet`:mt,r||(o.as=`script`),o.crossOrigin=``,o.href=t,a&&o.setAttribute(`nonce`,a),document.head.appendChild(o),r)return new Promise((e,n)=>{o.addEventListener(`load`,e),o.addEventListener(`error`,()=>n(Error(`Unable to preload CSS for ${t}`)))})}))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},_t=e=>{if(e==null)return null;if(Array.isArray(e))return e.filter(e=>e!==void 0).map(e=>typeof e==`object`&&e?_t(e):e);if(typeof e==`object`){let t={};for(let[n,r]of Object.entries(e))r!==void 0&&(t[n]=typeof r==`object`&&r?_t(r):r);return t}return e},q=e=>{if(!e||typeof e!=`string`||!e.trim())return{cleanUrl:``,hasHeavyPayload:!1};let t=e.trim();return t.startsWith(`data:`)?{cleanUrl:``,hasHeavyPayload:!0}:{cleanUrl:t,hasHeavyPayload:!1}},vt=e=>{if(e.imageDeleted===!0||e.hasImage===!1)return{id:e.id,name:e.name||``,location:e.location||``,department:e.department||``,status:e.status||`ใช้งานได้`,receivedDate:e.receivedDate||``,source:e.source||``,responsiblePerson:e.responsiblePerson||``,note:e.note||``,imageUrl:``,hasImage:!1,imageDeleted:!0,createdAt:e.createdAt||new Date().toISOString(),updatedAt:e.updatedAt||new Date().toISOString()};let{cleanUrl:t,hasHeavyPayload:n}=q(e.imageUrl),r=ft.has(e.id);return{id:e.id,name:e.name||``,location:e.location||``,department:e.department||``,status:e.status||`ใช้งานได้`,receivedDate:e.receivedDate||``,source:e.source||``,responsiblePerson:e.responsiblePerson||``,note:e.note||``,imageUrl:t||(r?`./photos/${e.id}.jpg`:``),hasImage:n||!!t||r,createdAt:e.createdAt||new Date().toISOString(),updatedAt:e.updatedAt||new Date().toISOString()}},yt=e=>{let{cleanUrl:t,hasHeavyPayload:n}=q(e.imageUrl);return{id:e.id,assetId:e.assetId,roundId:e.roundId||`round-default`,status:e.status||`ใช้งานได้`,operator:e.operator||``,timestamp:e.timestamp||new Date().toISOString(),imageUrl:t,hasImage:n||!!t}},bt=e=>{let{cleanUrl:t}=q(e.symptomImageUrl),{cleanUrl:n}=q(e.sentProofUrl),{cleanUrl:r}=q(e.receivedProofUrl),i=(e.symptomImages||[]).map(e=>q(e).cleanUrl).filter(Boolean),a=(e.sentProofImages||[]).map(e=>q(e).cleanUrl).filter(Boolean),o=(e.receivedProofImages||[]).map(e=>q(e).cleanUrl).filter(Boolean);return{...e,symptomImageUrl:t,sentProofUrl:n,receivedProofUrl:r,symptomImages:i,sentProofImages:a,receivedProofImages:o}},xt=`assetwatch_deleted_asset_ids`,St=()=>{try{let e=localStorage.getItem(xt),t=e?JSON.parse(e):[];return t.includes(`0725606515045440040`)||t.push(`0725606515045440040`),t}catch{return[`0725606515045440040`]}},Ct=e=>{if(e)try{let t=St();t.includes(e)||(t.push(e),localStorage.setItem(xt,JSON.stringify(t.slice(-500))))}catch(e){console.warn(`Failed to save deleted asset id locally:`,e)}},wt=e=>{if(!(!e||e.length===0))try{let t=St(),n=new Set([...t,...e]);localStorage.setItem(xt,JSON.stringify(Array.from(n).slice(-500)))}catch(e){console.warn(`Failed to record deleted asset ids locally:`,e)}},Tt=(e,t,n=[])=>{let r=St(),i=new Set([...r,...n]),a=new Map;t.forEach(e=>{i.has(e.id)||a.set(e.id,e)});let o=new Set,s=e.filter(e=>!i.has(e.id)).map(e=>{o.add(e.id);let t=a.get(e.id),n=e.imageDeleted===!0||e.hasImage===!1,r=t?.imageDeleted===!0||t?.hasImage===!1;if(n||!e.imageUrl&&!e.hasImage&&r)return{id:e.id,name:e.name,location:e.location,department:e.department,status:e.status,receivedDate:e.receivedDate||``,source:e.source||``,responsiblePerson:e.responsiblePerson||``,note:e.note||``,imageUrl:``,hasImage:!1,imageDeleted:!0,createdAt:e.createdAt||``,updatedAt:e.updatedAt||``};let i=e.imageUrl||``;!i&&t&&t.imageUrl&&(i=t.imageUrl);let s=ft.has(e.id);return{id:e.id,name:e.name,location:e.location,department:e.department,status:e.status,receivedDate:e.receivedDate||``,source:e.source||``,responsiblePerson:e.responsiblePerson||``,note:e.note||``,imageUrl:i||(s?`./photos/${e.id}.jpg`:``),hasImage:e.hasImage||!!i||!!t?.hasImage||s,createdAt:e.createdAt||``,updatedAt:e.updatedAt||``}});for(let e of t)!o.has(e.id)&&!i.has(e.id)&&s.push(e);return s},Et=(e,t)=>{let n=new Map;t.forEach(e=>n.set(e.id,e));let r=new Set,i=e.map(e=>{r.add(e.id);let t=n.get(e.id),i=e.imageUrl||``;return!i&&t&&t.imageUrl&&(i=t.imageUrl),{id:e.id,assetId:e.assetId,roundId:e.roundId,status:e.status,operator:e.operator,timestamp:e.timestamp,imageUrl:i||void 0,hasImage:e.hasImage||!!i||!!t?.hasImage}});for(let e of t)r.has(e.id)||i.push(e);return i},Dt=(e,t)=>{let n=new Map;t.forEach(e=>n.set(e.id,e));let r=new Set,i=(e||[]).map(e=>{r.add(e.id);let t=n.get(e.id),i=e.proofImageUrl||``;return(!i||i.includes(`images.unsplash.com`))&&t&&t.proofImageUrl&&!t.proofImageUrl.includes(`images.unsplash.com`)&&(i=t.proofImageUrl),{...e,proofImageUrl:i,details:e.details||t?.details||``,notes:e.notes||t?.notes||``,nextPMNotes:e.nextPMNotes||t?.nextPMNotes||``}});for(let e of t)r.has(e.id)||i.push(e);return i},Ot=(e,t)=>{let n=new Map;t.forEach(e=>n.set(e.id,e));let r=new Set,i=(e||[]).map(e=>{r.add(e.id);let t=n.get(e.id),i=e.attachmentUrl||``;!i&&t&&t.attachmentUrl&&(i=t.attachmentUrl);let a=Array.from(new Set([...e.assetIds||[],...t?.assetIds||[]]));return{...e,attachmentUrl:i,assetIds:a}});for(let e of t)r.has(e.id)||i.push(e);return i},kt=new Map,At=async(e,t)=>{if(kt.has(e))return kt.get(e);let n=(async()=>{try{return await t()}finally{setTimeout(()=>{kt.delete(e)},1500)}})();return kt.set(e,n),n},jt=async(e,t=!1)=>{let n=async()=>{try{let t=await j(B(e,`manifests`,`assets`));if(t.exists()){let e=t.data();return e.deletedIds&&Array.isArray(e.deletedIds)&&wt(e.deletedIds),e}return null}catch(e){return console.warn(`Failed to fetch manifests/assets doc:`,e),null}};return t?n():At(`assets`,n)},J=async(e,t,n=[])=>{try{let r=(await jt(e,!0))?.deletedIds||[],i=St(),a=new Set([...r,...i,...n]),o=Array.from(a).slice(-500);wt(o);let s=t.filter(e=>!a.has(e.id)).map(vt),c={version:1,updatedAt:new Date().toISOString(),total:s.length,items:s,deletedIds:o};await N(B(e,`manifests`,`assets`),_t(c)),console.log(`[Manifest Engine] Saved manifests/assets with ${s.length} items and ${o.length} tombstones (1 Write)`)}catch(e){console.warn(`[Manifest Engine] Failed to save manifests/assets:`,e)}},Mt=async(e,t=!1)=>{let n=async()=>{try{let t=await j(B(e,`manifests`,`surveys`));return t.exists()?t.data():null}catch(e){return console.warn(`Failed to fetch manifests/surveys doc:`,e),null}};return t?n():At(`surveys`,n)},Nt=async(e,t)=>{try{let n=(await Mt(e,!0))?.items||[],r=new Map;n.forEach(e=>{r.set(`${e.assetId}__${e.roundId||`round-default`}`,{id:e.id,assetId:e.assetId,roundId:e.roundId||`round-default`,status:e.status,operator:e.operator,timestamp:e.timestamp,imageUrl:e.imageUrl})}),t.forEach(e=>{r.set(`${e.assetId}__${e.roundId||`round-default`}`,e)});try{let{MASTER_BASE_SURVEYS:e}=await K(async()=>{let{MASTER_BASE_SURVEYS:e}=await import(`./masterSurveysData-BNWmAb_E.js`);return{MASTER_BASE_SURVEYS:e}},[],import.meta.url);e.forEach(e=>{let t=`${e.assetId}__${e.roundId||`round-default`}`;r.has(t)||r.set(t,e)})}catch(e){console.warn(`Could not import MASTER_BASE_SURVEYS in saveSurveysManifestDoc:`,e)}let i=Array.from(r.values()).map(yt),a={version:1,updatedAt:new Date().toISOString(),total:i.length,items:i};await N(B(e,`manifests`,`surveys`),_t(a)),console.log(`[Manifest Engine] Saved manifests/surveys with ${i.length} items (1 Write)`)}catch(e){console.warn(`[Manifest Engine] Failed to save manifests/surveys:`,e)}},Pt=async e=>At(`repairs`,async()=>{try{let t=await j(B(e,`manifests`,`repairs`));return t.exists()?t.data():null}catch(e){return console.warn(`Failed to fetch manifests/repairs doc:`,e),null}}),Ft=async(e,t)=>{try{let n=t.map(bt),r={version:1,updatedAt:new Date().toISOString(),total:n.length,items:n};await N(B(e,`manifests`,`repairs`),_t(r)),console.log(`[Manifest Engine] Saved manifests/repairs with ${n.length} items (1 Write)`)}catch(e){console.warn(`[Manifest Engine] Failed to save manifests/repairs:`,e)}},It=async e=>At(`pm`,async()=>{try{let t=await j(B(e,`manifests`,`pm`));return t.exists()?t.data():null}catch(e){return console.warn(`Failed to fetch manifests/pm doc:`,e),null}}),Lt=async(e,t,n)=>{try{let r=t.map(e=>{let{cleanUrl:t}=q(e.attachmentUrl);return{...e,attachmentUrl:t}}),i=n.map(e=>{let{cleanUrl:t}=q(e.proofImageUrl);return{...e,proofImageUrl:t}}),a={version:1,updatedAt:new Date().toISOString(),contracts:r,schedules:i};await N(B(e,`manifests`,`pm`),_t(a)),console.log(`[Manifest Engine] Saved manifests/pm (1 Write)`)}catch(e){console.warn(`[Manifest Engine] Failed to save manifests/pm:`,e)}},Y=async e=>At(`spare_parts`,async()=>{try{let t=await j(B(e,`manifests`,`spare_parts`));return t.exists()?t.data():null}catch(e){return console.warn(`Failed to fetch manifests/spare_parts doc:`,e),null}}),Rt=async(e,t)=>{try{let n=t.map(e=>{let{cleanUrl:t}=q(e.imageUrl);return{...e,imageUrl:t}}),r={version:1,updatedAt:new Date().toISOString(),total:n.length,items:n};await N(B(e,`manifests`,`spare_parts`),_t(r)),console.log(`[Manifest Engine] Saved manifests/spare_parts with ${n.length} items (1 Write)`)}catch(e){console.warn(`[Manifest Engine] Failed to save manifests/spare_parts:`,e)}},zt=async(e,t)=>{let n=t?e:null,r=t||e;if(n||=Ke().db,!n||!r)return null;try{let e=await j(B(n,`pm_schedules`,r));return e.exists()?{id:e.id,...e.data()}:null}catch(e){return console.warn(`[LazyLoader] Failed to fetch PM schedule detail for ${r}:`,e),null}},X=()=>{let e=Ke();return e.isConfigured&&e.db?{isFirebase:!0,db:e.db,storage:e.storage}:{isFirebase:!1,db:null,storage:null}},Z=e=>{if(e==null)return null;if(Array.isArray(e))return e.filter(e=>e!==void 0).map(e=>typeof e==`object`&&e?Z(e):e);if(typeof e==`object`){let t={};for(let[n,r]of Object.entries(e))r!==void 0&&(t[n]=typeof r==`object`&&r?Z(r):r);return t}return e},Bt=e=>{if(!e)return!1;let t=String(e.code||``).toLowerCase(),n=String(e.message||``).toLowerCase();return t.includes(`resource-exhausted`)||t.includes(`quota`)||n.includes(`resource_exhausted`)||n.includes(`quota exceeded`)||n.includes(`exceeded its quota`)||n.includes(`quota metric`)||n.includes(`quota limit`)},Vt=e=>{try{sessionStorage.setItem(`assetwatch_quota_exceeded`,`true`),typeof window<`u`&&window.dispatchEvent(new CustomEvent(`assetwatch-quota-exceeded`,{detail:{operation:e,timestamp:new Date().toISOString()}}))}catch{}},Ht=()=>{try{sessionStorage.removeItem(`assetwatch_quota_exceeded`),typeof window<`u`&&window.dispatchEvent(new CustomEvent(`assetwatch-quota-resolved`))}catch{}},Ut=(e,t)=>e&&Bt(e)?(console.warn(`[AssetWatch Quota Sentinel] Cloud quota exceeded during operation: ${t||`unknown`}`),Vt(t),!0):!1;typeof window<`u`&&window.addEventListener(`unhandledrejection`,e=>{e.reason&&Ut(e.reason,`unhandled_rejection`)&&e.preventDefault()});var Q=()=>{if(localStorage.getItem(`assetwatch_assets`)||localStorage.setItem(`assetwatch_assets`,JSON.stringify(rt)),localStorage.getItem(`assetwatch_audits`)||localStorage.setItem(`assetwatch_audits`,JSON.stringify(it)),localStorage.getItem(`assetwatch_users`)||localStorage.setItem(`assetwatch_users`,JSON.stringify(st)),localStorage.getItem(`assetwatch_repairs`)||localStorage.setItem(`assetwatch_repairs`,JSON.stringify(at)),localStorage.getItem(`assetwatch_surveys`)||localStorage.setItem(`assetwatch_surveys`,JSON.stringify([])),localStorage.getItem(`assetwatch_departments`)||localStorage.setItem(`assetwatch_departments`,JSON.stringify(ot)),localStorage.getItem(`assetwatch_contracts`)||localStorage.setItem(`assetwatch_contracts`,JSON.stringify(ct)),localStorage.getItem(`assetwatch_schedules`)||localStorage.setItem(`assetwatch_schedules`,JSON.stringify(lt)),localStorage.getItem(`assetwatch_pm_notifications`)||localStorage.setItem(`assetwatch_pm_notifications`,JSON.stringify(dt)),!localStorage.getItem(`assetwatch_survey_rounds`)){let e={id:`round-default`,name:`รอบสำรวจประจำปีงบประมาณ 2569 (ปีปัจจุบัน)`,dateCreated:new Date().toISOString(),status:`active`,totalAssets:5,surveyedAssets:0,completionRate:0,statusBreakdown:{ใช้งานได้:0,ชำรุด:0,รอจำหน่าย:0,ขอป้ายรหัสใหม่:0,รอโอน:0,อื่นๆ:0},operator:`ระบบอัตโนมัติ`};localStorage.setItem(`assetwatch_survey_rounds`,JSON.stringify([e]))}localStorage.getItem(`assetwatch_spare_parts`)||localStorage.setItem(`assetwatch_spare_parts`,JSON.stringify(W))};Q();var $=(e,t)=>{try{localStorage.setItem(e,t)}catch(n){if(n?.name===`QuotaExceededError`||n?.code===22||n?.name===`NS_ERROR_DOM_QUOTA_REACHED`||n?.number===-2147024882){console.warn(`LocalStorage quota exceeded while writing "${e}". Auto-cleaning older Base64 images to free cache...`);try{let n=t;try{if(t.includes(`data:image/`)){let e=JSON.parse(t);if(Array.isArray(e)){let t=e.map(e=>e&&e.imageUrl&&typeof e.imageUrl==`string`&&e.imageUrl.startsWith(`data:image/`)?{...e,imageUrl:``}:e);n=JSON.stringify(t)}}}catch{}let r=localStorage.getItem(`assetwatch_surveys`);if(r&&r.includes(`data:image/`)){let e=JSON.parse(r).map(e=>e.imageUrl&&e.imageUrl.startsWith(`data:image/`)?{...e,imageUrl:``}:e);localStorage.setItem(`assetwatch_surveys`,JSON.stringify(e))}let i=localStorage.getItem(`assetwatch_assets`);if(i&&i.includes(`data:image/`)){let e=JSON.parse(i).map(e=>e.imageUrl&&typeof e.imageUrl==`string`&&e.imageUrl.startsWith(`data:image/`)?{...e,imageUrl:``}:e);localStorage.setItem(`assetwatch_assets`,JSON.stringify(e))}let a=localStorage.getItem(`assetwatch_repairs`);if(a&&a.includes(`data:image/`)){let e=JSON.parse(a).map(e=>{let t={...e};return t.imageUrl&&typeof t.imageUrl==`string`&&t.imageUrl.startsWith(`data:image/`)&&(t.imageUrl=``),t.photo&&typeof t.photo==`string`&&t.photo.startsWith(`data:image/`)&&(t.photo=``),t});localStorage.setItem(`assetwatch_repairs`,JSON.stringify(e))}let o=localStorage.getItem(`assetwatch_audits`);if(o){let e=JSON.parse(o);Array.isArray(e)&&e.length>100&&localStorage.setItem(`assetwatch_audits`,JSON.stringify(e.slice(0,100)))}localStorage.setItem(e,n)}catch(t){console.warn(`Could not set "${e}" in LocalStorage even after auto-cleanup:`,t)}}else console.warn(`LocalStorage error for "${e}":`,n)}},Wt=async()=>{if(window.pdfjsLib)return window.pdfjsLib;let e=`./`.endsWith(`/`)?`./`:`.//`,t=`${e}vendor/pdf.min.js`,n=`${e}vendor/pdf.worker.min.js`,r=`https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js`,i=e=>new Promise((t,n)=>{let r=document.createElement(`script`);r.src=e,r.async=!0,r.onload=()=>t(),r.onerror=()=>n(Error(`Failed to load script ${e}`)),document.head.appendChild(r)});try{await i(t)}catch{try{await i(`https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js`)}catch(e){console.warn(`Could not inject CDN PDF script:`,e)}}let a=window.pdfjsLib;if(!a)throw Error(`PDF.js library is not available`);try{a.GlobalWorkerOptions.workerSrc=n}catch{try{let e=new Blob([`importScripts(${JSON.stringify(r)});`],{type:`application/javascript`});a.GlobalWorkerOptions.workerSrc=URL.createObjectURL(e)}catch{a.GlobalWorkerOptions.workerSrc=r}}return a},Gt=e=>{if(e.length===0)throw Error(`No pages to generate PDF`);let t=[],n=[],r=0,i=new TextEncoder,a=e=>{let n=i.encode(e);t.push(n),r+=n.length},o=e=>{t.push(e),r+=e.length};a(`%PDF-1.4
%âãÏÓ
`);let s=[],c=3;for(let t=0;t<e.length;t++){let e=c++,t=c++,n=c++;s.push({pageNum:e,contentNum:t,imgNum:n})}n[1]=r,a(`1 0 obj
<< /Type /Catalog /Pages 2 0 R >>
endobj
`),n[2]=r,a(`2 0 obj\n<< /Type /Pages /Kids [${s.map(e=>`${e.pageNum} 0 R`).join(` `)}] /Count ${e.length} >>\nendobj\n`);for(let t=0;t<e.length;t++){let i=s[t],c=e[t],l=595.28,u=Math.round(c.height/(c.width||1)*l*100)/100;n[i.pageNum]=r,a(`${i.pageNum} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${l} ${u}] /Resources << /XObject << /Im1 ${i.imgNum} 0 R >> >> /Contents ${i.contentNum} 0 R >>\nendobj\n`);let d=`q\n${l} 0 0 ${u} 0 0 cm\n/Im1 Do\nQ\n`;n[i.contentNum]=r,a(`${i.contentNum} 0 obj\n<< /Length ${d.length} >>\nstream\n${d}endstream\nendobj\n`),n[i.imgNum]=r,a(`${i.imgNum} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${c.width} /Height ${c.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${c.bytes.length} >>\nstream\n`),o(c.bytes),a(`
endstream
endobj
`)}let l=r;a(`xref\n0 ${c}\n0000000000 65535 f \n`);for(let e=1;e<c;e++)a(`${String(n[e]||0).padStart(10,`0`)} 00000 n \n`);a(`trailer\n<< /Size ${c} /Root 1 0 R >>\nstartxref\n${l}\n%%EOF\n`);let u=t.reduce((e,t)=>e+t.length,0),d=new Uint8Array(u),f=0;for(let e of t)d.set(e,f),f+=e.length;return d},Kt=async(e,t=1400,n=.76,r)=>{try{let i=await Wt(),a=await e.arrayBuffer(),o=await i.getDocument({data:a}).promise,s=o.numPages||1,c=[],l=``;for(let e=1;e<=s;e++){r?.(e,s);let i=await o.getPage(e),a=i.getViewport({scale:1}),u=Math.min(2.5,Math.max(1.5,t/(a.width||1))),d=i.getViewport({scale:u}),f=document.createElement(`canvas`);f.width=Math.round(d.width),f.height=Math.round(d.height);let p=f.getContext(`2d`);if(!p)continue;p.fillStyle=`#ffffff`,p.fillRect(0,0,f.width,f.height),await i.render({canvasContext:p,viewport:d}).promise;let m=f;if(f.width>t){let e=t/f.width,n=document.createElement(`canvas`);n.width=t,n.height=Math.round(f.height*e);let r=n.getContext(`2d`);r&&(r.fillStyle=`#ffffff`,r.fillRect(0,0,n.width,n.height),r.imageSmoothingEnabled=!0,r.imageSmoothingQuality=`high`,r.drawImage(f,0,0,n.width,n.height),m=n)}e===1&&(l=m.toDataURL(`image/jpeg`,.82));let h=await new Promise(e=>m.toBlob(e,`image/jpeg`,n));if(h){let e=await h.arrayBuffer();c.push({bytes:new Uint8Array(e),width:m.width,height:m.height})}}if(c.length===0)throw Error(`Failed to render any PDF pages`);let u=Gt(c),d=new Blob([u],{type:`application/pdf`}),f=new File([d],e.name.endsWith(`.pdf`)?e.name:`${e.name}.pdf`,{type:`application/pdf`,lastModified:Date.now()}),p=e.size,m=f.size,h=Math.max(0,Math.round((p-m)/p*100));return{file:m<p?f:e,previewUrl:l,pageCount:s,originalSize:p,compressedSize:Math.min(p,m),reductionPercent:h}}catch(t){return console.warn(`PDF compression fallback to original file:`,t),{file:e,previewUrl:``,pageCount:1,originalSize:e.size,compressedSize:e.size,reductionPercent:0}}},qt=async(e,t=1400,n=.76)=>(await Kt(e,t,n)).file,Jt=(e,t=1200,n=1200,r=.75)=>new Promise(async i=>{if(!e||!e.type.startsWith(`image/`)){i(e);return}try{if(typeof createImageBitmap==`function`)try{let a;try{a=await createImageBitmap(e,{resizeWidth:t,resizeQuality:`medium`})}catch{a=await createImageBitmap(e)}let o=a.width,s=a.height;o>s?o>t&&(s=Math.round(s*t/o),o=t):s>n&&(o=Math.round(o*n/s),s=n);let c=document.createElement(`canvas`);c.width=o,c.height=s;let l=c.getContext(`2d`);if(l){l.fillStyle=`#ffffff`,l.fillRect(0,0,o,s),l.imageSmoothingEnabled=!0,l.imageSmoothingQuality=`medium`,l.drawImage(a,0,0,o,s),a.close();let t=await new Promise(e=>c.toBlob(e,`image/jpeg`,r));if(c.width=0,c.height=0,t){let n=e.name.replace(/\.[^/.]+$/,``);i(new File([t],`${n}_compressed.jpg`,{type:`image/jpeg`,lastModified:Date.now()}));return}}}catch(e){console.warn(`createImageBitmap failed, falling back to standard Image loader:`,e)}let a=new Image,o=URL.createObjectURL(e);a.src=o,a.onload=()=>{URL.revokeObjectURL(o);let s=document.createElement(`canvas`),c=a.width,l=a.height;c>l?c>t&&(l=Math.round(l*t/c),c=t):l>n&&(c=Math.round(c*n/l),l=n),s.width=c,s.height=l;let u=s.getContext(`2d`);if(!u){i(e);return}u.fillStyle=`#ffffff`,u.fillRect(0,0,c,l),u.imageSmoothingEnabled=!0,u.imageSmoothingQuality=`medium`,u.drawImage(a,0,0,c,l),s.toBlob(t=>{if(s.width=0,s.height=0,a.src=``,t){let n=e.name.replace(/\.[^/.]+$/,``);i(new File([t],`${n}_compressed.jpg`,{type:`image/jpeg`,lastModified:Date.now()}))}else i(e)},`image/jpeg`,r)},a.onerror=()=>{URL.revokeObjectURL(o),a.src=``,i(e)}}catch(t){console.warn(`Image compression exception:`,t),i(e)}}),Yt=async(e,t=1400,n=1400,r=.78)=>e&&(e.type===`application/pdf`||e.name.toLowerCase().endsWith(`.pdf`)?await qt(e,t,r):e.type.startsWith(`image/`)?await Jt(e,t,n,r):e),Xt=async(e,t=`assets`)=>{let{isFirebase:n,storage:r}=X(),i=e;try{let n=e.type===`application/pdf`||e.name.toLowerCase().endsWith(`.pdf`),r=n?1400:t===`surveys`?800:t===`pm_proofs`?1200:1400;i=await Yt(e,r,r,n?.8:t===`surveys`?.65:.78)}catch(e){console.error(`File compression failed, using original file:`,e)}let a=localStorage.getItem(`assetwatch_force_base64_images`)===`true`;if(n&&r&&!a)try{let e=ye(r,`${t}/${Date.now()}_${i.name}`),n,a=new Promise((e,t)=>{n=setTimeout(()=>t(Error(`Firebase Storage upload timed out after 8s`)),8e3)});try{return await I((await Promise.race([F(e,i),a])).ref)}finally{n!==void 0&&clearTimeout(n)}}catch(e){console.error(`Firebase Storage upload failed or timed out, falling back to base64:`,e)}return new Promise((e,t)=>{let n=new FileReader;n.onloadend=()=>{e(n.result)},n.onerror=t,n.readAsDataURL(i)})},Zt=e=>!e||typeof e!=`string`||!e.trim()?!0:e.includes(`images.unsplash.com`)||e.includes(`photo-1531403009284-440f080d1e12`)||e.includes(`photo-1518455027359-f3f8164ba6bd`)||e.includes(`placeholder`)||e===`-`,Qt=e=>!e||typeof e!=`string`?``:e.replace(/\s*\([^)]*สำรวจ[^)]*\)\s*/g,``).trim(),$t=async(e=!1)=>{Q();let t=JSON.parse(localStorage.getItem(`assetwatch_assets`)||`[]`),n=St(),r=new Set(n),i=t.filter(e=>!r.has(e.id));i.length!==t.length&&$(`assetwatch_assets`,JSON.stringify(i));let{isFirebase:a,db:o}=X();if(a&&o)try{let t=await jt(o);if(t&&t.items&&t.items.length>0){t.deletedIds&&Array.isArray(t.deletedIds)&&wt(t.deletedIds);let n=St(),r=new Set(n),a=t.items.some(e=>r.has(e.id)),s=!t.deletedIds||n.some(e=>!t.deletedIds?.includes(e)),c=t.updatedAt||``,l=``;for(let e of i)e.updatedAt&&e.updatedAt>l&&(l=e.updatedAt);if(!e&&!a&&i.length>=t.items.length&&l>=c)return i;console.log(`[Manifest Engine] Loaded ${t.items.length} assets from manifest (1 Read)!`);let u=Tt(t.items,i,t.deletedIds||[]);if($(`assetwatch_assets`,JSON.stringify(u)),a||s)try{for(let e of n)await R(B(o,`assets`,e)).catch(()=>{});await J(o,u,n),console.log(`[Manifest Engine] Actively purged tombstones from cloud Firestore: ${n.join(`, `)}`)}catch(e){console.warn(`Failed to clean cloud tombstones:`,e)}return u}console.log(`[Manifest Engine] manifests/assets not found on cloud. Auto-generating manifest...`);let n=await M(P(z(o,`assets`))),r=[];if(n.forEach(e=>{r.push({id:e.id,...e.data()})}),r.length===0){let{BLOOD_BAG_ASSETS:e}=await K(async()=>{let{BLOOD_BAG_ASSETS:e}=await import(`./bloodBagAssetsData-eoRhYw__.js`);return{BLOOD_BAG_ASSETS:e}},[],import.meta.url),t=i.length>0?i:[...rt,...e];return await J(o,t),$(`assetwatch_assets`,JSON.stringify(t)),t}return await J(o,r),$(`assetwatch_assets`,JSON.stringify(r)),r}catch(e){Ut(e,`getAssets`),console.error(`Firebase getAssets failed, falling back to localStorage:`,e)}return i},en=async(e,t,n=!1)=>{if(!e.length||!t.length)return{syncedAssets:e,updatedCount:0};let r=new Map,i=[...t].sort((e,t)=>new Date(e.timestamp).getTime()-new Date(t.timestamp).getTime());for(let e of i)e.assetId&&r.set(e.assetId,e);if(r.size===0)return{syncedAssets:e,updatedCount:0};let a=new Set([`ใช้งานได้`,`ชำรุด`,`รอจำหน่าย`,`ขอป้ายรหัสใหม่`,`รอโอน`,`อื่นๆ`]),o=0,s=e.map(e=>{let t=r.get(e.id);if(!t)return e;let n=!1,i=e.imageUrl,s=e.status;return e.imageDeleted===!0||e.hasImage===!1||(t.imageUrl&&t.imageUrl.trim()&&!Zt(t.imageUrl)?(Zt(e.imageUrl)||!e.imageUrl)&&(i=t.imageUrl,n=!0):ft.has(e.id)&&(Zt(e.imageUrl)||!e.imageUrl)&&(i=`./photos/${e.id}.jpg`,n=!0)),t.status&&a.has(t.status)&&t.status!==e.status&&(s=t.status,n=!0),n?(o++,{...e,imageUrl:i,status:s,hasImage:e.hasImage||!!i}):e});if(o===0)return{syncedAssets:e,updatedCount:0};console.log(`[Sync Engine] Auto-synced ${o} assets with latest survey conditions and photos...`);try{$(`assetwatch_assets`,JSON.stringify(s))}catch(e){console.warn(`Failed to update localStorage with synced survey data:`,e)}let{isFirebase:c,db:l}=X();if(n&&c&&l)try{await J(l,s)}catch(e){console.warn(`Failed to save updated assets manifest after survey sync:`,e)}return{syncedAssets:s,updatedCount:o}},tn=async e=>{if(!e)return{imageUrl:null,source:null};try{let t=JSON.parse(localStorage.getItem(`assetwatch_assets`)||`[]`).find(t=>t.id===e);if(t&&(t.imageDeleted===!0||t.hasImage===!1))return{imageUrl:null,source:null};let n=JSON.parse(localStorage.getItem(`assetwatch_surveys`)||`[]`).filter(t=>t.assetId===e&&t.imageUrl&&t.imageUrl.trim()&&!Zt(t.imageUrl)).sort((e,t)=>new Date(t.timestamp).getTime()-new Date(e.timestamp).getTime());if(n.length>0&&n[0].imageUrl)return{imageUrl:n[0].imageUrl,source:`survey`};if(t&&t.imageUrl&&!Zt(t.imageUrl))return{imageUrl:t.imageUrl,source:`asset`}}catch(e){console.warn(`LocalStorage check error in fetchAssetImageOnDemand:`,e)}let t=pt(e);if(t)return{imageUrl:t,source:`survey`};let{isFirebase:n,db:r}=X();if(n&&r)try{let t=await M(P(z(r,`surveys`),_e(`assetId`,`==`,e),Ce(3))),n=null;if(t.forEach(e=>{let t=e.data();t.imageUrl&&!Zt(t.imageUrl)&&!n&&(n=t.imageUrl)}),n){try{let t=JSON.parse(localStorage.getItem(`assetwatch_surveys`)||`[]`),r=t.findIndex(t=>t.assetId===e);r!==-1&&(t[r].imageUrl=n,$(`assetwatch_surveys`,JSON.stringify(t)))}catch{}return{imageUrl:n,source:`survey`}}let i=await j(B(r,`assets`,e));if(i.exists()){let t=i.data();if(t.imageUrl&&!Zt(t.imageUrl)){try{let n=JSON.parse(localStorage.getItem(`assetwatch_assets`)||`[]`),r=n.findIndex(t=>t.id===e);r!==-1&&(n[r].imageUrl=t.imageUrl,$(`assetwatch_assets`,JSON.stringify(n)))}catch{}return{imageUrl:t.imageUrl,source:`asset`}}}}catch(e){console.warn(`On-demand image fetch from Firestore failed:`,e)}return{imageUrl:null,source:null}},nn=async e=>{Q();let t=JSON.parse(localStorage.getItem(`assetwatch_assets`)||`[]`);if(t.some(t=>t.id===e.id))throw Error(`รหัสครุภัณฑ์นี้มีอยู่แล้วในระบบ`);t.push(e),$(`assetwatch_assets`,JSON.stringify(t));let{isFirebase:n,db:r}=X();if(n&&r)try{await N(B(r,`assets`,e.id),Z(e)),await J(r,t);return}catch(e){Ut(e,`addAsset`),console.error(`Firebase addAsset failed, saved to localStorage:`,e)}},rn=async e=>{Q();let t=JSON.parse(localStorage.getItem(`assetwatch_assets`)||`[]`),n=new Set(t.map(e=>e.id)),r=e.filter(e=>!n.has(e.id));t.push(...r),$(`assetwatch_assets`,JSON.stringify(t));let{isFirebase:i,db:a}=X();if(i&&a)try{await Promise.all(r.map(async e=>{await N(B(a,`assets`,e.id),Z(e))})),await J(a,t);return}catch(e){console.error(`Firebase addAssetsBulk failed, saved to localStorage:`,e)}},an=async(e,t)=>{let n={...t};n.note&&n.note.includes(`สำรวจล่าสุด:`)&&(n.note=Qt(n.note)),Q();let r=JSON.parse(localStorage.getItem(`assetwatch_assets`)||`[]`),i=r.findIndex(t=>t.id===e);if(i!==-1)r[i]={...r[i],...n,updatedAt:new Date().toISOString()},$(`assetwatch_assets`,JSON.stringify(r));else{let t={id:e,...n,updatedAt:new Date().toISOString()};r.push(t),$(`assetwatch_assets`,JSON.stringify(r))}if(t.name){let n=t.name;try{let t=JSON.parse(localStorage.getItem(`assetwatch_schedules`)||`[]`),r=!1;t.forEach(t=>{t.assetId===e&&(t.assetName=n,r=!0)}),r&&localStorage.setItem(`assetwatch_schedules`,JSON.stringify(t));let i=JSON.parse(localStorage.getItem(`assetwatch_repairs`)||`[]`),a=!1;i.forEach(t=>{t.assetId===e&&(t.assetName=n,a=!0)}),a&&localStorage.setItem(`assetwatch_repairs`,JSON.stringify(i))}catch(e){console.error(`Error syncing assetName to schedules/repairs:`,e)}}let{isFirebase:a,db:o}=X();if(a&&o)try{let t=new Date().toISOString(),i=Z({...n,updatedAt:n.updatedAt||t});await N(B(o,`assets`,e),i,{merge:!0}),J(o,r)}catch(e){Ut(e,`updateAsset`),console.warn(`Firebase updateAsset cloud sync failed (saved to localStorage):`,e)}},on=async e=>{Ct(e),Q();let t=JSON.parse(localStorage.getItem(`assetwatch_assets`)||`[]`).filter(t=>t.id!==e);localStorage.setItem(`assetwatch_assets`,JSON.stringify(t));let{isFirebase:n,db:r}=X();if(n&&r)try{await R(B(r,`assets`,e)),await J(r,t,[e]);return}catch(e){console.error(`Firebase deleteAsset failed, falling back to localStorage:`,e)}},sn=async(e=!1)=>{Q();let t=JSON.parse(localStorage.getItem(`assetwatch_audits`)||`[]`),{isFirebase:n,db:r}=X();if(n&&r)try{let n=!e&&t.length>0?15:100,i=await M(P(z(r,`audit_trails`),xe(`timestamp`,`desc`),Ce(n))),a=[];if(i.forEach(e=>{a.push({id:e.id,...e.data()})}),a.length===0&&t.length===0)return[];let o=new Map;t.forEach(e=>o.set(e.id,e)),a.forEach(e=>o.set(e.id,e));let s=Array.from(o.values()).sort((e,t)=>new Date(t.timestamp).getTime()-new Date(e.timestamp).getTime()).slice(0,100);return $(`assetwatch_audits`,JSON.stringify(s)),s}catch(e){Ut(e,`getAuditTrails`),console.error(`Firebase getAuditTrails failed, falling back to localStorage:`,e)}return t.slice(0,100).sort((e,t)=>new Date(t.timestamp).getTime()-new Date(e.timestamp).getTime())},cn=async e=>{let t=e.id||`audit-${Date.now()}-${Math.random().toString(36).slice(2,11)}`,n={...e,id:t};Q();try{let e=JSON.parse(localStorage.getItem(`assetwatch_audits`)||`[]`);e.unshift(n),$(`assetwatch_audits`,JSON.stringify(e.slice(0,200)))}catch(e){console.warn(`LocalStorage audit cache update failed:`,e)}let{isFirebase:r,db:i}=X();if(r&&i)try{await N(B(i,`audit_trails`,t),Z(n))}catch(e){Ut(e,`addAuditTrail`),console.error(`Firebase addAuditTrail failed, saved to localStorage:`,e)}return t},ln=e=>{let t=new Map,n=[...e].sort((e,t)=>new Date(e.timestamp).getTime()-new Date(t.timestamp).getTime());for(let e of n){let n=`${e.assetId}__${e.roundId}`;t.set(n,e)}return Array.from(t.values())},un=async(e,t,n)=>{if(e.length>=700)return e;let r=!1,i=new Map;try{let{MASTER_BASE_SURVEYS:e}=await K(async()=>{let{MASTER_BASE_SURVEYS:e}=await import(`./masterSurveysData-BNWmAb_E.js`);return{MASTER_BASE_SURVEYS:e}},[],import.meta.url);e.forEach(e=>i.set(`${e.assetId}__${e.roundId||`round-default`}`,e))}catch(e){console.warn(`Could not load MASTER_BASE_SURVEYS:`,e)}try{let{RESTORED_FURNITURE_SURVEYS:e}=await K(async()=>{let{RESTORED_FURNITURE_SURVEYS:e}=await import(`./restoredSurveysData-BcyTk0Hv.js`);return{RESTORED_FURNITURE_SURVEYS:e}},[],import.meta.url);e.forEach(e=>i.set(`${e.assetId}__${e.roundId||`round-default`}`,e))}catch(e){console.warn(`Could not load RESTORED_FURNITURE_SURVEYS:`,e)}let a=[],o=e.map(e=>{let t=`${e.assetId}__${e.roundId||`round-default`}`;if(i.has(t)){let n=i.get(t),o=!1,s=e.operator,c=e.status,l=e.imageUrl,u=e.roundId||`round-default`;if((!s||s===`undefined`||s===`null`)&&(s=n.operator,o=!0),(!c||c===`undefined`)&&(c=n.status,o=!0),(!l||l===``)&&n.imageUrl&&(l=n.imageUrl,o=!0),(!e.roundId||e.roundId===`undefined`)&&(u=n.roundId||`round-default`,o=!0),o){r=!0;let t={...e,operator:s,status:c,imageUrl:l,roundId:u};return a.push(t),t}}return e}),s=new Map;o.forEach(e=>s.set(`${e.assetId}__${e.roundId||`round-default`}`,e));let c=[];for(let[e,t]of i.entries())s.has(e)||c.push(t);let l=o;if(c.length>0&&(console.log(`[Master Survey Engine] Auto-healing ${c.length} missing base surveys...`),l=[...o,...c],r=!0,a.push(...c)),r){let e=ln(l),r=e.map(e=>e.imageUrl&&e.imageUrl.startsWith(`data:`)?{...e,imageUrl:``}:e);if($(`assetwatch_surveys`,JSON.stringify(r)),t&&n)try{await Nt(n,e)}catch(e){console.warn(`Failed to sync restored surveys to Firestore:`,e)}return e}return l},dn=async(e=!1)=>{Q();let t=JSON.parse(localStorage.getItem(`assetwatch_surveys`)||`[]`),{isFirebase:n,db:r}=X();if(n&&r)try{let i=await Mt(r),a=i&&i.items&&i.items.length<722;if(!e&&!a&&i&&i.items&&i.items.length>0){let e=i.updatedAt||``,n=``;for(let e of t)e.timestamp&&e.timestamp>n&&(n=e.timestamp);if(t.length>=i.items.length&&n>=e)return ln(t).sort((e,t)=>new Date(t.timestamp).getTime()-new Date(e.timestamp).getTime());console.log(`[Manifest Engine] Loaded ${i.items.length} surveys from manifest (1 Read)!`);let r=ln(Et(i.items,t)),a=r.map(e=>e.imageUrl&&e.imageUrl.startsWith(`data:`)?{...e,imageUrl:``}:e);return $(`assetwatch_surveys`,JSON.stringify(a)),r.sort((e,t)=>new Date(t.timestamp).getTime()-new Date(e.timestamp).getTime())}console.log(`[Manifest Engine] manifests/surveys is empty or truncated (${i?.items?.length||0} items). Auto-healing to 722+ verified baseline surveys...`);let o=new Map;try{let{MASTER_BASE_SURVEYS:e}=await K(async()=>{let{MASTER_BASE_SURVEYS:e}=await import(`./masterSurveysData-BNWmAb_E.js`);return{MASTER_BASE_SURVEYS:e}},[],import.meta.url);e.forEach(e=>o.set(`${e.assetId}__${e.roundId||`round-default`}`,e))}catch(e){console.warn(`Could not load MASTER_BASE_SURVEYS in auto-heal:`,e)}i&&i.items&&i.items.forEach(e=>{o.set(`${e.assetId}__${e.roundId||`round-default`}`,{id:e.id,assetId:e.assetId,roundId:e.roundId||`round-default`,status:e.status,operator:e.operator,timestamp:e.timestamp,imageUrl:e.imageUrl})}),t.forEach(e=>o.set(`${e.assetId}__${e.roundId||`round-default`}`,e));let s=ln(await un(ln(Array.from(o.values())),n,r));await Nt(r,s);let c=s.map(e=>e.imageUrl&&e.imageUrl.startsWith(`data:`)?{...e,imageUrl:``}:e);return $(`assetwatch_surveys`,JSON.stringify(c)),s.sort((e,t)=>new Date(t.timestamp).getTime()-new Date(e.timestamp).getTime())}catch(e){Ut(e,`getSurveys`),console.error(`Firebase getSurveys failed, returning local cache:`,e)}let i=ln(await un(t,n,r)),a=i.map(e=>e.imageUrl&&e.imageUrl.startsWith(`data:`)?{...e,imageUrl:``}:e);return $(`assetwatch_surveys`,JSON.stringify(a)),i.sort((e,t)=>new Date(t.timestamp).getTime()-new Date(e.timestamp).getTime())},fn=async e=>{let t=e.id||`survey-${Date.now()}-${Math.random().toString(36).slice(2,11)}`,n={...e,id:t};Q();let r=[];try{let e=JSON.parse(localStorage.getItem(`assetwatch_surveys`)||`[]`);e.push(n),r=ln(e);let t=r.map(e=>e.imageUrl&&e.imageUrl.startsWith(`data:`)?{...e,imageUrl:``}:e);$(`assetwatch_surveys`,JSON.stringify(t))}catch(e){console.warn(`LocalStorage survey cache update failed:`,e)}let{isFirebase:i,db:a}=X();if(i&&a)try{await N(B(a,`surveys`,t),Z(n)),await Nt(a,[n])}catch(e){Ut(e,`addSurvey`),console.error(`Firebase addSurvey failed, but saved locally:`,e)}try{let t={};e.status&&[`ใช้งานได้`,`ชำรุด`,`รอจำหน่าย`,`ขอป้ายรหัสใหม่`,`รอโอน`,`อื่นๆ`].includes(e.status)&&(t.status=e.status),e.imageUrl&&e.imageUrl.trim()&&!Zt(e.imageUrl)&&(t.imageUrl=e.imageUrl),Object.keys(t).length>0&&await an(e.assetId,t)}catch(e){console.warn(`Failed to auto-update asset status/image from survey:`,e)}return t},pn=async(e,t)=>{Q();let n=JSON.parse(localStorage.getItem(`assetwatch_surveys`)||`[]`),r=n.findIndex(t=>t.id===e);if(r!==-1){n[r]={...n[r],...t};let e=n.map(e=>e.imageUrl&&e.imageUrl.startsWith(`data:`)?{...e,imageUrl:``}:e);$(`assetwatch_surveys`,JSON.stringify(e))}let{isFirebase:i,db:a}=X();if(i&&a)try{await N(B(a,`surveys`,e),Z(t),{merge:!0}),r!==-1&&n[r]&&await Nt(a,[n[r]])}catch(e){console.error(`Firebase updateSurvey failed:`,e)}},mn=async(e=!1)=>{Q();let t=JSON.parse(localStorage.getItem(`assetwatch_repairs`)||`[]`),{isFirebase:n,db:r}=X();if(n&&r)try{let n=await Pt(r);if(n&&n.items){let r=n.updatedAt||``,i=``;for(let e of t)e.updatedAt&&e.updatedAt>i&&(i=e.updatedAt);if(!e&&t.length>=n.items.length&&i>=r)return t.sort((e,t)=>new Date(t.updatedAt||0).getTime()-new Date(e.updatedAt||0).getTime());console.log(`[Manifest Engine] Loaded ${n.items.length} repairs from manifest (1 Read)!`);let a=new Map;t.forEach(e=>a.set(e.id,e));let o=new Set,s=n.items.map(e=>{o.add(e.id);let t=a.get(e.id);return t?{...e,symptomImageUrl:e.symptomImageUrl||t.symptomImageUrl,sentProofUrl:e.sentProofUrl||t.sentProofUrl,receivedProofUrl:e.receivedProofUrl||t.receivedProofUrl,symptomImages:e.symptomImages&&e.symptomImages.length>0?e.symptomImages:t.symptomImages,sentProofImages:e.sentProofImages&&e.sentProofImages.length>0?e.sentProofImages:t.sentProofImages,receivedProofImages:e.receivedProofImages&&e.receivedProofImages.length>0?e.receivedProofImages:t.receivedProofImages}:e});for(let e of t)o.has(e.id)||s.push(e);return $(`assetwatch_repairs`,JSON.stringify(s)),s.sort((e,t)=>new Date(t.updatedAt||0).getTime()-new Date(e.updatedAt||0).getTime())}console.log(`[Manifest Engine] manifests/repairs not found on cloud. Auto-generating manifest...`);let i=await M(P(z(r,`repairs`),xe(`updatedAt`,`desc`))),a=[];i.forEach(e=>{a.push({id:e.id,...e.data()})});let o=new Map;t.forEach(e=>o.set(e.id,e)),a.forEach(e=>o.set(e.id,e));let s=Array.from(o.values()).sort((e,t)=>new Date(t.updatedAt||0).getTime()-new Date(e.updatedAt||0).getTime());return await Ft(r,s),$(`assetwatch_repairs`,JSON.stringify(s)),s}catch(e){Ut(e,`getRepairs`),console.error(`Firebase getRepairs failed, falling back to localStorage:`,e)}return t.sort((e,t)=>new Date(t.updatedAt||0).getTime()-new Date(e.updatedAt||0).getTime())},hn=async e=>{let t=`rep-${Date.now()}-${Math.random().toString(36).substr(2,5)}`,n={id:t,...e};Q();let r=[];try{let e=JSON.parse(localStorage.getItem(`assetwatch_repairs`)||`[]`),i=e.findIndex(e=>e.id===t);i===-1?e.push(n):e[i]=n,r=e,$(`assetwatch_repairs`,JSON.stringify(e))}catch(e){console.warn(`LocalStorage addRepair cache failed:`,e)}let{isFirebase:i,db:a}=X();if(i&&a)try{return await N(B(a,`repairs`,t),Z(n)),r.length>0&&await Ft(a,r),t}catch(e){console.error(`Firebase addRepair failed, saved to localStorage:`,e)}return t},gn=async(e,t)=>{Q();let n=[];try{let r=JSON.parse(localStorage.getItem(`assetwatch_repairs`)||`[]`),i=r.findIndex(t=>t.id===e);if(i!==-1)r[i]={...r[i],...t,updatedAt:new Date().toISOString()},$(`assetwatch_repairs`,JSON.stringify(r));else{let n={id:e,...t,updatedAt:new Date().toISOString()};r.push(n),$(`assetwatch_repairs`,JSON.stringify(r))}n=r}catch(e){console.warn(`LocalStorage updateRepair cache failed:`,e)}let{isFirebase:r,db:i}=X();if(r&&i)try{await N(B(i,`repairs`,e),Z(t),{merge:!0}),n.length>0&&Ft(i,n)}catch(e){throw console.error(`Firebase updateRepair failed:`,e),e}},_n=async e=>{Q();let t=[];try{t=JSON.parse(localStorage.getItem(`assetwatch_repairs`)||`[]`).filter(t=>t.id!==e),$(`assetwatch_repairs`,JSON.stringify(t))}catch(e){console.warn(`LocalStorage deleteRepair cache failed:`,e)}let{isFirebase:n,db:r}=X();if(n&&r)try{await R(B(r,`repairs`,e)),await Ft(r,t)}catch(e){throw console.error(`Firebase deleteRepair failed:`,e),e}},vn=async()=>{Q();let e=JSON.parse(localStorage.getItem(`assetwatch_survey_rounds`)||`[]`),{isFirebase:t,db:n}=X();if(t&&n)try{let t=await M(P(z(n,`survey_rounds`))),r=[];if(t.forEach(e=>{r.push({id:e.id,...e.data()})}),r.length===0&&e.length>0){for(let t of e)await N(B(n,`survey_rounds`,t.id),Z(t));return e.sort((e,t)=>new Date(t.dateCreated).getTime()-new Date(e.dateCreated).getTime())}let i=new Map;e.forEach(e=>i.set(e.id,e)),r.forEach(e=>i.set(e.id,e));let a=Array.from(i.values());return localStorage.setItem(`assetwatch_survey_rounds`,JSON.stringify(a)),a.sort((e,t)=>new Date(t.dateCreated).getTime()-new Date(e.dateCreated).getTime())}catch(e){console.error(`Firebase getSurveyRounds failed, returning local cache:`,e)}return e.sort((e,t)=>new Date(t.dateCreated).getTime()-new Date(e.dateCreated).getTime())},yn=async e=>{Q();let t=JSON.parse(localStorage.getItem(`assetwatch_survey_rounds`)||`[]`);t.push(e),localStorage.setItem(`assetwatch_survey_rounds`,JSON.stringify(t));let{isFirebase:n,db:r}=X();if(n&&r)try{await N(B(r,`survey_rounds`,e.id),Z(e))}catch(e){console.error(`Firebase addSurveyRound failed, but saved locally:`,e)}},bn=async(e,t)=>{Q();let n=JSON.parse(localStorage.getItem(`assetwatch_survey_rounds`)||`[]`),r=n.findIndex(t=>t.id===e);if(r!==-1)n[r]={...n[r],...t},localStorage.setItem(`assetwatch_survey_rounds`,JSON.stringify(n));else{let r={id:e,...t};n.push(r),localStorage.setItem(`assetwatch_survey_rounds`,JSON.stringify(n))}let{isFirebase:i,db:a}=X();if(i&&a)try{await N(B(a,`survey_rounds`,e),Z(t),{merge:!0})}catch(e){throw console.error(`Firebase updateSurveyRound failed:`,e),e}},xn=async(e=!1)=>{Q();let t=JSON.parse(localStorage.getItem(`assetwatch_departments`)||`[]`),n=Number(sessionStorage.getItem(`assetwatch_depts_last_fetch`)||0),r=Date.now();if(!e&&t.length>0&&r-n<600*1e3)return t.sort((e,t)=>e.name.localeCompare(t.name,`th`));let{isFirebase:i,db:a}=X();if(i&&a)try{let e=await M(P(z(a,`departments`),xe(`name`,`asc`))),t=[];if(e.forEach(e=>{t.push({id:e.id,...e.data()})}),sessionStorage.setItem(`assetwatch_depts_last_fetch`,String(r)),t.length>0)return localStorage.setItem(`assetwatch_departments`,JSON.stringify(t)),t.sort((e,t)=>e.name.localeCompare(t.name,`th`))}catch(e){console.error(`Firebase getDepartments failed, falling back to localStorage:`,e)}return t.sort((e,t)=>e.name.localeCompare(t.name,`th`))},Sn=async e=>{Q();let t=JSON.parse(localStorage.getItem(`assetwatch_departments`)||`[]`);t.push(e),localStorage.setItem(`assetwatch_departments`,JSON.stringify(t));let{isFirebase:n,db:r}=X();if(n&&r)try{await N(B(r,`departments`,e.id),Z(e));return}catch(e){console.error(`Firebase addDepartment failed, saved to localStorage:`,e)}},Cn=async(e,t)=>{Q();let n=JSON.parse(localStorage.getItem(`assetwatch_departments`)||`[]`),r=n.findIndex(t=>t.id===e);r!==-1&&(n[r]={...n[r],...t},localStorage.setItem(`assetwatch_departments`,JSON.stringify(n)));let{isFirebase:i,db:a}=X();if(i&&a)try{await N(B(a,`departments`,e),Z(t),{merge:!0})}catch(e){console.error(`Firebase updateDepartment failed:`,e)}},wn=async e=>{Q();let t=JSON.parse(localStorage.getItem(`assetwatch_departments`)||`[]`).filter(t=>t.id!==e);localStorage.setItem(`assetwatch_departments`,JSON.stringify(t));let{isFirebase:n,db:r}=X();if(n&&r)try{await R(B(r,`departments`,e))}catch(e){console.error(`Firebase deleteDepartment failed, saved to localStorage:`,e)}},Tn=async()=>{let[e,t,n,r,i,a,o,s,c,l]=await Promise.all([$t(),sn(),mn(),dn(),vn(),xn(),Dn(),Mn(),In(),Un()]),u=o.map(e=>{let{password:t,...n}=e;return n}),d={version:`1.2.0`,exportedAt:new Date().toISOString(),assets:e,audits:t,repairs:n,surveys:r,rounds:i,departments:a,users:u,contracts:s,schedules:c,spareParts:l};return JSON.stringify(d,null,2)},En=async(e,t)=>{try{let n=JSON.parse(e);if(!n.assets||!Array.isArray(n.assets))return{success:!1,message:`โครงสร้างไฟล์สำรองข้อมูลไม่ถูกต้อง (ไม่พบข้อมูลครุภัณฑ์ assets)`};let r=Array.isArray(n.assets)?n.assets:[],i=Array.isArray(n.audits)?n.audits:[],a=Array.isArray(n.repairs)?n.repairs:[],o=Array.isArray(n.surveys)?n.surveys:[],s=Array.isArray(n.rounds)?n.rounds:[],c=Array.isArray(n.departments)?n.departments:[],l=Array.isArray(n.users)?n.users:[],u=Array.isArray(n.contracts)?n.contracts:[],d=Array.isArray(n.schedules)?n.schedules:[],f=Array.isArray(n.spareParts)?n.spareParts:[],p=r.length+i.length+a.length+o.length+s.length+c.length+l.length+u.length+d.length+f.length,m=0,h=(e,n)=>{let r=p>0?Math.min(95,Math.max(1,Math.round(m/p*95))):10;t?.({current:m,total:p,percent:r,currentStep:e,detail:n||`${m} / ${p} รายการ (${r}%)`})};t?.({current:0,total:p,percent:2,currentStep:`กำลังเตรียมข้อมูลและโครงสร้าง...`,detail:`พบข้อมูลทั้งหมด ${p.toLocaleString()} รายการ`});let{isFirebase:g,db:_}=X();if(g&&_){let e=async(e,t,n)=>{if(!(!t||t.length===0))for(let r=0;r<t.length;r+=25){let i=t.slice(r,r+25);await Promise.all(i.map(async t=>{t&&t.id&&await N(B(_,e,t.id),Z(t))})),m+=i.length,h(`กำลังบันทึก${n} ขึ้นระบบคลาวด์...`,`${m} / ${p} รายการ (${n} ${Math.min(r+25,t.length)}/${t.length})`)}};try{await e(`assets`,r,`ข้อมูลครุภัณฑ์`),await e(`surveys`,o,`ผลการสำรวจและรูปภาพ`),await e(`repairs`,a,`เคสแจ้งซ่อม`),await e(`audit_trails`,i,`ประวัติกิจกรรม`),await e(`survey_rounds`,s,`รอบสำรวจ`),await e(`departments`,c,`ข้อมูลหน่วยงาน`),await e(`users`,l,`บัญชีผู้ใช้งาน`),u.length>0&&await e(`pm_contracts`,u,`สัญญา PM`),d.length>0&&await e(`pm_schedules`,d,`แผนบำรุงรักษา PM`),f.length>0&&await e(`spare_parts`,f,`คลังอะไหล่`),h(`กำลังสร้างไฟล์สารบัญคลาวด์ Manifest Index...`,`บันทึกสารบัญครุภัณฑ์, สำรวจ, แจ้งซ่อม, PM และอะไหล่`),r.length>0&&await J(_,r),o.length>0&&await Nt(_,o),a.length>0&&await Ft(_,a);let t=u.length>0?u:JSON.parse(localStorage.getItem(`assetwatch_contracts`)||`[]`),n=d.length>0?d:JSON.parse(localStorage.getItem(`assetwatch_schedules`)||`[]`),p=f.length>0?f:JSON.parse(localStorage.getItem(`assetwatch_spare_parts`)||`[]`);await Lt(_,t,n),await Rt(_,p)}catch(e){Ut(e,`importBackupData`),console.warn(`Firebase batch restore warning, continuing to local storage:`,e)}}else{let e=[{count:r.length,label:`ข้อมูลครุภัณฑ์`},{count:o.length,label:`ผลการสำรวจ`},{count:a.length,label:`เคสแจ้งซ่อม`},{count:i.length,label:`ประวัติกิจกรรม`},{count:s.length+c.length+l.length,label:`การตั้งค่าและผู้ใช้`},{count:u.length+d.length+f.length,label:`สัญญา PM และอะไหล่`}];for(let t of e)m+=t.count,h(`กำลังบันทึก ${t.label}...`,`${m} / ${p} รายการ`),await new Promise(e=>setTimeout(e,80))}return t?.({current:p,total:p,percent:98,currentStep:`กำลังอัปเดตระบบแคช LocalStorage...`,detail:`บันทึกข้อมูลและรีเฟรชหน่วยความจำ`}),$(`assetwatch_assets`,JSON.stringify(r)),$(`assetwatch_audits`,JSON.stringify(i)),$(`assetwatch_repairs`,JSON.stringify(a)),$(`assetwatch_surveys`,JSON.stringify(o)),$(`assetwatch_survey_rounds`,JSON.stringify(s.length>0?s:JSON.parse(localStorage.getItem(`assetwatch_survey_rounds`)||`[]`))),$(`assetwatch_departments`,JSON.stringify(c.length>0?c:ot)),l.length>0&&$(`assetwatch_users`,JSON.stringify(l)),u.length>0&&$(`assetwatch_contracts`,JSON.stringify(u)),d.length>0&&$(`assetwatch_schedules`,JSON.stringify(d)),f.length>0&&$(`assetwatch_spare_parts`,JSON.stringify(f)),t?.({current:p,total:p,percent:100,currentStep:`กู้คืนฐานข้อมูลเสร็จสมบูรณ์ 100%`,detail:`นำเข้าข้อมูลเรียบร้อยทั้งหมด ${p.toLocaleString()} รายการ`}),{success:!0,message:`กู้คืนฐานข้อมูลสำเร็จเรียบร้อยทั้งหมด ${p.toLocaleString()} รายการ (ครุภัณฑ์ ${r.length} รายการ, ผลสำรวจ ${o.length} รายการ)`,stats:{assets:r.length,surveys:o.length,repairs:a.length,audits:i.length,departments:c.length,users:l.length,rounds:s.length,contracts:u.length,schedules:d.length,spareParts:f.length}}}catch(e){return{success:!1,message:`การนำเข้าข้อมูลล้มเหลว: ${e.message}`}}},Dn=async(e=!1)=>{Q();let t=JSON.parse(localStorage.getItem(`assetwatch_users`)||`[]`),n=Number(sessionStorage.getItem(`assetwatch_users_last_fetch`)||0),r=Date.now();if(!e&&t.length>0&&r-n<600*1e3)return t.sort((e,t)=>(t.createdAt||``).localeCompare(e.createdAt||``));let{isFirebase:i,db:a}=X();if(i&&a)try{let e=await M(P(z(a,`users`))),t=[];if(e.forEach(e=>{t.push({id:e.id,...e.data()})}),sessionStorage.setItem(`assetwatch_users_last_fetch`,String(r)),t.length>0)return localStorage.setItem(`assetwatch_users`,JSON.stringify(t)),t.sort((e,t)=>(t.createdAt||``).localeCompare(e.createdAt||``))}catch(e){console.error(`Firebase getUsers failed, falling back to localStorage:`,e)}return(t.length>0?t:st).sort((e,t)=>(t.createdAt||``).localeCompare(e.createdAt||``))},On=async e=>{Q();let t=JSON.parse(localStorage.getItem(`assetwatch_users`)||`[]`),n=t.findIndex(t=>t.id===e.id);n===-1?t.push(e):t[n]=e,localStorage.setItem(`assetwatch_users`,JSON.stringify(t));let{isFirebase:r,db:i}=X();if(r&&i)try{let t=B(i,`users`,e.id),{password:n,...r}=e;await N(t,Z(r));return}catch(e){console.error(`Firebase addOrUpdateUser failed, saved to localStorage:`,e)}},kn=async e=>{Q();let t=JSON.parse(localStorage.getItem(`assetwatch_users`)||`[]`).filter(t=>t.id!==e);localStorage.setItem(`assetwatch_users`,JSON.stringify(t));let{isFirebase:n,db:r}=X();if(n&&r)try{await R(B(r,`users`,e))}catch(e){console.error(`Firebase deleteUser failed, saved to localStorage:`,e)}},An=async e=>{try{await Lt(e,JSON.parse(localStorage.getItem(`assetwatch_contracts`)||`[]`),JSON.parse(localStorage.getItem(`assetwatch_schedules`)||`[]`))}catch(e){console.warn(`Failed to sync PM manifest:`,e)}},jn=(e,t)=>{let n=!1,r=new Map;(e||[]).forEach(e=>r.set(e.id,{...e,assetIds:[...e.assetIds||[]]}));for(let e of t||[])if(e.assetId)if(e.contractId&&r.has(e.contractId)){let t=r.get(e.contractId);t.assetIds.includes(e.assetId)||(t.assetIds.push(e.assetId),n=!0)}else{let t=e.contractId||`INT-PM-${e.assetId}`;if(r.has(t)){let i=r.get(t);i.assetIds.includes(e.assetId)||(i.assetIds.push(e.assetId),n=!0)}else{let i={id:t,contractNumber:t.startsWith(`PM-`)||t.startsWith(`INT-`)?t:`INT-PM-${e.assetId.slice(-6)}`,title:`แผนบำรุงรักษาประจำเครื่อง: ${e.assetName||e.assetId}`,vendorName:`ฝ่ายผู้ดูแลครุภัณฑ์ (บำรุงรักษาภายใน)`,startDate:e.plannedDate||`2026-01-01`,endDate:``,hasNoEndDate:!0,pmFrequency:`custom`,assetIds:[e.assetId],contactPerson:e.operator||`เจ้าหน้าที่ผู้ดูแล`,contactPhone:`-`};r.set(t,i),n=!0}}return{healedContracts:Array.from(r.values()),didHeal:n}},Mn=async()=>{Q();let e=JSON.parse(localStorage.getItem(`assetwatch_contracts`)||`[]`),t=JSON.parse(localStorage.getItem(`assetwatch_schedules`)||`[]`),{isFirebase:n,db:r}=X();if(n&&r)try{let n=await It(r);if(n&&n.contracts){console.log(`[Manifest Engine] Loaded ${n.contracts.length} PM contracts & ${n.schedules?.length||0} schedules from manifest (1 Read)!`);let i=Ot(n.contracts,e),a=t;n.schedules&&n.schedules.length>0&&(a=Dt(n.schedules,t),localStorage.setItem(`assetwatch_schedules`,JSON.stringify(a)));let{healedContracts:o,didHeal:s}=jn(i,a);return localStorage.setItem(`assetwatch_contracts`,JSON.stringify(o)),s&&An(r),o}console.log(`[Manifest Engine] manifests/pm not found on cloud. Auto-generating manifest...`);let i=await M(P(z(r,`pm_contracts`))),a=[];i.forEach(e=>{a.push({id:e.id,...e.data()})});let{healedContracts:o}=jn(a.length>0?a:e.length>0?e:ct,t);if(a.length===0)for(let e of o)await N(B(r,`pm_contracts`,e.id),e);return await Lt(r,o,t),localStorage.setItem(`assetwatch_contracts`,JSON.stringify(o)),o}catch(e){console.error(`Firebase getPMContracts failed, falling back to localStorage:`,e)}let{healedContracts:i,didHeal:a}=jn(e,t);return a&&localStorage.setItem(`assetwatch_contracts`,JSON.stringify(i)),i},Nn=async e=>{Q();let t=JSON.parse(localStorage.getItem(`assetwatch_contracts`)||`[]`);t.push(e),localStorage.setItem(`assetwatch_contracts`,JSON.stringify(t));let{isFirebase:n,db:r}=X();if(n&&r)try{await N(B(r,`pm_contracts`,e.id),Z(e)),await An(r);return}catch(e){console.error(`Firebase addPMContract failed, saved to localStorage:`,e)}},Pn=async(e,t)=>{Q();let n=JSON.parse(localStorage.getItem(`assetwatch_contracts`)||`[]`),r=n.findIndex(t=>t.id===e);if(r!==-1)n[r]={...n[r],...t},localStorage.setItem(`assetwatch_contracts`,JSON.stringify(n));else{let r={id:e,...t};n.push(r),localStorage.setItem(`assetwatch_contracts`,JSON.stringify(n))}let{isFirebase:i,db:a}=X();if(i&&a)try{await N(B(a,`pm_contracts`,e),Z(t),{merge:!0}),An(a)}catch(e){throw console.error(`Firebase updatePMContract failed:`,e),e}},Fn=async e=>{Q();let t=JSON.parse(localStorage.getItem(`assetwatch_contracts`)||`[]`).filter(t=>t.id!==e);localStorage.setItem(`assetwatch_contracts`,JSON.stringify(t));let{isFirebase:n,db:r}=X();if(n&&r)try{await R(B(r,`pm_contracts`,e)),await An(r);return}catch(e){console.error(`Firebase deletePMContract failed, falling back to localStorage:`,e)}},In=async()=>{Q();let e=JSON.parse(localStorage.getItem(`assetwatch_schedules`)||`[]`),t=JSON.parse(localStorage.getItem(`assetwatch_contracts`)||`[]`),{isFirebase:n,db:r}=X();if(n&&r)try{let n=await It(r);if(n&&n.schedules){console.log(`[Manifest Engine] Loaded ${n.schedules.length} PM schedules from manifest (1 Read)!`);let i=Dt(n.schedules,e);localStorage.setItem(`assetwatch_schedules`,JSON.stringify(i));let a=t;n.contracts&&n.contracts.length>0&&(a=Ot(n.contracts,t));let{healedContracts:o,didHeal:s}=jn(a,i);return localStorage.setItem(`assetwatch_contracts`,JSON.stringify(o)),s&&An(r),i}console.log(`[Manifest Engine] manifests/pm not found on cloud. Auto-generating manifest...`);let i=await M(P(z(r,`pm_schedules`))),a=[];i.forEach(e=>{a.push({id:e.id,...e.data()})});let o=a.length>0?a:e.length>0?e:lt,{healedContracts:s}=jn(t,o);if(a.length===0)for(let e of o)await N(B(r,`pm_schedules`,e.id),Z(e));return await Lt(r,s,o),localStorage.setItem(`assetwatch_contracts`,JSON.stringify(s)),localStorage.setItem(`assetwatch_schedules`,JSON.stringify(o)),o}catch(e){console.error(`Firebase getPMSchedules failed, falling back to localStorage:`,e)}return e},Ln=async e=>{Q();let t=JSON.parse(localStorage.getItem(`assetwatch_schedules`)||`[]`);t.push(e),localStorage.setItem(`assetwatch_schedules`,JSON.stringify(t));let{isFirebase:n,db:r}=X();if(n&&r)try{await N(B(r,`pm_schedules`,e.id),Z(e)),await An(r);return}catch(e){console.error(`Firebase addPMSchedule failed, saved to localStorage:`,e)}},Rn=async(e,t)=>{Q();let n=JSON.parse(localStorage.getItem(`assetwatch_schedules`)||`[]`),r=n.findIndex(t=>t.id===e);if(r!==-1)n[r]={...n[r],...t},localStorage.setItem(`assetwatch_schedules`,JSON.stringify(n));else{let r={id:e,...t};n.push(r),localStorage.setItem(`assetwatch_schedules`,JSON.stringify(n))}let{isFirebase:i,db:a}=X();if(i&&a)try{await N(B(a,`pm_schedules`,e),Z(t),{merge:!0}),An(a)}catch(e){throw console.error(`Firebase updatePMSchedule failed:`,e),e}},zn=async(e=!1)=>{Q();let t=JSON.parse(localStorage.getItem(`assetwatch_pm_notifications`)||`[]`),{isFirebase:n,db:r}=X();if(n&&r)try{let e=await M(P(z(r,`pm_notifications`),Ce(30))),n=[];if(e.forEach(e=>{n.push({id:e.id,...e.data()})}),n.length>0){let e=new Map;t.forEach(t=>e.set(t.id,t)),n.forEach(t=>e.set(t.id,t));let r=Array.from(e.values()).slice(-50);return localStorage.setItem(`assetwatch_pm_notifications`,JSON.stringify(r)),r}return t}catch(e){console.error(`Firebase getPMNotifications failed, falling back to localStorage:`,e)}return t},Bn=async e=>{Q();let t=JSON.parse(localStorage.getItem(`assetwatch_pm_notifications`)||`[]`);t.push(e),localStorage.setItem(`assetwatch_pm_notifications`,JSON.stringify(t));let{isFirebase:n,db:r}=X();if(n&&r)try{await N(B(r,`pm_notifications`,e.id),Z(e));return}catch(e){console.error(`Firebase addPMNotification failed, saved to localStorage:`,e)}},Vn=async(e,t)=>{Q();let n=JSON.parse(localStorage.getItem(`assetwatch_pm_notifications`)||`[]`),r=n.findIndex(t=>t.id===e);if(r!==-1)n[r]={...n[r],...t},localStorage.setItem(`assetwatch_pm_notifications`,JSON.stringify(n));else{let r={id:e,...t};n.push(r),localStorage.setItem(`assetwatch_pm_notifications`,JSON.stringify(n))}let{isFirebase:i,db:a}=X();if(i&&a)try{await N(B(a,`pm_notifications`,e),Z(t),{merge:!0})}catch(e){throw console.error(`Firebase updatePMNotification failed:`,e),e}},Hn=async e=>{Q();let t=JSON.parse(localStorage.getItem(`assetwatch_schedules`)||`[]`).filter(t=>t.id!==e);localStorage.setItem(`assetwatch_schedules`,JSON.stringify(t));let{isFirebase:n,db:r}=X();if(n&&r)try{await R(B(r,`pm_schedules`,e)),await An(r)}catch(e){console.error(`Firebase deletePMSchedule failed, falling back to localStorage:`,e)}},Un=async(e=!1)=>{Q();let t=JSON.parse(localStorage.getItem(`assetwatch_spare_parts`)||`[]`),{isFirebase:n,db:r}=X();if(n&&r)try{let e=await Y(r);if(e&&e.items)return console.log(`[Manifest Engine] Loaded ${e.items.length} spare parts from manifest (1 Read)!`),$(`assetwatch_spare_parts`,JSON.stringify(e.items)),e.items;console.log(`[Manifest Engine] manifests/spare_parts not found on cloud. Auto-generating manifest...`);let n=await M(P(z(r,`spare_parts`))),i=[];if(n.forEach(e=>{i.push(e.data())}),i.length===0&&t.length===0){let e=W;for(let t of e)await N(B(r,`spare_parts`,t.id),Z(t));return await Rt(r,e),$(`assetwatch_spare_parts`,JSON.stringify(e)),e}let a=new Map;t.forEach(e=>a.set(e.id,e)),i.forEach(e=>a.set(e.id,e));let o=Array.from(a.values());return await Rt(r,o),$(`assetwatch_spare_parts`,JSON.stringify(o)),o}catch(e){console.error(`Failed to fetch spare parts from Firestore, falling back to LocalStorage:`,e)}return t},Wn=async e=>{let t={...e,updatedAt:e.updatedAt||new Date().toISOString()},n=JSON.parse(localStorage.getItem(`assetwatch_spare_parts`)||`[]`),r=n.findIndex(t=>t.id===e.id);r===-1?n.push(t):n[r]=t,$(`assetwatch_spare_parts`,JSON.stringify(n));let{isFirebase:i,db:a}=X();if(i&&a)try{await N(B(a,`spare_parts`,e.id),Z(t)),await Rt(a,n)}catch(e){console.error(`Failed to save spare part to Firestore, falling back to LocalStorage:`,e)}},Gn=async e=>{let t=JSON.parse(localStorage.getItem(`assetwatch_spare_parts`)||`[]`).filter(t=>t.id!==e);localStorage.setItem(`assetwatch_spare_parts`,JSON.stringify(t));let{isFirebase:n,db:r}=X();if(n&&r)try{await R(B(r,`spare_parts`,e)),await Rt(r,t)}catch(e){console.error(`Failed to delete spare part from Firestore, falling back to LocalStorage:`,e)}},Kn=async()=>{[`assetwatch_assets`,`assetwatch_audits`,`assetwatch_users`,`assetwatch_repairs`,`assetwatch_surveys`,`assetwatch_departments`,`assetwatch_contracts`,`assetwatch_schedules`,`assetwatch_pm_notifications`,`assetwatch_survey_rounds`,`assetwatch_spare_parts`].forEach(e=>localStorage.removeItem(e));let{isFirebase:e,db:t}=X();if(e&&t){for(let e of[`assets`,`audit_trails`,`repairs`,`surveys`,`survey_rounds`,`departments`,`users`,`pm_contracts`,`pm_schedules`,`pm_notifications`,`spare_parts`,`manifests`])try{let n=await M(P(z(t,e))),r=[];n.forEach(n=>{r.push(R(B(t,e,n.id)))}),await Promise.all(r)}catch(t){console.error(`Failed to clear Firestore collection ${e}:`,t)}try{let{BLOOD_BAG_ASSETS:e}=await K(async()=>{let{BLOOD_BAG_ASSETS:e}=await import(`./bloodBagAssetsData-eoRhYw__.js`);return{BLOOD_BAG_ASSETS:e}},[],import.meta.url),n=[...rt,...e];for(let e of n)await N(B(t,`assets`,e.id),Z(e));for(let e of it)await N(B(t,`audit_trails`,e.id),Z(e));for(let e of st)await N(B(t,`users`,e.id),Z(e));for(let e of at)await N(B(t,`repairs`,e.id),Z(e));for(let e of ot)await N(B(t,`departments`,e.id),Z(e));for(let e of ct)await N(B(t,`pm_contracts`,e.id),Z(e));for(let e of lt)await N(B(t,`pm_schedules`,e.id),Z(e));for(let e of dt)await N(B(t,`pm_notifications`,e.id),Z(e));for(let e of W)await N(B(t,`spare_parts`,e.id),Z(e));let r={id:`round-default`,name:`รอบสำรวจประจำปีงบประมาณ 2569 (ปีปัจจุบัน)`,dateCreated:new Date().toISOString(),status:`active`,totalAssets:n.length,surveyedAssets:0,completionRate:0,statusBreakdown:{ใช้งานได้:0,ชำรุด:0,รอจำหน่าย:0,ขอป้ายรหัสใหม่:0,รอโอน:0,อื่นๆ:0},operator:`ระบบอัตโนมัติ`};await N(B(t,`survey_rounds`,r.id),Z(r)),await J(t,n),await Nt(t,[]),await Ft(t,at),await Lt(t,ct,lt),await Rt(t,W)}catch(e){throw console.error(`Failed to seed Firestore initial data after clear:`,e),e}}Q()},qn=e=>{let t=e.trim().toLowerCase();return t.includes(`@`)?t:`${t}@assetwatch.local`},Jn=e=>{let t=e.trim();return t?t.length<6?`${t}_amis`:t:``},Yn=async(e,t,n)=>{let{isConfigured:r,auth:i}=Ke(),a=qn(e),o=e.trim().toLowerCase();if(r&&i){let e=Jn(t),r=!1;try{await be(i,a,e),r=!0}catch(s){if(console.warn(`Firebase Auth sign-in failed:`,s.code),e!==t&&t.length>=6)try{await be(i,a,t),r=!0}catch{}if(!r)if(s.code===`auth/user-not-found`||s.code===`auth/invalid-credential`){let s=n.find(e=>e.username.toLowerCase()===o);if(s&&(s.password===t||o===`admin`&&(t===`admin`||t===`123456`||t===`admin123`)||!s.password&&(t===`admin`||t===`123456`||t===`123`)))try{await L(i,a,e),r=!0}catch(e){if(console.error(`Failed to auto-provision seed user:`,e),e.code===`auth/email-already-in-use`)try{await be(i,a,t),r=!0}catch{throw Error(`รหัสผ่านไม่ถูกต้อง กรุณาตรวจสอบรหัสผ่านของคุณ`)}else throw Error(`การลงทะเบียนผู้ใช้ล้มเหลว: ${e.message||e.code}`)}else throw Error(`ชื่อผู้ใช้งานหรือรหัสผ่านไม่ถูกต้อง`)}else if(s.code===`auth/wrong-password`)throw Error(`รหัสผ่านไม่ถูกต้อง กรุณาลองใหม่อีกครั้ง`);else if(s.code===`auth/too-many-requests`)throw Error(`มีการพยายามเข้าสู่ระบบผิดหลายครั้ง โปรดรอสักครู่แล้วลองใหม่`);else throw Error(s.message||`การเข้าสู่ระบบล้มเหลว`)}}let s=n.find(e=>e.username.toLowerCase()===o);if(!s)throw Error(`ไม่พบข้อมูลโปรไฟล์ผู้ใช้งานในระบบ`);if(s.isBlocked)throw i&&await A(i),Error(`🚫 บัญชีนี้ถูกระงับการใช้งานชั่วคราว กรุณาติดต่อผู้ดูแลระบบ`);return s},Xn=async(e,t)=>{let n=Ve();if(!n)return;let r=qn(e),i=Jn(t),a=O(n,`RegisterUser_${Date.now()}`),o=Se(a);try{await L(o,r,i)}catch(e){if(e.code===`auth/email-already-in-use`)console.log(`User already exists in Firebase Auth, profile updated.`);else throw console.error(`Error creating user in Firebase Auth:`,e),e}finally{try{await Ee(a)}catch{}}},Zn=async()=>{let{auth:e}=Ke();if(e)try{await A(e)}catch(e){console.error(`Sign out error:`,e)}localStorage.removeItem(`assetwatch_session`)},Qn=async e=>{let{isConfigured:t,auth:n}=Ke();if(!t||!n||n.currentUser)return;let r=e;if(!r){let e=localStorage.getItem(`assetwatch_session`);if(e)try{r=JSON.parse(e)}catch{}}if(r&&r.username){let e=qn(r.username),t=Jn(r.password||`admin`);try{await be(n,e,t),console.log(`[Auth] Restored Firebase Auth session for:`,e);return}catch(r){if(r.code===`auth/user-not-found`||r.code===`auth/invalid-credential`)try{await L(n,e,t),console.log(`[Auth] Created & signed in user in Firebase Auth:`,e);return}catch(e){console.warn(`[Auth] Auto-creation failed:`,e)}else console.warn(`[Auth] Sign in attempt with saved session failed:`,r.code)}}try{await we(n),console.log(`[Auth] Authenticated anonymously with Firebase Auth for security rules`)}catch(e){console.warn(`[Auth] Anonymous authentication attempt failed (enable Anonymous or Email/Password in Firebase Console):`,e)}},$n=(0,H.lazy)(()=>K(()=>import(`./Module1_Database-BSKXUbyw.js`).then(e=>({default:e.Module1_Database})),__vite__mapDeps([0,1,2,3]),import.meta.url)),er=(0,H.lazy)(()=>K(()=>import(`./Module2_ScanSurvey-D_ksmh8o.js`).then(e=>({default:e.Module2_ScanSurvey})),__vite__mapDeps([4,1,2,3,5]),import.meta.url)),tr=(0,H.lazy)(()=>K(()=>import(`./Module3_AddAsset-T3bCCKxY.js`).then(e=>({default:e.Module3_AddAsset})),__vite__mapDeps([6,1,7,2,3]),import.meta.url)),nr=(0,H.lazy)(()=>K(()=>import(`./Module4_Dispose-KOGRCSES.js`).then(e=>({default:e.Module4_Dispose})),__vite__mapDeps([8,1,2,3]),import.meta.url)),rr=(0,H.lazy)(()=>K(()=>import(`./Module5_Transfer-BEp32Psj.js`).then(e=>({default:e.Module5_Transfer})),__vite__mapDeps([9,1,2,3]),import.meta.url)),ir=(0,H.lazy)(()=>K(()=>import(`./Module6_AuditTrail-BRyrzuyt.js`).then(e=>({default:e.Module6_AuditTrail})),__vite__mapDeps([10,1,2,3]),import.meta.url)),ar=(0,H.lazy)(()=>K(()=>import(`./Module7_Settings-BMweQbDg.js`).then(e=>({default:e.Module7_Settings})),__vite__mapDeps([11,1,2,3]),import.meta.url)),or=(0,H.lazy)(()=>K(()=>import(`./Module8_Departments-D_rPixBN.js`).then(e=>({default:e.Module8_Departments})),__vite__mapDeps([12,1,2,3,5]),import.meta.url)),sr=(0,H.lazy)(()=>K(()=>import(`./Module9_AccessControl-BOGVoCQl.js`).then(e=>({default:e.Module9_AccessControl})),__vite__mapDeps([13,1,2,3]),import.meta.url)),cr=(0,H.lazy)(()=>K(()=>import(`./Module10_Maintenance-B_h6ks6J.js`).then(e=>({default:e.Module10_Maintenance})),__vite__mapDeps([14,1,2,3]),import.meta.url)),lr=(0,H.lazy)(()=>K(()=>import(`./Module11_QualityDocs-BeauZB1s.js`).then(e=>({default:e.Module11_QualityDocs})),__vite__mapDeps([15,1,2,3]),import.meta.url)),ur=(0,H.lazy)(()=>K(()=>import(`./Module12_SpareParts-C6Bdauay.js`).then(e=>({default:e.Module12_SpareParts})),__vite__mapDeps([16,1,2,3]),import.meta.url)),dr=()=>(0,U.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,alignItems:`center`,justifyContent:`center`,minHeight:`50vh`,gap:`1rem`,color:`#64748b`},children:[(0,U.jsx)(`div`,{style:{width:`36px`,height:`36px`,border:`3px solid #e2e8f0`,borderTopColor:`#2563eb`,borderRadius:`50%`,animation:`spin 0.8s linear infinite`}}),(0,U.jsx)(`span`,{style:{fontSize:`0.95rem`,fontWeight:500},children:`กำลังโหลดข้อมูลโมดูล...`})]});function fr(){let[e,n]=(0,H.useState)(()=>{let e=Ke(),t=localStorage.getItem(`assetwatch_demo_bypass`);return!e.isConfigured&&t!==`true`}),[r,i]=(0,H.useState)(()=>localStorage.getItem(`assetwatch_active_tab`)||`dashboard`),o=e=>{i(e),localStorage.setItem(`assetwatch_active_tab`,e)},[s,c]=(0,H.useState)(()=>{let e=localStorage.getItem(`assetwatch_theme`);return e===`dark`||e===`light`?e:window.matchMedia(`(prefers-color-scheme: dark)`).matches?`dark`:`light`}),l=(e,t)=>{try{let t=localStorage.getItem(e);if(t)return JSON.parse(t)}catch{}return t},[u,d]=(0,H.useState)(()=>l(`assetwatch_assets`,[]).map(e=>e.imageDeleted===!0||e.hasImage===!1?e:ft.has(e.id)&&(!e.imageUrl||Zt(e.imageUrl))?{...e,imageUrl:`./photos/${e.id}.jpg`,hasImage:!0}:e)),[p,m]=(0,H.useState)(()=>l(`assetwatch_audits`,[])),[h,g]=(0,H.useState)(()=>l(`assetwatch_repairs`,[])),[_,v]=(0,H.useState)(()=>l(`assetwatch_surveys`,[])),[y,b]=(0,H.useState)(()=>l(`assetwatch_survey_rounds`,[])),[x,te]=(0,H.useState)(()=>l(`assetwatch_survey_rounds`,[]).find(e=>e.status===`active`)||null),[C,re]=(0,H.useState)(()=>l(`assetwatch_departments`,[])),[w,T]=(0,H.useState)(()=>l(`assetwatch_users`,st)),[E,ae]=(0,H.useState)(()=>l(`assetwatch_contracts`,[])),[ce,le]=(0,H.useState)(()=>l(`assetwatch_schedules`,[])),[ue,pe]=(0,H.useState)(()=>l(`assetwatch_pm_notifications`,[])),[me,D]=(0,H.useState)(()=>l(`assetwatch_spare_parts`,[])),[ge,O]=(0,H.useState)(!1),[k,_e]=(0,H.useState)(()=>{let e=localStorage.getItem(`assetwatch_session`);if(e)try{return JSON.parse(e)}catch(e){console.error(`Failed to parse active user session:`,e)}return null}),A=(0,H.useMemo)(()=>{if(!k)return[];if(k.role===`admin`||k.role===`manager`)return ue;let e=k.department;return e?ue.filter(t=>{if(t.department)return t.department===e;if(t.assetId)return u.find(e=>e.id===t.assetId)?.department===e;for(let n of u)if(t.title.includes(n.id)||t.message.includes(n.id))return n.department===e;for(let n of E)if(t.title.includes(n.contractNumber)||t.message.includes(n.contractNumber)||t.message.includes(n.title))return!!(n.department&&n.department===e||n.assetIds&&n.assetIds.some(t=>u.find(e=>e.id===t)?.department===e));return!1}):ue},[ue,k,u,E]),[ve,ye]=(0,H.useState)(``),[j,M]=(0,H.useState)(``),[N,P]=(0,H.useState)(null),be=(0,H.useRef)(null),F=(0,H.useMemo)(()=>w.map(e=>{let t=e.role===`admin`?`👑 แอดมินสูงสุด`:e.role===`manager`?`💼 ผู้บริหาร`:e.role===`head`?`👔 หัวหน้า (${e.department||`ไม่ระบุฝ่าย`})`:`🔧 ปฏิบัติงาน (${e.department||`ไม่ระบุฝ่าย`})`;return{value:e.username,label:`${e.name} (${e.username})`,sublabel:t,badge:e.isBlocked?`🚫 ถูกระงับสิทธิ์`:void 0}}),[w]),[xe,Se]=(0,H.useState)(null),[I,Ce]=(0,H.useState)(null),[we,Te]=(0,H.useState)(``),[L,R]=(0,H.useState)(``),[z,Ee]=(0,H.useState)(``),[B,De]=(0,H.useState)(``),[Oe,ke]=(0,H.useState)(`ใช้งานได้`),[V,Ae]=(0,H.useState)(``),[je,Me]=(0,H.useState)(null),[Ne,Pe]=(0,H.useState)(null),[Fe,Le]=(0,H.useState)(!1),Re=(0,H.useMemo)(()=>{let e=new Set;L&&L.trim()&&e.add(L.trim());let t=C.find(e=>e.name.toLowerCase()===z.trim().toLowerCase());return t&&Array.isArray(t.locations)&&t.locations.forEach(t=>{t&&t.trim()&&e.add(t.trim())}),C.forEach(t=>{Array.isArray(t.locations)&&t.locations.forEach(t=>{t&&t.trim()&&e.add(t.trim())})}),u.forEach(t=>{t.department===z&&t.location&&t.location.trim()&&e.add(t.location.trim())}),u.forEach(t=>{t.location&&t.location.trim()&&e.add(t.location.trim())}),Array.from(e)},[z,L,C,u]),ze=(0,H.useMemo)(()=>{let e=new Set;return z&&z.trim()&&e.add(z.trim()),C.forEach(t=>{t.name&&t.name.trim()&&e.add(t.name.trim())}),u.forEach(t=>{t.department&&t.department.trim()&&e.add(t.department.trim())}),Array.from(e)},[z,C,u]);(0,H.useEffect)(()=>{document.documentElement.setAttribute(`data-theme`,s),localStorage.setItem(`assetwatch_theme`,s)},[s]);let Be=async(e,t,n,r)=>{let i=new Date().toISOString().split(`T`)[0],a=new Date;a.setDate(a.getDate()+7);let o=a.toISOString().split(`T`)[0],s=new Map(r.map(e=>[e.id,e])),c=[];for(let n of e)if(n.status===`pending`){let e=n.plannedDate<i,r=n.plannedDate>=i&&n.plannedDate<=o;if(e||r){let r=e?`pm_overdue`:`pm_upcoming`;if(!t.some(e=>e.type===r&&e.message.includes(n.assetId))){let t=s.get(n.assetId),a={id:`notif-${Date.now()}-${n.id}`,title:e?`🔴 แผน PM เลยกำหนดตรวจเช็ค (${n.assetId})`:`📅 ใกล้ถึงกำหนดบำรุงรักษา PM (${n.assetId})`,message:e?`ครุภัณฑ์ ${n.assetName} รหัส ${n.assetId} เลยกำหนดเข้าตรวจบำรุงรักษา PM เมื่อวันที่ ${n.plannedDate}`:`ครุภัณฑ์ ${n.assetName} รหัส ${n.assetId} มีแผนเข้าตรวจบำรุงรักษา PM ในวันที่ ${n.plannedDate}`,targetDate:i,isRead:!1,type:r,linkTo:`module10_pm`,assetId:n.assetId,department:t?.department||``};c.push(a)}}}let l=new Date;l.setDate(l.getDate()+90);let u=l.toISOString().split(`T`)[0];for(let e of n)if(e.endDate>=i&&e.endDate<=u&&!t.some(t=>t.type===`contract_expiring`&&t.message.includes(e.contractNumber))){let t=e.department||``;!t&&e.assetIds&&e.assetIds.length>0&&(t=s.get(e.assetIds[0])?.department||``);let n={id:`notif-${Date.now()}-${e.id}`,title:`⚠️ สัญญา PM ใกล้หมดอายุ (${e.contractNumber})`,message:`สัญญาบำรุงรักษาโครงการ "${e.title}" เลขที่ ${e.contractNumber} กำลังจะหมดอายุในวันที่ ${e.endDate} (กรุณาดำเนินการจัดทำสัญญาใหม่ล่วงหน้า 3 เดือน)`,targetDate:i,isRead:!1,type:`contract_expiring`,linkTo:`module10_pm`,department:t};c.push(n)}c.length>0&&await Promise.all(c.map(e=>Bn(e)))},Ve=(0,H.useRef)(0),He=(0,H.useRef)(null),[Ue,We]=(0,H.useState)(!1),[Ge,qe]=(0,H.useState)(!1),Je=(0,H.useRef)(null),Ye=(0,H.useRef)(null),Xe=(0,H.useRef)(null);(0,H.useEffect)(()=>()=>{Je.current&&clearTimeout(Je.current),Ye.current&&clearTimeout(Ye.current),Xe.current&&clearTimeout(Xe.current)},[]);let Ze=async(e=!1,t=!1)=>{if(He.current)return He.current;We(!0),qe(!1);let n=(async()=>{try{let n=async(e,t)=>{try{return await e()}catch(e){return console.warn(`Dataset fetch fallback to local:`,e),t}},[r,i,a,o,s,c,l,f,ee,x,ne]=await Promise.all([n(()=>$t(t),u.length>0?u:[]),n(()=>sn(t),p),n(()=>mn(t),h),n(()=>dn(t),_),n(vn,y),n(()=>xn(t),C),n(()=>Dn(t),w),n(Mn,E),n(In,ce),n(()=>zn(t),ue),n(()=>Un(t),me)]),{syncedAssets:S}=await en(r,o,!1);d(S),m(i),g(a),v(o),b(s),re(c),T(l),ae(f),le(ee),pe(x),D(ne);let ie=Date.now();(e||ie-Ve.current>600*1e3)&&(Ve.current=ie,Be(ee,x,f,S).then(()=>zn()).then(e=>pe(e)).catch(e=>console.warn(`Background PM check skipped:`,e))),te(s.find(e=>e.status===`active`)||null),qe(!0),Je.current&&clearTimeout(Je.current),Je.current=setTimeout(()=>{qe(!1)},1800)}catch(e){console.error(`Error fetching datasets:`,e)}finally{He.current=null,We(!1)}})();return He.current=n,n},[Qe,rt]=(0,H.useState)(!1),[it,at]=(0,H.useState)(!0),[ot,ct]=(0,H.useState)(!1),[lt,W]=(0,H.useState)(null),ut=(0,H.useRef)(0),G=it||Qe||Ue,dt=ot||Ge,pt=async(e=!0)=>{let t=typeof e==`boolean`?e:!0,n=Date.now();if(!(G||n-ut.current<4e3)){ut.current=n,rt(!0),ct(!1),W(`กำลังดึงข้อมูลอัปเดตและซิงค์เฉพาะเครื่องนี้...`);try{try{sessionStorage.removeItem(`assetwatch_draft_survey_id`)}catch{}await Ze(!0,t),ct(!0),W(`✓ รีเฟรชและซิงค์ข้อมูลเครื่องนี้สำเร็จ (${new Date().toLocaleTimeString(`th-TH`,{hour:`2-digit`,minute:`2-digit`,second:`2-digit`})} น.)`),Ye.current&&clearTimeout(Ye.current),Ye.current=setTimeout(()=>{rt(!1),ct(!1)},1200),Xe.current&&clearTimeout(Xe.current),Xe.current=setTimeout(()=>{W(null)},3500)}catch(e){console.error(`Device refresh error:`,e),rt(!1),W(`⚠️ ซิงค์ข้อมูลไม่สำเร็จ: `+(e?.message||`กรุณาลองใหม่อีกครั้ง`)),Xe.current&&clearTimeout(Xe.current),Xe.current=setTimeout(()=>{W(null)},4e3)}}};(0,H.useEffect)(()=>{Qn(k)},[k]),(0,H.useEffect)(()=>{if(!e){u&&u.length>0||localStorage.getItem(`assetwatch_assets`)!==null?at(!1):at(!0),ct(!1);let e=setTimeout(()=>{at(!1)},3e3);return Ze(!1,!1).then(()=>{clearTimeout(e),ct(!0),setTimeout(()=>{at(!1),ct(!1)},1e3)}).catch(()=>{clearTimeout(e),at(!1)}),()=>clearTimeout(e)}},[e]);let[mt,ht]=(0,H.useState)(()=>typeof window<`u`&&sessionStorage.getItem(`assetwatch_quota_exceeded`)===`true`),[gt,K]=(0,H.useState)(()=>typeof window<`u`&&sessionStorage.getItem(`assetwatch_quota_exceeded`)===`true`);(0,H.useEffect)(()=>{let e=()=>{ht(!0),K(!0)},t=()=>{ht(!1),K(!1)};return window.addEventListener(`assetwatch-quota-exceeded`,e),window.addEventListener(`assetwatch-quota-resolved`,t),()=>{window.removeEventListener(`assetwatch-quota-exceeded`,e),window.removeEventListener(`assetwatch-quota-resolved`,t)}},[]);let _t=async()=>{try{Ht(),await Ze(!0,!1),ht(!1),K(!1),W(`✓ ตรวจสอบการเชื่อมต่อสำเร็จ โควตาพร้อมใช้งานแล้ว`),setTimeout(()=>W(null),3e3)}catch(e){Ut(e,`retryQuotaCheck`)&&(ht(!0),K(!0))}};(0,H.useEffect)(()=>{!k&&!e&&Dn().then(e=>{T(e)}).catch(e=>console.error(`Failed to sync users on mount:`,e))},[k,e]),(0,H.useEffect)(()=>{if(!k)return;let e,t=0,n=()=>{J(),alert(`🔒 ระบบได้นำคุณออกจากระบบโดยอัตโนมัติ เนื่องจากไม่มีการเคลื่อนไหวหรือใช้งานติดต่อกันเกิน 30 นาที เพื่อความปลอดภัยของข้อมูลพัสดุ`)},r=()=>{let r=Date.now();t>0&&r-t<1e3||(t=r,e!==void 0&&clearTimeout(e),e=setTimeout(n,18e5))},i=[`mousemove`,`keydown`,`mousedown`,`click`,`scroll`,`touchstart`];return i.forEach(e=>{window.addEventListener(e,r)}),r(),()=>{e&&clearTimeout(e),i.forEach(e=>{window.removeEventListener(e,r)})}},[k]);let q=()=>{localStorage.setItem(`assetwatch_demo_bypass`,`true`),n(!1),_e(null),localStorage.removeItem(`assetwatch_session`),localStorage.removeItem(`assetwatch_operator`)},vt=()=>{localStorage.removeItem(`assetwatch_demo_bypass`),n(!0),o(`dashboard`),_e(null),localStorage.removeItem(`assetwatch_session`),localStorage.removeItem(`assetwatch_operator`)},yt=async e=>{await On(e),T(t=>[...t.filter(t=>t.id!==e.id),e])},bt=async(e,t)=>{let n=w.find(t=>t.id===e);if(n){let r={...n,...t};await On(r),T(t=>t.map(t=>t.id===e?r:t)),k&&k.id===e&&(_e(r),localStorage.setItem(`assetwatch_session`,JSON.stringify(r)))}},xt=async e=>{await kn(e),T(t=>t.filter(t=>t.id!==e))},St=async e=>{await Nn(e),ae(t=>[...t.filter(t=>t.id!==e.id),e])},Ct=async(e,t)=>{await Pn(e,t),ae(n=>n.map(n=>n.id===e?{...n,...t}:n))},wt=async e=>{let t=ce.filter(t=>t.contractId===e);for(let e of t)await Hn(e.id);await Fn(e),ae(t=>t.filter(t=>t.id!==e)),le(t=>t.filter(t=>t.contractId!==e))},Tt=async e=>{await Ln(e),le(t=>[...t.filter(t=>t.id!==e.id),e])},Et=async(e,t)=>{await Rn(e,t),le(n=>n.map(n=>n.id===e?{...n,...t}:n))},Dt=async e=>{await Hn(e),le(t=>t.filter(t=>t.id!==e))},Ot=async(e,t)=>{await Vn(e,t),pe(n=>n.map(n=>n.id===e?{...n,...t}:n))},kt=async e=>{await Wn(e),D(t=>[...t.filter(t=>t.id!==e.id),e])},At=async e=>{await Wn(e),D(t=>t.map(t=>t.id===e.id?e:t))},jt=async e=>{await Gn(e),D(t=>t.filter(t=>t.id!==e))},J=async()=>{await Zn(),_e(null),o(`dashboard`)},Mt=async e=>{if(e.preventDefault(),P(null),!ve.trim()){P(`กรุณาเลือกหรือระบุชื่อผู้ใช้งาน`);return}let t=w;try{t=await Dn(),T(t)}catch(e){console.error(`Failed to sync users before login:`,e)}try{let e=await Yn(ve,j,t);_e(e),localStorage.setItem(`assetwatch_session`,JSON.stringify(e)),localStorage.setItem(`assetwatch_operator`,e.name),ye(``),M(``)}catch(e){console.error(`Login error:`,e),P(e.message||`รหัสผ่านไม่ถูกต้อง หรือเกิดข้อผิดพลาดในการเข้าสู่ระบบ`)}},Nt=async e=>{P(null);let t=w.find(t=>t.username===e);if(t){if(t.isBlocked){P(`🚫 บัญชีนี้ถูกระงับการใช้งานชั่วคราว กรุณาติดต่อผู้ดูแลระบบ`);return}_e(t),localStorage.setItem(`assetwatch_session`,JSON.stringify(t)),localStorage.setItem(`assetwatch_operator`,t.name),ye(``),M(``),await Qn(t)}},Pt=async e=>{await nn(e),d(t=>[e,...t.filter(t=>t.id!==e.id)])},Ft=async e=>{await rn(e);let t=new Set(e.map(e=>e.id));d(n=>[...e,...n.filter(e=>!t.has(e.id))])},It=async(e,t,n)=>{await an(e,{status:t,...n}),d(r=>r.map(r=>r.id===e?{...r,status:t,...n}:r))},Lt=async(e,t)=>{await an(e,t),d(n=>n.map(n=>n.id===e?{...n,...t}:n))},Y=async e=>{let t={...e,id:`audit-${Date.now()}-${Math.random().toString(36).slice(2,6)}`,timestamp:new Date().toISOString()},n=await cn(t),r={...t,id:n};m(e=>[r,...e.filter(e=>e.id!==n)])},Rt=async e=>{let t={...e,id:`survey-${Date.now()}-${Math.random().toString(36).slice(2,6)}`},n=await fn(t),r={...t,id:n},i=[r,..._.filter(e=>e.id!==r.id)];if(v(i),d(t=>t.map(t=>t.id===e.assetId?{...t,status:e.status||t.status,...e.note===void 0?{}:{note:e.note},imageUrl:e.imageUrl&&e.imageUrl.trim()&&!Zt(e.imageUrl)?e.imageUrl:t.imageUrl}:t)),x){let e=i.filter(e=>e.roundId===x.id),t=u.length,n=e.length,r=t>0?Math.round(n/t*100):0,a={ใช้งานได้:0,ชำรุด:0,รอจำหน่าย:0,ขอป้ายรหัสใหม่:0,รอโอน:0,อื่นๆ:0};e.forEach(e=>{let t=e.status;a[t]===void 0?a.อื่นๆ++:a[t]++});let o={surveyedAssets:n,completionRate:r,statusBreakdown:a};await bn(x.id,o),te(e=>e?{...e,...o}:null),b(e=>e.map(e=>e.id===x.id?{...e,...o}:e))}},zt=async(e,t)=>{if(y.find(e=>e.status===`active`)){alert(`มีรอบการสำรวจที่กำลังดำเนินการอยู่แล้ว กรุณาปิดรอบการสำรวจเดิมก่อน`);return}let n={id:`round-${Date.now()}`,name:e.trim(),dateCreated:new Date().toISOString(),status:`active`,totalAssets:u.length,surveyedAssets:0,completionRate:0,statusBreakdown:{ใช้งานได้:0,ชำรุด:0,รอจำหน่าย:0,ขอป้ายรหัสใหม่:0,รอโอน:0,อื่นๆ:0},operator:t||`แอดมินพัสดุ`};await yn(n),b(e=>[n,...e]),te(n)},X=async e=>{if(!x)return;let t=_.filter(e=>e.roundId===x.id),n=u.length,r=t.length,i=n>0?Math.round(r/n*100):0,a={ใช้งานได้:0,ชำรุด:0,รอจำหน่าย:0,ขอป้ายรหัสใหม่:0,รอโอน:0,อื่นๆ:0};t.forEach(e=>{let t=e.status;t in a?a[t]++:a.อื่นๆ++});let o={status:`closed`,dateClosed:new Date().toISOString(),totalAssets:n,surveyedAssets:r,completionRate:i,statusBreakdown:a,operator:e||x.operator};await bn(x.id,o);let s={...x,...o};b(e=>e.map(e=>e.id===x.id?s:e)),te(null),await Y({assetId:`SYSTEM`,assetName:`รอบการสำรวจ: ${x.name}`,action:`survey`,operator:e||`แอดมินพัสดุ`,details:`ปิดรอบการสำรวจประจำปีสำเร็จ อัตราการตรวจสอบ ${i}% (ตรวจสอบแล้ว ${r}/${n} รายการ)`})},Z=async(e,t)=>{if(!x)return;let n=_,r=u.filter(t=>t.department===e),i=n.filter(t=>t.roundId===x.id?u.find(e=>e.id===t.assetId)?.department===e:!1),a={departmentSignoffs:{...x.departmentSignoffs||{},[e]:{department:e,signedBy:t,signedAt:new Date().toISOString(),status:`signed`,surveyedAssets:i.length,totalAssets:r.length}}};await bn(x.id,a),te(e=>e?{...e,...a}:null),b(e=>e.map(e=>e.id===x.id?{...e,...a}:e)),await Y({assetId:`SYSTEM`,assetName:`รอบการสำรวจ: ${x.name}`,action:`survey`,operator:t,details:`หัวหน้าฝ่าย/หน่วยงาน ${e} ยืนยันปิดรอบระดับฝ่ายเรียบร้อยแล้ว (${i.length}/${r.length} ชิ้น)`})},Bt=async(e,t,n)=>{let r=y.find(t=>t.id===e);if(!r)return;let i={status:`active`,dateClosed:void 0,reopenHistory:[...r.reopenHistory||[],{reopenedBy:t,reopenedAt:new Date().toISOString(),reason:n||`ดึงรอบกลับมาแก้ไขตรวจนับเพิ่ม`}]};await bn(e,i),b(t=>t.map(t=>t.id===e?{...t,...i}:t)),te({...r,...i}),await Y({assetId:`SYSTEM`,assetName:`รอบการสำรวจ: ${r.name}`,action:`survey`,operator:t,details:`ผู้บริหาร/แอดมินดึงรอบการสำรวจกลับมาแก้ไขตรวจนับเพิ่ม (เหตุผล: ${n||`ดึงรอบกลับมาแก้ไข`})`})},Vt=async(e,t,n)=>{let r={id:`dept-${Date.now()}`,name:e.trim(),locations:t.map(e=>e.trim()).filter(Boolean),createdBy:n||k?.username||k?.name||`admin`,createdAt:new Date().toISOString(),locationCreators:{}};await Sn(r),re(e=>[...e.filter(e=>e.id!==r.id),r])},Q=async(e,t,n,r,i,a)=>{let o={name:t.trim(),locations:n.map(e=>e.trim()).filter(Boolean)};r!==void 0&&(o.locationCreators=r),i!==void 0&&(o.mapUrl=i),a!==void 0&&(o.mapName=a),await Cn(e,o),re(t=>t.map(t=>t.id===e?{...t,...o}:t))},$=async(e,t,n)=>{let r={mapUrl:t,...n===void 0?{}:{mapName:n}};await Cn(e,r),re(t=>t.map(t=>t.id===e?{...t,...r}:t))},Wt=async e=>{await wn(e),re(t=>t.filter(t=>t.id!==e))},Gt=async e=>{let t=await hn(e),n={...e,id:t};return g(e=>[n,...e.filter(e=>e.id!==t)]),t},Kt=async(e,t)=>{await gn(e,t),g(n=>n.map(n=>n.id===e?{...n,...t}:n))},qt=async e=>{await _n(e),g(t=>t.filter(t=>t.id!==e))},Jt=e=>!e||!k?!1:k.role===`admin`||k.role===`manager`?!0:k.role===`head`?!!(e.department&&k.department&&e.department.trim().toLowerCase()===k.department.trim().toLowerCase()):k.role===`user`||k.role===`operator`?!!(e.createdBy&&(e.createdBy===k.username||e.createdBy===k.name||e.createdBy===k.id)):!1,Yt=e=>{Ce(e),Te(e.name),R(e.location),Ee(e.department),De(e.responsiblePerson),ke(e.status),Ae(e.note),Pe(e.imageUrl),Me(null)},Qt=async e=>{if(e.preventDefault(),I){Le(!0);try{let e=k?.name||`แอดมินพัสดุ`,t=Ne||``;je&&(t=await Xt(je,`assets`));let n={};if([`name`,`location`,`department`,`responsiblePerson`,`status`,`note`].forEach(e=>{let t=``;e===`name`?t=we:e===`location`?t=L:e===`department`?t=z:e===`responsiblePerson`?t=B:e===`status`?t=Oe:e===`note`&&(t=V),I[e]!==t&&(n[e]={old:I[e],new:t})}),I.imageUrl!==t&&(!t&&I.imageUrl?n.imageUrl={old:`[รูปภาพเดิม]`,new:`[ลบรูปภาพแล้ว]`}:t&&!I.imageUrl?n.imageUrl={old:`[ไม่มีรูป]`,new:`[อัปโหลดรูปภาพใหม่]`}:n.imageUrl={old:`[รูปถ่ายเดิม]`,new:`[รูปถ่ายใหม่]`}),Object.keys(n).length===0){Ce(null),Le(!1);return}await an(I.id,{name:we.trim(),location:L.trim(),department:z.trim(),responsiblePerson:B.trim(),status:Oe,note:V.trim(),imageUrl:t}),await Y({assetId:I.id,assetName:we.trim(),action:`edit`,operator:e,details:`แก้ไขรายละเอียดครุภัณฑ์ในระบบโดยฝ่ายทะเบียน`,changes:n});let r={...I,name:we.trim(),location:L.trim(),department:z.trim(),responsiblePerson:B.trim(),status:Oe,note:V.trim(),imageUrl:t,updatedAt:new Date().toISOString()};d(e=>e.map(e=>e.id===I.id?r:e)),Ce(null)}catch(e){console.error(e),alert(`ไม่สามารถอัปเดตข้อมูลครุภัณฑ์ได้`)}finally{Le(!1)}}},tn=async e=>{let t=u.find(t=>t.id===e);if(!t)return;let n=k?.role===`admin`||k?.role===`manager`,r=k?.role===`head`&&t.department?.trim().toLowerCase()===k?.department?.trim().toLowerCase(),i=(k?.role===`user`||k?.role===`operator`)&&!!(t.createdBy&&(t.createdBy===k.username||t.createdBy===k.name||t.createdBy===k.id));if(!n&&!r&&!i){alert(`คุณไม่มีสิทธิ์ในการลบครุภัณฑ์ชิ้นนี้`);return}try{await on(e),await Y({assetId:t.id,assetName:t.name,action:`dispose`,operator:k?.name||`ผู้ดูแลระบบ`,details:`ลบข้อมูลครุภัณฑ์ถาวรออกจากระบบ (รหัส: ${t.id}) โดย ${k?.name||`ผู้ใช้งาน`}`}),d(t=>t.filter(t=>t.id!==e))}catch(e){console.error(`Failed to delete asset:`,e),alert(`ไม่สามารถลบข้อมูลครุภัณฑ์ได้`)}},ln=e=>{Se(e),o(`module3`)},un=Ke();return e?(0,U.jsx)($e,{onSetupComplete:q}):(0,U.jsxs)(`div`,{className:`app-container`,children:[k?(0,U.jsxs)(U.Fragment,{children:[(0,U.jsx)(Ie,{currentTab:r,setCurrentTab:o,theme:s,setTheme:c,isFirebaseConfigured:un.isConfigured,currentUser:k,onLogout:J,onRefreshDevice:pt,isRefreshing:G}),(0,U.jsxs)(`main`,{className:`main-content`,children:[(0,U.jsxs)(`div`,{className:`top-header-bar glass-panel`,style:{display:`flex`,justifyContent:`space-between`,alignItems:`center`,padding:`0.45rem 1rem`,borderRadius:`var(--radius-md)`,marginBottom:`1.25rem`,border:`1px solid var(--border)`,background:`var(--bg-secondary)`,position:`relative`},children:[(0,U.jsx)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`0.5rem`,fontSize:`0.8rem`},children:G?(0,U.jsxs)(`span`,{className:`animate-fade-in`,style:{color:`var(--primary)`,fontWeight:650,display:`inline-flex`,alignItems:`center`,gap:`6px`,background:`rgba(59, 130, 246, 0.12)`,border:`1px solid rgba(59, 130, 246, 0.3)`,padding:`0.2rem 0.65rem`,borderRadius:`20px`},children:[(0,U.jsx)(de,{size:14,className:`animate-spin text-primary`}),(0,U.jsx)(`span`,{children:`กำลังซิงค์ข้อมูล (Loading data... กำลังปรับปรุงข้อมูล)`})]}):lt||dt?(0,U.jsxs)(`span`,{className:`animate-fade-in`,style:{color:`var(--success)`,fontWeight:650,display:`inline-flex`,alignItems:`center`,gap:`6px`,background:`rgba(16, 185, 129, 0.1)`,border:`1px solid rgba(16, 185, 129, 0.3)`,padding:`0.2rem 0.65rem`,borderRadius:`20px`},children:[(0,U.jsx)(se,{size:16,color:`var(--success)`}),lt||`✓ ซิงค์ข้อมูลล่าสุดสำเร็จแล้ว`]}):(0,U.jsxs)(`span`,{style:{color:`var(--text-muted)`,fontSize:`0.75rem`,display:`inline-flex`,alignItems:`center`,gap:`6px`},children:[(0,U.jsx)(`span`,{style:{width:`8px`,height:`8px`,borderRadius:`50%`,background:un.isConfigured?`var(--success)`:`var(--warning)`,display:`inline-block`}}),un.isConfigured?`เชื่อมต่อ Cloud ส่วนกลางแบบเรียลไทม์`:`โหมดทดสอบออฟไลน์ (Local Cache)`]})}),(0,U.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`0.75rem`},children:[(0,U.jsxs)(`button`,{type:`button`,className:`btn btn-secondary btn-sm`,onClick:pt,disabled:G,title:G?`ระบบกำลังซิงค์ข้อมูล โปรดรอสักครู่...`:`รีเฟรชและซิงค์ข้อมูลเครื่องนี้กับระบบกลาง`,style:{display:`inline-flex`,alignItems:`center`,gap:`0.4rem`,fontSize:`0.8rem`,padding:`0.35rem 0.75rem`,borderRadius:`var(--radius-sm)`,border:`1px solid var(--border)`,background:`var(--bg-primary)`,color:G?`var(--text-muted)`:`var(--primary)`,cursor:G?`not-allowed`:`pointer`,opacity:G?.75:1},children:[(0,U.jsx)(de,{size:14,className:G?`animate-spin`:``}),(0,U.jsx)(`span`,{children:G?`กำลังซิงค์...`:`🔄 ซิงค์เครื่องนี้`})]}),(0,U.jsxs)(`button`,{onClick:()=>O(!ge),className:`btn btn-ghost`,style:{position:`relative`,padding:`0.4rem`,height:`auto`,border:`1px solid var(--border)`,background:`var(--bg-primary)`,borderRadius:`50%`},title:`การแจ้งเตือนบำรุงรักษา`,children:[(0,U.jsx)(t,{size:16}),A.filter(e=>!e.isRead).length>0&&(0,U.jsx)(`span`,{style:{position:`absolute`,top:`-4px`,right:`-4px`,background:`var(--danger)`,color:`white`,fontSize:`9px`,fontWeight:700,borderRadius:`50%`,width:`16px`,height:`16px`,display:`flex`,alignItems:`center`,justifyContent:`center`,boxShadow:`0 0 0 2px var(--bg-secondary)`},children:A.filter(e=>!e.isRead).length})]}),ge&&(0,U.jsxs)(`div`,{className:`notifications-dropdown-menu glass-panel`,style:{position:`absolute`,top:`100%`,right:`0`,marginTop:`0.5rem`,width:`320px`,maxHeight:`400px`,overflowY:`auto`,zIndex:999,padding:`1rem`,display:`flex`,flexDirection:`column`,gap:`0.75rem`,border:`1px solid var(--border)`,boxShadow:`var(--shadow-lg)`},children:[(0,U.jsxs)(`div`,{style:{display:`flex`,justifyContent:`space-between`,alignItems:`center`,borderBottom:`1px solid var(--border)`,paddingBottom:`0.35rem`},children:[(0,U.jsxs)(`h4`,{style:{fontSize:`0.85rem`,fontWeight:800,margin:0},children:[`🔔 การแจ้งเตือนบำรุงรักษา (`,A.filter(e=>!e.isRead).length,`)`]}),A.filter(e=>!e.isRead).length>0&&(0,U.jsx)(`button`,{className:`btn btn-ghost btn-xs`,onClick:async()=>{for(let e of A)e.isRead||await Ot(e.id,{isRead:!0})},style:{fontSize:`0.7rem`,padding:`0 0.25rem`},children:`อ่านทั้งหมด`})]}),(0,U.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`0.5rem`},children:A.length===0?(0,U.jsx)(`div`,{style:{fontSize:`0.8rem`,color:`var(--text-muted)`,textAlign:`center`,padding:`1.5rem 0`},children:`ไม่มีแจ้งเตือนบำรุงรักษา`}):A.map(e=>(0,U.jsxs)(`div`,{onClick:async()=>{e.isRead||await Ot(e.id,{isRead:!0}),o(`module10_pm`),O(!1)},style:{background:e.isRead?`transparent`:`rgba(59, 130, 246, 0.05)`,border:`1px solid var(--border)`,padding:`0.6rem 0.75rem`,borderRadius:`var(--radius-sm)`,cursor:`pointer`,fontSize:`0.75rem`},children:[(0,U.jsxs)(`div`,{style:{display:`flex`,justifyContent:`space-between`,marginBottom:`0.15rem`,fontWeight:700},children:[(0,U.jsx)(`span`,{children:e.title}),!e.isRead&&(0,U.jsx)(`span`,{style:{width:`6px`,height:`6px`,background:`var(--primary)`,borderRadius:`50%`}})]}),(0,U.jsx)(`p`,{style:{margin:0,color:`var(--text-secondary)`,lineHeight:1.35},children:e.message})]},e.id))})]})]})]}),mt&&(0,U.jsxs)(`div`,{className:`animate-fade-in`,style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`,gap:`0.75rem`,padding:`0.75rem 1rem`,marginBottom:`1.25rem`,borderRadius:`var(--radius-md)`,background:`#fef2f2`,border:`1.5px solid #f87171`,color:`#991b1b`,fontSize:`0.85rem`,boxShadow:`0 4px 6px -1px rgba(239, 68, 68, 0.1)`},children:[(0,U.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`0.6rem`,fontWeight:650},children:[(0,U.jsx)(oe,{size:18,color:`#dc2626`,style:{flexShrink:0}}),(0,U.jsx)(`span`,{children:`⚠️ ระบบคลาวด์ติด Limit โควตาประจำวันชั่วคราว — ข้อมูลจะทำงานในโหมดออฟไลน์ กรุณาพักการสแกน/บันทึกไว้ก่อน`})]}),(0,U.jsx)(`button`,{type:`button`,className:`btn btn-secondary btn-sm`,onClick:()=>K(!0),style:{flexShrink:0,padding:`0.3rem 0.75rem`,fontSize:`0.8rem`,fontWeight:700,borderRadius:`6px`,background:`#ffffff`,color:`#dc2626`,borderColor:`#fca5a5`,cursor:`pointer`},children:`ดูคำแนะนำ ℹ️`})]}),(0,U.jsx)(tt,{fallbackTitle:`เกิดข้อผิดพลาดในการแสดงผลหน้านี้`,children:(0,U.jsxs)(H.Suspense,{fallback:(0,U.jsx)(dr,{}),children:[r===`dashboard`&&(0,U.jsx)(et,{assets:u,repairs:h,surveys:_,setCurrentTab:o,currentUser:k}),r===`module1`&&(0,U.jsx)($n,{assets:u,audits:p,repairs:h,surveys:_,schedules:ce,onAssetEdit:Yt,onAssetDelete:tn,currentUser:k,onRefreshData:Ze,spareParts:me,onAddSparePart:kt,onUpdateSparePart:At,onDeleteSparePart:jt}),r===`module2`&&(0,U.jsx)(er,{assets:u,surveys:_,rounds:y,activeRound:x,departments:C,onAddSurvey:Rt,onUpdateAssetStatus:It,onLogAudit:Y,onRedirectToAdd:ln,onCreateSurveyRound:zt,onCloseActiveRound:X,onDepartmentSignoff:Z,onReopenSurveyRound:Bt,currentUser:k,onRefreshDevice:pt,isRefreshing:G,onUpdateDeptMap:$}),r===`module3`&&(0,U.jsx)(tr,{assets:u,onAddAsset:Pt,onBulkAddAssets:Ft,onLogAudit:Y,prefilledAssetId:xe,clearPrefilledAssetId:()=>Se(null),setCurrentTab:o,departments:C,currentUser:k}),r===`module4`&&(0,U.jsx)(nr,{assets:u,audits:p,onUpdateAssetStatus:It,onLogAudit:Y,currentUser:k}),r===`module5_transfer`&&(0,U.jsx)(rr,{assets:u,audits:p,onUpdateAssetTransfer:Lt,onLogAudit:Y,departments:C,currentUser:k}),r===`module10_pm`&&(0,U.jsx)(cr,{assets:u,repairs:h,contracts:E,schedules:ce,notifications:ue,onAddContract:St,onUpdateContract:Ct,onDeleteContract:wt,onAddPMSchedule:Tt,onUpdatePMSchedule:Et,onDeletePMSchedule:Dt,onAddRepair:Gt,onUpdateRepair:Kt,onDeleteRepair:qt,onUpdateAssetStatus:It,onLogAudit:Y,currentUser:k,onRefreshData:Ze}),r===`module11_quality`&&(0,U.jsx)(lr,{assets:u,contracts:E,currentUser:k}),r===`module12_spareparts`&&(0,U.jsx)(ur,{assets:u,spareParts:me,onAddSparePart:kt,onUpdateSparePart:At,onDeleteSparePart:jt,onLogAudit:Y,currentUser:k}),r===`module6`&&(0,U.jsx)(ir,{audits:p}),r===`module7`&&(0,U.jsx)(ar,{onClearConfig:vt,onImportSuccess:Ze,assets:u,audits:p,repairs:h,surveys:_,rounds:y,departments:C,users:w,currentUser:k}),r===`module8`&&(0,U.jsx)(or,{departments:C,onAddDept:Vt,onUpdateDept:Q,onDeleteDept:Wt,onUpdateDeptMap:$,currentUser:k}),r===`module9`&&k?.role===`admin`&&(0,U.jsx)(sr,{departments:C,users:w,onAddUser:yt,onUpdateUser:bt,onDeleteUser:xt,currentUser:k})]})})]})]}):(0,U.jsxs)(`div`,{className:`login-overlay-container`,"data-theme":s,children:[(0,U.jsxs)(`div`,{className:`login-glass-card glass-panel animate-scale-up`,children:[(0,U.jsxs)(`div`,{className:`login-logo-header`,children:[(0,U.jsx)(`div`,{className:`logo-symbol`,style:{width:`48px`,height:`48px`,display:`flex`,alignItems:`center`,justifyContent:`center`},children:(0,U.jsx)(he,{size:26,color:`#ffffff`,className:`logo-lock-icon`})}),(0,U.jsx)(`h2`,{children:`AMIS Login`}),(0,U.jsx)(`p`,{children:`ระบบควบคุมสิทธิ์และจัดการครุภัณฑ์ภาครัฐ (Asset Management Information System)`})]}),(0,U.jsxs)(`form`,{onSubmit:Mt,className:`login-form-fields`,children:[(0,U.jsxs)(`div`,{className:`form-group`,children:[(0,U.jsx)(`label`,{className:`form-label`,children:`👤 ชื่อผู้ใช้งาน (Username)`}),(0,U.jsx)(nt,{options:F,value:ve,onChange:e=>{ye(e),N&&P(null),e&&setTimeout(()=>be.current?.focus(),80)},placeholder:`-- เลือกหรือพิมพ์ค้นหาผู้ใช้งาน (Select User) --`,searchPlaceholder:`🔍 ค้นหาด้วยชื่อ, รหัส, แผนก, หรือตำแหน่ง...`,allowCustom:!1,clearable:!0,icon:(0,U.jsx)(ie,{size:16,color:`var(--primary)`}),triggerStyle:{height:`42px`,fontSize:`0.875rem`}})]}),(0,U.jsxs)(`div`,{className:`form-group`,style:{marginTop:`0.85rem`},children:[(0,U.jsx)(`label`,{className:`form-label`,children:`🔑 รหัสผ่าน (Password)`}),(0,U.jsx)(`input`,{ref:be,type:`password`,className:`form-input`,placeholder:`ป้อนรหัสผ่าน...`,value:j,onChange:e=>M(e.target.value),required:!0,style:{height:`42px`,fontSize:`0.875rem`}})]}),N&&(0,U.jsxs)(`div`,{className:`alert alert-danger animate-shake`,style:{marginTop:`1rem`,padding:`0.75rem`,fontSize:`0.85rem`},children:[(0,U.jsx)(S,{size:16}),` `,(0,U.jsx)(`span`,{children:N})]}),(0,U.jsx)(`button`,{type:`submit`,className:`btn btn-primary w-full`,disabled:it&&w.length===0,style:{marginTop:`1.25rem`,height:`42px`,fontSize:`0.95rem`,cursor:it&&w.length===0?`wait`:`pointer`},children:it&&w.length===0?`🔄 กำลังโหลดข้อมูลระบบ...`:`🚀 ลงชื่อเข้าใช้งานระบบ`})]}),!un.isConfigured&&localStorage.getItem(`assetwatch_hide_demo_bypass`)!==`true`&&(0,U.jsxs)(`div`,{className:`quick-demo-accounts`,children:[(0,U.jsx)(`span`,{className:`demo-title`,children:`⚡ ปุ่มล็อคอินบัญชีทดสอบระดับสิทธิ์ (Demo Bypass)`}),(0,U.jsxs)(`div`,{className:`demo-badges-grid`,children:[(0,U.jsx)(`button`,{className:`demo-badge badge-admin`,onClick:()=>Nt(`admin`),children:`👑 แอดมินสูงสุด (Admin)`}),(0,U.jsx)(`button`,{className:`demo-badge badge-manager`,onClick:()=>Nt(`manager`),children:`💼 ผู้จัดการ (Manager)`}),(0,U.jsx)(`button`,{className:`demo-badge badge-it`,onClick:()=>Nt(`it_user`),children:`💻 แผนก IT (Operator)`}),(0,U.jsx)(`button`,{className:`demo-badge badge-general`,onClick:()=>Nt(`admin_general`),children:`💼 บริหารทั่วไป (Operator)`}),(0,U.jsx)(`button`,{className:`demo-badge badge-blocked`,onClick:()=>Nt(`blocked`),style:{gridColumn:`span 2`},children:`🚫 บัญชีโดนแบน (Blocked)`})]})]})]}),(0,U.jsx)(`style`,{children:`
            .login-overlay-container {
              display: flex;
              align-items: center;
              justify-content: center;
              min-height: 100vh;
              width: 100vw;
              background-color: var(--bg-primary);
              background-image: radial-gradient(circle at 10% 20%, rgba(59, 130, 246, 0.04) 0%, transparent 40%),
                                radial-gradient(circle at 90% 80%, rgba(99, 102, 241, 0.04) 0%, transparent 40%);
              padding: 1.5rem;
            }

            .login-glass-card {
              max-width: 440px;
              width: 100%;
              padding: 2.5rem 2rem;
              display: flex;
              flex-direction: column;
              box-shadow: var(--glass-shadow);
              border: 1px solid var(--border);
            }

            .login-logo-header {
              text-align: center;
              margin-bottom: 1.75rem;
              display: flex;
              flex-direction: column;
              align-items: center;
              gap: 0.5rem;
            }

            .login-logo-header h2 {
              font-size: 1.5rem;
              font-weight: 800;
              background: linear-gradient(120deg, var(--primary), var(--info));
              -webkit-background-clip: text;
              -webkit-text-fill-color: transparent;
              margin: 0.25rem 0 0 0;
            }

            .login-logo-header p {
              font-size: 0.8rem;
              color: var(--text-muted);
              line-height: 1.35;
            }

            .logo-lock-icon {
              animation: lock-float 3s infinite alternate ease-in-out;
            }

            @keyframes lock-float {
              0% { transform: translateY(0); }
              100% { transform: translateY(-4px); }
            }

            .monospace-input {
              font-family: monospace;
              font-weight: 600;
            }

            .w-full {
              width: 100%;
            }

            .quick-demo-accounts {
              margin-top: 1.75rem;
              border-top: 1px dashed var(--border);
              padding-top: 1.25rem;
              display: flex;
              flex-direction: column;
              gap: 0.75rem;
            }

            .demo-title {
              font-size: 0.75rem;
              font-weight: 650;
              color: var(--text-muted);
              text-align: center;
            }

            .demo-badges-grid {
              display: grid;
              grid-template-columns: repeat(2, 1fr);
              gap: 0.5rem;
            }

            .demo-badge {
              padding: 0.5rem 0.25rem;
              font-size: 0.725rem;
              font-weight: 650;
              border-radius: var(--radius-sm);
              border: 1px solid var(--border);
              background-color: var(--bg-secondary);
              color: var(--text-secondary);
              cursor: pointer;
              transition: all var(--transition-fast);
              text-align: center;
              height: auto;
            }

            .demo-badge:hover {
              transform: scale(1.02);
            }

            .badge-admin:hover {
              border-color: #6366f1;
              color: #6366f1;
              background-color: rgba(99, 102, 241, 0.05);
            }

            .badge-manager:hover {
              border-color: #8b5cf6;
              color: #8b5cf6;
              background-color: rgba(139, 92, 246, 0.05);
            }

            .badge-it:hover {
              border-color: var(--primary);
              color: var(--primary);
              background-color: rgba(59, 130, 246, 0.05);
            }

            .badge-general:hover {
              border-color: var(--cyan);
              color: var(--cyan);
              background-color: rgba(6, 182, 212, 0.05);
            }

            .badge-blocked:hover {
              border-color: var(--danger);
              color: var(--danger);
              background-color: rgba(239, 68, 68, 0.05);
            }

            @keyframes shake {
              0%, 100% { transform: translateX(0); }
              20%, 60% { transform: translateX(-4px); }
              40%, 80% { transform: translateX(4px); }
            }

            .animate-shake {
              animation: shake 0.3s ease-in-out;
            }
          `})]}),I&&(0,U.jsx)(`div`,{className:`modal-backdrop`,children:(0,U.jsxs)(`form`,{onSubmit:Qt,className:`modal-card glass-panel animate-fade-in`,style:{maxWidth:`650px`},children:[(0,U.jsxs)(`div`,{className:`modal-header`,children:[(0,U.jsxs)(`div`,{className:`modal-title-group`,children:[(0,U.jsx)(`span`,{className:`badge badge-primary`,children:`แก้ไขฐานข้อมูลครุภัณฑ์`}),(0,U.jsx)(`h2`,{children:I.name}),(0,U.jsxs)(`span`,{className:`modal-asset-id`,children:[`รหัสครุภัณฑ์: `,(0,U.jsx)(`code`,{children:I.id})]})]}),(0,U.jsx)(`button`,{type:`button`,className:`btn-close`,onClick:()=>Ce(null),children:(0,U.jsx)(ee,{size:18})})]}),(0,U.jsxs)(`div`,{className:`modal-body`,style:{display:`flex`,flexDirection:`column`,gap:`0.85rem`},children:[(0,U.jsxs)(`div`,{className:`form-group`,children:[(0,U.jsx)(`label`,{className:`form-label`,children:`🖥️ ชื่อเครื่องครุภัณฑ์`}),(0,U.jsx)(`input`,{type:`text`,className:`form-input`,value:we,onChange:e=>Te(e.target.value),required:!0})]}),(0,U.jsxs)(`div`,{className:`form-row-double`,children:[(0,U.jsxs)(`div`,{className:`form-group flex-1`,children:[(0,U.jsx)(`label`,{className:`form-label`,children:`📍 สถานที่จัดเก็บ/ติดตั้งใหม่`}),(0,U.jsx)(nt,{options:Re,value:L,onChange:e=>R(e),placeholder:`พิมพ์ค้นหา หรือเลือกห้อง/ที่ตั้ง...`,allowCustom:!0,icon:(0,U.jsx)(f,{size:15,color:`var(--primary)`}),required:!0})]}),(0,U.jsxs)(`div`,{className:`form-group flex-1`,children:[(0,U.jsx)(`label`,{className:`form-label`,children:`🏢 ฝ่าย/หน่วยงานผู้ดูแลพัสดุ`}),(0,U.jsx)(nt,{options:ze,value:z,onChange:e=>Ee(e),placeholder:`พิมพ์ค้นหา หรือเลือกฝ่าย...`,allowCustom:!0,icon:(0,U.jsx)(a,{size:15,color:`var(--primary)`}),required:!0})]})]}),(0,U.jsxs)(`div`,{className:`form-row-double`,children:[(0,U.jsxs)(`div`,{className:`form-group flex-1`,children:[(0,U.jsx)(`label`,{className:`form-label`,children:`👤 ชื่อเจ้าหน้าที่ผู้ดูแลรับผิดชอบ`}),(0,U.jsx)(`input`,{type:`text`,className:`form-input`,value:B,onChange:e=>De(e.target.value),required:!0})]}),(0,U.jsxs)(`div`,{className:`form-group flex-1`,children:[(0,U.jsx)(`label`,{className:`form-label`,children:`🔍 ปรับปรุงแก้ไขสถานะ`}),(0,U.jsxs)(`select`,{className:`form-select`,value:Oe,onChange:e=>ke(e.target.value),required:!0,children:[(0,U.jsx)(`option`,{value:`ใช้งานได้`,children:`ใช้งานได้`}),(0,U.jsx)(`option`,{value:`ชำรุด`,children:`ชำรุด`}),(0,U.jsx)(`option`,{value:`ขอป้ายรหัสใหม่`,children:`ขอป้ายรหัสใหม่`}),(0,U.jsx)(`option`,{value:`รอโอน`,children:`รอโอน`}),(0,U.jsx)(`option`,{value:`รอจำหน่าย`,children:`รอจำหน่าย`}),(0,U.jsx)(`option`,{value:`อื่นๆ`,children:`อื่นๆ`})]})]})]}),(0,U.jsxs)(`div`,{className:`form-group`,children:[(0,U.jsx)(`label`,{className:`form-label`,children:`📝 โน้ตบันทึกข้อมูล / ชื่อเล่นเครื่องมือ (Note / Equipment Nickname)`}),(0,U.jsx)(`input`,{type:`text`,className:`form-input`,placeholder:`เช่น เครื่องเป่าอัด 1, ตู้นึ่ง AR-2, ปั๊มหลักตึก 5...`,value:V,onChange:e=>Ae(e.target.value)})]}),(0,U.jsxs)(`div`,{className:`form-group`,style:{marginBottom:0},children:[(0,U.jsxs)(`div`,{style:{display:`flex`,justifyContent:`space-between`,alignItems:`center`,marginBottom:`0.35rem`},children:[(0,U.jsx)(`label`,{className:`form-label`,style:{marginBottom:0},children:`📷 ถ่ายภาพ/อัปเดตรูปภาพเครื่องใหม่`}),Ne&&Jt(I)&&(0,U.jsxs)(`button`,{type:`button`,className:`btn btn-danger btn-xs`,onClick:e=>{e.preventDefault(),e.stopPropagation(),Pe(``),Me(null)},style:{padding:`0.2rem 0.5rem`,fontSize:`0.7rem`,display:`inline-flex`,alignItems:`center`,gap:`0.25rem`},title:`นำรูปภาพนี้ออก (ลบรูป)`,children:[(0,U.jsx)(ne,{size:11}),` นำรูปภาพออก`]})]}),(0,U.jsxs)(`div`,{className:`survey-upload-trigger`,children:[(0,U.jsx)(`input`,{type:`file`,id:`edit-pic-picker`,accept:`image/*`,className:`file-hidden-input`,onChange:e=>{if(e.target.files&&e.target.files[0]){let t=e.target.files[0];Me(t);let n=new FileReader;n.onloadend=()=>Pe(n.result),n.readAsDataURL(t)}}}),(0,U.jsx)(`label`,{htmlFor:`edit-pic-picker`,className:`upload-box-dashed`,style:{padding:`1rem 0.5rem`},children:Ne?(0,U.jsxs)(`div`,{className:`preview-image-box`,style:{maxHeight:`120px`,maxWidth:`160px`},children:[(0,U.jsx)(`img`,{src:Ne,alt:`editing asset preview`}),(0,U.jsxs)(`span`,{className:`preview-indicator`,children:[(0,U.jsx)(fe,{size:10}),` กดถ่าย/เปลี่ยนรูปใหม่`]})]}):(0,U.jsxs)(U.Fragment,{children:[(0,U.jsx)(fe,{size:18,color:`var(--text-muted)`}),(0,U.jsx)(`span`,{children:`กดถ่าย หรือเลือกไฟล์รูปภาพครุภัณฑ์`})]})})]})]})]}),(0,U.jsxs)(`div`,{className:`modal-header`,style:{borderTop:`1px solid var(--border)`,borderBottom:`none`,padding:`1rem 1.5rem`},children:[(0,U.jsx)(`div`,{}),(0,U.jsxs)(`div`,{className:`form-actions`,children:[(0,U.jsx)(`button`,{type:`button`,className:`btn btn-secondary`,onClick:()=>Ce(null),children:`ยกเลิก`}),(0,U.jsx)(`button`,{type:`submit`,className:`btn btn-primary`,disabled:Fe,children:Fe?`กำลังอัปเดตระบบ...`:`💾 บันทึกการแก้ไขข้อมูล`})]})]})]})}),G&&(0,U.jsx)(`div`,{className:`top-nano-loading-bar`,role:`progressbar`,"aria-label":`ระบบกำลังซิงค์ข้อมูล`}),k&&(G||dt)&&(0,U.jsx)(`div`,{className:`global-sync-popup-backdrop animate-fade-in`,role:`status`,"aria-live":`polite`,children:(0,U.jsxs)(`div`,{className:`global-sync-popup-card ${dt?`sync-success-state`:``}`,children:[(0,U.jsx)(`div`,{className:`sync-popup-icon-bubble`,children:dt?(0,U.jsx)(se,{size:24,color:`#10b981`}):(0,U.jsx)(de,{size:24,className:`animate-spin text-primary`})}),(0,U.jsxs)(`div`,{className:`sync-popup-text`,children:[(0,U.jsx)(`h4`,{children:dt?`✓ ซิงค์ข้อมูลล่าสุดสำเร็จ!`:`🔄 กำลังซิงค์ข้อมูล... (Loading)`}),(0,U.jsx)(`p`,{children:dt?`ข้อมูลครุภัณฑ์และรายการบำรุงรักษาล่าสุดพร้อมใช้งานแล้ว`:`ระบบกำลังดึงข้อมูลและอัปเดตความก้าวหน้าล่าสุด เพื่อป้องกันการบันทึกซ้ำซ้อน โปรดรอสักครู่`}),!dt&&(0,U.jsx)(`div`,{className:`sync-popup-progress-track`,children:(0,U.jsx)(`div`,{className:`sync-popup-progress-bar`})})]}),!dt&&(0,U.jsx)(`button`,{type:`button`,className:`btn-sync-dismiss`,onClick:()=>{at(!1),rt(!1),We(!1)},title:`ปิดการแจ้งเตือน`,children:`✕`})]})}),gt&&(0,U.jsx)(`div`,{className:`modal-backdrop animate-fade-in`,style:{zIndex:1e5,background:`rgba(15, 23, 42, 0.75)`,backdropFilter:`blur(5px)`,display:`flex`,alignItems:`center`,justifyContent:`center`,padding:`1rem`},children:(0,U.jsxs)(`div`,{className:`modal-card animate-fade-in`,style:{maxWidth:`540px`,width:`100%`,borderRadius:`16px`,border:`1.5px solid #ef4444`,background:`var(--bg-primary)`,padding:`0`,overflow:`hidden`,boxShadow:`0 25px 50px -12px rgba(239, 68, 68, 0.35)`},children:[(0,U.jsx)(`div`,{style:{background:`linear-gradient(135deg, #ef4444, #dc2626)`,padding:`1.25rem 1.5rem`,color:`#ffffff`},children:(0,U.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`0.75rem`},children:[(0,U.jsx)(`div`,{style:{background:`rgba(255, 255, 255, 0.2)`,padding:`8px`,borderRadius:`50%`,display:`flex`,alignItems:`center`,justifyContent:`center`},children:(0,U.jsx)(oe,{size:28,color:`#ffffff`})}),(0,U.jsxs)(`div`,{children:[(0,U.jsx)(`h3`,{style:{margin:0,fontSize:`1.2rem`,fontWeight:700,color:`#ffffff`},children:`ระบบใช้งานเกินโควตาประจำวันชั่วคราว`}),(0,U.jsx)(`p`,{style:{margin:`3px 0 0`,fontSize:`0.82rem`,opacity:.9},children:`(Cloud Database Daily Quota Reached)`})]})]})}),(0,U.jsxs)(`div`,{style:{padding:`1.5rem`,display:`flex`,flexDirection:`column`,gap:`1rem`,fontSize:`0.9rem`,color:`var(--text-main)`,lineHeight:1.6},children:[(0,U.jsxs)(`div`,{style:{padding:`0.75rem 1rem`,background:`#ecfdf5`,border:`1px solid #6ee7b7`,borderRadius:`10px`,color:`#065f46`},children:[(0,U.jsxs)(`div`,{style:{fontWeight:700,display:`flex`,alignItems:`center`,gap:`6px`,marginBottom:`2px`},children:[(0,U.jsx)(se,{size:16,color:`#059669`}),(0,U.jsx)(`span`,{children:`ข้อมูลของคุณยังคงปลอดภัย (ไม่สูญหาย)`})]}),(0,U.jsx)(`div`,{style:{fontSize:`0.82rem`},children:`รายการที่คุณบันทึกไปก่อนหน้านี้ ได้ถูกจัดเก็บไว้ในเครื่องนี้ (Local Cache) เรียบร้อยแล้ว`})]}),(0,U.jsxs)(`div`,{children:[(0,U.jsx)(`p`,{style:{margin:`0 0 0.5rem`,fontWeight:650,color:`var(--text-main)`},children:`🛑 สิ่งที่ผู้ใช้งานควรปฏิบัติในขณะนี้:`}),(0,U.jsxs)(`ol`,{style:{margin:0,paddingLeft:`1.25rem`,display:`flex`,flexDirection:`column`,gap:`0.45rem`,fontSize:`0.875rem`},children:[(0,U.jsxs)(`li`,{children:[(0,U.jsx)(`strong`,{children:`ขอให้หยุดการสแกนหรือบันทึกข้อมูลเพิ่มเติมชั่วคราว`}),` เพื่อป้องกันไม่ให้ข้อมูลค้างอยู่ในเครื่องเพียงเครื่องเดียว`]}),(0,U.jsxs)(`li`,{children:[(0,U.jsx)(`strong`,{children:`รอระบบเติมโควตารอบใหม่`}),`: ระบบ Cloud จะรีเซ็ตโควตาอัตโนมัติทุกวันเวลา `,(0,U.jsx)(`strong`,{children:`14:00 น.`}),` หรือ `,(0,U.jsx)(`strong`,{children:`เที่ยงคืน`})]}),(0,U.jsxs)(`li`,{children:[(0,U.jsx)(`strong`,{children:`กรณีงานเร่งด่วน`}),`: กรุณาแจ้งผู้ดูแลระบบ (Admin) เพื่อทำการขยายขนาดโควตา Cloud (Blaze Plan)`]})]})]}),(0,U.jsxs)(`div`,{style:{fontSize:`0.8rem`,color:`var(--text-muted)`,borderTop:`1px solid var(--border)`,paddingTop:`0.75rem`},children:[`💡 `,(0,U.jsx)(`em`,{children:`หมายเหตุ: เมื่อโควตากลับมาเติมแล้ว คุณสามารถกดปุ่ม "🔄 ซิงค์เครื่องนี้" เพื่อส่งข้อมูลขึ้นระบบกลางได้ตามปกติทันที`})]})]}),(0,U.jsxs)(`div`,{style:{padding:`1rem 1.5rem`,background:`var(--bg-secondary)`,borderTop:`1px solid var(--border)`,display:`flex`,justifyContent:`flex-end`,gap:`0.75rem`,flexWrap:`wrap`},children:[(0,U.jsxs)(`button`,{type:`button`,className:`btn btn-secondary btn-sm`,onClick:_t,style:{display:`inline-flex`,alignItems:`center`,gap:`6px`},children:[(0,U.jsx)(de,{size:14}),(0,U.jsx)(`span`,{children:`ทดสอบเชื่อมต่อใหม่`})]}),(0,U.jsx)(`button`,{type:`button`,className:`btn btn-primary btn-sm`,onClick:()=>K(!1),style:{background:`#dc2626`,borderColor:`#b91c1c`,color:`#fff`,fontWeight:600,padding:`0.5rem 1.25rem`},children:`รับทราบ และพักการใช้งานชั่วคราว`})]})]})}),(0,U.jsx)(`style`,{children:`
        .top-nano-loading-bar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          height: 3.5px;
          background: linear-gradient(90deg, #3b82f6, #06b6d4, #10b981, #3b82f6);
          background-size: 200% 100%;
          animation: nano-shimmer 1.2s cubic-bezier(0.4, 0, 0.2, 1) infinite;
          z-index: 9999999;
          box-shadow: 0 0 10px rgba(59, 130, 246, 0.7), 0 0 4px rgba(6, 182, 212, 0.5);
        }

        @keyframes nano-shimmer {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }

        .global-sync-popup-backdrop {
          position: fixed;
          top: 16px;
          left: 50%;
          transform: translateX(-50%);
          z-index: 99999;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 92%;
          max-width: 440px;
          pointer-events: auto;
          animation: slide-down-popup 0.25s cubic-bezier(0.16, 1, 0.3, 1);
        }

        @keyframes slide-down-popup {
          from { opacity: 0; transform: translate(-50%, -15px); }
          to { opacity: 1; transform: translate(-50%, 0); }
        }

        .global-sync-popup-card {
          width: 100%;
          background: rgba(15, 23, 42, 0.95);
          backdrop-filter: blur(12px);
          border: 1.5px solid rgba(59, 130, 246, 0.45);
          border-radius: var(--radius-lg, 16px);
          padding: 0.85rem 1rem;
          display: flex;
          align-items: center;
          gap: 0.85rem;
          box-shadow: 0 12px 32px rgba(0, 0, 0, 0.65), 0 0 20px rgba(59, 130, 246, 0.25);
          color: #ffffff;
          position: relative;
          transition: all 0.3s ease;
        }

        .global-sync-popup-card.sync-success-state {
          border-color: rgba(16, 185, 129, 0.6);
          box-shadow: 0 12px 32px rgba(0, 0, 0, 0.65), 0 0 20px rgba(16, 185, 129, 0.3);
        }

        .sync-popup-icon-bubble {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background: rgba(59, 130, 246, 0.15);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .sync-success-state .sync-popup-icon-bubble {
          background: rgba(16, 185, 129, 0.2);
        }

        .sync-popup-text {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 0.15rem;
        }

        .sync-popup-text h4 {
          margin: 0;
          font-size: 0.875rem;
          font-weight: 700;
          color: #ffffff;
        }

        .sync-popup-text p {
          margin: 0;
          font-size: 0.72rem;
          color: rgba(255, 255, 255, 0.75);
          line-height: 1.35;
        }

        .sync-popup-progress-track {
          width: 100%;
          height: 3px;
          background: rgba(255, 255, 255, 0.12);
          border-radius: 2px;
          overflow: hidden;
          margin-top: 0.35rem;
        }

        .sync-popup-progress-bar {
          width: 45%;
          height: 100%;
          background: linear-gradient(90deg, #3b82f6, #38bdf8);
          border-radius: inherit;
          animation: sync-indeterminate 1.3s infinite ease-in-out;
        }

        @keyframes sync-indeterminate {
          0% { transform: translateX(-100%); width: 30%; }
          50% { width: 60%; }
          100% { transform: translateX(300%); width: 30%; }
        }

        .btn-sync-dismiss {
          background: transparent;
          border: none;
          color: rgba(255, 255, 255, 0.5);
          font-size: 0.9rem;
          cursor: pointer;
          padding: 4px;
          border-radius: 4px;
          line-height: 1;
        }

        .btn-sync-dismiss:hover {
          color: #ffffff;
          background: rgba(255, 255, 255, 0.1);
        }
      `})]})}(0,Fe.createRoot)(document.getElementById(`root`)).render((0,U.jsx)(H.StrictMode,{children:(0,U.jsx)(fr,{})}));export{Je as C,Qe as S,Ve as T,ft as _,Kt as a,G as b,Kn as c,Zt as d,Bt as f,zt as g,Xt as h,Yt as i,tn as l,pn as m,cn as n,on as o,an as p,Qt as r,Tn as s,Xn as t,En as u,pt as v,Ue as w,nt as x,ut as y};