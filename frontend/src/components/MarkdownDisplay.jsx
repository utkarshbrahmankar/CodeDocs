/* eslint-disable no-unused-vars */
//MarkdownDisplay.jsx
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
    <ReactMarkdown
      components={{
        code: renderCodeBlock, // Use custom code renderer
      }}
    >
      {markdown}
    </ReactMarkdown>
  );
};
MarkdownDisplay.propTypes = {
  mdcontent: PropTypes.string.isRequired,
};

export default MarkdownDisplay;
