import React, { useState, useEffect } from 'react';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import TextareaField from '../ui/TextareaField';

interface AdditionalDescriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentPrompt: string;
  onSave: (newPrompt: string) => void;
}

const AdditionalDescriptionModal: React.FC<AdditionalDescriptionModalProps> = ({
  isOpen,
  onClose,
  currentPrompt,
  onSave,
}) => {
  const [prompt, setPrompt] = useState('');

  useEffect(() => {
    if (isOpen) {
      setPrompt(currentPrompt);
    }
  }, [isOpen, currentPrompt]);

  const handleSave = () => {
    onSave(prompt);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Yêu cầu Mô tả Thêm cho AI">
      <div className="space-y-4">
        <p className="text-[#a08cb6]">
          Nhập các chi tiết bạn muốn AI tập trung mô tả trong các lượt chơi tiếp theo. Nếu để trống, AI sẽ tường thuật bình thường.
        </p>
        <TextareaField
          label="Nội dung cần AI miêu tả thêm"
          id="additional-description-prompt"
          placeholder="Ví dụ: 'Hãy miêu tả chi tiết về trang phục của các nhân vật', 'Tập trung vào cảm xúc và nội tâm của nhân vật chính', 'Miêu tả thêm về thời tiết và không khí xung quanh'..."
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          rows={6}
        />
      </div>
      <div className="flex flex-col-reverse sm:flex-row gap-4 mt-6 pt-6 border-t border-[#e02585]/30">
        <Button onClick={onClose} variant="secondary">
          Hủy
        </Button>
        <Button onClick={handleSave} variant="primary">
          Lưu Yêu cầu
        </Button>
      </div>
    </Modal>
  );
};

export default AdditionalDescriptionModal;
