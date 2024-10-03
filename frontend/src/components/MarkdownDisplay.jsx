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
    const codeContent = String(children).replace(/\n$/, ''); // Trim trailing newline

    return !inline && match ? (
      <div className="relative mb-6">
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
            className="absolute top-2 right-2 bg-green-600 text-gray-300 px-3 py-1 rounded-md hover:bg-green-700 transition duration-200"
            title="Copy to Clipboard"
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
    <div className=" mt-12 max-w-3xl mx-auto p-6 bg-gray-900 text-gray-400 rounded-lg">
      <ReactMarkdown
        components={{
          code: renderCodeBlock, // Use custom code renderer
        }}
      >
        {markdown}
      </ReactMarkdown>
    </div>
  );
};

MarkdownDisplay.propTypes = {
  mdcontent: PropTypes.string.isRequired,
};

export default MarkdownDisplay;
