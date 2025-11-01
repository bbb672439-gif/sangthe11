
import React, { useState, useEffect } from 'react';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import { SparklesIcon } from '../icons/SparklesIcon';
import { AnalysisTag } from '../../types';

interface AnalysisResultModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (tags: AnalysisTag[]) => void;
  tags: AnalysisTag[];
  isLoading: boolean;
  error: string | null;
}

const AnalysisResultModal: React.FC<AnalysisResultModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  tags,
  isLoading,
  error,
}) => {
  const [selectedTag, setSelectedTag] = useState<AnalysisTag | null>(null);

  // When the modal is closed or the tags change (e.g., new analysis), reset the selected tag.
  useEffect(() => {
    if (!isOpen) {
      setSelectedTag(null);
    }
  }, [isOpen]);

  useEffect(() => {
    setSelectedTag(null);
  }, [tags]);

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="AI Phân tích Cấu trúc">
      <div className="min-h-[150px] max-h-[60vh] overflow-y-auto custom-scrollbar pr-4 flex flex-col justify-center">
        {isLoading ? (
          <div className="flex flex-col items-center gap-4 text-center">
            <SparklesIcon isLoading={true} />
            <p className="text-[#a08cb6] animate-pulse">Đang phân tích bối cảnh...</p>
          </div>
        ) : error ? (
          <div className="text-red-400 text-center">{error}</div>
        ) : tags.length > 0 ? (
          <div>
            <p className="text-center text-[#a08cb6] mb-4">AI đề xuất các tag mô tả sau đây. <br/> <span className="font-semibold">Nhấn vào một tag để xem giải thích.</span></p>
            <div className="flex flex-wrap justify-center gap-3">
              {tags.map((tagObj, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedTag(tagObj)}
                  className={`px-4 py-2 bg-[#120c18] border-2 rounded-full text-white font-semibold transition-all duration-200
                    ${selectedTag?.tag === tagObj.tag ? 'border-[#e02585] scale-105 shadow-[0_0_10px_rgba(224,37,133,0.5)]' : 'border-[#3a2d47] hover:border-[#a08cb6]'}
                  `}
                >
                  {tagObj.tag}
                </button>
              ))}
            </div>
            {selectedTag && (
              <div className="mt-6 p-4 bg-black/20 rounded-lg border border-[#e02585]/30 animate-fade-in-fast">
                <h4 className="font-bold text-lg text-[#e02585]">{selectedTag.tag}</h4>
                <p className="text-sm text-gray-300 mt-1 italic">{selectedTag.description}</p>
              </div>
            )}
          </div>
        ) : (
            <p className="text-center text-[#a08cb6]">Không tìm thấy đề xuất nào.</p>
        )}
      </div>
      <div className="flex flex-col-reverse sm:flex-row gap-4 mt-6 pt-6 border-t border-[#e02585]/30">
        <Button onClick={onClose} variant="secondary" disabled={isLoading}>
          Đóng
        </Button>
        <Button onClick={() => onConfirm(tags)} variant="primary" disabled={isLoading || !!error || tags.length === 0}>
          Đồng ý & Thêm vào
        </Button>
      </div>
      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background-color: #633aab; border-radius: 10px; }
        @keyframes fade-in-fast {
          from { opacity: 0; transform: translateY(-5px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-fast {
          animation: fade-in-fast 0.3s ease-out forwards;
        }
      `}</style>
    </Modal>
  );
};

export default AnalysisResultModal;
