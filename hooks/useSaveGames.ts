import { useState, useEffect, useCallback } from 'react';
import { GameState, SaveGame } from '../types';

const SAVE_KEY = 'sáng-thế-giả-saves';

export function useSaveGames() {
    const [saves, setSaves] = useState<SaveGame[]>([]);

    useEffect(() => {
        try {
            const savedData = localStorage.getItem(SAVE_KEY);
            if (savedData) {
                setSaves(JSON.parse(savedData));
            }
        } catch (e) {
            console.error("Failed to load save games from localStorage", e);
        }
    }, []);

    const updateAndSortSaves = (newSaves: SaveGame[]) => {
        const sortedSaves = newSaves.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
        setSaves(sortedSaves);
        localStorage.setItem(SAVE_KEY, JSON.stringify(sortedSaves));
    };

    const saveNewGame = useCallback((gameState: GameState, name: string) => {
        const now = new Date();
        const newSave: SaveGame = {
            id: now.toISOString(),
            name: name.trim() || `Lưu Tự Động - ${now.toLocaleString('vi-VN')}`,
            timestamp: now.toISOString(),
            turnNumber: gameState.history.length,
            characterName: gameState.worldContext.character.name,
            gameState: gameState
        };
        updateAndSortSaves([...saves, newSave]);
    }, [saves]);

    const overwriteSave = useCallback((saveId: string, gameState: GameState, name: string) => {
        const now = new Date();
        const existingSave = saves.find(s => s.id === saveId);
        if (!existingSave) return;

        const updatedSave: SaveGame = {
            ...existingSave,
            name: name.trim() || existingSave.name,
            timestamp: now.toISOString(),
            turnNumber: gameState.history.length,
            characterName: gameState.worldContext.character.name,
            gameState: gameState
        };
        const newSaves = saves.map(s => s.id === saveId ? updatedSave : s);
        updateAndSortSaves(newSaves);
    }, [saves]);

    const deleteSave = useCallback((saveId: string) => {
        const newSaves = saves.filter(s => s.id !== saveId);
        updateAndSortSaves(newSaves);
    }, [saves]);

    return { saves, saveNewGame, overwriteSave, deleteSave };
}