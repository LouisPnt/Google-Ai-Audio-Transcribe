
import React from 'react';

interface TranscriptionViewProps {
  text: string;
}

export const TranscriptionView: React.FC<TranscriptionViewProps> = ({ text }) => {
  return (
    <div className="w-full">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-2">Transcription :</h3>
        <div className="p-4 bg-gray-50 dark:bg-gray-900/50 rounded-lg border border-gray-200 dark:border-gray-700 max-h-96 overflow-y-auto">
            <pre className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap font-sans">
                {text}
            </pre>
        </div>
    </div>
  );
};
