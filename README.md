# 🎉 Monkeytype Rickroll Extension

A fun Chrome extension that rickrolls you when you finish a typing test on [Monkeytype.com](https://monkeytype.com). Because who doesn't love a good surprise after improving their typing skills?

## ✨ Features

- **Automatic Detection**: Detects when you complete a typing test on Monkeytype
- **Full-Screen Experience**: Launches in fullscreen mode for maximum impact
- **10-Second Timer**: Forces you to watch for 10 seconds before you can close it
- **Toggle Control**: Enable/disable the rickroll through the extension popup
- **Keyboard Shortcut**: Quick toggle with `Ctrl + Shift + Z`
- **Smooth Animations**: Polished UI with fade-in/out effects

## 🚀 Installation

### From Chrome Web Store
*Coming soon...*

### Manual Installation (Developer Mode)
1. Download or clone this repository
2. Open Chrome and go to `chrome://extensions/`
3. Enable "Developer mode" in the top right
4. Click "Load unpacked" and select the extension folder
5. The extension icon should appear in your toolbar

## 🎮 How to Use

1. **Install the extension** following the steps above
2. **Visit [Monkeytype.com](https://monkeytype.com)**
3. **Complete a typing test** - any test will work!
4. **Get rickrolled!** 😄 The video will play for 10 seconds before you can close it

### Controls

- **Extension Popup**: Click the extension icon to toggle rickroll mode on/off
- **Keyboard Shortcut**: Press `Ctrl + Shift + Z` on Monkeytype to quickly toggle
- **Close Video**: After the 10-second timer, click the × button to close

## ⚙️ Configuration

Click the extension icon in your Chrome toolbar to access the popup where you can:

- **Toggle Rickroll Mode**: Turn the rickroll on or off
- **View Status**: See if the extension is currently active
- **Read Instructions**: Quick reference for how it works

## 🛠️ Technical Details

### Files Structure
```
monkeytype-rickroll/
├── manifest.json          # Extension configuration
├── content-script.js      # Main logic for detecting test completion
├── popup.html            # Extension popup interface
├── popup.js              # Popup functionality
├── vid.mp4               # The rickroll video file
├── icons/
│   └── icon154.png       # Extension icon
└── README.md             # This file
```

### How It Works

1. **Content Script Injection**: The extension injects a content script into Monkeytype.com
2. **DOM Monitoring**: Uses MutationObserver to watch for test completion
3. **Results Detection**: Detects when the results panel becomes visible
4. **Popup Creation**: Creates a full-screen overlay with the rickroll video
5. **Timer System**: Implements a 10-second countdown before allowing closure

### Permissions

- `activeTab`: Access to the current Monkeytype tab
- `storage`: Save user preferences (rickroll enabled/disabled)

## 🎯 Version History

### v2.0.0 (Current)
- Full-screen rickroll experience
- 10-second mandatory viewing timer
- Toggle functionality via popup and keyboard shortcut
- Improved test completion detection
- Better error handling and fallback mechanisms

### v1.0.0
- Basic rickroll functionality
- Simple popup overlay

## 🤝 Contributing

Feel free to contribute to this project! Here are some ways you can help:

1. **Report Bugs**: Found an issue? Open a GitHub issue
2. **Suggest Features**: Have ideas for improvements? Let us know!
3. **Submit PRs**: Code contributions are welcome
4. **Test**: Try it out and provide feedback

### Development Setup

1. Clone the repository
2. Make your changes
3. Test in Chrome developer mode
4. Submit a pull request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## ⚠️ Disclaimer

This extension is for entertainment purposes only. It's designed to add a bit of fun to your typing practice sessions. The rickroll video will play at full volume, so make sure your sound settings are appropriate for your environment!

## 🎵 Credits

- Rick Astley for the legendary "Never Gonna Give You Up"
- [Monkeytype.com](https://monkeytype.com) for being an awesome typing practice platform
- The internet for keeping the rickroll meme alive

---

**Enjoy your typing practice... and the surprise that follows! 🎉**