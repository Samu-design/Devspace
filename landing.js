// CheatCodeWin_ Landing Page Script

document.addEventListener('DOMContentLoaded', () => {
  // Modal Elements
  const howToWinBtn = document.getElementById('howToWinBtn');
  const howToWinModal = document.getElementById('howToWinModal');
  const closeHowToWin = document.getElementById('closeHowToWin');

  const loginBtn = document.getElementById('loginBtn');
  const loginModal = document.getElementById('loginModal');
  const closeLogin = document.getElementById('closeLogin');

  function openModal(modal) {
    if (!modal) return;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(modal) {
    if (!modal) return;
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (howToWinBtn && howToWinModal) {
    howToWinBtn.addEventListener('click', () => openModal(howToWinModal));
  }

  if (closeHowToWin) {
    closeHowToWin.addEventListener('click', () => closeModal(howToWinModal));
  }

  if (loginBtn && loginModal) {
    loginBtn.addEventListener('click', () => openModal(loginModal));
  }

  if (closeLogin) {
    closeLogin.addEventListener('click', () => closeModal(loginModal));
  }

  // Close modals on clicking overlay background
  [howToWinModal, loginModal].forEach(modal => {
    if (!modal) return;
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeModal(modal);
      }
    });
  });

  // Close modals on ESC key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal(howToWinModal);
      closeModal(loginModal);
    }
  });

  // Login Form Submission simulation
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = loginForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      submitBtn.textContent = 'Verifying...';
      submitBtn.disabled = true;

      setTimeout(() => {
        submitBtn.textContent = 'Welcome back!';
        setTimeout(() => {
          closeModal(loginModal);
          submitBtn.textContent = originalText;
          submitBtn.disabled = false;
          showToast('Successfully logged in to CheatCodeWin_');
        }, 800);
      }, 1000);
    });
  }

  // Copy code snippet on clicking code window
  const codeWindow = document.querySelector('.code-window');
  if (codeWindow) {
    codeWindow.addEventListener('click', () => {
      const codeText = `<Container maxW="xl" centerContent>
  <Box {...styles.header}>
    <Text {...styles.headerText}>Talk-A-Tive</Text>
  </Box>
  <Box bg="white" w="100%" p{4} borderRadius="lg" borderWidth="1px">
    <Tabs isFitted variant="soft-rounded">
      <TabsList mb="1em">
        <Tab>Login</Tab>
        <Tab>Sign Up</Tab>`;
      
      navigator.clipboard.writeText(codeText).then(() => {
        showToast('Code copied to clipboard! 🚀');
      }).catch(() => {});
    });
  }

  // Simple Toast feedback
  function showToast(message) {
    let toast = document.getElementById('landingToast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'landingToast';
      toast.style.cssText = `
        position: fixed;
        bottom: 24px;
        left: 50%;
        transform: translateX(-50%) translateY(20px);
        background: rgba(18, 22, 34, 0.95);
        color: #fff;
        padding: 10px 20px;
        border-radius: 9999px;
        border: 1px solid rgba(255, 255, 255, 0.2);
        box-shadow: 0 10px 30px rgba(0,0,0,0.5), 0 0 20px rgba(139, 92, 246, 0.3);
        font-size: 13px;
        font-weight: 600;
        z-index: 2000;
        opacity: 0;
        transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        pointer-events: none;
      `;
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.style.opacity = '1';
    toast.style.transform = 'translateX(-50%) translateY(0)';

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(-50%) translateY(20px)';
    }, 2800);
  }

  // Smooth scroll for nav links
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (targetId && targetId.startsWith('#')) {
        e.preventDefault();
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });
});
