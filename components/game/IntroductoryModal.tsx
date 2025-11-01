import React from 'react';
import { WorldCreationState } from '../../types';
import Button from '../ui/Button';

interface IntroductoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  worldContext: WorldCreationState;
  confirmText: string;
}

const IntroductoryModal: React.FC<IntroductoryModalProps> = ({ isOpen, onClose, worldContext, confirmText }) => {
  if (!isOpen) return null;

  const renderTextWithParagraphs = (text: string) => {
    return text.split('\n').filter(p => p.trim() !== '').map((paragraph, index) => (
      <p key={index} className="mb-4">{paragraph}</p>
    ));
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-80 z-50 flex justify-center items-start p-4 sm:p-6 md:p-8 animate-fade-in-fast overflow-y-auto">
      <div 
        className="bg-gradient-to-br from-fuchsia-800/20 to-indigo-900/40 backdrop-blur-xl border-2 border-[#e02585] shadow-[0_0_40px_rgba(224,37,133,0.5),inset_0_0_20px_rgba(224,37,133,0.3)] rounded-2xl w-full max-w-4xl h-auto md:h-[90vh] my-auto flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex-shrink-0 p-6 text-center border-b-2 border-[#e02585]/30">
            <h2 className="text-3xl font-bold text-white font-rajdhani tracking-wider theme-h1">
            Sổ Tay Sáng Thế
            </h2>
        </header>
        
        <main className="flex-grow min-h-0 p-6">
          {/* World Description Column */}
          <section className="flex flex-col h-full">
            <h3 className="text-2xl font-semibold text-[#e02585] mb-3 flex-shrink-0">Mô Tả Thế Giới</h3>
            <div className="text-lg leading-relaxed text-[#e8dff5] flex-grow overflow-y-auto pr-3 custom-scrollbar">
              {renderTextWithParagraphs(worldContext.description)}
            </div>
          </section>
        </main>

        <footer className="p-6 border-t-2 border-[#e02585]/30 flex-shrink-0 bg-black/20">
          <Button onClick={onClose} variant="primary" className="w-full max-w-sm mx-auto flex justify-center">
            {confirmText}
          </Button>
        </footer>
      </div>
       <style>{`
        .theme-h1 { text-shadow: 0 0 12px rgba(224, 37, 133, 0.9); }
        .custom-scrollbar {
            scrollbar-width: thin;
            scrollbar-color: #e02585 #120c18;
        }
        .custom-scrollbar::-webkit-scrollbar {
            width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
            background: rgba(0,0,0,0.2);
            border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
            background-color: #e02585;
            border-radius: 10px;
            border: 2px solid transparent;
            background-clip: content-box;
        }
        @keyframes fade-in-fast {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in-fast { animation: fade-in-fast 0.3s ease-out forwards; }
      `}</style>
    </div>
  );
};

export default IntroductoryModal;