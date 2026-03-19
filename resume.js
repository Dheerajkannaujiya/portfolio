/* ============================================================
   resume.js — Resume / CV upload, preview aur download
   
   FEATURES:
   - PDF ya Word file upload karo
   - Page par preview dekho (PDF ke liye)
   - Download button se seedha download karo
   - Remove karke naya upload kar sako
   
   CUSTOMIZE:
   - Allowed file types: .pdf, .doc, .docx (neeche change kar sakte ho)
   - Max file size: 10 MB (neeche change kar sakte ho)
   ============================================================ */

// ---- RESUME DATA ----
var resumeData = {
  filename: '',      // e.g. "John_Doe_Resume.pdf"
  dataUrl:  '',      // base64 encoded file
  fileType: '',      // e.g. "application/pdf"
  sizeKB:   0        // file size in KB
};

// ---- UPLOAD RESUME (from file input) ----
function uploadResume(event) {
  const file = event.target.files[0];
  if (!file) return;
  processResumeFile(file);
}

// ---- DROP RESUME (drag & drop) ----
function dropResume(event) {
  event.preventDefault();
  document.getElementById('resumeDropZone').classList.remove('drag-over');
  const file = event.dataTransfer.files[0];
  if (!file) return;
  processResumeFile(file);
}

// ---- PROCESS RESUME FILE ----
// File validate karke read karo
function processResumeFile(file) {

  // ---- File type check ----
  // Allowed: PDF, DOC, DOCX
  const allowed = ['application/pdf', 'application/msword',
                   'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
  if (!allowed.includes(file.type) && !file.name.match(/\.(pdf|doc|docx)$/i)) {
    alert('Sirf PDF, DOC ya DOCX file allowed hai!');
    return;
  }

  // ---- File size check (max 10 MB) ----
  const maxMB = 10;
  if (file.size > maxMB * 1024 * 1024) {
    alert('File bahut badi hai! Maximum ' + maxMB + ' MB allowed hai.');
    return;
  }

  const reader = new FileReader();
  reader.onload = function(e) {
    // Data store karo
    resumeData.filename = file.name;
    resumeData.dataUrl  = e.target.result;
    resumeData.fileType = file.type;
    resumeData.sizeKB   = Math.round(file.size / 1024);

    // UI update karo
    showResumeCard();
  };
  reader.readAsDataURL(file);
}

// ---- SHOW RESUME CARD ----
// Upload ke baad card dikhao, zone chhupao
function showResumeCard() {
  // Upload zone chhupao
  document.getElementById('resumeDropZone').style.display = 'none';

  // Card dikhao
  document.getElementById('resumeCard').style.display = 'block';

  // Filename aur size
  document.getElementById('resumeFilename').textContent = resumeData.filename;
  document.getElementById('resumeMeta').textContent =
    'Size: ' + resumeData.sizeKB + ' KB  •  ' +
    (resumeData.fileType === 'application/pdf' ? 'PDF Document' : 'Word Document');

  // Download button ka href set karo
  const dlBtn = document.getElementById('resumeDownloadBtn');
  dlBtn.href     = resumeData.dataUrl;
  dlBtn.download = resumeData.filename;

  // Hero stat update
  document.getElementById('resumeUploaded').textContent = '✓';

  // Agar PDF hai to preview auto-set karo
  if (resumeData.fileType === 'application/pdf') {
    document.getElementById('resumePreviewFrame').src = resumeData.dataUrl;
  }
}

// ---- VIEW RESUME ----
// "View" button click hone par preview dikhao
function viewResume() {
  if (resumeData.fileType !== 'application/pdf') {
    // Word files browser mein preview nahi hoti
    alert('Preview sirf PDF ke liye available hai.\nWord file download karke dekho.');
    return;
  }

  const wrap = document.getElementById('resumePreviewWrap');

  if (wrap.style.display === 'none' || wrap.style.display === '') {
    wrap.style.display = 'block';
    document.getElementById('resumePreviewFrame').src = resumeData.dataUrl;
    // Smooth scroll to preview
    wrap.scrollIntoView({ behavior: 'smooth', block: 'start' });
  } else {
    wrap.style.display = 'none';
  }
}

// ---- CLOSE RESUME PREVIEW ----
function closeResumePreview() {
  document.getElementById('resumePreviewWrap').style.display = 'none';
}

// ---- REMOVE RESUME ----
// Resume delete karo aur upload zone wapas dikhao
function removeResume() {
  if (!confirm('Resume remove karna chahte ho?')) return;

  // Data clear karo
  resumeData = { filename: '', dataUrl: '', fileType: '', sizeKB: 0 };

  // File input reset karo
  document.getElementById('resumeFileInput').value = '';

  // UI reset karo
  document.getElementById('resumeCard').style.display = 'none';
  document.getElementById('resumeDropZone').style.display = '';
  document.getElementById('resumePreviewWrap').style.display = 'none';
  document.getElementById('resumePreviewFrame').src = '';

  // Hero stat reset
  document.getElementById('resumeUploaded').textContent = '–';
}
