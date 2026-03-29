import React from 'react';
import { Copy, Check } from 'lucide-react';

export const TextBlock = ({ content }) => {
  const [copied, setCopied] = React.useState(false);

  const copyText = () => {
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="block-content text-block">
      <p>{content}</p>
      <button onClick={copyText} className="copy-btn">
        {copied ? <Check size={14} /> : <Copy size={14} />}
      </button>
    </div>
  );
};