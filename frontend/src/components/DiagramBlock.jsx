import React from 'react';
import { Image as ImageIcon, Info } from 'lucide-react';

export const DiagramBlock = ({ description }) => {
  return (
    <div className="block-content diagram-block">
      <div className="diagram-alert">
        <Info size={16} />
        <span>Visual Element Detected</span>
      </div>
      <div className="diagram-visual">
        <ImageIcon size={48} className="icon-muted" />
        <p className="description">"{description}"</p>
      </div>
      <div className="diagram-footer">
        Diagrams are summarized via Vision-LLM
      </div>
    </div>
  );
};