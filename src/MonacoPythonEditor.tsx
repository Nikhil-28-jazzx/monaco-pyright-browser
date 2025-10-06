import React, { useEffect, useRef } from "react";
import * as monaco from "monaco-editor";
import { MonacoPyrightProvider } from "monaco-pyright-lsp";

export default function MonacoPythonEditor() {
  const editorRef = useRef<monaco.editor.IStandaloneCodeEditor | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const initEditor = async () => {
      // Initialize the Pyright provider
      const pyrightProvider = new MonacoPyrightProvider();
      await pyrightProvider.init(monaco);

      // Create the editor
      editorRef.current = monaco.editor.create(containerRef.current!, {
        value: "# Type Python code here\nprint('Hello, World!')\n\ndef greet(name: str) -> str:\n    return f'Hello, {name}!'\n\nresult = greet('Python')\nprint(result)",
        language: "python",
        theme: "vs-dark",
        automaticLayout: true,
      });

      // Setup diagnostics (linting)
      await pyrightProvider.setupDiagnostics(editorRef.current);
    };

    initEditor().catch(console.error);

    return () => {
      editorRef.current?.dispose();
    };
  }, []);

  return <div ref={containerRef} style={{ width: "100%", height: "100vh" }} />;
}