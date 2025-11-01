import React, { useState } from 'react';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import ConfirmationModal from '../ui/ConfirmationModal';
import { useSaveGames } from '../../hooks/useSaveGames';
import { GameState, SaveGame } from '../../types';

interface SaveLoadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoadGame: (gameState: GameState) => void;
  currentGameState: GameState | null; // Null if in main menu
}

const TrashIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
    </svg>
);


const SaveLoadModal: React.FC<SaveLoadModalProps> = ({ isOpen, onClose, onLoadGame, currentGameState }) => {
    const { saves, saveNewGame, overwriteSave, deleteSave } = useSaveGames();
    const [newSaveName, setNewSaveName] = useState('');
    const [confirmAction, setConfirmAction] = useState<{ type: 'delete' | 'overwrite'; save: SaveGame } | null>(null);

    const handleSaveNew = () => {
        if (currentGameState) {
            saveNewGame(currentGameState, newSaveName);
            setNewSaveName('');
        }
    };

    const handleOverwrite = (save: SaveGame) => {
        if (currentGameState) {
            overwriteSave(save.id, currentGameState, save.name);
            setConfirmAction(null);
        }
    };
    
    const handleDelete = (saveId: string) => {
        deleteSave(saveId);
        setConfirmAction(null);
    };

    const handleLoad = (save: SaveGame) => {
        onLoadGame(save.gameState);
    };
    
    const formatTimestamp = (isoString: string) => {
        const date = new Date(isoString);
        return date.toLocaleString('vi-VN', {
            day: '2-digit', month: '2-digit', year: 'numeric',
            hour: '2-digit', minute: '2-digit'
        });
    };

    return (
        <>
            <Modal isOpen={isOpen} onClose={onClose} title="Lưu / Tải Game" size="2xl">
                <div className="space-y-6">
                    {currentGameState && (
                        <div className="p-4 bg-black/20 rounded-lg">
                            <h3 className="text-lg font-bold text-white mb-3 font-rajdhani">Lưu Trò Chơi Mới</h3>
                            <div className="flex flex-col sm:flex-row items-center gap-3">
                                <input
                                    type="text"
                                    placeholder={`Lượt ${currentGameState.history.length} - ${currentGameState.worldContext.character.name}`}
                                    value={newSaveName}
                                    onChange={(e) => setNewSaveName(e.target.value)}
                                    className="flex-grow w-full px-4 py-3 bg-[#120c18] border-2 border-[#3a2d47] rounded-lg text-white placeholder:text-[#a08cb6]/50 focus:outline-none focus:ring-2 focus:ring-[#e02585] focus:border-[#e02585] transition-all"
                                />
                                <Button onClick={handleSaveNew} className="w-full sm:w-auto flex-shrink-0">Lưu vào Ô mới</Button>
                            </div>
                        </div>
                    )}
                    
                    <div>
                        <h3 className="text-lg font-bold text-white mb-3 font-rajdhani">Danh Sách Đã Lưu</h3>
                        <div className="max-h-[50vh] overflow-y-auto custom-scrollbar pr-2 space-y-3">
                            {saves.length === 0 ? (
                                <p className="text-center text-[#a08cb6] py-8">Chưa có bản lưu nào.</p>
                            ) : (
                                saves.map(save => (
                                    <div key={save.id} className="bg-[#2a2135]/80 p-4 rounded-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                                        <div className="flex-grow">
                                            <p className="font-bold text-white text-lg">{save.name}</p>
                                            <p className="text-sm text-[#a08cb6]">
                                                {formatTimestamp(save.timestamp)} | Lượt: {save.turnNumber} | NV: {save.characterName}
                                            </p>
                                        </div>
                                        <div className="flex items-center gap-2 flex-shrink-0 w-full sm:w-auto">
                                            <Button onClick={() => handleLoad(save)} variant="secondary" className="!text-sm !py-2 flex-1">Tải</Button>
                                            {currentGameState && (
                                                <Button onClick={() => setConfirmAction({ type: 'overwrite', save })} variant="choice" className="!text-sm !py-2 flex-1">Ghi đè</Button>
                                            )}
                                            <button 
                                                onClick={() => setConfirmAction({ type: 'delete', save })} 
                                                className="p-2 text-[#a08cb6] hover:text-red-500 transition-colors rounded-full"
                                                title="Xóa"
                                            >
                                                <TrashIcon />
                                            </button>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>
                 <div className="pt-6 mt-4 border-t border-[#e02585]/30">
                    <Button onClick={onClose} variant="secondary" className="w-full">
                        Đóng
                    </Button>
                </div>
            </Modal>
            
            {confirmAction && (
                <ConfirmationModal
                    isOpen={!!confirmAction}
                    onClose={() => setConfirmAction(null)}
                    onConfirm={() => {
                        if (confirmAction.type === 'delete') {
                            handleDelete(confirmAction.save.id);
                        } else if (confirmAction.type === 'overwrite') {
                            handleOverwrite(confirmAction.save);
                        }
                    }}
                    title={`Xác nhận ${confirmAction.type === 'delete' ? 'Xóa' : 'Ghi đè'}`}
                    confirmText={confirmAction.type === 'delete' ? 'Xóa' : 'Ghi đè'}
                    confirmVariant="primary"
                >
                    <p>Bạn có chắc chắn muốn {confirmAction.type === 'delete' ? 'xóa vĩnh viễn' : 'ghi đè lên'} bản lưu</p>
                    <p className="font-bold text-white mt-2">"{confirmAction.save.name}"?</p>
                    {confirmAction.type === 'delete' && <p className="mt-2 text-yellow-300">Hành động này không thể hoàn tác.</p>}
                </ConfirmationModal>
            )}
        </>
    );
};

export default SaveLoadModal;