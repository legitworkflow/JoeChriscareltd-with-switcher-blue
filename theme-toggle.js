// Theme Toggle Functionality
document.addEventListener('DOMContentLoaded', function() {
  // Create the theme toggle button
  const themeToggle = document.createElement('button');
  themeToggle.id = 'themeToggle';
  themeToggle.className = 'theme-toggle';
  themeToggle.setAttribute('aria-label', 'Toggle theme');
  themeToggle.setAttribute('title', 'Switch theme');
  document.body.appendChild(themeToggle);

  // Get the logo image element
  const logoImg = document.querySelector('.navbar-brand img');
  
  // Function to update logo based on theme
  function updateLogo(theme) {
    if (logoImg) {
      if (theme === 'light') {
        logoImg.src = 'images/logo1.png';
      } else {
        logoImg.src = 'images/logo2.png';
      }
    }
  }

  // Function to update button icon based on theme
  function updateButtonIcon(theme) {
    if (theme === 'light') {
      themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    } else {
      themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }
  }

  // Check for saved theme preference or default to 'dark'
  const currentTheme = localStorage.getItem('theme') || 'dark';
  
  // Apply saved theme on page load
  if (currentTheme === 'light') {
    document.body.classList.add('light-theme');
  }
  
  // Update logo and button icon on page load
  updateLogo(currentTheme);
  updateButtonIcon(currentTheme);

  // Toggle theme when button is clicked
  themeToggle.addEventListener('click', function() {
    document.body.classList.toggle('light-theme');
    
    // Save theme preference
    let theme = 'dark';
    if (document.body.classList.contains('light-theme')) {
      theme = 'light';
    }
    localStorage.setItem('theme', theme);
    
    // Update logo and button icon
    updateLogo(theme);
    updateButtonIcon(theme);
  });
});
