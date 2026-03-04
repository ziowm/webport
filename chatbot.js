(function () {
  'use strict';

  const API_URL = 'https://moiz-chatbot-api.fly.dev/chat';

  // Theme detection
  const isWii =
    window.location.pathname.includes('/wii') ||
    getComputedStyle(document.documentElement)
      .getPropertyValue('--wii-blue')
      .trim() !== '';

  const theme = isWii
    ? {
        bg: 'rgba(255,255,255,0.92)',
        panelBorder: '1px solid rgba(0,100,200,0.18)',
        headerBg: '#2e8fe4',
        headerText: '#fff',
        accent: '#2e8fe4',
        accentHover: '#1a7ad4',
        msgUserBg: '#2e8fe4',
        msgUserText: '#fff',
        msgBotBg: '#f0f4ff',
        msgBotText: '#1a1a2e',
        inputBg: '#fff',
        inputBorder: '#c0d8f0',
        inputText: '#1a1a2e',
        toggleBg: '#2e8fe4',
        toggleColor: '#fff',
        chipBg: '#e8f2ff',
        chipBorder: '#2e8fe4',
        chipText: '#1a5fa0',
        errorBg: '#fff0f0',
        errorText: '#c0392b',
        font: "'Nunito', 'Segoe UI', sans-serif",
        shadow: '0 8px 32px rgba(46,143,228,0.25)',
        scrollbar: '#c0d8f0',
      }
    : {
        bg: '#111111',
        panelBorder: '1px solid rgba(245,166,35,0.2)',
        headerBg: '#1a1a1a',
        headerText: '#F5A623',
        accent: '#F5A623',
        accentHover: '#e09520',
        msgUserBg: '#F5A623',
        msgUserText: '#0A0A0A',
        msgBotBg: '#1e1e1e',
        msgBotText: '#E8E4DC',
        inputBg: '#1a1a1a',
        inputBorder: 'rgba(245,166,35,0.3)',
        inputText: '#E8E4DC',
        toggleBg: '#F5A623',
        toggleColor: '#0A0A0A',
        chipBg: 'rgba(245,166,35,0.08)',
        chipBorder: 'rgba(245,166,35,0.4)',
        chipText: '#F5A623',
        errorBg: 'rgba(255,80,80,0.1)',
        errorText: '#ff6b6b',
        font: "'Cabinet Grotesk', 'Inter', sans-serif",
        shadow: '0 8px 32px rgba(0,0,0,0.6)',
        scrollbar: '#333',
      };

  // Inject styles
  const style = document.createElement('style');
  style.textContent = `
    #cb-widget-root * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      font-family: ${theme.font};
      cursor: default;
    }
    #cb-widget-root {
      position: fixed;
      bottom: 24px;
      right: 24px;
      z-index: 99998;
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 12px;
    }
    #cb-toggle-btn {
      width: 52px;
      height: 52px;
      border-radius: 50%;
      background: ${theme.toggleBg};
      color: ${theme.toggleColor};
      border: none;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer !important;
      box-shadow: ${theme.shadow};
      transition: transform 0.2s ease, box-shadow 0.2s ease;
      flex-shrink: 0;
    }
    #cb-toggle-btn:hover {
      transform: scale(1.08);
      box-shadow: 0 12px 40px rgba(0,0,0,0.4);
    }
    #cb-toggle-btn svg {
      pointer-events: none;
    }
    #cb-panel {
      width: 340px;
      max-height: min(520px, 80vh);
      background: ${theme.bg};
      border: ${theme.panelBorder};
      border-radius: 16px;
      box-shadow: ${theme.shadow};
      display: flex;
      flex-direction: column;
      overflow: hidden;
      transform-origin: bottom right;
      transition: opacity 0.2s ease, transform 0.2s ease;
    }
    #cb-panel.cb-hidden {
      opacity: 0;
      transform: scale(0.92) translateY(8px);
      pointer-events: none;
    }
    #cb-header {
      background: ${theme.headerBg};
      padding: 14px 16px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-shrink: 0;
    }
    #cb-header-title {
      color: ${theme.headerText};
      font-size: 14px;
      font-weight: 700;
      letter-spacing: 0.02em;
    }
    #cb-header-sub {
      color: ${theme.headerText};
      font-size: 11px;
      opacity: 0.75;
      margin-top: 2px;
    }
    #cb-close-btn {
      background: none;
      border: none;
      color: ${theme.headerText};
      opacity: 0.8;
      cursor: pointer !important;
      padding: 4px;
      border-radius: 4px;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: opacity 0.15s;
    }
    #cb-close-btn:hover { opacity: 1; }
    #cb-messages {
      flex: 1;
      overflow-y: auto;
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 10px;
      min-height: 120px;
    }
    #cb-messages::-webkit-scrollbar { width: 4px; }
    #cb-messages::-webkit-scrollbar-track { background: transparent; }
    #cb-messages::-webkit-scrollbar-thumb { background: ${theme.scrollbar}; border-radius: 2px; }
    .cb-msg {
      max-width: 85%;
      padding: 9px 13px;
      border-radius: 12px;
      font-size: 13px;
      line-height: 1.5;
      word-break: break-word;
    }
    .cb-msg-user {
      align-self: flex-end;
      background: ${theme.msgUserBg};
      color: ${theme.msgUserText};
      border-bottom-right-radius: 3px;
    }
    .cb-msg-bot {
      align-self: flex-start;
      background: ${theme.msgBotBg};
      color: ${theme.msgBotText};
      border-bottom-left-radius: 3px;
    }
    .cb-msg-error {
      align-self: flex-start;
      background: ${theme.errorBg};
      color: ${theme.errorText};
      border-bottom-left-radius: 3px;
      font-size: 12px;
    }
    .cb-typing {
      align-self: flex-start;
      background: ${theme.msgBotBg};
      padding: 12px 16px;
      border-radius: 12px;
      border-bottom-left-radius: 3px;
      display: flex;
      gap: 4px;
      align-items: center;
    }
    .cb-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: ${theme.accent};
      animation: cb-bounce 1.2s infinite;
    }
    .cb-dot:nth-child(2) { animation-delay: 0.2s; }
    .cb-dot:nth-child(3) { animation-delay: 0.4s; }
    @keyframes cb-bounce {
      0%, 60%, 100% { transform: translateY(0); opacity: 0.5; }
      30% { transform: translateY(-5px); opacity: 1; }
    }
    #cb-suggestions {
      padding: 0 16px 12px;
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      flex-shrink: 0;
    }
    #cb-suggestions.cb-hidden { display: none; }
    .cb-chip {
      background: ${theme.chipBg};
      border: 1px solid ${theme.chipBorder};
      color: ${theme.chipText};
      border-radius: 20px;
      padding: 5px 11px;
      font-size: 11px;
      font-weight: 600;
      cursor: pointer !important;
      transition: background 0.15s, transform 0.1s;
      white-space: nowrap;
    }
    .cb-chip:hover {
      background: ${theme.accent};
      color: ${isWii ? '#fff' : '#0A0A0A'};
      border-color: ${theme.accent};
      transform: translateY(-1px);
    }
    #cb-input-row {
      padding: 10px 12px;
      display: flex;
      gap: 8px;
      align-items: flex-end;
      border-top: 1px solid ${theme.inputBorder};
      flex-shrink: 0;
    }
    #cb-input {
      flex: 1;
      background: ${theme.inputBg};
      border: 1px solid ${theme.inputBorder};
      border-radius: 10px;
      color: ${theme.inputText};
      font-size: 13px;
      padding: 9px 12px;
      resize: none;
      outline: none;
      min-height: 38px;
      max-height: 100px;
      line-height: 1.45;
      transition: border-color 0.15s;
      cursor: text !important;
    }
    #cb-input:focus { border-color: ${theme.accent}; }
    #cb-input::placeholder { opacity: 0.5; }
    #cb-send-btn {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      background: ${theme.accent};
      color: ${isWii ? '#fff' : '#0A0A0A'};
      border: none;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer !important;
      flex-shrink: 0;
      transition: background 0.15s, transform 0.1s;
    }
    #cb-send-btn:hover:not(:disabled) {
      background: ${theme.accentHover};
      transform: scale(1.05);
    }
    #cb-send-btn:disabled { opacity: 0.5; cursor: not-allowed !important; }
    #cb-send-btn svg { pointer-events: none; }
  `;
  document.head.appendChild(style);

  // Build DOM
  const root = document.createElement('div');
  root.id = 'cb-widget-root';

  // Toggle button
  const toggleBtn = document.createElement('button');
  toggleBtn.id = 'cb-toggle-btn';
  toggleBtn.setAttribute('aria-label', 'Open chat');
  toggleBtn.innerHTML = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
  </svg>`;

  // Panel
  const panel = document.createElement('div');
  panel.id = 'cb-panel';
  panel.className = 'cb-hidden';
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-label', 'Chat with Moiz\'s assistant');

  // Header
  panel.innerHTML = `
    <div id="cb-header">
      <div>
        <div id="cb-header-title">Ask about Moiz</div>
        <div id="cb-header-sub">AI assistant · usually replies instantly</div>
      </div>
      <button id="cb-close-btn" aria-label="Close chat">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
          <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
        </svg>
      </button>
    </div>
    <div id="cb-messages"></div>
    <div id="cb-suggestions">
      <button class="cb-chip">What projects has Moiz built?</button>
      <button class="cb-chip">What's Moiz's tech stack?</button>
      <button class="cb-chip">Is Moiz open to new roles?</button>
    </div>
    <div id="cb-input-row">
      <textarea id="cb-input" placeholder="Ask me anything about Moiz…" rows="1"></textarea>
      <button id="cb-send-btn" aria-label="Send">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
        </svg>
      </button>
    </div>
  `;

  root.appendChild(panel);
  root.appendChild(toggleBtn);
  document.body.appendChild(root);

  // State
  let isOpen = false;
  let isLoading = false;
  let history = [];

  const messagesEl = panel.querySelector('#cb-messages');
  const suggestionsEl = panel.querySelector('#cb-suggestions');
  const inputEl = panel.querySelector('#cb-input');
  const sendBtn = panel.querySelector('#cb-send-btn');
  const closeBtn = panel.querySelector('#cb-close-btn');

  // Add welcome message
  addBotMessage("Hi! I'm Moiz's assistant. Ask me anything about his experience, projects, or skills — I'm happy to help.");

  function openPanel() {
    isOpen = true;
    panel.classList.remove('cb-hidden');
    toggleBtn.setAttribute('aria-label', 'Close chat');
    toggleBtn.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
      <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
    </svg>`;
    setTimeout(() => inputEl.focus(), 200);
  }

  function closePanel() {
    isOpen = false;
    panel.classList.add('cb-hidden');
    toggleBtn.setAttribute('aria-label', 'Open chat');
    toggleBtn.innerHTML = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
    </svg>`;
  }

  function scrollToBottom() {
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  function addMessage(content, type) {
    const el = document.createElement('div');
    el.className = `cb-msg cb-msg-${type}`;
    el.textContent = content;
    messagesEl.appendChild(el);
    scrollToBottom();
    return el;
  }

  function addBotMessage(content) {
    return addMessage(content, 'bot');
  }

  function addUserMessage(content) {
    return addMessage(content, 'user');
  }

  function addErrorMessage(content) {
    return addMessage(content, 'error');
  }

  function showTyping() {
    const el = document.createElement('div');
    el.className = 'cb-typing';
    el.id = 'cb-typing-indicator';
    el.innerHTML = '<div class="cb-dot"></div><div class="cb-dot"></div><div class="cb-dot"></div>';
    messagesEl.appendChild(el);
    scrollToBottom();
  }

  function hideTyping() {
    const el = panel.querySelector('#cb-typing-indicator');
    if (el) el.remove();
  }

  function setLoading(val) {
    isLoading = val;
    sendBtn.disabled = val;
    inputEl.disabled = val;
  }

  async function sendMessage(text) {
    text = text.trim();
    if (!text || isLoading) return;

    // Hide suggestions after first message
    suggestionsEl.classList.add('cb-hidden');

    addUserMessage(text);
    inputEl.value = '';
    inputEl.style.height = 'auto';

    // Add to history
    history.push({ role: 'user', content: text });
    if (history.length > 10) history = history.slice(-10);

    setLoading(true);
    showTyping();

    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          history: history.slice(0, -1), // send history without the current message
        }),
      });

      hideTyping();

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        addErrorMessage(err.error || 'Something went wrong. Please try again.');
      } else {
        const data = await res.json();
        const reply = data.reply || 'Sorry, I didn\'t get a response.';
        addBotMessage(reply);
        history.push({ role: 'assistant', content: reply });
        if (history.length > 10) history = history.slice(-10);
      }
    } catch {
      hideTyping();
      addErrorMessage('Network error — please check your connection and try again.');
    }

    setLoading(false);
  }

  // Event listeners
  toggleBtn.addEventListener('click', () => {
    if (isOpen) closePanel();
    else openPanel();
  });

  closeBtn.addEventListener('click', closePanel);

  sendBtn.addEventListener('click', () => sendMessage(inputEl.value));

  inputEl.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(inputEl.value);
    }
    if (e.key === 'Escape') closePanel();
  });

  // Auto-resize textarea
  inputEl.addEventListener('input', () => {
    inputEl.style.height = 'auto';
    inputEl.style.height = Math.min(inputEl.scrollHeight, 100) + 'px';
  });

  // Suggestion chips
  suggestionsEl.querySelectorAll('.cb-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      if (!isOpen) openPanel();
      sendMessage(chip.textContent);
    });
  });

  // Escape key globally closes panel
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen) closePanel();
  });

  // Auto-open after Wii intro finishes (~4.5s) + a short pause
  setTimeout(openPanel, 5500);
})();
