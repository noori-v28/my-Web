// Forgot Password Modal
const forgotPasswordLink = document.querySelector('.forgot-password-link');
if (forgotPasswordLink) {
  forgotPasswordLink.addEventListener('click', (e) => {
    e.preventDefault();
    showForgotPasswordModal();
  });
}

function showForgotPasswordModal() {
  // Create modal overlay
  const modal = document.createElement('div');
  modal.className = 'forgot-password-modal';
  modal.innerHTML = `
    <div class="modal-content">
      <div class="modal-header">
        <h2>🔑 Reset Your Password</h2>
        <button class="close-modal">&times;</button>
      </div>
      <div class="modal-body">
        <p>Enter your email address and we'll send you a link to reset your password.</p>
        <form id="forgot-password-form">
          <div class="form-group">
            <input type="email" id="reset-email" placeholder="your@email.com" required>
          </div>
          <button type="submit" class="btn-primary btn-luxury">Send Reset Link</button>
        </form>
      </div>
    </div>
  `;

  document.body.appendChild(modal);

  // Close modal functionality
  const closeBtn = modal.querySelector('.close-modal');
  closeBtn.addEventListener('click', () => {
    modal.remove();
  });

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.remove();
    }
  });

  // Handle form submission
  const forgotForm = modal.querySelector('#forgot-password-form');
  forgotForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('reset-email').value;

    try {
      const response = await fetch('/api/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });

      if (response.ok) {
        alert('Password reset link sent! Check your email.');
        modal.remove();
      } else {
        alert('Failed to send reset link. Please try again.');
      }
    } catch (error) {
      console.error('Forgot password error:', error);
      alert('An error occurred. Please try again.');
    }
  });
}
const loginForm = document.getElementById('login-form');
if (loginForm) {
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    try {
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await response.json();
      if (data.message === 'Login successful') {
        localStorage.setItem('user', JSON.stringify(data.user));
        window.location.href = 'profile.html';
      } else {
        alert('Invalid credentials');
      }
    } catch (error) {
      console.error('Login error:', error);
      alert('Login failed');
    }
  });
}

// Signup
const signupForm = document.getElementById('signup-form');
if (signupForm) {
  signupForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('signup-name').value;
    const email = document.getElementById('signup-email').value;
    const password = document.getElementById('signup-password').value;
    const confirmPassword = document.getElementById('confirm-password').value;
    const termsAgreed = document.getElementById('terms-agree').checked;

    if (password !== confirmPassword) {
      alert('Passwords do not match');
      return;
    }

    if (!termsAgreed) {
      alert('Please agree to the Terms & Conditions');
      return;
    }

    try {
      const response = await fetch('/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password })
      });
      const data = await response.json();
      alert('Account created successfully! Please login.');
      window.location.href = 'login.html';
    } catch (error) {
      console.error('Signup error:', error);
      alert('Signup failed');
    }
  });
}

// Check if user is logged in
function checkAuth() {
  const user = JSON.parse(localStorage.getItem('user'));
  if (!user && window.location.pathname.includes('profile.html')) {
    window.location.href = 'login.html';
  }
  return user;
}

// Logout
function logout() {
  localStorage.removeItem('user');
  window.location.href = 'index.html';
}

document.addEventListener('DOMContentLoaded', checkAuth);