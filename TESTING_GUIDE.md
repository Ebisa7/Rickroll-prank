# Monkeytype Rickroll Extension - Comprehensive Testing Guide

## Overview
This guide covers all possible combinations of extension states and user actions to ensure robust behavior.

## Test Setup
1. Load the extension in Chrome (Developer mode)
2. Go to monkeytype.com
3. Open Developer Console (F12) to see logs
4. Have the extension popup ready to toggle

## State Variables to Track
- **Extension Toggle**: ON/OFF (via popup)
- **Session Bypass**: Active/Inactive (Ctrl+Shift+Z)
- **Test Completion**: Whether a test just finished
- **Popup State**: Currently showing/hidden

## Test Scenarios

### 1. Basic Functionality Tests

#### Test 1A: Normal Operation (Extension ON)
1. Ensure extension is ON in popup
2. Complete a typing test
3. **Expected**: Rickroll popup appears with 10-second timer
4. **Log Check**: "🎬 SHOWING RICKROLL POPUP"

#### Test 1B: Extension Disabled
1. Turn extension OFF in popup
2. Complete a typing test
3. **Expected**: No popup appears
4. **Log Check**: "🔇 Rickroll disabled in extension settings - skipping popup"

### 2. Session Bypass Tests

#### Test 2A: Session Bypass Before Test
1. Extension ON
2. Press Ctrl+Shift+Z (session bypass)
3. Complete a typing test
4. **Expected**: No popup appears
5. **Log Check**: "🚫 Session bypass ENABLED" then "Session bypass active - skipping popup"

#### Test 2B: Session Bypass Clearing
1. Extension ON
2. Press Ctrl+Shift+Z (session bypass)
3. Click anywhere on the page
4. Complete a typing test
5. **Expected**: Popup appears (bypass cleared)
6. **Log Check**: "🔄 User clicked - Session bypass cleared, rickroll re-enabled!"

### 3. Toggle Combinations

#### Test 3A: Disable → Enable → Test
1. Extension OFF
2. Switch extension ON
3. Complete a typing test
4. **Expected**: Popup appears
5. **Log Check**: State check shows enabled: true

#### Test 3B: Enable → Disable → Test
1. Extension ON
2. Switch extension OFF
3. Complete a typing test
4. **Expected**: No popup appears
5. **Log Check**: "🔇 Rickroll disabled in extension settings"

#### Test 3C: Disable → Disable → Test (Double Disable)
1. Extension OFF
2. Click toggle again (still OFF)
3. Complete a typing test
4. **Expected**: No popup appears
5. **Log Check**: Extension remains disabled

#### Test 3D: Enable → Enable → Test (Double Enable)
1. Extension ON
2. Click toggle again (still ON)
3. Complete a typing test
4. **Expected**: Popup appears normally
5. **Log Check**: Normal popup behavior

### 4. Complex State Combinations

#### Test 4A: Disable → Bypass → Enable → Test
1. Extension OFF
2. Press Ctrl+Shift+Z (bypass - should have no effect when disabled)
3. Switch extension ON
4. Complete a typing test
5. **Expected**: Popup appears (bypass doesn't affect disabled extension)

#### Test 4B: Enable → Bypass → Disable → Enable → Test
1. Extension ON
2. Press Ctrl+Shift+Z (bypass active)
3. Switch extension OFF
4. Switch extension ON
5. Complete a typing test
6. **Expected**: No popup (bypass still active)
7. Click to clear bypass, then test again
8. **Expected**: Popup appears after bypass cleared

#### Test 4C: Multiple Tests with Same State
1. Extension ON
2. Complete test #1
3. **Expected**: Popup appears
4. Close popup, start new test
5. Complete test #2
6. **Expected**: Popup appears again (state reset for new test)

#### Test 4D: Bypass → Test → Clear Bypass → Test Again
1. Extension ON
2. Press Ctrl+Shift+Z (bypass)
3. Complete test #1
4. **Expected**: No popup
5. Click to clear bypass
6. Start and complete test #2
7. **Expected**: Popup appears

### 5. Rapid State Changes

#### Test 5A: Rapid Toggle During Test
1. Start a typing test
2. Quickly toggle extension OFF → ON → OFF → ON
3. Complete the test
4. **Expected**: Behavior matches final toggle state

#### Test 5B: Multiple Bypass Attempts
1. Extension ON
2. Press Ctrl+Shift+Z multiple times
3. **Expected**: Only one bypass activation
4. **Log Check**: "⚠️ Session bypass already active" for subsequent presses

#### Test 5C: Toggle During Popup Display
1. Extension ON
2. Complete test (popup appears)
3. While popup is showing, toggle extension OFF → ON
4. **Expected**: Current popup remains, next test follows new state

### 6. Edge Cases

#### Test 6A: Bypass Without Clicking to Clear
1. Extension ON
2. Press Ctrl+Shift+Z (bypass)
3. Complete multiple tests without clicking
4. **Expected**: No popups appear for any test
5. **Log Check**: Bypass remains active

#### Test 6B: Page Refresh with States
1. Set extension OFF
2. Refresh page
3. Complete test
4. **Expected**: No popup (state persisted)
5. Set extension ON
6. Refresh page
7. Complete test
8. **Expected**: Popup appears (state persisted)

#### Test 6C: Multiple Popups Prevention
1. Extension ON
2. Complete test (popup appears)
3. Don't close popup
4. Complete another test quickly
5. **Expected**: Only one popup visible
6. **Log Check**: "Prevent multiple popups" logic

## Expected Log Patterns

### Normal Operation
```
🔍 State check - Extension enabled: true Session bypass: false Already shown: false
🎬 SHOWING RICKROLL POPUP
```

### Extension Disabled
```
🔍 State check - Extension enabled: false Session bypass: false Already shown: false
🔇 Rickroll disabled in extension settings - skipping popup
```

### Session Bypass Active
```
🚫 Session bypass ENABLED - rickroll disabled for this test session (Ctrl+Shift+Z)
Session bypass active - skipping popup
```

### Bypass Cleared
```
🔄 User clicked - Session bypass cleared, rickroll re-enabled!
```

### New Test Started
```
🔄 New test started - popup state reset
```

## Testing Checklist

- [ ] Test 1A: Normal operation
- [ ] Test 1B: Extension disabled
- [ ] Test 2A: Session bypass before test
- [ ] Test 2B: Session bypass clearing
- [ ] Test 3A: Disable → Enable → Test
- [ ] Test 3B: Enable → Disable → Test
- [ ] Test 3C: Double disable
- [ ] Test 3D: Double enable
- [ ] Test 4A: Disable → Bypass → Enable → Test
- [ ] Test 4B: Enable → Bypass → Disable → Enable → Test
- [ ] Test 4C: Multiple tests same state
- [ ] Test 4D: Bypass → Test → Clear → Test
- [ ] Test 5A: Rapid toggle during test
- [ ] Test 5B: Multiple bypass attempts
- [ ] Test 5C: Toggle during popup
- [ ] Test 6A: Bypass without clearing
- [ ] Test 6B: Page refresh with states
- [ ] Test 6C: Multiple popups prevention

## Notes
- Always check console logs for expected messages
- State changes should be immediate and persistent
- Session bypass only clears on user click (not automatic)
- Extension state persists across page refreshes
- Each new test resets the "already shown" flag