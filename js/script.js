// ── Mobile navigation toggle ──
const hamburger = document.querySelector('.hamburger');
const navLinks  = document.querySelector('.nav-links');

if (hamburger) {
  hamburger.addEventListener('click', function () {
    navLinks.classList.toggle('open');
    hamburger.classList.toggle('active');
  });
}

document.querySelectorAll('.nav-links a').forEach(function (link) {
  link.addEventListener('click', function () {
    if (navLinks) navLinks.classList.remove('open');
    if (hamburger) hamburger.classList.remove('active');
  });
});

// ── Contact form: full JS validation + success message ──
var form       = document.getElementById('contactForm');
var successMsg = document.getElementById('successMsg');

if (form && successMsg) {

  // Show inline error below a field
  function showError(input, msg) {
    clearError(input);
    input.classList.add('input-error');
    var err = document.createElement('span');
    err.className   = 'field-error';
    err.textContent = msg;
    input.parentNode.appendChild(err);
  }

  // Remove error state from a field
  function clearError(input) {
    input.classList.remove('input-error');
    var existing = input.parentNode.querySelector('.field-error');
    if (existing) existing.remove();
  }

  // Clear errors while typing
  form.querySelectorAll('input, textarea').forEach(function (field) {
    field.addEventListener('input', function () { clearError(field); });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    e.stopPropagation();

    var nameEl    = document.getElementById('name');
    var emailEl   = document.getElementById('email');
    var subjectEl = document.getElementById('subject');
    var messageEl = document.getElementById('message');
    var valid     = true;
    var emailRe   = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!nameEl.value.trim()) {
      showError(nameEl, 'Please enter your name.');
      valid = false;
    }
    if (!emailEl.value.trim()) {
      showError(emailEl, 'Please enter your email.');
      valid = false;
    } else if (!emailRe.test(emailEl.value.trim())) {
      showError(emailEl, 'Please enter a valid email address.');
      valid = false;
    }
    if (!subjectEl.value.trim()) {
      showError(subjectEl, 'Please enter a subject.');
      valid = false;
    }
    if (!messageEl.value.trim()) {
      showError(messageEl, 'Please write your message.');
      valid = false;
    }

    if (!valid) return;   // stop here if any field is empty/invalid

    // All valid — simulate sending
    var btn = form.querySelector('.btn-submit');
    btn.textContent = 'Sending…';
    btn.disabled    = true;

    setTimeout(function () {
      form.reset();
      btn.textContent = 'Send Message';
      btn.disabled    = false;

      // Show success banner with fade-in
      successMsg.style.display = 'block';
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          successMsg.classList.add('show');
        });
      });

      // Auto-hide after 5 seconds
      setTimeout(function () {
        successMsg.classList.remove('show');
        setTimeout(function () {
          successMsg.style.display = 'none';
        }, 450);
      }, 5000);

    }, 1000);
  });
}
