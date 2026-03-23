// ── FLATMATE – Shared Components ──

// Determine current page for active nav link
const currentPage = window.location.pathname.split('/').pop() || 'index.html';

// ── NAVBAR HTML ──
function getNavbar(activePage) {
  const links = [
    { href: 'browse.html', label: 'Browse' },
    { href: 'post-listing.html', label: 'Post a Flat' },
    { href: 'chat.html', label: 'Chats' },
    { href: 'profile.html', label: 'My Profile' },
  ];
  const linksHTML = links.map(l =>
    `<li><a href="${l.href}" class="${activePage === l.href ? 'active' : ''}">${l.label}</a></li>`
  ).join('');

  return `
  <nav class="navbar">
    <a href="index.html" class="nav-logo">FlatMate</a>
    <ul class="nav-links">${linksHTML}</ul>
    <div class="nav-spacer"></div>
    <div class="nav-actions">
      <a href="#" class="nav-icon-btn" title="Notifications">
        <svg viewBox="0 0 24 24"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
      </a>
      <a href="profile.html" class="nav-icon-btn" title="Profile">
        <svg viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
      </a>
      <a href="login.html" class="nav-btn outline">Login</a>
      <a href="register.html" class="nav-btn">Sign Up</a>
    </div>
    <div class="hamburger" id="hamburgerBtn">
      <span></span><span></span><span></span>
    </div>
  </nav>
  <div class="mobile-menu" id="mobileMenu">
    <a href="index.html">Home</a>
    ${links.map(l => `<a href="${l.href}">${l.label}</a>`).join('')}
    <a href="login.html">Login</a>
    <a href="register.html">Sign Up</a>
  </div>`;
}

// ── FOOTER HTML ──
function getFooter() {
  return `
  <footer class="footer">
    <div class="footer-inner">
      <div class="footer-brand">
        <a href="index.html" class="nav-logo">FlatMate</a>
        <p>The Digital Concierge for Urban Living. Safe, smart flat-sharing for everyone.</p>
      </div>
      <div class="footer-links">
        <div class="footer-col">
          <h5>Platform</h5>
          <a href="browse.html">Browse Flats</a>
          <a href="post-listing.html">Post a Flat</a>
          <a href="chat.html">Messages</a>
          <a href="profile.html">My Profile</a>
        </div>
        <div class="footer-col">
          <h5>Company</h5>
          <a href="#">About Us</a>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Safety Guide</a>
        </div>
        <div class="footer-col">
          <h5>Support</h5>
          <a href="#">Help Center</a>
          <a href="#">Contact Us</a>
          <a href="#">Report an Issue</a>
          <a href="#">FAQs</a>
        </div>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© 2024 FlatMate. Made with ♥ for bachelors everywhere.</span>
      <span>All rights reserved.</span>
    </div>
  </footer>`;
}

// ── INJECT NAV + FOOTER ──
document.addEventListener('DOMContentLoaded', () => {
  const navEl = document.getElementById('navbar-placeholder');
  const footerEl = document.getElementById('footer-placeholder');
  if (navEl) navEl.innerHTML = getNavbar(currentPage);
  if (footerEl) footerEl.innerHTML = getFooter();

  // Hamburger toggle
  document.addEventListener('click', (e) => {
    const btn = document.getElementById('hamburgerBtn');
    const menu = document.getElementById('mobileMenu');
    if (btn && btn.contains(e.target)) {
      menu.classList.toggle('open');
    } else if (menu && !menu.contains(e.target)) {
      menu.classList.remove('open');
    }
  });
});