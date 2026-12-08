  // Active nav link on scroll
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');
  const onScroll = () => {
    let current = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 120;
      if (window.scrollY >= top) current = sec.id;
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });
  };
  window.addEventListener('scroll', onScroll);
  onScroll();

  // AI Assistant modal
  const overlay = document.getElementById('aiOverlay');
  const body = document.getElementById('aiBody');
  const input = document.getElementById('aiInput');

  function openModal(){ overlay.classList.add('open'); input.focus(); }
  function closeModal(){ overlay.classList.remove('open'); }

  ['openAI','openAI2','openAI3'].forEach(id => {
    document.getElementById(id).addEventListener('click', openModal);
  });
  document.getElementById('aiClose').addEventListener('click', closeModal);
  overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });

  const responses = {
    skill: "This portfolio's owner works across front-end engineering (HTML5, CSS3, JavaScript), UI/UX design, and graphic art & branding — see the Skills section for details.",
    project: "There are five featured projects: TRAXIS (a live tractor dispatch & ESP32 IoT-GPS telemetry web app), an RFID Attendance Automation System, a Loan & Scholarship Processing System, a Barangay CCTV Monitoring System, and Graphic Design & Visual Branding. Click any project preview photo to inspect it, or use its link.",
    contact: "You can reach out via the Email Me button in the Contact section, or use the links in the footer.",
    education: "B.S. Information Technology at Davao del Sur State College, plus ongoing self-directed study in UI/UX and visual design.",
    default: "Good question — take a look through About, Skills, Projects, Graphics, and Education for the full picture, or ask me something more specific."
  };

  function reply(text){
    const key = text.toLowerCase();
    let r = responses.default;
    if (key.includes('skill')) r = responses.skill;
    else if (key.includes('project') || key.includes('work')) r = responses.project;
    else if (key.includes('contact') || key.includes('email') || key.includes('reach')) r = responses.contact;
    else if (key.includes('educat') || key.includes('school') || key.includes('college') || key.includes('study')) r = responses.education;

    const userMsg = document.createElement('div');
    userMsg.className = 'msg user';
    userMsg.textContent = text;
    body.appendChild(userMsg);

    setTimeout(() => {
      const botMsg = document.createElement('div');
      botMsg.className = 'msg bot';
      botMsg.textContent = r;
      body.appendChild(botMsg);
      body.scrollTop = body.scrollHeight;
    }, 380);

    body.scrollTop = body.scrollHeight;
  }

  document.getElementById('aiSend').addEventListener('click', () => {
    const val = input.value.trim();
    if (!val) return;
    reply(val);
    input.value = '';
  });
  input.addEventListener('keydown', e => {
    if (e.key === 'Enter'){
      const val = input.value.trim();
      if (!val) return;
      reply(val);
      input.value = '';
    }
  });
  document.querySelectorAll('.ai-suggest button').forEach(btn => {
    btn.addEventListener('click', () => reply(btn.dataset.q));
  });



  // =================================
// PROJECT & GRAPHIC PREVIEW LIGHTBOX
// =================================

const previewTriggers = document.querySelectorAll('.project-thumb, .graphic-tile');
const graphicLightbox = document.getElementById('graphicLightbox');
const expandedGraphic = document.getElementById('expandedGraphic');
const lightboxTitle = document.getElementById('lightboxTitle');
const lightboxLink = document.getElementById('lightboxLink');
const graphicClose = document.getElementById('graphicClose');

function openPreviewLightbox(trigger) {
  const img = trigger.querySelector('img');
  const src = trigger.dataset.previewSrc || (img ? img.src : '');
  const title = trigger.dataset.previewTitle || (img ? img.alt : 'Preview');
  const link = trigger.dataset.previewLink || '';

  expandedGraphic.src = src;
  expandedGraphic.alt = img ? img.alt : title;
  lightboxTitle.textContent = title;

  if (link) {
    lightboxLink.href = link;
    if (link.startsWith('#')) {
      lightboxLink.removeAttribute('target');
      lightboxLink.removeAttribute('rel');
      lightboxLink.innerHTML = 'VIEW SECTION <span class="arrow">↗</span>';
    } else {
      lightboxLink.target = '_blank';
      lightboxLink.rel = 'noopener noreferrer';
      lightboxLink.innerHTML = 'OPEN LIVE / CASE <span class="arrow">↗</span>';
    }
    lightboxLink.hidden = false;
  } else {
    lightboxLink.hidden = true;
    lightboxLink.removeAttribute('href');
  }

  graphicLightbox.showModal();
}

previewTriggers.forEach(trigger => {
  trigger.addEventListener('click', () => openPreviewLightbox(trigger));
});

graphicClose.addEventListener('click', () => {
  graphicLightbox.close();
});

lightboxLink.addEventListener('click', () => {
  if (lightboxLink.getAttribute('href')?.startsWith('#')) {
    graphicLightbox.close();
  }
});

// Light-dismiss fallback for browsers without native dialog closedby="any"
if (!('closedBy' in HTMLDialogElement.prototype)) {
  const isOutsideDialog = (e, dialog) => {
    const r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  let pressedOutside = false;
  graphicLightbox.addEventListener('pointerdown', (e) => {
    pressedOutside = isOutsideDialog(e, graphicLightbox);
  });
  graphicLightbox.addEventListener('pointerup', (e) => {
    if (pressedOutside && isOutsideDialog(e, graphicLightbox)) {
      graphicLightbox.close();
    }
  });
}


// =================================
// CONTACT FORM MODAL
// =================================

const contactOverlay = document.getElementById('contactOverlay');
const openContact = document.getElementById('openContact');
const contactClose = document.getElementById('contactClose');
const contactForm = document.getElementById('contactForm');


// Open contact modal
openContact.addEventListener('click', () => {

  contactOverlay.classList.add('open');

  document.body.style.overflow = 'hidden';

  document.getElementById('senderName').focus();

});


// Close contact modal
function closeContactForm() {

  contactOverlay.classList.remove('open');

  document.body.style.overflow = '';

}


// Close button
contactClose.addEventListener('click', closeContactForm);


// Close when clicking outside the form
contactOverlay.addEventListener('click', (event) => {

  if (event.target === contactOverlay) {

    closeContactForm();

  }

});


// Close with ESC
document.addEventListener('keydown', (event) => {

  if (event.key === 'Escape') {

    closeContactForm();

  }

});


// =================================
// EMAILJS CONTACT FORM
// =================================

emailjs.init({
  publicKey: "PaYNxjiI2f32YKNM9"
});

contactForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  const name = document.getElementById('senderName').value.trim();
  const email = document.getElementById('senderEmail').value.trim();
  const subject = document.getElementById('senderSubject').value.trim();
  const message = document.getElementById('senderMessage').value.trim();

  // Prevent empty submissions
  if (!name || !email || !subject || !message) {
    alert("Please fill in all fields.");
    return;
  }

  // Change button while sending
  const submitButton = contactForm.querySelector('.contact-submit');
  const originalText = submitButton.textContent;

  submitButton.textContent = "SENDING...";
  submitButton.disabled = true;

  try {
    await emailjs.send(
      "service_h38plkr",
      "template_f1upyi5",
      {
        name: name,
        email: email,
        subject: subject,
        message: message
      }
    );

    alert("Message sent successfully! Thank you for contacting me.");

    contactForm.reset();
    closeContactForm();

  } catch (error) {

    console.error("EmailJS Error:", error);

    alert("Sorry, the message could not be sent. Please try again.");

  } finally {

    submitButton.textContent = originalText;
    submitButton.disabled = false;

  }
});