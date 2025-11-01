





import React from 'react';
import Button from '../ui/Button';
import { RewriteIcon } from '../icons/RewriteIcon';
import { CompassIcon } from '../icons/CompassIcon';

interface ChoiceBoxProps {
    choices: string[];
    onChoice: (choice: string) => void;
    isLoading: boolean;
    customAction: string;
    onCustomActionChange: (action: string) => void;
    canRewrite: boolean;
    onRequestRewrite: () => void;
    canCorrect: boolean;
    onRequestCorrection: () => void;
}

const stripHighlightTags = (text: string): string => {
    return text.replace(/\[HN\]/g, '').replace(/\[\/HN\]/g, '');
};

const ChoiceBox: React.FC<ChoiceBoxProps> = ({
    choices,
    onChoice,
    isLoading,
    customAction,
    onCustomActionChange,
    canRewrite,
    onRequestRewrite,
    canCorrect,
    onRequestCorrection,
}) => {
    
    const handleCustomAction = () => {
        if (!isLoading && customAction.trim()) {
            onChoice(customAction.trim());
        }
    };

    return (
        <div className="bg-[#150e1c]/90 rounded-2xl p-4 border border-solid border-[#633aab]/70 shadow-[0_0_20px_rgba(99,58,171,0.4)] transition-all duration-300">
            {isLoading && choices.length === 0 ? (
                 <p className="text-center text-lg text-[#a08cb6] animate-pulse">AI đang viết...</p>
            ) : (
                <div>
                    <div className="max-h-52 overflow-y-auto pr-2 choice-scroll">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {choices.map((choice, index) => (
                                <Button
                                    key={index}
                                    onClick={() => onChoice(choice)}
                                    disabled={isLoading}
                                    variant="choice"
                                >
                                    {stripHighlightTags(choice)}
                                </Button>
                            ))}
                        </div>
                    </div>
                    
                    <div className="mt-4 pt-4 border-t border-[#3a2d47]/50">
                        
                        <p className="text-sm text-center text-[#a08cb6] mb-2">Hoặc, tự định nghĩa sự kiện:</p>
                        <div className="flex items-center gap-2">
                           <div className="group relative flex items-center bg-[#120c18] rounded-lg border-2 border-[#3a2d47] transition-all duration-300 focus-within:border-[#e02585] focus-within:shadow-[0_0_12px_rgba(224,37,133,0.5)] flex-grow">
                                <input
                                    id="custom-action"
                                    placeholder="Nhập sự kiện... (VD: 'Một người lạ mặt xuất hiện')"
                                    value={customAction}
                                    onChange={(e) => onCustomActionChange(e.target.value)}
                                    onKeyDown={(e) => { if (e.key === 'Enter') handleCustomAction(); }}
                                    disabled={isLoading}
                                    className="flex-grow bg-transparent border-0 focus:ring-0 py-2.5 px-4 text-base w-full text-white placeholder:text-[#a08cb6]/50"
                                />
                                <Button
                                    onClick={handleCustomAction}
                                    disabled={isLoading || !customAction.trim()}
                                    className="!w-auto flex-shrink-0 !py-1.5 !px-4 !text-sm !rounded-md mr-2"
                                >
                                    Gửi
                                </Button>
                            </div>
                            <button 
                               onClick={onRequestCorrection}
                               disabled={isLoading || !canCorrect}
                               className="p-2.5 rounded-lg border border-solid border-[#3a2d47]/50 bg-[#1d1526] text-[#a08cb6] hover:bg-[#3a2d47] hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex-shrink-0" 
                               title="Chỉnh Lối Tường Thuật (Nhắc nhở AI viết tiếp)">
                               <CompassIcon />
                           </button>
                           <button 
                               onClick={onRequestRewrite}
                               disabled={isLoading || !canRewrite}
                               className="p-2.5 rounded-lg border border-solid border-[#3a2d47]/50 bg-[#1d1526] text-[#a08cb6] hover:bg-[#3a2d47] hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex-shrink-0" 
                               title="Viết Lại Lượt Này">
                               <RewriteIcon />
                           </button>
                       </div>
                    </div>
                </div>
            )}
            <style>{`
                .choice-scroll::-webkit-scrollbar {
                    width: 6px;
                }
                .choice-scroll::-webkit-scrollbar-track {
                    background: rgba(0,0,0,0.1);
                    border-radius: 10px;
                }
                .choice-scroll::-webkit-scrollbar-thumb {
                    background-color: #633aab;
                    border-radius: 10px;
                }
                .choice-scroll::-webkit-scrollbar-thumb:hover {
                    background-color: #e02585;
                }
            `}</style>
        </div>
    );
};

export default ChoiceBox;