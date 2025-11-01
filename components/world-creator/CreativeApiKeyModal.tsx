import React from 'react';
import Modal from '../ui/Modal';
import Button from '../ui/Button';

interface CreativeApiKeyModalProps {
  isOpen: boolean;
  onClose: () => void;
  apiKeys: string[];
  setApiKeys: (keys: string[]) => void;
}

const TrashIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm4 0a1 1 0 012 0v6a1 1 0 11-2 0V8z" clipRule="evenodd" />
    </svg>
);

const CreativeApiKeyModal: React.FC<CreativeApiKeyModalProps> = ({ isOpen, onClose, apiKeys, setApiKeys }) => {

  const handleAddKey = () => {
    setApiKeys([...apiKeys, '']);
  };

  const handleKeyChange = (index: number, value: string) => {
    const newKeys = [...apiKeys];
    newKeys[index] = value;
    setApiKeys(newKeys);
  };

  const handleRemoveKey = (index: number) => {
    const newKeys = apiKeys.filter((_, i) => i !== index);
    setApiKeys(newKeys);
  };

  const hasConfiguredKeys = apiKeys.some(k => k.trim() !== '');

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Thiết lập API Sáng tạo">
      <div className="space-y-6">
        <div>
          <p className="text-sm text-[#a08cb6] mb-4">
            Cung cấp khóa API Gemini của riêng bạn cho các tính năng viết sáng tạo. Các khóa này sẽ được lưu trữ cục bộ trên trình duyệt của bạn và được luân phiên sử dụng.
          </p>
          <div className="space-y-3 max-h-[40vh] overflow-y-auto custom-scrollbar pr-2">
            {apiKeys.map((key, index) => (
              <div key={index} className="flex items-center gap-2 group">
                <span className="text-[#a08cb6] font-mono text-lg">{index + 1}.</span>
                <input
                  type="password"
                  placeholder="Nhập khóa API của bạn ở đây"
                  value={key}
                  onChange={(e) => handleKeyChange(index, e.target.value)}
                  className="flex-grow px-4 py-3 bg-[#120c18] border-2 border-[#3a2d47] rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#e02585] focus:border-[#e02585] transition-all"
                />
                <button 
                  onClick={() => handleRemoveKey(index)}
                  className="p-2 text-[#a08cb6] hover:text-red-500 hover:bg-red-500/10 rounded-full transition-colors"
                  aria-label={`Xóa khóa ${index + 1}`}
                >
                    <TrashIcon />
                </button>
              </div>
            ))}
             <Button onClick={handleAddKey} variant="primary" className="w-full mt-2">
                + Thêm khóa API
             </Button>
          </div>
        </div>

        <div className="pt-4">
           {!hasConfiguredKeys && (
             <div className="text-yellow-300 text-sm bg-yellow-500/10 border border-yellow-500/30 p-3 rounded-lg mb-4 text-center">
                Chưa có khóa API nào được cấu hình cho tính năng sáng tạo.
             </div>
           )}
           <Button onClick={onClose} variant="secondary" className="w-full">
             Lưu & Đóng
           </Button>
        </div>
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

export default CreativeApiKeyModal;