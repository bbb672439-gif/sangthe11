import React from 'react';
import Modal from '../ui/Modal';
import ToggleSwitch from '../ui/ToggleSwitch';
import Button from '../ui/Button';
import { NpcTalkativeness, DescriptionFrequency, ProtagonistPresence } from '../../types';

interface GameSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  autoHideActionPanel: boolean;
  setAutoHideActionPanel: (enabled: boolean) => void;
  wordCountTarget: number;
  onWordCountChange: (count: number) => void;
  isWordCountEnabled: boolean;
  setIsWordCountEnabled: (enabled: boolean) => void;
  protagonistPresence: ProtagonistPresence;
  onProtagonistPresenceChange: (presence: ProtagonistPresence) => void;
  isProtagonistPresenceEnabled: boolean;
  setIsProtagonistPresenceEnabled: (enabled: boolean) => void;
  npcTalkativeness: NpcTalkativeness;
  onNpcTalkativenessChange: (talkativeness: NpcTalkativeness) => void;
  isNpcTalkativenessEnabled: boolean;
  setIsNpcTalkativenessEnabled: (enabled: boolean) => void;
  onOpenAdditionalDescriptionModal: () => void;
  descriptionFrequency: DescriptionFrequency;
  onDescriptionFrequencyChange: (frequency: DescriptionFrequency) => void;
  isAdditionalDescriptionEnabled: boolean;
  setIsAdditionalDescriptionEnabled: (enabled: boolean) => void;
}

const talkativenessOptions: { level: NpcTalkativeness; label: string; description: string }[] = [
    { level: 'RESERVED', label: 'Ít nói', description: 'NPC sẽ rất kiệm lời, chỉ nói khi thực sự cần thiết.' },
    { level: 'NORMAL', label: 'Bình thường', description: 'AI sẽ tự quyết định tần suất nói chuyện của NPC một cách tự nhiên.' },
    { level: 'CHATTY', label: 'Nói nhiều', description: 'NPC sẽ hoạt ngôn hơn, thường xuyên bày tỏ suy nghĩ của mình.' },
    { level: 'VERBOSE', label: 'Ba hoa', description: 'NPC sẽ cực kỳ nói nhiều, lời thoại dài và đôi khi lan man.' },
];

const descriptionFrequencyOptions: { level: DescriptionFrequency; label: string; description: string }[] = [
    { level: 'SUBTLE', label: 'Tinh Tế', description: 'Nội dung mô tả thêm sẽ xuất hiện thưa thớt, tinh tế.' },
    { level: 'NORMAL', label: 'Bình Thường', description: 'AI sẽ cân bằng giữa mô tả thêm và cốt truyện chính.' },
    { level: 'PROMINENT', label: 'Nổi Bật', description: 'AI sẽ thường xuyên nhấn mạnh vào nội dung mô tả thêm.' },
];

const protagonistPresenceOptions: { level: ProtagonistPresence; label: string; description: string }[] = [
    { level: 'PERSPECTIVE_SHIFT', label: 'Chuyển đổi Phối cảnh', description: 'AI sẽ tường thuật sự kiện từ góc nhìn của một nhân vật, sinh vật hoặc sự vật có liên quan mật thiết đến sự kiện đó, thay vì từ góc nhìn của nhân vật chính.' },
    { level: 'NORMAL', label: 'Mặc định', description: 'AI sẽ cân bằng việc mô tả nhân vật chính và thế giới xung quanh một cách tự nhiên.' },
    { level: 'SUBTLE', label: 'Ít', description: 'AI sẽ hạn chế mô tả nhân vật chính, chỉ đề cập khi cần thiết.' },
    { level: 'NONE', label: 'Không mô tả', description: 'AI sẽ không mô tả trực tiếp nhân vật chính (hành động, suy nghĩ, lời nói). Sự hiện diện của họ sẽ được thể hiện gián tiếp qua phản ứng của các nhân vật khác và thế giới xung quanh.' },
];


const WORD_COUNT_OPTIONS = [100, 300, 500, 1000, 1500, 2000, 2500, 3000, 3500, 4000];

const GameSettingsModal: React.FC<GameSettingsModalProps> = ({ 
  isOpen, 
  onClose, 
  autoHideActionPanel, 
  setAutoHideActionPanel,
  wordCountTarget,
  onWordCountChange,
  isWordCountEnabled,
  setIsWordCountEnabled,
  protagonistPresence,
  onProtagonistPresenceChange,
  isProtagonistPresenceEnabled,
  setIsProtagonistPresenceEnabled,
  npcTalkativeness,
  onNpcTalkativenessChange,
  isNpcTalkativenessEnabled,
  setIsNpcTalkativenessEnabled,
  onOpenAdditionalDescriptionModal,
  descriptionFrequency,
  onDescriptionFrequencyChange,
  isAdditionalDescriptionEnabled,
  setIsAdditionalDescriptionEnabled,
}) => {
  
  const currentTalkativenessDescription = talkativenessOptions.find(opt => opt.level === npcTalkativeness)?.description;
  const currentDescriptionFrequencyDescription = descriptionFrequencyOptions.find(opt => opt.level === descriptionFrequency)?.description;
  const currentProtagonistPresenceDescription = protagonistPresenceOptions.find(opt => opt.level === protagonistPresence)?.description;


  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Cài Đặt Trong Game" size="lg">
      <div className="space-y-8 max-h-[70vh] overflow-y-auto custom-scrollbar pr-3">
        
        <div>
            <h3 className="text-xl font-rajdhani uppercase tracking-wider font-bold text-white mb-4">Kiểm Soát Tường Thuật AI</h3>
            <div className="p-4 bg-[#2a2135] rounded-lg space-y-5">
                <div>
                    <div className="flex items-center justify-between mb-2">
                        <label htmlFor="word-count-target" className="block text-sm font-medium text-[#e8dff5]">Độ dài Nội dung</label>
                        <ToggleSwitch id="word-count-toggle" enabled={isWordCountEnabled} setEnabled={setIsWordCountEnabled} />
                    </div>
                    <div className={`${!isWordCountEnabled ? 'opacity-50' : ''}`}>
                         <label htmlFor="word-count-target" className="block text-xs font-medium text-[#a08cb6] mb-1">Số từ mục tiêu</label>
                        <select
                            id="word-count-target"
                            value={wordCountTarget}
                            onChange={e => onWordCountChange(Number(e.target.value))}
                            disabled={!isWordCountEnabled}
                            className="w-full px-4 py-3 bg-[#120c18] border-2 border-[#3a2d47] rounded-lg text-white placeholder:text-[#a08cb6]/50 focus:outline-none focus:ring-2 focus:ring-[#e02585] focus:border-[#e02585] transition-all disabled:cursor-not-allowed"
                        >
                        {WORD_COUNT_OPTIONS.map(count => (
                            <option key={count} value={count}>{count} từ</option>
                        ))}
                        </select>
                        <p className="text-xs text-[#a08cb6] mt-2">AI sẽ cố gắng viết nội dung có độ dài gần với mức bạn chọn.</p>
                    </div>
                </div>
                 <div>
                    <div className="flex items-center justify-between mb-2">
                        <label className="block text-sm font-medium text-[#e8dff5]">Tần suất Mô tả Nhân vật chính</label>
                         <ToggleSwitch id="protagonist-presence-toggle" enabled={isProtagonistPresenceEnabled} setEnabled={setIsProtagonistPresenceEnabled} />
                    </div>
                     <div className={`${!isProtagonistPresenceEnabled ? 'opacity-50 pointer-events-none' : ''}`}>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-black/20 p-1 rounded-lg">
                            {protagonistPresenceOptions.map(({ level, label }) => {
                                const isActive = protagonistPresence === level;
                                return (
                                    <button
                                        key={level}
                                        onClick={() => onProtagonistPresenceChange(level)}
                                        disabled={!isProtagonistPresenceEnabled}
                                        className={`px-2 py-1.5 text-xs font-bold rounded-md transition-all duration-300 transform ${
                                            isActive ? 'bg-[#e02585]/90 text-white scale-105 shadow-lg' : 'bg-gray-700/50 text-gray-300 hover:bg-gray-600/50'
                                        }`}
                                    >
                                        {label}
                                    </button>
                                );
                            })}
                        </div>
                        {currentProtagonistPresenceDescription && (
                            <p className="text-xs text-center text-[#a08cb6] mt-2 italic">{currentProtagonistPresenceDescription}</p>
                        )}
                    </div>
                </div>
                <div className="pt-4 mt-4 border-t border-[#3a2d47]/50">
                    <div className="flex items-center justify-between mb-2">
                        <label className="block text-sm font-medium text-[#e8dff5]">Yêu cầu Mô tả Thêm</label>
                        <ToggleSwitch id="additional-description-toggle" enabled={isAdditionalDescriptionEnabled} setEnabled={setIsAdditionalDescriptionEnabled} />
                    </div>
                    <div className={`${!isAdditionalDescriptionEnabled ? 'opacity-50' : ''}`}>
                        <p className="text-sm text-[#a08cb6] mb-2">Yêu cầu AI tập trung mô tả thêm về một yếu tố cụ thể trong các lượt chơi tiếp theo (VD: quần áo, thời tiết, mùi hương...).</p>
                        <Button onClick={onOpenAdditionalDescriptionModal} variant="guide" className="w-full" disabled={!isAdditionalDescriptionEnabled}>
                            Chỉnh sửa Yêu cầu Mô tả Thêm
                        </Button>
                        <div className="mt-4">
                            <label className="block text-sm font-medium text-[#e8dff5] mb-2">Tần suất Mô tả Thêm</label>
                            <div className={`grid grid-cols-3 gap-2 bg-black/20 p-1 rounded-lg ${!isAdditionalDescriptionEnabled ? 'pointer-events-none' : ''}`}>
                                {descriptionFrequencyOptions.map(({ level, label }) => {
                                    const isActive = descriptionFrequency === level;
                                    return (
                                        <button
                                            key={level}
                                            onClick={() => onDescriptionFrequencyChange(level)}
                                            disabled={!isAdditionalDescriptionEnabled}
                                            className={`px-2 py-1.5 text-xs font-bold rounded-md transition-all duration-300 transform ${
                                                isActive ? 'bg-[#25e0a5]/90 text-black scale-105 shadow-lg' : 'bg-gray-700/50 text-gray-300 hover:bg-gray-600/50'
                                            }`}
                                        >
                                            {label}
                                        </button>
                                    );
                                })}
                            </div>
                            {currentDescriptionFrequencyDescription && (
                                <p className="text-xs text-center text-[#a08cb6] mt-2 italic">{currentDescriptionFrequencyDescription}</p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
        
        <div>
            <h3 className="text-xl font-rajdhani uppercase tracking-wider font-bold text-white mb-4">Hành Vi NPC</h3>
            <div className="p-4 bg-[#2a2135] rounded-lg space-y-3">
                 <div>
                    <div className="flex items-center justify-between mb-2">
                        <label className="block text-sm font-medium text-[#e8dff5]">Tần suất nói chuyện của NPC</label>
                        <ToggleSwitch id="npc-talkativeness-toggle" enabled={isNpcTalkativenessEnabled} setEnabled={setIsNpcTalkativenessEnabled} />
                    </div>
                    <div className={`${!isNpcTalkativenessEnabled ? 'opacity-50 pointer-events-none' : ''}`}>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-black/20 p-1 rounded-lg">
                            {talkativenessOptions.map(({ level, label }) => {
                                const isActive = npcTalkativeness === level;
                                return (
                                    <button
                                        key={level}
                                        onClick={() => onNpcTalkativenessChange(level)}
                                        disabled={!isNpcTalkativenessEnabled}
                                        className={`px-2 py-1.5 text-xs font-bold rounded-md transition-all duration-300 transform ${
                                            isActive ? 'bg-[#e02585]/90 text-white scale-105 shadow-lg' : 'bg-gray-700/50 text-gray-300 hover:bg-gray-600/50'
                                        }`}
                                    >
                                        {label}
                                    </button>
                                );
                            })}
                        </div>
                        {currentTalkativenessDescription && (
                            <p className="text-xs text-center text-[#a08cb6] mt-2 italic">{currentTalkativenessDescription}</p>
                        )}
                    </div>
                </div>
            </div>
        </div>

        <div>
            <h3 className="text-xl font-rajdhani uppercase tracking-wider font-bold text-white mb-4">Giao Diện</h3>
            <div className="p-4 bg-[#2a2135] rounded-lg space-y-5">
                <ToggleSwitch
                    id="auto-hide-panel-toggle"
                    label="Tự động ẩn Bảng Sự kiện"
                    description="Tự động thu gọn bảng lựa chọn sau khi bạn chọn một sự kiện."
                    enabled={autoHideActionPanel}
                    setEnabled={setAutoHideActionPanel}
                />
            </div>
        </div>

      </div>
      <div className="pt-6 mt-4 border-t border-[#e02585]/30">
           <Button onClick={onClose} variant="secondary" className="w-full">
             Đóng
           </Button>
        </div>
       <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background-color: #633aab;
          border-radius: 10px;
        }
        @keyframes fade-in-fast {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in-fast {
          animation: fade-in-fast 0.3s ease-out forwards;
        }
      `}</style>
    </Modal>
  );
};

export default GameSettingsModal;