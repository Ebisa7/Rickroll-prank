// Popup script for Monkeytype extension
document.addEventListener('DOMContentLoaded', function() {
    const statusElement = document.getElementById('status');
    const statusText = document.getElementById('statusText');
    const rickrollToggle = document.getElementById('rickrollToggle');
    
    // Load saved setting
    chrome.storage.sync.get(['rickrollEnabled'], function(result) {
        const isEnabled = result.rickrollEnabled !== false; // Default to true
        updateToggleState(isEnabled);
    });
    
    // Toggle click handler
    rickrollToggle.addEventListener('click', function() {
        const currentState = rickrollToggle.classList.contains('enabled');
        const newState = !currentState;
        
        // Save the new state
        chrome.storage.sync.set({ rickrollEnabled: newState }, function() {
            updateToggleState(newState);
            console.log('Rickroll mode', newState ? 'enabled' : 'disabled');
        });
    });
    
    // Update toggle visual state
    function updateToggleState(enabled) {
        if (enabled) {
            rickrollToggle.classList.add('enabled');
        } else {
            rickrollToggle.classList.remove('enabled');
        }
    }
    
    // Check if we're on Monkeytype
    chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
        const currentTab = tabs[0];
        
        if (currentTab.url && currentTab.url.includes('monkeytype.com')) {
            statusElement.classList.add('active');
            statusText.textContent = '✅ Active on Monkeytype';
        } else {
            statusText.textContent = '⚠️ Visit monkeytype.com to use';
        }
    });
});