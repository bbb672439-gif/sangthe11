import React from 'react';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import { SparklesIcon } from '../icons/SparklesIcon';

interface GenreExplanationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onContinue: () => void;
  title: string;
  content: string;
  isLoading: boolean;
}

const GenreExplanationModal: React.FC<GenreExplanationModalProps> = ({
  isOpen,
  onClose,
  onContinue,
  title,
  content,
  isLoading,
}) => {
  const formattedContent = content.split('\n').filter(p => p.trim() !== '').map((paragraph, index) => (
      <p key={index} className="mb-4">{paragraph}</p>
  ));

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Giải Đáp Về Thể Loại: ${title}`}>
      <div className="min-h-[200px] max-h-[50vh] overflow-y-auto custom-scrollbar pr-4 flex flex-col">
        {isLoading && !content ? (
          <div className="flex justify-center items-center h-full flex-grow">
              <div className="flex flex-col items-center gap-4">
                 <SparklesIcon isLoading={true} />
                 <p className="text-[#a08cb6] animate-pulse">AI đang phân tích...</p>
              </div>
          </div>
        ) : (
          <div>
            <div className="text-base sm:text-lg leading-relaxed text-[#e8dff5]">
              {formattedContent}
            </div>
             {isLoading && content && (
                 <div className="flex justify-center items-center mt-4">
                    <div className="flex items-center gap-2">
                        <SparklesIcon isLoading={true} />
                        <p className="text-[#a08cb6] animate-pulse">Đang suy nghĩ thêm...</p>
                    </div>
                </div>
            )}
          </div>
        )}
      </div>
      <div className="flex flex-col-reverse sm:flex-row gap-4 mt-6 pt-6 border-t border-[#e02585]/30">
        <Button onClick={onClose} variant="secondary">
          OK, Đã hiểu
        </Button>
        <Button onClick={onContinue} variant="primary" disabled={isLoading || !content}>
          Giải thích thêm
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
      `}</style>
    </Modal>
  );
};

export default GenreExplanationModal;
