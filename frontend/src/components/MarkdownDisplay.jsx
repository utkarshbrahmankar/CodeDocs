/* eslint-disable no-unused-vars */
// MarkdownDisplay.jsx
import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { materialDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { CopyToClipboard } from 'react-copy-to-clipboard';

const MarkdownDisplay = ({ mdcontent }) => {
  const [markdown, setMarkdown] = useState('');

  useEffect(() => {
    setMarkdown(mdcontent);
  }, [mdcontent]);

  // Function to download markdown content as a .md file
  const downloadMarkdownFile = () => {
    const blob = new Blob([markdown], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'content.md';
    link.click();
    URL.revokeObjectURL(url); // Clean up
  };

  // Function to display the "Copy to Clipboard" button and logic
  const renderCodeBlock = ({ node, inline, className, children, ...props }) => {
    const match = /language-(\w+)/.exec(className || '');
    const codeContent = String(children).replace(/\n/, ''); // Get code content

    return !inline && match ? (
      <div style={{ position: 'relative' }}>
        <SyntaxHighlighter
          style={materialDark}
          language={match[1]}
          PreTag="div"
          {...props}
        >
          {codeContent}
        </SyntaxHighlighter>
        <CopyToClipboard text={codeContent}>
          <button
            style={{
              position: 'absolute',
              top: 10,
              right: 10,
              padding: '5px 10px',
              background: '#4CAF50',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
            }}
            onClick={() => alert('Code copied!')}
          >
            Copy
          </button>
        </CopyToClipboard>
      </div>
    ) : (
      <code className={className} {...props}>
        {children}
      </code>
    );
  };

  return (
    <div>
      {/* Render Markdown with custom code block renderer */}
      <ReactMarkdown
        components={{
          code: renderCodeBlock,
        }}
      >
        {markdown}
      </ReactMarkdown>

      {/* Button to download the markdown file */}
      <button
        onClick={downloadMarkdownFile}
        style={{
          marginTop: '20px',
          padding: '10px 15px',
          background: '#007BFF',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer',
        }}
      >
        Download Markdown File
      </button>
    </div>
  );
};

MarkdownDisplay.propTypes = {
  mdcontent: PropTypes.string.isRequired,
};

export default MarkdownDisplay;
