# 📰 Tab to Newsletter - Chrome Extension

> Transform your browsing chaos into organized, AI-powered newsletters with just one click!

![Chrome Extension](https://img.shields.io/badge/Chrome-Extension-green?style=for-the-badge&logo=google-chrome)
![Gemini AI](https://img.shields.io/badge/Powered%20by-Gemini%20AI-blue?style=for-the-badge)
![License](https://img.shields.io/badge/License-Apache%202.0-orange?style=for-the-badge)

## ✨ Overview

**Tab to Newsletter** is a modern Chrome extension that converts your open browser tabs into beautifully formatted newsletters using Google's Gemini AI. Say goodbye to tab overload and hello to organized, digestible content summaries!

### 🎯 Key Highlights

- **🚀 One-Click Magic** - Generate newsletters from all tabs instantly
- **🤖 AI-Powered** - Uses Gemini's advanced `url_context` feature
- **🎨 Beautiful UI** - Modern, responsive design with smooth animations
- **📋 Export Options** - Copy to clipboard or save as files
- **🔒 Secure** - API keys stored locally, never shared
- **⚡ Fast & Efficient** - Optimized for performance

## 🌟 Features

### Core Functionality
- **One-Click Tab Summarization** - Process all open tabs with a single button
- **AI-Powered Content Analysis** - Leverages Gemini API's URL context understanding
- **Intelligent Newsletter Generation** - Creates organized, readable summaries
- **Real-Time Tab Monitoring** - Shows count of processable tabs

### User Experience
- **Modern Interface** - Clean, professional design with gradients and animations
- **Loading States** - Beautiful loading animations and progress indicators
- **Error Handling** - Helpful error messages with actionable solutions
- **Responsive Design** - Optimized for Chrome extension popup constraints

### Export & Sharing
- **📋 Copy to Clipboard** - One-click copying with visual feedback
- **💾 Save as File** - Download newsletters with timestamps
- **🔄 Generate Multiple** - Easy reset for creating new newsletters
- **🎨 Formatted Output** - Markdown-style formatting with proper structure

### Settings & Configuration
- **🔑 API Key Management** - Secure storage with visibility toggle
- **✅ Key Validation** - Real-time validation and testing
- **⚙️ Enhanced Options** - Beautiful settings page with feature showcase
- **⌨️ Keyboard Shortcuts** - Ctrl/Cmd+S to save, Escape to dismiss

## 🚀 Quick Start

### Prerequisites

1. **Google Chrome Browser**
2. **Gemini API Key** - Get yours free at [Google AI Studio](https://aistudio.google.com/app/apikey)

### Installation

1. **Clone this repository:**
   ```bash
   git clone https://github.com/your-username/tab-to-newsletter-extension.git
   cd tab-to-newsletter-extension
   ```

2. **Load in Chrome:**
   - Open Chrome and go to `chrome://extensions/`
   - Enable "Developer mode" (top-right toggle)
   - Click "Load unpacked"
   - Select the extension directory

3. **Configure API Key:**
   - Click the extension icon in your toolbar
   - Click "⚙️ Settings" in the footer
   - Enter your Gemini API key
   - Click "💾 Save Settings"

### Usage

1. **Open tabs** you want to summarize
2. **Click the extension icon** in your Chrome toolbar
3. **Hit "🚀 Generate Newsletter"** and watch the magic happen!
4. **Copy, save, or generate new** newsletters as needed

## 🛠️ Technical Details

### Architecture
- **Manifest V3** - Latest Chrome extension standard
- **Service Worker** - Efficient background processing
- **Gemini AI Integration** - URL context analysis
- **Local Storage** - Secure API key management

### File Structure
```
📁 Extension Root/
├── 📄 manifest.json         # Extension configuration
├── 🔧 background.js         # Service worker & API calls
├── 🎨 popup.html            # Main interface
├── ⚡ popup.js              # Frontend logic & interactions
├── ⚙️ options.html          # Settings page
├── 🔧 options.js            # Settings functionality
├── 🎨 style.css             # Modern styling & animations
├── 🖼️ images/               # Extension icons
│   └── icon128.png
├── 📋 README.md            # This file
└── 📜 LICENSE              # Apache 2.0 license
```

### Technologies Used
- **HTML5 & CSS3** - Modern web standards
- **Vanilla JavaScript** - No external dependencies
- **Chrome Extension APIs** - Tabs, storage, runtime
- **Google Gemini AI** - Advanced language model
- **Flexbox & Grid** - Responsive layouts
- **CSS Animations** - Smooth user interactions

## 🎨 Screenshots

### Main Interface
*Beautiful, modern popup with gradient design and smooth animations*

<img width="2844" height="1942" alt="image" src="https://github.com/user-attachments/assets/71daf181-6372-4a80-a6e7-67134bb41df0" />

<img width="2844" height="1942" alt="image" src="https://github.com/user-attachments/assets/9c773622-cf42-4551-b2c6-abab260ff912" />


### Newsletter Output
*Organized, formatted summaries with proper typography*

### Settings Page
*Professional configuration interface with validation*

## 🔧 Development

### Setup for Development
```bash
# Clone the repository
git clone https://github.com/your-username/tab-to-newsletter-extension.git
cd tab-to-newsletter-extension

# Make your changes
# Test in Chrome by reloading the extension

# No build process needed - pure web technologies!
```

### Customization Options
- **Modify prompts** in `background.js` for different summary styles
- **Adjust styling** in `style.css` for custom themes
- **Add features** by extending the popup interface
- **Change AI models** by updating the API endpoint

## 🔒 Privacy & Security

- **API keys stored locally** - Never transmitted except to Google AI
- **No data collection** - Extension processes data client-side only
- **Secure storage** - Uses Chrome's built-in storage APIs
- **Open source** - Full transparency of functionality

## 🤝 Contributing

Contributions are welcome! Here's how to get started:

1. **Fork the repository**
2. **Create a feature branch** (`git checkout -b feature/amazing-feature`)
3. **Make your changes**
4. **Test thoroughly** in Chrome
5. **Commit your changes** (`git commit -m 'Add amazing feature'`)
6. **Push to the branch** (`git push origin feature/amazing-feature`)
7. **Open a Pull Request**

### Contribution Ideas
- 🌍 Internationalization support
- 🎨 Additional themes and color schemes
- 📊 Analytics and usage statistics
- 🔧 More AI model options
- 📱 Mobile-responsive improvements
- 🔌 Integration with other tools

## 📝 License

This project is licensed under the Apache License 2.0 - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Google AI Team** - For the amazing Gemini API
- **Chrome Extension Community** - For best practices and inspiration
- **Open Source Contributors** - For making development easier

## 📞 Support

- **🐛 Bug Reports** - Open an issue on GitHub
- **💡 Feature Requests** - Share your ideas in discussions
- **❓ Questions** - Check existing issues or start a discussion

## 🚀 What's Next?

### Planned Features
- [ ] Multiple AI model support
- [ ] Custom newsletter templates
- [ ] Export to PDF/HTML
- [ ] Scheduled newsletter generation
- [ ] Chrome Web Store publication
- [ ] Newsletter history and search

### Version History
- **v1.0** - Initial release with basic functionality
- **v1.1** - Enhanced UI, copy/save features, better error handling
- **v1.2** - Modern redesign, animations, improved UX

---

<div align="center">

**Made with ❤️ for productivity enthusiasts**

[⭐ Star this repo](https://github.com/your-username/tab-to-newsletter-extension) • [🐛 Report Bug](https://github.com/your-username/tab-to-newsletter-extension/issues) • [💡 Request Feature](https://github.com/your-username/tab-to-newsletter-extension/discussions)

</div>
