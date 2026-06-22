// Wait for Gmail to fully load
function waitForElement(selector, callback, maxTries = 20) {
  let tries = 0;
  const interval = setInterval(() => {
    const el = document.querySelector(selector);
    if (el) {
      clearInterval(interval);
      callback(el);
    }
    if (++tries >= maxTries) clearInterval(interval);
  }, 500);
}

// Inject AI Reply button into Gmail toolbar
function injectButton() {
  // Check if button already exists
  if (document.getElementById('ai-reply-btn')) return;

  // Find Gmail's reply toolbar
  const toolbar = document.querySelector('.btC') ||
                  document.querySelector('.aDh') ||
                  document.querySelector('[data-tooltip="Send"]');

  if (!toolbar) return;

  const btn = document.createElement('button');
  btn.id = 'ai-reply-btn';
  btn.innerText = '✨ AI Reply';
  btn.onclick = () => openModal();

  toolbar.appendChild(btn);
}

// Get email content from Gmail
function getEmailContent() {
  const emailBody = document.querySelector('.a3s.aiL') ||
                    document.querySelector('.ii.gt') ||
                    document.querySelector('[data-message-id]');
  return emailBody ? emailBody.innerText.trim() : '';
}

// Insert generated reply into Gmail compose box
function insertReplyIntoCompose(text) {
  const composeBox = document.querySelector('[contenteditable="true"][role="textbox"]') ||
                     document.querySelector('.Am.Al.editable');
  if (composeBox) {
    composeBox.focus();
    composeBox.innerText = text;
  }
}

// Open modal
function openModal() {
  // Remove existing modal if any
  closeModal();

  const emailContent = getEmailContent();

  // Overlay
  const overlay = document.createElement('div');
  overlay.id = 'ai-modal-overlay';
  overlay.onclick = closeModal;

  // Modal
  const modal = document.createElement('div');
  modal.id = 'ai-reply-modal';
  modal.innerHTML = `
    <h2>✨ AI Email Reply Generator</h2>

    <label style="font-size:13px; font-weight:600;">Tone</label>
    <select id="ai-tone-select">
      <option value="professional">Professional</option>
      <option value="casual">Casual</option>
      <option value="formal">Formal</option>
      <option value="friendly">Friendly</option>
    </select>

    <label style="font-size:13px; font-weight:600;">Email Content</label>
    <textarea id="ai-email-content" rows="5">${emailContent}</textarea>

    <div id="ai-status"></div>
    <textarea id="ai-reply-result" rows="5" readonly></textarea>

    <div class="ai-modal-buttons">
      <button id="ai-close-btn" onclick="document.getElementById('ai-modal-overlay').click()">Cancel</button>
      <button id="ai-insert-btn">📋 Insert Reply</button>
      <button id="ai-generate-btn">✨ Generate</button>
    </div>
  `;

  document.body.appendChild(overlay);
  document.body.appendChild(modal);

  // Generate button click
  document.getElementById('ai-generate-btn').onclick = async () => {
    const content = document.getElementById('ai-email-content').value;
    const tone = document.getElementById('ai-tone-select').value;
    const status = document.getElementById('ai-status');
    const resultBox = document.getElementById('ai-reply-result');
    const insertBtn = document.getElementById('ai-insert-btn');
    const generateBtn = document.getElementById('ai-generate-btn');

    if (!content.trim()) {
      status.innerText = '⚠️ Please enter email content.';
      return;
    }

    status.innerText = '⏳ Generating reply...';
    generateBtn.disabled = true;
    resultBox.style.display = 'none';
    insertBtn.style.display = 'none';

    try {
      const response = await fetch('http://localhost:9191/api/email/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ emailContent: content, tone })
      });

      const reply = await response.text();
      resultBox.value = reply;
      resultBox.style.display = 'block';
      insertBtn.style.display = 'inline-block';
      status.innerText = '✅ Reply generated!';
    } catch (err) {
      status.innerText = '❌ Failed. Make sure backend is running on port 9191.';
    } finally {
      generateBtn.disabled = false;
    }
  };

  // Insert button click
  document.getElementById('ai-insert-btn').onclick = () => {
    const reply = document.getElementById('ai-reply-result').value;
    insertReplyIntoCompose(reply);
    closeModal();
  };
}

function closeModal() {
  document.getElementById('ai-reply-modal')?.remove();
  document.getElementById('ai-modal-overlay')?.remove();
}

// Watch for Gmail compose window to appear
const observer = new MutationObserver(() => {
  const composeBox = document.querySelector('[contenteditable="true"][role="textbox"]');
  if (composeBox) injectButton();
});

observer.observe(document.body, { childList: true, subtree: true });