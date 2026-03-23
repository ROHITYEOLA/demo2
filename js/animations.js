// ── FLATMATE – Animations & Utilities ──

// Scroll fade-up observer
document.addEventListener('DOMContentLoaded', () => {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.10 });
  document.querySelectorAll('.fade-up').forEach(el => obs.observe(el));
});

// Counter animation for stat numbers
function animateCounter(el, target, duration = 1800) {
  let start = 0;
  const step = (timestamp) => {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target).toLocaleString() + (el.dataset.suffix || '');
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

// Trigger counters when visible
document.addEventListener('DOMContentLoaded', () => {
  const counterObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const target = parseInt(e.target.dataset.count);
        if (!isNaN(target)) animateCounter(e.target, target);
        counterObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('[data-count]').forEach(el => counterObs.observe(el));
});

// Toast notification
function showToast(message, type = 'success') {
  const existing = document.querySelector('.fm-toast');
  if (existing) existing.remove();
  const toast = document.createElement('div');
  toast.className = 'fm-toast';
  toast.style.cssText = `
    position:fixed; bottom:24px; right:24px; z-index:9999;
    background:${type === 'success' ? '#1a3557' : '#b05c28'};
    color:#fff; padding:14px 22px; border-radius:12px;
    font-family:'DM Sans',sans-serif; font-size:0.9rem;
    box-shadow:0 8px 32px rgba(0,0,0,0.18);
    transform:translateY(60px); opacity:0;
    transition:all .35s cubic-bezier(.34,1.56,.64,1);
    max-width:320px;
  `;
  toast.textContent = message;
  document.body.appendChild(toast);
  requestAnimationFrame(() => {
    toast.style.transform = 'translateY(0)';
    toast.style.opacity = '1';
  });
  setTimeout(() => {
    toast.style.transform = 'translateY(60px)';
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 400);
  }, 3200);
}

// Form validation helper
function validateForm(formEl) {
  let valid = true;
  formEl.querySelectorAll('[required]').forEach(input => {
    const group = input.closest('.form-group');
    const err = group?.querySelector('.form-error');
    if (!input.value.trim()) {
      input.style.borderColor = '#ef4444';
      if (!err) {
        const msg = document.createElement('span');
        msg.className = 'form-error';
        msg.style.cssText = 'color:#ef4444;font-size:0.78rem;margin-top:4px;display:block;';
        msg.textContent = 'This field is required.';
        group?.appendChild(msg);
      }
      valid = false;
    } else {
      input.style.borderColor = '';
      if (err) err.remove();
    }
  });
  return valid;
}

// Smooth anchor scroll
document.addEventListener('click', e => {
  const link = e.target.closest('a[href^="#"]');
  if (link) {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  }
});