
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const contactForm = document.getElementById('contact-form');
const formMessage = document.getElementById('form-message');

/* ----- Hamburger toggle for mobile navigation ----- */
if (hamburger && navMenu) {
  hamburger.addEventListener('click', () => {
    // toggle visual state
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');

    // accessibility: reflect expanded state
    const expanded = hamburger.getAttribute('aria-expanded') === 'true';
    hamburger.setAttribute('aria-expanded', String(!expanded));
  });
}

/* ----- Close mobile menu when a link is clicked ----- */
if (navLinks && navMenu) {
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      // close mobile menu if open
      navMenu.classList.remove('active');
      if (hamburger) {
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
      }
    });
  });
}
// Scroll to contact section when either button is clicked
document.addEventListener('DOMContentLoaded', () => {
  const contactSection = document.getElementById('contact');
  const buttons = document.querySelectorAll('.muji-btn');

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
});


/* ----- Form handling (keeps your original logic but improves UX) ----- */
function showFormMessage(message, type = 'error') {
  // type: 'error' | 'success'
  if (!formMessage) return;
  formMessage.hidden = false;
  formMessage.textContent = message;
  formMessage.classList.remove('error', 'success');
  formMessage.classList.add(type);
  // remove message after few seconds for success
  if (type === 'success') {
    setTimeout(() => {
      formMessage.hidden = true;
      formMessage.textContent = '';
      formMessage.classList.remove('success');
    }, 4500);
  }
}

/* Validate individual input and set inline styles/messages */
function validateInput(input) {
  const val = input.value.trim();
  const name = input.getAttribute('name') || input.id || 'field';
  if (!val) {
    input.style.borderColor = '#e74c3c';
    return `${name} is required.`;
  }
  // simple email pattern check (optional)
  if (input.type === 'email') {
    const re = /^\S+@\S+\.\S+$/;
    if (!re.test(val)) {
      input.style.borderColor = '#e74c3c';
      return 'Enter a valid email address.';
    }
  }
  // valid
  input.style.borderColor = '';
  return '';
}

/* Main form submit handler */
function handleFormSubmit(event) {
  event.preventDefault();
  const form = event.target;
  const inputs = form.querySelectorAll('input, textarea, select');
  let isValid = true;
  let firstErrorMessage = '';

  // Clear previous message
  if (formMessage) {
    formMessage.hidden = true;
    formMessage.textContent = '';
    formMessage.classList.remove('error', 'success');
  }

  inputs.forEach((input) => {
    const err = validateInput(input);
    if (err) {
      isValid = false;
      // capture first error message to show to user
      if (!firstErrorMessage) firstErrorMessage = err;
    }
  });

  if (!isValid) {
    // show inline error instead of alert (better UX)
    showFormMessage(firstErrorMessage, 'error');
    // focus the first invalid input for accessibility
    const firstInvalid = form.querySelector('input[style*="e74c3c"], textarea[style*="e74c3c"], select[style*="e74c3c"]');
    if (firstInvalid) firstInvalid.focus();
    return;
  }

  // ----- If valid: simulate submission (replace with real POST in production) -----
  // Example: send data using fetch to your API endpoint.
  // For Option A we keep behaviour simple: show a friendly success message.
  showFormMessage('Thank you for your message! We will get back to you soon.', 'success');
  form.reset();
}

/* ----- Smooth reveal animation for program cards and stats ----- */
const observerOptions = {
  threshold: 0.12,
  rootMargin: '0px 0px -80px 0px'
};

const observer = new IntersectionObserver((entries, obs) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      obs.unobserve(entry.target);
    }
  });
}, observerOptions);

/* Initialize animations: set starting styles and observe elements */
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.program-card, .stat-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });

  // attach form listener (safer than inline onsubmit if users disable JS order)
  if (contactForm) contactForm.addEventListener('submit', handleFormSubmit);
});
