// main.js - All interactivity here
document.addEventListener('DOMContentLoaded', function() {
  // Elements
  const landing = document.getElementById('landing');
  const dashboard = document.getElementById('dashboard');
  const profilesGrid = document.getElementById('profilesGrid');
  const searchInput = document.getElementById('search');
  const authModal = document.getElementById('authModal');
  const profileModal = document.getElementById('profileModal');
  const bookingModal = document.getElementById('bookingModal');
  const authForm = document.getElementById('authForm');
  const bookingForm = document.getElementById('bookingForm');

  // State
  let currentUser = null;
  let currentProfile = null;
  let filteredUsers = [];

  // Fake user profiles (mix of attractive stock photos)
  const fakeUsers = [
    {
      id: 1,
      name: 'Sophia L.',
      age: 24,
      location: 'New York, NY',
      bio: 'Fun, flirty, and always down for spontaneous adventures. Let\'s make tonight unforgettable! 🔥',
      img: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=500&fit=crop&crop=face',
      available: true
    },
    {
      id: 2,
      name: 'Jake M.',
      age: 27,
      location: 'Los Angeles, CA',
      bio: 'Gym rat seeking workout buddy... or more. Casual vibes only. 💪',
      img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop&crop=face',
      available: true
    },
    {
      id: 3,
      name: 'Emma R.',
      age: 25,
      location: 'Miami, FL',
      bio: 'Beach lover looking for sunset hookups and late-night fun. 🌅🍹',
      img: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&h=500&fit=crop&crop=face',
      available: true
    },
    {
      id: 4,
      name: 'Ryan T.',
      age: 29,
      location: 'Chicago, IL',
      bio: 'Professional by day, party animal by night. Ready to book? 🥂',
      img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=500&fit=crop&crop=face',
      available: true
    },
    {
      id: 5,
      name: 'Lily K.',
      age: 23,
      location: 'Las Vegas, NV',
      bio: 'High energy, no drama. Perfect for wild weekends! 🎰',
      img: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400&h=500&fit=crop&crop=face',
      available: true
    },
    {
      id: 6,
      name: 'Alex P.',
      age: 26,
      location: 'Austin, TX',
      bio: 'Music festival junkie seeking a partner in crime. 🎸',
      img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=500&fit=crop&crop=face',
      available: true
    },
    {
      id: 7,
      name: 'Mia S.',
      age: 22,
      location: 'Seattle, WA',
      bio: 'Cozy coffee dates turning into steamy nights. ☕➡️🔥',
      img: 'https://images.unsplash.com/photo-1522303467204-0f67c07e1f3f?w=400&h=500&fit=crop&crop=face',
      available: true
    },
    {
      id: 8,
      name: 'Chris B.',
      age: 28,
      location: 'Denver, CO',
      bio: 'Outdoor enthusiast ready for hiking... and hooking up. 🏔️',
      img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop&crop=face', // Reuse for demo
      available: true
    }
  ];

  filteredUsers = [...fakeUsers];

  // Modal functions
  function openModal(modal) {
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
  }

  function closeModal(modal) {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
  }

  // Close modals
  document.querySelectorAll('.close').forEach(closeBtn => {
    closeBtn.addEventListener('click', (e) => {
      const modal = e.target.closest('.modal');
      closeModal(modal);
    });
  });

  // Close on outside click
  [authModal, profileModal, bookingModal].forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal(modal);
    });
  });

  // Auth tabs
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(btn.dataset.tab + 'Tab').classList.add('active');
    });
  });

  // Open auth modal
  document.getElementById('loginBtn').onclick = () => {
    document.querySelector('[data-tab="login"]').click();
    openModal(authModal);
  };
  document.getElementById('signupBtn').onclick = () => {
    document.querySelector('[data-tab="signup"]').click();
    openModal(authModal);
  };
  document.getElementById('getStarted').onclick = () => {
    document.querySelector('[data-tab="signup"]').click();
    openModal(authModal);
  };

  // Auth form submit
  authForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const activeTab = document.querySelector('.tab-content.active');
    if (activeTab.id === 'loginTab') {
      const username = document.getElementById('loginUser').value;
      const password = document.getElementById('loginPass').value;
      if (username && password) {
        currentUser = username;
        closeModal(authModal);
        showDashboard();
        alert(`Welcome back, ${username}! 🔥`);
      } else {
        alert('Please fill in all fields.');
      }
    } else {
      const username = document.getElementById('signupUser').value;
      const email = document.getElementById('signupEmail').value;
      const password = document.getElementById('signupPass').value;
      if (username && email && password) {
        // Simulate save to localStorage
        localStorage.setItem('hookup_user', JSON.stringify({ username, email }));
        currentUser = username;
        closeModal(authModal);
        showDashboard();
        alert(`Account created for ${username}! Start browsing. 💋`);
      } else {
        alert('Please fill in all fields.');
      }
    }
  });

  // Show dashboard
  function showDashboard() {
    landing.style.display = 'none';
    dashboard.style.display = 'block';
    renderProfiles();
  }

  // Render profiles
  function renderProfiles() {
    profilesGrid.innerHTML = '';
    filteredUsers.forEach(user => {
      const card = document.createElement('div');
      card.className = 'profile-card';
      card.innerHTML = `
        <img src="${user.img}" alt="${user.name}" class="profile-img">
        <div class="profile-info">
          <h3>${user.name}, ${user.age}</h3>
          <p><i class="fas fa-map-marker-alt"></i> ${user.location}</p>
          <p>${user.bio}</p>
          <button class="book-btn" onclick="openProfile(${user.id})">
            <i class="fas fa-heart"></i> View & Book
          </button>
        </div>
      `;
      profilesGrid.appendChild(card);
    });
  }

  // Open profile (global for onclick)
  window.openProfile = function(id) {
    currentProfile = fakeUsers.find(u => u.id === id);
    if (currentProfile) {
      document.getElementById('profileDetails').innerHTML = `
        <img src="${currentProfile.img}" alt="${currentProfile.name}">
        <h2>${currentProfile.name}, ${currentProfile.age}</h2>
        <p><strong><i class="fas fa-map-marker-alt"></i> ${currentProfile.location}</strong></p>
        <p>"${currentProfile.bio}"</p>
        <p><strong>Status:</strong> <span style="color:#4ecdc4;">Available Now! 🚀</span></p>
      `;
      document.getElementById('bookingUserName').textContent = currentProfile.name;
      closeModal(authModal); // Ensure closed
      openModal(profileModal);
    }
  };

  // Book now
  document.getElementById('bookNow').onclick = () => {
    closeModal(profileModal);
    // Set min date to tomorrow
    document.getElementById('bookDate').min = new Date(new Date().getTime() + 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    openModal(bookingModal);
  };

  // Booking form
  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const date = document.getElementById('bookDate').value;
    const time = document.getElementById('bookTime').value;
    const message = document.getElementById('bookMessage').value;
    if (date && time && message) {
      alert(`🎉 Booking request sent to ${currentProfile.name}!\nDate: ${date}\nTime: ${time}\nMessage: ${message}\n\nThey\'ll respond soon. Check back! 💌`);
      closeModal(bookingModal);
      bookingForm.reset();
    } else {
      alert('Please fill all fields.');
    }
  });

  // Logout
  document.getElementById('logout').onclick = () => {
    currentUser = null;
    dashboard.style.display = 'none';
    landing.style.display = 'block';
    filteredUsers = [...fakeUsers];
  };

  // Search (debounced)
  let searchTimeout;
  searchInput.addEventListener('input', (e) => {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
      const query = e.target.value.toLowerCase();
      filteredUsers = fakeUsers.filter(user =>
        user.name.toLowerCase().includes(query) ||
        user.bio.toLowerCase().includes(query) ||
        user.location.toLowerCase().includes(query)
      );
      renderProfiles();
    }, 300);
  });

  // Initial render (hidden)
  renderProfiles();
});