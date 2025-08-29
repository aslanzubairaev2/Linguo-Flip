import React, { useEffect } from 'react';
import type { UserData } from '../types';
import { CloseIcon } from './icons/CloseIcon';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onReset: () => void;
  userData: UserData;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose, onReset, userData }) => {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50 animate-fade-in-fast p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-title"
    >
      <div
        className="bg-gray-800/80 border border-gray-700 rounded-2xl w-full max-w-sm p-6 shadow-2xl shadow-purple-500/20"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-6">
          <h2 id="settings-title" className="text-2xl font-bold">Settings</h2>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-gray-400 hover:text-white hover:bg-gray-700 transition-colors"
            aria-label="Close settings"
          >
            <CloseIcon className="w-6 h-6" />
          </button>
        </div>
        
        <div className="space-y-6">
          {/* User Profile Category */}
          <div>
            <h3 className="text-lg font-semibold text-purple-400 mb-3 border-b border-purple-400/20 pb-2">User Profile</h3>
            <div className="space-y-2 text-gray-300 px-2">
              <p><strong>Name:</strong> {userData.name}</p>
              <p><strong>Native Language:</strong> {userData.nativeLanguage}</p>
              <p><strong>Learning:</strong> {userData.targetLanguage}</p>
            </div>
          </div>

          {/* Application Category */}
          <div>
            <h3 className="text-lg font-semibold text-purple-400 mb-3 border-b border-purple-400/20 pb-2">Application</h3>
            <button
              onClick={onReset}
              className="w-full text-left text-red-400 hover:text-red-300 bg-red-500/10 hover:bg-red-500/20 p-3 rounded-lg transition-colors"
            >
              Reset and start over
            </button>
            <p className="text-xs text-gray-500 mt-1 px-1">This will clear your name and language settings.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
