
import React, { useState, useEffect } from 'react';
import { useSettings } from './hooks/useSettings';
import MainMenu from './components/MainMenu';
import GameScreen from './components/screens/GameScreen';
import SettingsModal from './components/SettingsModal';
import WorldCreatorScreen from './components/screens/WorldCreatorScreen';
import { WorldCreationState, GameState } from './types';
import SaveLoadModal from './components/game/SaveLoadModal';
import ConfirmationModal from './components/ui/ConfirmationModal';

type Screen = 'menu' | 'game' | 'world-creator';

const AUTOSAVE_KEY = 'sáng-thế-giả-autosave';
const WORLD_CREATOR_STATE_KEY = 'world-creator-state';

const App: React.FC = () => {
  const settingsHook = useSettings();
  const { isKeyConfigured } = settingsHook;
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isLoadModalOpen, setIsLoadModalOpen] = useState(false);
  const [isNewGameConfirmOpen, setIsNewGameConfirmOpen] = useState(false);
  const [currentScreen, setCurrentScreen] = useState<Screen>('menu');
  const [worldContext, setWorldContext] = useState<WorldCreationState | null>(null);
  const [loadedGameState, setLoadedGameState] = useState<GameState | null>(null);
  const [autosaveExists, setAutosaveExists] = useState(false);

  useEffect(() => {
    if (!isKeyConfigured && !localStorage.getItem('appSettings')) {
      setIsSettingsOpen(true);
    }
    try {
      setAutosaveExists(!!localStorage.getItem(AUTOSAVE_KEY));
    } catch (e) {
      console.error("Could not check for autosave", e);
    }
  }, [isKeyConfigured]);

  const handleStartGame = () => {
    if (!isKeyConfigured) {
      setIsSettingsOpen(true);
      return;
    }
    try {
      const worldCreatorData = localStorage.getItem(WORLD_CREATOR_STATE_KEY);
      if (worldCreatorData && JSON.parse(worldCreatorData).description.trim() !== '') {
        setIsNewGameConfirmOpen(true);
      } else {
        startNewCreationProcess();
      }
    } catch (e) {
      console.error("Could not check for world creator state", e);
      startNewCreationProcess();
    }
  };

  const startNewCreationProcess = () => {
      try {
          localStorage.removeItem(AUTOSAVE_KEY);
          localStorage.removeItem(WORLD_CREATOR_STATE_KEY);
          setAutosaveExists(false);
      } catch (e) {
          console.error("Could not clear states", e);
      }
      setLoadedGameState(null);
      setCurrentScreen('world-creator');
      setIsNewGameConfirmOpen(false);
  };

  const continueOldCreationProcess = () => {
      setLoadedGameState(null);
      setCurrentScreen('world-creator');
      setIsNewGameConfirmOpen(false);
  };
  
  const handleContinueGame = () => {
    try {
      const savedData = localStorage.getItem(AUTOSAVE_KEY);
      if (savedData) {
        const gameStateToLoad = JSON.parse(savedData) as GameState;
        handleLoadGame(gameStateToLoad);
      }
    } catch (e) {
      console.error("Failed to load autosave game", e);
    }
  };

  const handleWorldCreated = (createdWorldState: WorldCreationState) => {
    setWorldContext(createdWorldState);
    setCurrentScreen('game');
    try {
      localStorage.removeItem(WORLD_CREATOR_STATE_KEY);
    } catch(e) {
      console.error("Could not clear world creator state after creation", e);
    }
  };

  const handleBackToMenu = () => {
    setCurrentScreen('menu');
    setWorldContext(null);
    setLoadedGameState(null);
    // Check for autosave again when returning to menu
    setAutosaveExists(!!localStorage.getItem(AUTOSAVE_KEY));
  };

  const handleLoadGame = (gameStateToLoad: GameState) => {
    setWorldContext(gameStateToLoad.worldContext);
    setLoadedGameState(gameStateToLoad);
    setCurrentScreen('game');
    setIsLoadModalOpen(false);
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'world-creator':
        return <WorldCreatorScreen 
                  onBackToMenu={handleBackToMenu} 
                  onWorldCreated={handleWorldCreated}
                  settingsHook={settingsHook}
                />;
      case 'game':
        if (!worldContext) {
          setCurrentScreen('menu'); 
          return null;
        }
        return <GameScreen 
                  onBackToMenu={handleBackToMenu} 
                  settingsHook={settingsHook}
                  worldContext={worldContext}
                  loadedGameState={loadedGameState}
               />;
      case 'menu':
      default:
        return (
          <MainMenu
            onStart={handleStartGame}
            onContinue={handleContinueGame}
            onLoadGame={() => setIsLoadModalOpen(true)}
            onSettings={() => setIsSettingsOpen(true)}
            hasAutosave={autosaveExists}
          />
        );
    }
  };

  return (
    <>
      {renderScreen()}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        settings={settingsHook.settings}
        setApiKeySource={settingsHook.setApiKeySource}
        setCustomApiKeys={settingsHook.setCustomApiKeys}
        isKeyConfigured={isKeyConfigured}
      />
      <SaveLoadModal
        isOpen={isLoadModalOpen}
        onClose={() => setIsLoadModalOpen(false)}
        onLoadGame={handleLoadGame}
        currentGameState={null}
      />
      <ConfirmationModal
          isOpen={isNewGameConfirmOpen}
          onClose={() => setIsNewGameConfirmOpen(false)}
          onConfirm={startNewCreationProcess}
          onCancel={continueOldCreationProcess}
          title="Bắt đầu Game Mới"
          confirmText="Xóa & Bắt đầu mới"
          cancelText="Tiếp tục cái cũ"
      >
          <p>Đã tìm thấy dữ liệu sáng tạo thế giới chưa hoàn thành.</p>
          <p className="mt-2">Bạn có muốn xóa dữ liệu cũ và bắt đầu lại từ đầu không?</p>
      </ConfirmationModal>
    </>
  );
};

export default App;
