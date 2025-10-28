"use client";

import * as React from 'react';
import { useState, useMemo } from 'react';

interface JavaEditorProps {
  code: string;
  onCodeChange: (code: string) => void;
}

const JavaEditor: React.FC<JavaEditorProps> = ({ code, onCodeChange }) => {
  const lineCount = useMemo(() => code.split('\n').length, [code]);

  return (
    <div className="flex h-full font-code text-sm bg-secondary/30 rounded-lg overflow-hidden">
      <div className="line-numbers bg-muted/50 p-4 text-right text-muted-foreground select-none">
        {Array.from({ length: lineCount }, (_, i) => (
          <div key={i}>{i + 1}</div>
        ))}
      </div>
      <textarea
        value={code}
        onChange={(e) => onCodeChange(e.target.value)}
        className="flex-1 p-4 bg-transparent text-foreground resize-none focus:outline-none leading-normal"
        spellCheck="false"
        wrap="off"
        style={{ lineHeight: '1.5rem', tabSize: 4 }}
      />
    </div>
  );
};

export default JavaEditor;
