// Wait for the page to load
document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');

  // Toggle mobile menu
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      
      // Animate hamburger icon
      hamburger.classList.toggle('active');
    });
  }

  // Set active link based on current page
  const currentLocation = window.location.href;
  const menuItems = document.querySelectorAll('.nav-links a');

  menuItems.forEach(item => {
    if(item.href === currentLocation) {
      item.classList.add('active');
    }
  });
});