import React from 'react';
import { useSettings } from '../../hooks/useSettings';
import Button from '../ui/Button';
import WorldInfoForm from '../world-creator/WorldInfoForm';
import CharacterInfoForm from '../world-creator/CharacterInfoForm';
import { WorldCreationState } from '../../types';
import useLocalStorage from '../../hooks/useLocalStorage';
import { useCreativeApiKeys } from '../../hooks/useCreativeApiKeys';

interface WorldCreatorScreenProps {
  onBackToMenu: () => void;
  onWorldCreated: (worldState: WorldCreationState) => void;
  settingsHook: ReturnType<typeof useSettings>;
}

const WORLD_CREATOR_STATE_KEY = 'world-creator-state';

const WorldCreatorScreen: React.FC<WorldCreatorScreenProps> = ({ onBackToMenu, onWorldCreated, settingsHook }) => {
  const creativeApiHook = useCreativeApiKeys();
  const [state, setState] = useLocalStorage<WorldCreationState>(WORLD_CREATOR_STATE_KEY, {
    description: '',
    isNsfw: true,
    character: {
      name: '',
      gender: 'Nam',
      customGender: '',
    },
  });

  const handleCreateWorld = () => {
    // Here we pass the entire state up to the App component
    onWorldCreated(state);
  };

  return (
    <div className="relative overflow-hidden min-h-screen bg-[#120c18] text-[#e8dff5] p-4 sm:p-6 md:p-8">
       <style>{`
        .theme-sensual-bg {
          background-image: radial-gradient(circle at top right, rgba(127, 59, 155, 0.4), transparent 40%),
                            radial-gradient(circle at bottom left, rgba(224, 37, 133, 0.3), transparent 50%);
        }
        .theme-h1 {
            text-shadow: 0 0 8px rgba(224, 37, 133, 0.8);
        }
        @keyframes fade-in-fast {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in-fast {
          animation: fade-in-fast 0.3s ease-out forwards;
        }
       `}</style>
      <div className="absolute inset-0 theme-sensual-bg"></div>
      <div className="relative max-w-4xl mx-auto">
        <header className="text-center my-8 animate-fade-in-down">
          <h1 className="text-4xl sm:text-5xl font-bold text-white tracking-wider theme-h1">Kiến Tạo Vị Diện</h1>
          <p className="text-lg text-[#a08cb6] mt-2">Nơi những thế giới táo bạo nhất được khai sinh.</p>
        </header>
        
        <main className="space-y-8">
          <WorldInfoForm state={state} setState={setState} settingsHook={settingsHook} creativeApiHook={creativeApiHook} />
          <CharacterInfoForm state={state} setState={setState} settingsHook={settingsHook} />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
             <Button onClick={onBackToMenu} variant="secondary">Quay về Menu</Button>
             <Button onClick={handleCreateWorld}>Tạo Thế Giới</Button>
          </div>
        </main>
      </div>
    </div>
  );
};


export default WorldCreatorScreen;