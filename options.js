document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('options-form');
  const saveButton = document.getElementById('save');
  const apiKeyInput = document.getElementById('apiKey');
  const statusDiv = document.getElementById('status');
  const toggleVisibility = document.getElementById('toggle-visibility');
  
  let isKeyVisible = false;

  // Initialize UI
  initializeOptions();

  // Event Listeners
  form.addEventListener('submit', handleSave);
  toggleVisibility.addEventListener('click', toggleKeyVisibility);
  apiKeyInput.addEventListener('input', validateInput);
  apiKeyInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSave(e);
    }
  });

  function initializeOptions() {
    // Load any saved API key when the options page opens
    chrome.storage.local.get(['geminiApiKey'], (result) => {
      if (result.geminiApiKey) {
        apiKeyInput.value = result.geminiApiKey;
        validateInput(); // Validate the loaded key
      }
    });
  }

  function handleSave(e) {
    e.preventDefault();
    
    const apiKey = apiKeyInput.value.trim();
    
    if (!apiKey) {
      showStatus('Please enter an API key.', 'error');
      return;
    }
    
    if (!isValidApiKey(apiKey)) {
      showStatus('Invalid API key format. Please check your key.', 'error');
      return;
    }
    
    // Show loading state
    saveButton.disabled = true;
    saveButton.textContent = '💫 Saving...';
    
    // Save the API key
    chrome.storage.local.set({ geminiApiKey: apiKey }, () => {
      if (chrome.runtime.lastError) {
        showStatus('Failed to save API key. Please try again.', 'error');
      } else {
        showStatus('✅ API key saved successfully!', 'success');
        
        // Test the API key
        testApiKey(apiKey);
      }
      
      // Reset button state
      saveButton.disabled = false;
      saveButton.textContent = '💾 Save Settings';
    });
  }

  function isValidApiKey(key) {
    // Basic validation for Gemini API key format
    return key.length > 10 && /^[A-Za-z0-9_-]+$/.test(key);
  }

  function testApiKey(apiKey) {
    // Simple API test to verify the key works
    const testUrl = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;
    
    fetch(testUrl)
      .then(response => {
        if (response.ok) {
          showStatus('✅ API key verified and working!', 'success');
        } else {
          showStatus('⚠️ API key saved but verification failed. Please check your key.', 'error');
        }
      })
      .catch(() => {
        showStatus('✅ API key saved! (Unable to verify connection)', 'success');
      });
  }

  function toggleKeyVisibility() {
    isKeyVisible = !isKeyVisible;
    
    if (isKeyVisible) {
      apiKeyInput.type = 'text';
      toggleVisibility.textContent = '🙈';
      toggleVisibility.title = 'Hide key';
    } else {
      apiKeyInput.type = 'password';
      toggleVisibility.textContent = '👁️';
      toggleVisibility.title = 'Show key';
    }
  }

  function validateInput() {
    const apiKey = apiKeyInput.value.trim();
    const isValid = apiKey.length > 0 && isValidApiKey(apiKey);
    
    // Update input styling based on validation
    if (apiKey.length > 0) {
      if (isValid) {
        apiKeyInput.style.borderColor = '#28a745';
        apiKeyInput.style.backgroundColor = '#f8fff9';
      } else {
        apiKeyInput.style.borderColor = '#dc3545';
        apiKeyInput.style.backgroundColor = '#fff8f8';
      }
    } else {
      apiKeyInput.style.borderColor = '#e9ecef';
      apiKeyInput.style.backgroundColor = '#fafbfc';
    }
    
    // Enable/disable save button
    saveButton.disabled = !isValid;
  }

  function showStatus(message, type) {
    statusDiv.textContent = message;
    statusDiv.className = `status-message status-${type}`;
    statusDiv.style.display = 'block';
    
    // Add animation
    statusDiv.style.opacity = '0';
    statusDiv.style.transform = 'translateY(10px)';
    
    requestAnimationFrame(() => {
      statusDiv.style.transition = 'all 0.3s ease';
      statusDiv.style.opacity = '1';
      statusDiv.style.transform = 'translateY(0)';
    });
    
    // Auto-hide success messages
    if (type === 'success') {
      setTimeout(() => {
        hideStatus();
      }, 4000);
    }
  }

  function hideStatus() {
    if (statusDiv.style.display !== 'none') {
      statusDiv.style.opacity = '0';
      statusDiv.style.transform = 'translateY(-10px)';
      
      setTimeout(() => {
        statusDiv.style.display = 'none';
      }, 300);
    }
  }

  // Add keyboard shortcuts
  document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + S to save
    if ((e.ctrlKey || e.metaKey) && e.key === 's') {
      e.preventDefault();
      if (!saveButton.disabled) {
        handleSave(e);
      }
    }
    
    // Escape to clear status
    if (e.key === 'Escape') {
      hideStatus();
    }
  });
});