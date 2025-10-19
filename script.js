function toggleMenu() {
  const navLinks = document.querySelector('.nav-links');
  navLinks.classList.toggle('active');
}

// Verwijder de 'active'-class alleen wanneer een link zonder submenu wordt aangeklikt
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', (event) => {
    const parentLi = link.parentElement; // Haal de parent <li> van de link op
    const hasDropdown = parentLi.classList.contains('dropdown'); // Controleer of het een dropdown is

    if (!hasDropdown) {
      // Sluit het menu alleen als het geen dropdown is
      const navLinks = document.querySelector('.nav-links');
      navLinks.classList.remove('active');
    }
  });
});