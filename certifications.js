/* ============================================================
   certifications.js — Certificates add, display, remove & VIEW
   
   NAYA FEATURE:
   - Certificate upload karo (image ya PDF)
   - Visitor "View Certificate" click kare to poora certificate
     ek lightbox modal mein khulega
   - PDF bhi browser mein preview hoga
   ============================================================ */

// ---- CERT DATA STORE ----
var certs = [];

// ---- SAVE CERT ----
async function saveCert() {
  const name = document.getElementById('certName').value.trim();
  if (!name) {
    alert('Certificate ka naam daalo!');
    return;
  }

  let fileData = null;
  let fileType = null;

  const imgFile = document.getElementById('certImg').files[0];
  if (imgFile) {
    if (imgFile.type.startsWith('image/') || imgFile.type === 'application/pdf') {
      fileData = await readFile(imgFile);
      fileType = imgFile.type;
    } else {
      alert('Sirf image (JPG, PNG) ya PDF upload kar sakte ho!');
      return;
    }
  }

  const cert = {
    id:       Date.now(),
    name:     name,
    issuer:   document.getElementById('certIssuer').value.trim() || 'Unknown Issuer',
    date:     document.getElementById('certDate').value,
    fileData: fileData,
    fileType: fileType
  };

  certs.push(cert);
  renderCerts();
  updateStats();
  closeModal('certModal');
}

// ---- RENDER CERTS ----
function renderCerts() {
  const grid = document.getElementById('certsGrid');

  if (!certs.length) {
    grid.innerHTML = `
      <div style="text-align:center; color:var(--muted); font-family:'DM Mono',monospace;
                  font-size:0.85rem; padding:2rem;">
        No certifications yet — show off your achievements! 🏅
      </div>`;
    return;
  }

  grid.innerHTML = certs.map(function(c) {
    let dateDisplay = '';
    if (c.date) {
      const d = new Date(c.date + '-01');
      dateDisplay = d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
    }

    let iconHtml = '🏆';
    if (c.fileData && c.fileType && c.fileType.startsWith('image/')) {
      iconHtml = `<img src="${c.fileData}" alt="${c.name}" style="width:100%;height:100%;object-fit:cover;border-radius:12px;">`;
    } else if (c.fileData && c.fileType === 'application/pdf') {
      iconHtml = '📄';
    }

    const viewBtn = c.fileData
      ? `<button class="cert-view-btn" onclick="openCertViewer(${c.id})">👁 View Certificate</button>`
      : '';

    return `
      <div class="cert-card" style="animation: fadeUp 0.4s ease both;">
        <div class="cert-icon">${iconHtml}</div>
        <div class="cert-info">
          <div class="cert-name">${c.name}</div>
          <div class="cert-issuer">${c.issuer}</div>
          <div style="margin-top:0.5rem;">${viewBtn}</div>
        </div>
        <div class="cert-right">
          <div class="cert-date">${dateDisplay}</div>
          <button class="cert-remove" onclick="removeCert(${c.id})" title="Remove">✕</button>
        </div>
      </div>
    `;
  }).join('');
}

// ---- OPEN CERTIFICATE VIEWER (Lightbox) ----
function openCertViewer(id) {
  const cert = certs.find(function(c) { return c.id === id; });
  if (!cert || !cert.fileData) return;

  document.getElementById('certViewerTitle').textContent  = cert.name;
  document.getElementById('certViewerIssuer').textContent = cert.issuer;

  const contentArea = document.getElementById('certViewerContent');

  if (cert.fileType && cert.fileType.startsWith('image/')) {
    contentArea.innerHTML = `
      <img src="${cert.fileData}" alt="${cert.name}"
        style="max-width:100%; max-height:75vh; border-radius:12px;
               box-shadow:0 20px 60px rgba(0,0,0,0.5); display:block; margin:0 auto;">
    `;
  } else if (cert.fileType === 'application/pdf') {
    contentArea.innerHTML = `
      <iframe src="${cert.fileData}"
        style="width:100%; height:75vh; border:none; border-radius:12px; background:white;">
      </iframe>
    `;
  }

  const dlBtn = document.getElementById('certDownloadBtn');
  dlBtn.href     = cert.fileData;
  dlBtn.download = cert.name + (cert.fileType === 'application/pdf' ? '.pdf' : '.jpg');

  document.getElementById('certViewerModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

// ---- CLOSE CERTIFICATE VIEWER ----
function closeCertViewer() {
  document.getElementById('certViewerModal').classList.remove('open');
  document.getElementById('certViewerContent').innerHTML = '';
  document.body.style.overflow = '';
}

// ---- REMOVE CERT ----
function removeCert(id) {
  certs = certs.filter(function(c) { return c.id !== id; });
  renderCerts();
  updateStats();
}

// ---- UPLOAD CERT FILES (drag & drop) ----
async function uploadCertFiles(event) {
  const files = event.target.files;
  for (let i = 0; i < files.length; i++) {
    const file = files[i];
    if (!file.type.startsWith('image/') && file.type !== 'application/pdf') continue;
    const fileData = await readFile(file);
    certs.push({
      id:       Date.now() + Math.random(),
      name:     file.name.replace(/\.[^.]+$/, ''),
      issuer:   'Uploaded',
      date:     '',
      fileData: fileData,
      fileType: file.type
    });
  }
  renderCerts();
  updateStats();
}