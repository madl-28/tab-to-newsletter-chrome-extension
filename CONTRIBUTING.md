# Contributing to Tab to Newsletter Extension

Thank you for your interest in contributing to the Tab to Newsletter Chrome Extension! 🎉

## 📋 Table of Contents

- [Getting Started](#getting-started)
- [Development Setup](#development-setup)
- [Making Changes](#making-changes)
- [Code Style](#code-style)
- [Testing](#testing)
- [Pull Request Process](#pull-request-process)
- [Issue Guidelines](#issue-guidelines)

## 🚀 Getting Started

### Prerequisites

- Google Chrome browser
- Basic knowledge of HTML, CSS, and JavaScript
- Familiarity with Chrome Extension APIs
- A Gemini API key for testing

### Development Setup

1. **Fork and Clone**
   ```bash
   git clone https://github.com/your-username/tab-to-newsletter-extension.git
   cd tab-to-newsletter-extension
   ```

2. **Load Extension in Chrome**
   - Go to `chrome://extensions/`
   - Enable "Developer mode"
   - Click "Load unpacked"
   - Select the project directory

3. **Set up API Key**
   - Get a Gemini API key from [Google AI Studio](https://aistudio.google.com/app/apikey)
   - Open the extension and configure your API key in settings

## 🔧 Making Changes

### File Structure

- `manifest.json` - Extension configuration
- `background.js` - Service worker and API calls
- `popup.html/js` - Main extension interface
- `options.html/js` - Settings page
- `style.css` - All styling and animations

### Development Workflow

1. **Create a branch** for your feature
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make your changes** in the appropriate files

3. **Test thoroughly**
   - Reload the extension in Chrome
   - Test all functionality
   - Check different scenarios and edge cases

4. **Commit your changes**
   ```bash
   git add .
   git commit -m "feat: add your feature description"
   ```

## 🎨 Code Style

### HTML
- Use semantic HTML5 elements
- Include proper ARIA labels for accessibility
- Keep structure clean and readable

### CSS
- Use meaningful class names (BEM methodology preferred)
- Group related styles together
- Include comments for complex animations
- Use CSS custom properties for consistent theming

### JavaScript
- Use modern ES6+ features
- Write clear, self-documenting code
- Include error handling for all async operations
- Use meaningful variable and function names

### Example Code Style

```javascript
// Good: Clear function name and error handling
async function generateNewsletter() {
  try {
    setLoadingState(true);
    const response = await sendMessageToBackground();
    handleNewsletterResponse(response);
  } catch (error) {
    showError('Generation failed', error.message);
  } finally {
    setLoadingState(false);
  }
}

// Good: Descriptive CSS with comments
.newsletter-content {
  /* Flexible height with scroll when needed */
  flex: 1;
  overflow-y: auto;
  
  /* Consistent spacing */
  padding: 16px;
  
  /* Smooth scrolling animation */
  scroll-behavior: smooth;
}
```

## 🧪 Testing

### Manual Testing Checklist

- [ ] Extension loads without errors
- [ ] API key can be saved and loaded
- [ ] Newsletter generation works with various tab combinations
- [ ] Copy to clipboard functionality works
- [ ] Save to file functionality works
- [ ] Error states display properly
- [ ] Loading states show correctly
- [ ] All buttons and interactions work
- [ ] Responsive design works in popup constraints

### Testing Different Scenarios

- Empty tabs
- Tabs with different content types
- Network errors
- Invalid API keys
- Large numbers of tabs
- Tabs with special characters in URLs

## 📝 Pull Request Process

1. **Update documentation** if needed
2. **Test your changes** thoroughly
3. **Create a pull request** with:
   - Clear title describing the change
   - Detailed description of what was changed and why
   - Screenshots if UI changes were made
   - List of testing performed

### PR Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Manual testing performed
- [ ] Edge cases considered
- [ ] Different browsers tested (if applicable)

## Screenshots
(If applicable)

## Additional Notes
Any additional information
```

## 🐛 Issue Guidelines

### Bug Reports

Include:
- Chrome version
- Extension version
- Steps to reproduce
- Expected vs actual behavior
- Console errors (if any)
- Screenshots (if applicable)

### Feature Requests

Include:
- Clear description of the feature
- Use case or problem it solves
- Proposed implementation (if you have ideas)
- Mockups or examples (if applicable)

## 🎯 Contribution Ideas

### Easy (Good First Issues)
- Improve error messages
- Add keyboard shortcuts
- Enhance accessibility
- Fix typos in documentation
- Add more animation effects

### Medium
- Add new export formats (PDF, HTML)
- Implement newsletter templates
- Add dark mode support
- Improve performance optimizations
- Add internationalization

### Advanced
- Multiple AI model support
- Newsletter history and search
- Advanced filtering options
- Integration with external services
- Chrome Web Store optimization

## 🏆 Recognition

Contributors will be:
- Listed in the README
- Mentioned in release notes
- Given credit in the extension description (if published)

## 📞 Questions?

- Open an issue for questions
- Start a discussion for broader topics
- Check existing issues and discussions first

## 🎉 Thank You!

Every contribution, no matter how small, makes this project better. Thank you for taking the time to contribute! 🙌