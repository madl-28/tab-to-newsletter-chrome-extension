document.addEventListener('DOMContentLoaded', function() {
  const generateBtn = document.getElementById('generate-btn');
  const newsletterContent = document.getElementById('newsletter-content');
  const secondaryActions = document.getElementById('secondary-actions');
  const tabCount = document.getElementById('tab-count');
  const optionsLink = document.getElementById('options-link');
  
  let currentNewsletter = '';

  // Initialize UI
  initializeUI();

  // Event Listeners
  generateBtn.addEventListener('click', generateNewsletter);
  document.getElementById('copy-btn').addEventListener('click', copyToClipboard);
  document.getElementById('save-btn').addEventListener('click', saveAsFile);
  document.getElementById('new-btn').addEventListener('click', resetToWelcome);
  optionsLink.addEventListener('click', openOptions);

  function initializeUI() {
    // Get current tab count
    chrome.tabs.query({}, function(tabs) {
      const validTabs = tabs.filter(tab => 
        tab.url && (tab.url.startsWith('http://') || tab.url.startsWith('https://'))
      );
      updateTabCount(validTabs.length);
    });
  }

  function updateTabCount(count) {
    if (count === 0) {
      tabCount.textContent = 'No valid tabs found';
      tabCount.style.color = '#dc3545';
    } else {
      tabCount.textContent = `${count} tab${count !== 1 ? 's' : ''} ready`;
      tabCount.style.color = '#28a745';
    }
  }

  function generateNewsletter() {
    setLoadingState(true);
    showLoadingMessage();
    
    // Send message to the background script to start the process
    chrome.runtime.sendMessage({ action: "generateNewsletter" }, function(response) {
      setLoadingState(false);
      
      if (chrome.runtime.lastError) {
        showError('Extension Error', chrome.runtime.lastError.message);
        return;
      }
      
      if (response) {
        if (response.error) {
          handleError(response.error);
        } else if (response.newsletter) {
          showNewsletter(response.newsletter);
          currentNewsletter = response.newsletter;
          showSecondaryActions(true);
        }
      } else {
        showError('Network Error', 'Failed to get a response. Please try again.');
      }
    });
  }

  function setLoadingState(loading) {
    generateBtn.disabled = loading;
    generateBtn.classList.toggle('loading', loading);
    
    if (loading) {
      generateBtn.querySelector('.btn-text').textContent = 'Generating...';
    } else {
      generateBtn.querySelector('.btn-text').textContent = 'Generate Newsletter';
    }
  }

  function showLoadingMessage() {
    newsletterContent.innerHTML = `
      <div class="loading-indicator">
        <div class="loading-dots">
          <div class="loading-dot"></div>
          <div class="loading-dot"></div>
          <div class="loading-dot"></div>
        </div>
        <span>Analyzing your tabs and generating newsletter...</span>
      </div>
    `;
  }

  function showNewsletter(newsletter) {
    // Convert basic markdown-like formatting to HTML
    const formattedNewsletter = formatNewsletter(newsletter);
    
    newsletterContent.innerHTML = `
      <div class="newsletter-result">
        ${formattedNewsletter}
      </div>
    `;
    
    // Add fade-in animation
    newsletterContent.querySelector('.newsletter-result').classList.add('fade-in');
    
    // Show success message briefly
    showSuccessMessage('Newsletter generated successfully!');
  }

  function formatNewsletter(text) {
    // Basic markdown-like formatting
    return text
      .replace(/^# (.*$)/gm, '<h1>$1</h1>')
      .replace(/^## (.*$)/gm, '<h2>$1</h2>')
      .replace(/^### (.*$)/gm, '<h3>$1</h3>')
      .replace(/^\* (.*$)/gm, '<li>$1</li>')
      .replace(/^\- (.*$)/gm, '<li>$1</li>')
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/\n\n/g, '</p><p>')
      .replace(/^(?!<[h|l|p])/gm, '<p>')
      .replace(/(<li>.*<\/li>)/gs, '<ul>$1</ul>')
      .replace(/<\/li>\s*<li>/g, '</li><li>')
      .replace(/<ul>\s*<\/ul>/g, '')
      .replace(/(<p>.*?<\/p>)/gs, function(match) {
        if (match.includes('<h') || match.includes('<ul>') || match.includes('<li>')) {
          return match.replace(/<\/?p>/g, '');
        }
        return match;
      });
  }

  function handleError(error) {
    let errorHtml = `
      <div class="error-message">
        <strong>⚠️ Error</strong>
        ${error}
      </div>
    `;
    
    if (error.includes("API key")) {
      errorHtml += `
        <div style="text-align: center; margin-top: 16px;">
          <button onclick="document.getElementById('options-link').click()" class="secondary-btn">
            <span>⚙️</span> Open Settings
          </button>
        </div>
      `;
    }
    
    newsletterContent.innerHTML = errorHtml;
    
    // Add shake animation to the error
    setTimeout(() => {
      const errorEl = newsletterContent.querySelector('.error-message');
      if (errorEl) errorEl.classList.add('bounce');
    }, 100);
  }

  function showError(title, message) {
    newsletterContent.innerHTML = `
      <div class="error-message">
        <strong>${title}</strong>
        ${message}
      </div>
    `;
  }

  function showSuccessMessage(message) {
    const statusBar = document.getElementById('status-bar');
    const originalContent = statusBar.innerHTML;
    
    statusBar.innerHTML = `<span style="color: #28a745;">✅ ${message}</span>`;
    statusBar.classList.add('bounce');
    
    setTimeout(() => {
      statusBar.classList.remove('bounce');
      statusBar.innerHTML = originalContent;
    }, 3000);
  }

  function showSecondaryActions(show) {
    secondaryActions.style.display = show ? 'flex' : 'none';
    if (show) {
      secondaryActions.classList.add('fade-in');
    }
  }

  function copyToClipboard() {
    if (!currentNewsletter) return;
    
    navigator.clipboard.writeText(currentNewsletter).then(() => {
      showSuccessMessage('Newsletter copied to clipboard!');
      
      // Visual feedback on button
      const copyBtn = document.getElementById('copy-btn');
      const originalText = copyBtn.innerHTML;
      copyBtn.innerHTML = '<span>✅</span> Copied';
      setTimeout(() => {
        copyBtn.innerHTML = originalText;
      }, 2000);
    }).catch(() => {
      showError('Copy Error', 'Failed to copy to clipboard');
    });
  }

  function saveAsFile() {
    if (!currentNewsletter) return;
    
    const blob = new Blob([currentNewsletter], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    
    const now = new Date();
    const timestamp = now.toISOString().slice(0, 19).replace(/:/g, '-');
    
    a.href = url;
    a.download = `tab-newsletter-${timestamp}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    showSuccessMessage('Newsletter saved as file!');
    
    // Visual feedback on button
    const saveBtn = document.getElementById('save-btn');
    const originalText = saveBtn.innerHTML;
    saveBtn.innerHTML = '<span>✅</span> Saved';
    setTimeout(() => {
      saveBtn.innerHTML = originalText;
    }, 2000);
  }

  function resetToWelcome() {
    newsletterContent.innerHTML = `
      <div class="welcome-message">
        <div class="welcome-icon">✨</div>
        <h3>Transform Your Tabs</h3>
        <p>Click the button below to convert your open tabs into a beautifully formatted newsletter summary.</p>
      </div>
    `;
    
    showSecondaryActions(false);
    currentNewsletter = '';
    initializeUI();
  }

  function openOptions(e) {
    e.preventDefault();
    chrome.runtime.openOptionsPage();
  }
});