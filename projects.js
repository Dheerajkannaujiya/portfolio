/* ============================================================
   projects.js — Handles adding, displaying & removing projects
   
   HOW TO CUSTOMIZE:
   - Add default/sample projects in the `projects` array below
   - Change the card layout in renderProjects()
   ============================================================ */

// ---- PROJECT DATA STORE ----
// You can pre-fill this array with your projects:
// Example:
// var projects = [
//   { id: 1, name: 'My App', desc: 'A cool app', cat: 'Web', tags: ['React'], url: '', thumb: null }
// ];
var projects = [];

// ---- SAVE PROJECT ----
// Called when user clicks "Add Project" in the modal
async function saveProject() {
  const name = document.getElementById('projName').value.trim();
  if (!name) {
    alert('Please enter a project name!');
    return;
  }

  // Read thumbnail image if provided
  let thumb = null;
  const imgFile = document.getElementById('projImg').files[0];
  if (imgFile) {
    thumb = await readFile(imgFile);
  }

  // Build project object
  const project = {
    id:    Date.now(),
    name:  name,
    desc:  document.getElementById('projDesc').value.trim(),
    cat:   document.getElementById('projCat').value.trim() || 'Project',
    tags:  document.getElementById('projTags').value
             .split(',')
             .map(t => t.trim())
             .filter(Boolean),
    url:   document.getElementById('projUrl').value.trim(),
    thumb: thumb
  };

  projects.push(project);
  renderProjects();
  updateStats();
  closeModal('projectModal');
}

// ---- RENDER PROJECTS ----
// Draws all project cards in the grid
function renderProjects() {
  const grid = document.getElementById('projectsGrid');

  if (!projects.length) {
    grid.innerHTML = '<div class="empty-state">No projects yet — add your first one! 🚀</div>';
    return;
  }

  grid.innerHTML = projects.map(function(p) {
    // Build tag chips HTML
    const tagsHtml = p.tags.map(function(t) {
      return `<span class="tag-chip">${t}</span>`;
    }).join('');

    // Build "View" link if URL provided
    const viewLink = p.url
      ? `<a href="${p.url}" target="_blank" class="tag-chip"
           style="color:var(--accent2); border-color:var(--accent2); text-decoration:none;">
           ↗ View
         </a>`
      : '';

    // Thumbnail: show image if uploaded, else show emoji placeholder
    const thumbHtml = p.thumb
      ? `<img src="${p.thumb}" alt="${p.name}">`
      : '🖥️';

    return `
      <div class="card" style="animation: fadeUp 0.4s ease both;">
        <button class="card-remove" onclick="removeProject(${p.id})">✕</button>
        <div class="card-thumb">${thumbHtml}</div>
        <div class="card-body">
          <div class="card-tag">${p.cat}</div>
          <div class="card-title">${p.name}</div>
          <div class="card-desc">${p.desc || 'No description provided.'}</div>
          <div class="card-actions">
            ${tagsHtml}
            ${viewLink}
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// ---- REMOVE PROJECT ----
function removeProject(id) {
  projects = projects.filter(function(p) { return p.id !== id; });
  renderProjects();
  updateStats();
}

// ---- UPLOAD PROJECT FILES (drag & drop or file input) ----
// Creates a project card automatically from uploaded files
async function uploadProjectFiles(event) {
  const files = event.target.files;
  for (let i = 0; i < files.length; i++) {
    const file = files[i];
    let thumb = null;

    // If it's an image, use it as thumbnail
    if (file.type.startsWith('image/')) {
      thumb = await readFile(file);
    }

    // Auto-generate a project from the file
    const project = {
      id:    Date.now() + Math.random(),
      name:  file.name.replace(/\.[^.]+$/, ''), // filename without extension
      desc:  'Uploaded from file: ' + file.name,
      cat:   'Uploaded',
      tags:  [file.type.split('/')[1] || 'file'],
      url:   '',
      thumb: thumb
    };

    projects.push(project);
  }

  renderProjects();
  updateStats();
}
