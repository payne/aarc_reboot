// Scrolling Banner Component
(function() {
  const BANNER_CLOSED_KEY = 'bannerClosed';

  // Check if banner was closed in this session
  if (sessionStorage.getItem(BANNER_CLOSED_KEY)) {
    return;
  }

  let messages = [];
  let currentMessageIndex = 0;
  let messageTimer = null;

  // Fetch banner messages from JSON
  async function loadBannerMessages() {
    try {
      const response = await fetch('/banner.json');
      if (!response.ok) {
        throw new Error('Failed to load banner messages');
      }
      const data = await response.json();
      messages = data.messages || [];

      if (messages.length > 0) {
        createBanner();
        showCurrentMessage();
      }
    } catch (error) {
      console.error('Error loading banner messages:', error);
    }
  }

  function createBanner() {
    const banner = document.createElement('div');
    banner.id = 'site-banner';
    banner.className = 'site-banner';
    banner.innerHTML = `
      <div class="banner-content">
        <span class="banner-text" id="banner-text"></span>
      </div>
      <button class="banner-close" id="banner-close" aria-label="Close banner">
        <span>&times;</span>
      </button>
    `;

    document.body.insertBefore(banner, document.body.firstChild);

    // Add close button listener
    document.getElementById('banner-close').addEventListener('click', closeBanner);
  }

  function showCurrentMessage() {
    if (messages.length === 0) return;

    const message = messages[currentMessageIndex];
    const bannerText = document.getElementById('banner-text');

    if (bannerText) {
      bannerText.textContent = message.text;
    }

    // Clear any existing timer
    if (messageTimer) {
      clearTimeout(messageTimer);
      messageTimer = null;
    }

    // Set timer for next message if duration is not -1 (forever)
    if (message.duration !== -1 && messages.length > 1) {
      messageTimer = setTimeout(() => {
        currentMessageIndex = (currentMessageIndex + 1) % messages.length;
        showCurrentMessage();
      }, message.duration * 1000);
    }
  }

  function closeBanner() {
    const banner = document.getElementById('site-banner');
    if (banner) {
      banner.classList.add('banner-hidden');
      // Mark as closed in sessionStorage (clears on page reload)
      sessionStorage.setItem(BANNER_CLOSED_KEY, 'true');

      // Clear any pending timer
      if (messageTimer) {
        clearTimeout(messageTimer);
        messageTimer = null;
      }

      // Remove banner after animation
      setTimeout(() => {
        banner.remove();
      }, 300);
    }
  }

  // Initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadBannerMessages);
  } else {
    loadBannerMessages();
  }
})();
