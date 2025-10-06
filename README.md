# Monaco Pyright Browser

A browser-based Python code editor with real-time type checking and linting, built using Monaco Editor and Microsoft's Pyright.

![Monaco Pyright Browser](https://img.shields.io/badge/Monaco%20Editor-Python%20Support-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-4.9.5-blue)
![React](https://img.shields.io/badge/React-18.2.0-blue)

## 🚀 Features

- **Full-featured Python editor** with syntax highlighting
- **Real-time type checking** powered by Microsoft's Pyright
- **IntelliSense support** with auto-completion
- **Error highlighting** and diagnostics
- **VS Code-like experience** in the browser
- **No server required** - runs entirely client-side
- **Dark theme** optimized for coding

## 🛠️ Technology Stack

- **React 18** - Frontend framework
- **TypeScript** - Type-safe development
- **Monaco Editor 0.52.2** - Microsoft's code editor (VS Code engine)
- **monaco-pyright-lsp** - Python Language Server Protocol integration
- **Pyright** - Microsoft's Python static type checker

## 📦 Installation

1. Clone the repository:
```bash
git clone https://github.com/YOUR_USERNAME/monaco-pyright-browser.git
cd monaco-pyright-browser
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3001](http://localhost:3001) in your browser

## 🏗️ Build for Production

```bash
npm run build
```

The build folder will contain the optimized production files ready for deployment.

## 🎯 Use Cases

- **Interactive Python tutorials** and learning platforms
- **Code playground environments** for experimentation
- **Documentation sites** with live Python examples
- **Web-based Python IDEs** for lightweight development
- **Code review tools** with Python analysis capabilities

## 📁 Project Structure

```
src/
├── App.tsx                 # Main application component
├── index.tsx              # Application entry point
├── MonacoPythonEditor.tsx # Core editor with Pyright integration
└── index.css             # Global styles

public/
└── index.html             # HTML template

package.json               # Dependencies and scripts
tsconfig.json             # TypeScript configuration
```

## ⚡ Features in Detail

### Python Language Support
- **Syntax highlighting** for Python code
- **Type checking** with Pyright integration
- **Error detection** and real-time diagnostics
- **Auto-completion** for Python built-ins and user code
- **Function signature help** on hover

### Editor Capabilities
- **Multi-cursor editing**
- **Find and replace**
- **Code folding**
- **Bracket matching**
- **Auto-indentation**
- **Keyboard shortcuts** (VS Code compatible)

## 🔧 Configuration

The editor can be customized by modifying the Monaco Editor configuration in `MonacoPythonEditor.tsx`:

```typescript
monaco.editor.create(containerRef.current!, {
  value: "# Your Python code here",
  language: "python",
  theme: "vs-dark", // or "vs-light"
  automaticLayout: true,
  // Add more options as needed
});
```

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -am 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Microsoft](https://github.com/microsoft) for Monaco Editor and Pyright
- [monaco-pyright-lsp](https://github.com/SardineFish/monaco-pyright-lsp) contributors
- [React](https://reactjs.org/) team for the excellent framework

## 🐛 Issues & Support

If you encounter any issues or have questions, please [open an issue](https://github.com/YOUR_USERNAME/monaco-pyright-browser/issues) on GitHub.

---

**Made with ❤️ for the Python developer community**