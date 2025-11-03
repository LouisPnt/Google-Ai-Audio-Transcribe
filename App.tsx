
import React, { useState, useCallback } from 'react';
import { transcribeAudio } from './services/geminiService';
import { FileUpload } from './components/FileUpload';
import { TranscriptionView } from './components/TranscriptionView';
import { Spinner } from './components/Spinner';

const App: React.FC = () => {
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [transcription, setTranscription] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const handleFileSelect = useCallback((file: File) => {
    setAudioFile(file);
    setTranscription('');
    setError('');
  }, []);

  const handleTranscribe = async () => {
    if (!audioFile) {
      setError("Veuillez sélectionner un fichier audio.");
      return;
    }

    setIsLoading(true);
    setTranscription('');
    setError('');

    try {
      const result = await transcribeAudio(audioFile);
      // Check if the result is an error message from the service
      if (result.startsWith("An error occurred")) {
          setError(result);
      } else {
          setTranscription(result);
      }
    } catch (e) {
      setError("Une erreur inattendue est survenue.");
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  const AudioFileIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-gray-500 dark:text-gray-400" viewBox="0 0 20 20" fill="currentColor">
      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
    </svg>
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 font-sans p-4 flex items-center justify-center">
      <div className="w-full max-w-2xl mx-auto">
        <div className="bg-white dark:bg-gray-800 shadow-xl rounded-xl p-6 sm:p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 dark:text-white">Transcripteur Audio IA</h1>
            <p className="text-md text-gray-500 dark:text-gray-400 mt-2">
              Téléchargez un fichier audio pour obtenir une transcription avec identification des interlocuteurs.
            </p>
          </div>

          <div className="space-y-6">
            <FileUpload onFileSelect={handleFileSelect} disabled={isLoading} />
            
            {audioFile && (
              <div className="flex items-center justify-center text-sm text-gray-600 dark:text-gray-300 bg-gray-100 dark:bg-gray-700/50 p-3 rounded-md border border-gray-200 dark:border-gray-700">
                <AudioFileIcon />
                Fichier sélectionné : <span className="font-semibold ml-1 truncate">{audioFile.name}</span>
              </div>
            )}

            <div>
              <button
                onClick={handleTranscribe}
                disabled={!audioFile || isLoading}
                className="w-full flex items-center justify-center text-white bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-lg px-5 py-3 transition-all duration-300 ease-in-out disabled:bg-blue-400 dark:disabled:bg-blue-800 disabled:cursor-not-allowed"
              >
                {isLoading && (
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                )}
                {isLoading ? 'Transcription en cours...' : 'Transcrire l\'audio'}
              </button>
            </div>
            
            <div className="min-h-[100px] flex items-center justify-center">
              {isLoading && <Spinner />}
              {error && <div className="w-full text-red-600 dark:text-red-400 bg-red-100 dark:bg-red-900/30 p-4 rounded-md text-center border border-red-200 dark:border-red-800">{error}</div>}
              {transcription && <TranscriptionView text={transcription} />}
            </div>
          </div>
        </div>
        <footer className="text-center mt-6 text-sm text-gray-400 dark:text-gray-500">
          <p>Propulsé par Gemini 2.5 Pro</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
