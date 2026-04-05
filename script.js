// Mobile navigation toggle
document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  menuToggle?.addEventListener('click', () => {
    navLinks.classList.toggle('show');
    // Toggle hamburger/close icon
    const icon = menuToggle.querySelector('i');
    if (icon.classList.contains('fa-bars')) {
      icon.classList.remove('fa-bars');
      icon.classList.add('fa-times');
    } else {
      icon.classList.remove('fa-times');
      icon.classList.add('fa-bars');
    }
  });

  // Quote modal logic
  const openQuoteBtn = document.getElementById('openQuote');
  const quoteModal = document.getElementById('quote-modal');
  const closeModalBtn = quoteModal?.querySelector('.close-modal');

  openQuoteBtn?.addEventListener('click', (e) => {
    e.preventDefault();
    // Show the modal by switching display to flex
    quoteModal.style.display = 'flex';
  });

  closeModalBtn?.addEventListener('click', () => {
    quoteModal.style.display = 'none';
  });

  window.addEventListener('click', (event) => {
    // Close the modal if the user clicks outside the content
    if (event.target === quoteModal) {
      quoteModal.style.display = 'none';
    }
  });
});