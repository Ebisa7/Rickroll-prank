// Monkeytype Test Completion Popup - Content Script
// Detects when a typing test finishes and shows a closable popup

(function () {
    'use strict';

    // State management
    let currentPopup = null;
    let lastTestState = null; // Track test state changes
    let lastResultsState = false; // Track when results first appear

    // CSS styles for the popup
    const CSS_STYLES = `
    .monkeytype-popup-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    background-color: rgba(0, 0, 0, 0.92);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 10000;
    opacity: 0;
    transition: opacity 0.25s ease;
    padding: 6vh 6vw; /* 👈 creates visible breathing room */
    box-sizing: border-box;
    cursor: none;
}


.monkeytype-popup-overlay.show {
    opacity: 1.5;
}

.monkeytype-popup {
    background: #1b1b1b;
    color: #e6e6e6;
    padding: 12px; /* 👈 reduced padding */
    border-radius: 12px;
    box-shadow: 0 18px 50px rgba(0, 0, 0, 0.75);
    text-align: center;
    width: 100%;
    height: 100%;
    position: relative;
    transform: scale(0.96);
    transition: transform 0.25s ease;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    align-items: center;
    box-sizing: border-box;
}

.monkeytype-popup-overlay.show .monkeytype-popup {
    transform: scale(1);
}

.monkeytype-popup-close-area {
    position: absolute;
    top: 12px;
    right: 12px;
    background: rgba(20, 20, 20, 0.9);
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 8px;
    display: flex;
    align-items: center;
    padding: 0;
    height: 32px;
    overflow: hidden;
    z-index: 10001;
}

.monkeytype-popup-timer {
    font-size: 13px;
    color: #aaa;
    font-weight: 500;
    padding: 0 8px;
    display: flex;
    align-items: center;
    height: 100%;
    line-height: 1;
    min-width: 18px;
    justify-content: center;
}

.monkeytype-popup-x {
    background: none;
    border: none;
    color: #ccc;
    font-size: 18px;
    cursor: pointer;
    padding: 0 10px;
    line-height: 1;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    min-width: 32px;
    transition: background-color 0.15s ease, color 0.15s ease;
}

.monkeytype-popup-x:hover:not(:disabled) {
    background: rgba(255, 255, 255, 0.08);
    color: #fff;
}

.monkeytype-popup-x:disabled {
    cursor: not-allowed;
    opacity: 0.45;
}

.monkeytype-popup h2 {
    margin: 8px 0 14px 0;
    font-size: 24px;
    color: #f2f2f2;
    font-weight: 500;
    letter-spacing: 0.3px;
    z-index: 10001;
    position: relative;
}

.monkeytype-popup-video {
    width: 100%;
    height: calc(100% - 72px);
    border-radius: 6px;
    object-fit: cover;
    background: #000;
}

/* Hide cursor during timer countdown */
.monkeytype-popup-overlay.timer-active {
    cursor: none !important;
}

.monkeytype-popup-overlay.timer-active * {
    cursor: none !important;
}

    `;

    // Inject CSS styles into the page
    function injectStyles() {
        if (document.getElementById('monkeytype-popup-styles')) return;

        const styleElement = document.createElement('style');
        styleElement.id = 'monkeytype-popup-styles';
        styleElement.textContent = CSS_STYLES;
        document.head.appendChild(styleElement);
    }

    // Create and show the popup
    function createPopup() {
        if (currentPopup) return; // Prevent multiple popups

        // Try to enter fullscreen mode
        try {
            if (document.documentElement.requestFullscreen) {
                document.documentElement.requestFullscreen().catch(e => {
                    console.log('Fullscreen request failed:', e);
                });
            } else if (document.documentElement.webkitRequestFullscreen) {
                document.documentElement.webkitRequestFullscreen();
            } else if (document.documentElement.msRequestFullscreen) {
                document.documentElement.msRequestFullscreen();
            }
        } catch (error) {
            console.log('Fullscreen not supported or failed:', error);
        }

        // Create overlay
        const overlay = document.createElement('div');
        overlay.className = 'monkeytype-popup-overlay timer-active'; // Start with timer-active class

        // Create popup content
        const popup = document.createElement('div');
        popup.className = 'monkeytype-popup';

        // Get the extension URL for the video file
        const videoUrl = chrome.runtime.getURL('vid.mp4');

        popup.innerHTML = `
            <div class="monkeytype-popup-close-area">
                <span class="monkeytype-popup-timer" id="timer-text">10</span>
                <button class="monkeytype-popup-x" disabled>×</button>
            </div>
            <h2>Gotcha!! 😁</h2>
            <video class="monkeytype-popup-video" autoplay loop>
                <source src="${videoUrl}" type="video/mp4">
                Your browser does not support the video tag.
            </video>
        `;

        overlay.appendChild(popup);

        // Get video element and set full volume
        const video = popup.querySelector('.monkeytype-popup-video');
        video.volume = 1.0; // Set to maximum volume

        // Ensure video plays (handle autoplay restrictions)
        video.play().catch(e => {
            console.log('Video autoplay failed:', e);
            // Try to play again after user interaction (countdown timer)
            setTimeout(() => {
                video.play().catch(err => console.log('Video play retry failed:', err));
            }, 1000);
        });

        // Get references to interactive elements
        const closeButton = popup.querySelector('.monkeytype-popup-x');
        const timerElement = popup.querySelector('#timer-text');

        // Start 10-second countdown timer
        let timeLeft = 10;
        const countdownInterval = setInterval(() => {
            timeLeft--;
            timerElement.textContent = timeLeft;

            if (timeLeft <= 0) {
                clearInterval(countdownInterval);
                // Enable close button, hide timer, and allow cursor
                closeButton.disabled = false;
                timerElement.style.display = 'none';
                overlay.classList.remove('timer-active'); // Allow cursor after timer
                console.log('Timer finished - cursor and close button enabled');
            }
        }, 1000);

        // Add close functionality (only works when button is enabled)
        closeButton.addEventListener('click', (e) => {
            if (!closeButton.disabled) {
                clearInterval(countdownInterval);
                closePopup();
            }
        });

        // Prevent right-click context menu during timer
        overlay.addEventListener('contextmenu', (e) => {
            if (overlay.classList.contains('timer-active')) {
                e.preventDefault();
                e.stopPropagation();
            }
        });

        // Prevent escape key during timer
        const handleKeyDown = (e) => {
            if (overlay.classList.contains('timer-active') && e.key === 'Escape') {
                e.preventDefault();
                e.stopPropagation();
            }
        };
        document.addEventListener('keydown', handleKeyDown);

        // Add to DOM and show with animation
        document.body.appendChild(overlay);
        currentPopup = overlay;

        // Store the keydown handler for cleanup
        overlay._keydownHandler = handleKeyDown;

        // Trigger animation after DOM insertion
        requestAnimationFrame(() => {
            overlay.classList.add('show');
        });

        console.log('Monkeytype popup shown with 10-second timer, fullscreen mode, and hidden cursor');
    }

    // Close and remove the popup
    function closePopup() {
        if (!currentPopup) return;

        // Clean up the keydown event listener
        if (currentPopup._keydownHandler) {
            document.removeEventListener('keydown', currentPopup._keydownHandler);
        }

        // Exit fullscreen mode
        try {
            if (document.exitFullscreen) {
                document.exitFullscreen().catch(e => {
                    console.log('Exit fullscreen failed:', e);
                });
            } else if (document.webkitExitFullscreen) {
                document.webkitExitFullscreen();
            } else if (document.msExitFullscreen) {
                document.msExitFullscreen();
            }
        } catch (error) {
            console.log('Exit fullscreen not supported or failed:', error);
        }

        currentPopup.classList.remove('show');

        // Remove from DOM after animation
        setTimeout(() => {
            if (currentPopup && currentPopup.parentNode) {
                currentPopup.parentNode.removeChild(currentPopup);
            }
            currentPopup = null;
        }, 300);

        console.log('Monkeytype popup closed, fullscreen exited');
    }

    // Check if results are visible and ready
    function isResultsVisible() {
        const resultElement = document.getElementById('result');
        if (!resultElement) return false;

        // Check if element is visible (not display: none or visibility: hidden)
        const computedStyle = window.getComputedStyle(resultElement);
        const isVisible = computedStyle.display !== 'none' &&
            computedStyle.visibility !== 'hidden' &&
            computedStyle.opacity !== '0';

        // Also check if it has content (results have been populated)
        const hasContent = resultElement.children.length > 0 ||
            resultElement.textContent.trim().length > 0;

        return isVisible && hasContent;
    }

    // Handle test completion detection
    function handleTestCompletion() {
        const currentResultsVisible = isResultsVisible();

        // Only show popup when results first become visible (transition from false to true)
        if (currentResultsVisible && !lastResultsState) {
            // Check if rickroll is enabled before showing popup
            try {
                chrome.storage.sync.get(['rickrollEnabled'], function (result) {
                    // Check if chrome runtime is still valid
                    if (chrome.runtime.lastError) {
                        console.log('Extension context invalidated, skipping popup');
                        return;
                    }

                    const isEnabled = result.rickrollEnabled !== false; // Default to true
                    console.log('🔍 Results just appeared - Extension enabled:', isEnabled);

                    if (isEnabled) {
                        // Wait for animations to complete before showing popup
                        setTimeout(() => {
                            if (isResultsVisible()) {
                                console.log('🎬 SHOWING RICKROLL POPUP');
                                createPopup();
                            }
                        }, 250); // Wait 250ms for Monkeytype's fade-in animation
                    } else {
                        console.log('🔇 Rickroll disabled in extension settings - skipping popup');
                    }
                });
            } catch (error) {
                console.log('Extension context invalidated, skipping popup:', error.message);
                return;
            }
        }

        // Update the last results state
        lastResultsState = currentResultsVisible;
    }

    // Check if a test is currently active (user is typing)
    function isTestActive() {
        // Check if the typing input area is active
        const wordsElement = document.getElementById('words');
        const activeWord = document.querySelector('#words .word.active');
        const testRunning = document.querySelector('#testModesNotice')?.style.display === 'none';

        return wordsElement && activeWord && testRunning;
    }

    // Reset popup state when a new test starts
    function resetPopupStateForNewTest() {
        const currentTestActive = isTestActive();

        // If test just became active, reset the popup state
        if (currentTestActive && !lastTestState) {
            console.log('🔄 New test started - popup state reset');
        }

        lastTestState = currentTestActive;
    }

    // MutationObserver to watch for DOM changes
    function setupMutationObserver() {
        const observer = new MutationObserver((mutations) => {
            let shouldCheck = false;

            mutations.forEach((mutation) => {
                // Check for added/removed nodes
                if (mutation.type === 'childList') {
                    shouldCheck = true;
                }
                // Check for attribute changes (like style, class)
                else if (mutation.type === 'attributes') {
                    const target = mutation.target;
                    if (target.id === 'result' || target.closest('#result')) {
                        shouldCheck = true;
                    }
                }
            });

            if (shouldCheck) {
                handleTestCompletion();
                resetPopupStateForNewTest(); // Reset popup state for new tests
            }
        });

        // Observe the entire document for changes
        observer.observe(document.body, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ['style', 'class']
        });

        console.log('MutationObserver setup complete');
        return observer;
    }

    // Fallback polling method (runs less frequently)
    function setupPolling() {
        setInterval(() => {
            handleTestCompletion();
            resetPopupStateForNewTest(); // Reset popup state for new tests
        }, 500); // Check every 500ms as fallback

        console.log('Polling fallback setup complete');
    }

    // Initialize the content script
    function initialize() {
        console.log('Monkeytype popup content script initializing...');

        // Inject CSS styles
        injectStyles();

        // Setup keyboard shortcut listener for toggling extension
        window.addEventListener('keydown', (e) => {
            // Ctrl + Shift + Z (case insensitive)
            if (e.ctrlKey && e.shiftKey && !e.altKey && (e.key === 'Z' || e.key === 'z')) {
                // Toggle the extension state
                try {
                    chrome.storage.sync.get(['rickrollEnabled'], function (result) {
                        if (chrome.runtime.lastError) {
                            console.log('Extension context invalidated, cannot toggle');
                            return;
                        }

                        const currentState = result.rickrollEnabled !== false; // Default to true
                        const newState = !currentState;

                        chrome.storage.sync.set({ rickrollEnabled: newState }, function () {
                            if (chrome.runtime.lastError) {
                                console.log('Failed to save toggle state');
                                return;
                            }

                            console.log('🔄 Extension toggled via keyboard shortcut:', newState ? 'ENABLED' : 'DISABLED');
                        });
                    });
                } catch (error) {
                    console.log('Extension context invalidated, cannot toggle:', error.message);
                }

                e.preventDefault();
                e.stopPropagation();
            }
        });

        // Setup primary detection method (MutationObserver)
        const observer = setupMutationObserver();

        // Setup fallback detection method (polling)
        setupPolling();

        // Initial check in case results are already visible
        setTimeout(() => {
            handleTestCompletion();
        }, 100);

        console.log('Monkeytype popup content script initialized');
    }

    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initialize);
    } else {
        initialize();
    }

})();