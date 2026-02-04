import { useRef, useEffect } from 'react';
import Editor from '@monaco-editor/react';
import './CodeEditor.css';

const CodeEditor = ({ language = 'html', value, onChange }) => {
  const editorRef = useRef(null);

  const handleEditorMount = (editor) => {
    editorRef.current = editor;
  };

  const handleChange = (newValue) => {
    onChange(newValue);
  };

  return (
    <div className="code-editor-container">
      <div className="code-editor-header">
        <span className="code-editor-lang">{language.toUpperCase()}</span>
        <span className="code-editor-hint">
          {language === 'html'
            ? 'Customize your profile layout'
            : 'Add custom styles'}
        </span>
      </div>
      <div className="code-editor-wrapper">
        <Editor
          height="300px"
          language={language}
          value={value}
          onChange={handleChange}
          onMount={handleEditorMount}
          theme="vs-dark"
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            lineNumbers: 'on',
            wordWrap: 'on',
            scrollBeyondLastLine: false,
            automaticLayout: true,
            tabSize: 2,
            formatOnPaste: true,
            formatOnType: true,
            suggestOnTriggerCharacters: true,
            quickSuggestions: true,
          }}
        />
      </div>
      <div className="code-editor-footer">
        <p className="code-editor-warning">
          ⚠️ JavaScript and unsafe HTML tags are automatically removed for security.
        </p>
      </div>
    </div>
  );
};

export default CodeEditor;
