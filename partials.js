// Shared navbar + footer injector
document.addEventListener('DOMContentLoaded', () => {
  const page = document.body.dataset.page || '';
  const navHtml = `
  <div class="nav-wrap">
    <nav class="nav-inner">
      <a href="index.html" class="brand">
        <i class="bi bi-droplet-fill"></i>
        <span>Smart <span class="text-primary">Borewell</span> System</span>
      </a>
      <ul class="nav-links d-none d-md-flex">
        <li><a href="index.html" class="${page==='home'?'active':''}">Home</a></li>
        <li><a href="about.html" class="${page==='about'?'active':''}">About</a></li>
        <li><a href="dashboard.html" class="${page==='dashboard'?'active':''}">Dashboard</a></li>
        <li><a href="contact.html" class="${page==='contact'?'active':''}">Contact</a></li>
      </ul>
    </nav>
  </div>`;
  document.getElementById('site-nav').innerHTML = navHtml;
  const footer = document.getElementById('site-footer');
  if (footer) footer.innerHTML = `<footer>© ${new Date().getFullYear()} AquaSense — Smart Borewell System</footer>`;
});
