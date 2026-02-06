# Monkeytype Test Completion Popup

A Chrome extension that shows a congratulatory popup when you finish a typing test on Monkeytype.com.

## Features

- 🎉 **Automatic Detection**: Detects when you complete a typing test
- 🎨 **Clean Design**: Matches Monkeytype's dark theme
- ⌨️ **Keyboard Friendly**: Close with ESC key
- 🚫 **No Spam**: Only shows once per test
- 🎯 **Lightweight**: Pure vanilla JavaScript, no dependencies

## Installation

### Method 1: Load as Unpacked Extension (Recommended for Development)

1. **Download/Clone** this repository to your computer
2. **Open Chrome** and go to `chrome://extensions/`
3. **Enable Developer Mode** (toggle in top-right corner)
4. **Click "Load unpacked"** and select the folder containing these files
5. **Visit monkeytype.com** and complete a typing test!

### Method 2: Create Extension Package

1. **Zip all files** in this directory
2. **Rename** the zip file to have a `.crx` extension
3. **Drag and drop** the `.crx` file into `chrome://extensions/`

## How It Works

1. **Content Script**: Runs on monkeytype.com pages
2. **DOM Monitoring**: Uses MutationObserver to detect test completion
3. **Smart Timing**: Waits for animations before showing popup
4. **State Management**: Tracks test completion to prevent duplicate popups

## Files Structure

```
├── manifest.json          # Extension configuration
├── content-script.js      # Main functionality (runs on Monkeytype)
├── popup.html            # Extension popup interface
├── popup.js              # Popup functionality
└── README.md             # This file
```

## Usage

1. **Install** the extension using the instructions above
2. **Visit** [monkeytype.com](https://monkeytype.com)
3. **Complete** any typing test
4. **Enjoy** the congratulatory popup! 🎉

## Customization

You can easily modify the popup by editing:
- **Message**: Change text in `content-script.js` (line ~65)
- **Styling**: Modify CSS in `content-script.js` (lines ~10-80)
- **Timing**: Adjust delay in `content-script.js` (line ~140)

## Troubleshooting

**Popup not showing?**
- Make sure you're on monkeytype.com
- Complete a full typing test (not just start one)
- Check browser console for any errors

**Extension not loading?**
- Verify all files are in the same folder
- Check that manifest.json is valid
- Try reloading the extension in chrome://extensions/

## Future Enhancements

- 🔊 Audio notifications
- 📊 Statistics integration
- 🎨 Custom themes
- ⚙️ Settings panel

## Version History

- **v1.0.0**: Initial release with basic popup functionality# Rickroll-prank
