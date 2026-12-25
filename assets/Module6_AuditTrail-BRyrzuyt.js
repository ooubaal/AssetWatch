import{r as e}from"./rolldown-runtime-BHe-jwch.js";import{Bt as t,It as n,J as r,S as i,b as a,bt as o,yt as s}from"./vendor-icons-C5Gk2-fg.js";import{n as c}from"./vendor-react-BteX7ufG.js";var l=e(t(),1),u=c(),d=50,f=({audits:e})=>{let[t,c]=(0,l.useState)(``),[f,p]=(0,l.useState)(``),[m,h]=(0,l.useState)(1),g=(0,l.useMemo)(()=>{let n=t.toLowerCase().trim();return e.filter(e=>{if(!e)return!1;let t=!n||(e.operator||``).toLowerCase().includes(n)||(e.assetName||``).toLowerCase().includes(n)||(e.assetId||``).toLowerCase().includes(n)||(e.details||``).toLowerCase().includes(n),r=f?e.action===f:!0;return t&&r})},[e,t,f]);(0,l.useEffect)(()=>{h(1)},[t,f]);let _=Math.max(1,Math.ceil(g.length/d)),v=Math.min(m,_),y=(0,l.useMemo)(()=>{let e=(v-1)*d;return g.slice(e,e+d)},[g,v]),b={create:`ขึ้นทะเบียนใหม่`,edit:`แก้ไขฐานข้อมูล`,dispose:`จำหน่ายคลัง`,transfer:`โอนย้ายสถานที่`,repair_open:`เปิดแจ้งซ่อม`,repair_send:`นำส่งช่างซ่อม`,repair_receive:`ตรวจรับซ่อมคืน`,survey:`แสกนตรวจนับ`},x={create:`badge-success`,edit:`badge-primary`,dispose:`badge-danger`,transfer:`badge-info`,repair_open:`badge-danger`,repair_send:`badge-warning`,repair_receive:`badge-success`,survey:`badge-success`},S={name:`ชื่อครุภัณฑ์`,location:`สถานที่ติดตั้ง`,department:`หน่วยงานผู้ดูแล`,responsiblePerson:`ผู้ดูแลรักษาสิ่งของ`,status:`สถานะพัสดุ`,note:`หมายเหตุ`,source:`แหล่งงบประมาณ/สัญญา`,receivedDate:`วันที่จัดซื้อจัดจ้าง`,imageUrl:`ภาพถ่ายครุภัณฑ์`};return(0,u.jsxs)(`div`,{className:`module-container animate-fade-in`,children:[(0,u.jsxs)(`div`,{className:`module-title-section`,children:[(0,u.jsx)(`h2`,{children:`บันทึกประวัติการใช้ความโปร่งใส (Audit Trails - Module 6)`}),(0,u.jsx)(`p`,{children:`ประวัติกิจกรรมแบบย้อนกลับไม่ได้ (Immutable timeline) ตรวจสอบการทุจริต การโยกย้ายพัสดุ และบันทึกประวัติการจำหน่าย`})]}),(0,u.jsxs)(`div`,{className:`filter-panel glass-panel`,children:[(0,u.jsxs)(`div`,{className:`search-box`,children:[(0,u.jsx)(i,{size:18,className:`search-icon`}),(0,u.jsx)(`input`,{type:`text`,placeholder:`สืบค้นประวัติด้วยชื่อพนักงาน, รหัสครุภัณฑ์ หรือ คำอธิบาย...`,className:`form-input search-input`,value:t,onChange:e=>c(e.target.value)})]}),(0,u.jsx)(`div`,{className:`filter-dropdowns`,children:(0,u.jsxs)(`div`,{className:`filter-item`,children:[(0,u.jsx)(r,{size:14}),(0,u.jsxs)(`select`,{className:`form-select filter-select`,value:f,onChange:e=>p(e.target.value),style:{minWidth:`180px`},children:[(0,u.jsx)(`option`,{value:``,children:`ทุกประเภทการบันทึก`}),(0,u.jsx)(`option`,{value:`create`,children:`ขึ้นทะเบียนใหม่ (Create)`}),(0,u.jsx)(`option`,{value:`edit`,children:`แก้ไขข้อมูล (Edit)`}),(0,u.jsx)(`option`,{value:`survey`,children:`แสกนตรวจนับ (Survey)`}),(0,u.jsx)(`option`,{value:`transfer`,children:`โอนย้ายฝ่าย (Transfer)`}),(0,u.jsx)(`option`,{value:`dispose`,children:`ตัดจำหน่ายออกจากบัญชี (Dispose)`}),(0,u.jsx)(`option`,{value:`repair_open`,children:`แจ้งชำรุด (Repair Opened)`}),(0,u.jsx)(`option`,{value:`repair_receive`,children:`รับกลับคืนคลัง (Repair Closed)`})]})]})})]}),g.length===0?(0,u.jsxs)(`div`,{className:`empty-results glass-panel`,children:[(0,u.jsx)(a,{size:40,color:`var(--text-muted)`}),(0,u.jsx)(`h3`,{children:`ไม่พบข้อมูลประวัติบันทึกการกระทำที่ค้นหา`}),(0,u.jsx)(`p`,{children:`ลองขยายขอบเขตการค้นหาหรือนำตัวกรองประเภทการดำเนินการออก`})]}):(0,u.jsxs)(`div`,{className:`table-container glass-panel`,children:[(0,u.jsxs)(`table`,{className:`custom-table`,children:[(0,u.jsx)(`thead`,{children:(0,u.jsxs)(`tr`,{children:[(0,u.jsx)(`th`,{style:{width:`170px`},children:`วันเวลาที่ดำเนินการ`}),(0,u.jsx)(`th`,{style:{width:`130px`},children:`ประเภทการทำ`}),(0,u.jsx)(`th`,{children:`ข้อมูลพัสดุ`}),(0,u.jsx)(`th`,{children:`รายละเอียดของรายการ`}),(0,u.jsx)(`th`,{style:{width:`140px`},children:`ผู้ทำรายการ`})]})}),(0,u.jsx)(`tbody`,{children:y.map(e=>(0,u.jsxs)(`tr`,{className:`audit-table-row animate-fade-in`,children:[(0,u.jsx)(`td`,{children:(0,u.jsxs)(`div`,{className:`audit-date-cell`,children:[(0,u.jsx)(`strong`,{children:new Date(e.timestamp).toLocaleDateString(`th-TH`)}),(0,u.jsx)(`span`,{children:new Date(e.timestamp).toLocaleTimeString(`th-TH`)})]})}),(0,u.jsx)(`td`,{children:(0,u.jsx)(`span`,{className:`badge ${x[e.action]||`badge-muted`}`,children:b[e.action]||e.action})}),(0,u.jsx)(`td`,{children:(0,u.jsxs)(`div`,{className:`board-asset-cell`,children:[(0,u.jsx)(`strong`,{children:e.assetName}),(0,u.jsxs)(`span`,{children:[`รหัส: `,(0,u.jsx)(`code`,{children:e.assetId})]})]})}),(0,u.jsx)(`td`,{children:(0,u.jsxs)(`div`,{className:`audit-details-cell`,children:[(0,u.jsx)(`p`,{children:e.details}),e.changes&&Object.keys(e.changes).length>0&&(0,u.jsx)(`div`,{className:`audit-diff-box`,children:Object.keys(e.changes).map(t=>{let r=e.changes?.[t];return(0,u.jsxs)(`div`,{className:`diff-item-line`,children:[(0,u.jsxs)(`strong`,{children:[S[t]||t,`:`]}),(0,u.jsx)(`span`,{className:`diff-old`,children:String(r?.old??`ไม่มี`)}),(0,u.jsx)(n,{size:12,style:{margin:`0 0.25rem`,color:`var(--text-muted)`}}),(0,u.jsx)(`span`,{className:`diff-new`,children:String(r?.new??`ไม่มี`)})]},t)})})]})}),(0,u.jsx)(`td`,{children:(0,u.jsxs)(`div`,{className:`audit-operator-cell`,children:[`👤 `,e.operator]})})]},e.id))})]}),_>1&&(0,u.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`,padding:`0.85rem 1rem`,borderTop:`1px solid var(--border)`,flexWrap:`wrap`,gap:`0.5rem`},children:[(0,u.jsxs)(`span`,{style:{fontSize:`0.825rem`,color:`var(--text-secondary)`},children:[`แสดง `,(v-1)*d+1,`–`,Math.min(v*d,g.length),` จาก `,g.length,` รายการ`]}),(0,u.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`0.5rem`},children:[(0,u.jsxs)(`button`,{type:`button`,className:`btn btn-secondary btn-sm`,disabled:v<=1,onClick:()=>h(e=>Math.max(1,e-1)),style:{display:`inline-flex`,alignItems:`center`,gap:`0.25rem`},children:[(0,u.jsx)(o,{size:14}),` ก่อนหน้า`]}),(0,u.jsxs)(`span`,{style:{fontSize:`0.825rem`,fontWeight:600},children:[`หน้า `,v,` / `,_]}),(0,u.jsxs)(`button`,{type:`button`,className:`btn btn-secondary btn-sm`,disabled:v>=_,onClick:()=>h(e=>Math.min(_,e+1)),style:{display:`inline-flex`,alignItems:`center`,gap:`0.25rem`},children:[`ถัดไป `,(0,u.jsx)(s,{size:14})]})]})]})]}),(0,u.jsx)(`style`,{children:`
        .audit-date-cell {
          display: flex;
          flex-direction: column;
          font-size: 0.85rem;
          color: var(--text-primary);
        }

        .audit-date-cell span {
          font-size: 0.725rem;
          color: var(--text-muted);
          font-weight: 550;
        }

        .audit-details-cell {
          font-size: 0.875rem;
          color: var(--text-secondary);
          line-height: 1.45;
        }

        .audit-diff-box {
          margin-top: 0.5rem;
          padding: 0.65rem 0.85rem;
          background-color: var(--bg-primary);
          border: 1px solid var(--border);
          border-radius: var(--radius-sm);
          font-size: 0.775rem;
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .diff-item-line {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
        }

        .diff-item-line strong {
          color: var(--text-secondary);
          margin-right: 0.5rem;
        }

        .diff-old {
          color: var(--danger);
          text-decoration: line-through;
          background-color: var(--danger-light);
          padding: 0.05rem 0.25rem;
          border-radius: 2px;
        }

        .diff-new {
          color: var(--success);
          font-weight: 600;
          background-color: var(--success-light);
          padding: 0.05rem 0.25rem;
          border-radius: 2px;
        }

        .audit-operator-cell {
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--text-secondary);
        }

        .audit-table-row:hover td {
          background-color: rgba(0, 0, 0, 0.005);
        }
      `})]})};export{f as Module6_AuditTrail};