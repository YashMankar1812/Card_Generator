       
 document.addEventListener('DOMContentLoaded', function() {
  // Theme toggle functionality
  const themeToggle = document.getElementById('themeToggle');
  const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
  
  // Check for saved theme preference or use system preference
  const currentTheme = localStorage.getItem('theme') || 
                      (prefersDarkScheme.matches ? 'dark' : 'light');
  
  if (currentTheme === 'dark') {
      document.body.setAttribute('data-theme', 'dark');
      themeToggle.checked = true;
  }
  
  themeToggle.addEventListener('change', function() {
      if (this.checked) {
          document.body.setAttribute('data-theme', 'dark');
          localStorage.setItem('theme', 'dark');
      } else {
          document.body.removeAttribute('data-theme');
          localStorage.setItem('theme', 'light');
      }
  });
  
  // Profile card generator
  const userForm = document.getElementById('user-form');
  const userCard = document.getElementById('user-card');
  const profileImageInput = document.getElementById('profile-image');
  const cardProfileImg = document.getElementById('card-profile-img');
  
  let profileImageUrl = 'https://via.placeholder.com/120';
  
  // Handle image upload
  profileImageInput.addEventListener('change', function(e) {
      const file = e.target.files[0];
      if (file) {
          const reader = new FileReader();
          reader.onload = function(event) {
              profileImageUrl = event.target.result;
          };
          reader.readAsDataURL(file);
      }
  });
  
  // Generate profile card
  userForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Get form values
      const name = document.getElementById('name').value;
      const phone = document.getElementById('phone').value;
      const village = document.getElementById('village').value;
      const city = document.getElementById('city').value;
      
      // Update card with user information
      document.getElementById('card-name').textContent = name;
      document.getElementById('card-phone').innerHTML = `<i class="fas fa-phone"></i> ${phone}`;
      document.getElementById('card-village').innerHTML = `<i class="fas fa-home"></i> ${village}`;
      document.getElementById('card-city').innerHTML = `<i class="fas fa-city"></i> ${city}`;
      cardProfileImg.src = profileImageUrl;
      
      // Show the card with animation
      userCard.style.display = 'block';
      userCard.classList.add('animate__animated', 'animate__fadeIn');
      
      // Scroll to the card
      userCard.scrollIntoView({ behavior: 'smooth' });
  });
  
  // Reset animation when it ends
  userCard.addEventListener('animationend', function() {
      userCard.classList.remove('animate__animated', 'animate__fadeIn');
  });
});






