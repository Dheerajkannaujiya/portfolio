/* ============================================================
   profile.js — Profile data, photo upload, resume display
   
   CUSTOMIZE KARNE KE LIYE:
   - Neeche `profile` object mein apni default info bharo
   - Photo: hero card mein avatar click karo ya modal mein button
   - Resume: resume.js file dekhein
   ============================================================ */

// ---- DEFAULT PROFILE DATA ----
// Yahan apni info likho — yahi page load hote waqt dikhega
var profile = {
  name:     'Your Name',              // Aapka poora naam
  role:     'Developer & Designer',  // Aapki position / title
  bio:      'A passionate developer & creator building meaningful digital experiences. Click "Edit Profile" to personalize this portfolio.',
  email:    '',                       // e.g. hello@example.com
  github:   '',                       // e.g. https://github.com/yourname
  linkedin: '',                       // e.g. https://linkedin.com/in/yourname
  tag:      'Available for Work'      // Hero ke upar wali line
};

// ---- SAVE PROFILE ----
// Jab user "Save Profile" click kare
function saveProfile() {
  profile.name     = document.getElementById('inputName').value.trim()     || 'Your Name';
  profile.role     = document.getElementById('inputRole').value.trim()     || 'Developer & Designer';
  profile.bio      = document.getElementById('inputBio').value.trim();
  profile.email    = document.getElementById('inputEmail').value.trim();
  profile.github   = document.getElementById('inputGithub').value.trim();
  profile.linkedin = document.getElementById('inputLinkedin').value.trim();
  profile.tag      = document.getElementById('inputTag').value.trim()      || 'Available for Work';

  // ---- Update sab jagah naam/role/bio ----
  document.getElementById('heroName').textContent  = profile.name;
  document.getElementById('cardName').textContent  = profile.name;
  document.getElementById('cardRole').textContent  = profile.role;
  document.getElementById('heroBio').textContent   = profile.bio;
  document.getElementById('heroTag').textContent   = profile.tag;
  document.getElementById('navName').textContent   = profile.name.split(' ')[0]; // sirf pehla naam nav mein

  // Contact email update
  document.getElementById('contactEmail').textContent =
    profile.email || 'Add your email in profile settings';

  renderContacts();
  closeModal('profileModal');
}

// ---- RENDER CONTACT LINKS ----
// Email, GitHub, LinkedIn buttons contact bar mein
function renderContacts() {
  const links = document.getElementById('contactLinks');
  let html = '';

  if (profile.email) {
    html += `<a class="contact-link" href="mailto:${profile.email}">📧 Email</a>`;
  }
  if (profile.github) {
    html += `<a class="contact-link" href="${profile.github}" target="_blank" rel="noopener">🐙 GitHub</a>`;
  }
  if (profile.linkedin) {
    html += `<a class="contact-link" href="${profile.linkedin}" target="_blank" rel="noopener">💼 LinkedIn</a>`;
  }

  // Edit button hamesha rahega
  html += `<button class="contact-link" onclick="openModal('profile')">⚙️ Edit</button>`;
  links.innerHTML = html;
}

// ---- AVATAR / PROFILE PHOTO UPLOAD ----
// Jab user photo select kare (from hero card ya modal)
function uploadAvatar(event) {
  const file = event.target.files[0];
  if (!file) return;

  // Validate — sirf image
  if (!file.type.startsWith('image/')) {
    alert('Sirf image files allowed hain! (JPG, PNG, WEBP, etc.)');
    return;
  }

  const reader = new FileReader();
  reader.onload = function(e) {
    const dataUrl = e.target.result;

    // 1. Hero card avatar update
    const heroImg   = document.getElementById('avatarImg');
    const heroEmoji = document.getElementById('avatarEmoji');
    heroImg.src          = dataUrl;
    heroImg.style.display = 'block';
    heroEmoji.style.display = 'none';

    // 2. Modal avatar preview update
    syncModalAvatar(dataUrl);
  };
  reader.readAsDataURL(file);
}

// ---- SYNC MODAL AVATAR PREVIEW ----
// Modal khulne par ya photo upload hone par preview sync karo
function syncModalAvatar(dataUrl) {
  const src = dataUrl || document.getElementById('avatarImg').src;
  const modalImg   = document.getElementById('modalAvatarImg');
  const modalEmoji = document.getElementById('modalAvatarEmoji');

  if (src && src !== window.location.href) {
    // Photo already uploaded hai
    modalImg.src           = src;
    modalImg.style.display = 'block';
    modalEmoji.style.display = 'none';
  } else {
    // Abhi tak photo nahi
    modalImg.style.display   = 'none';
    modalEmoji.style.display = 'block';
  }
}
