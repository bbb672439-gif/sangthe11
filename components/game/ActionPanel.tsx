import React from 'react';
import ChoiceBox from './ChoiceBox';
import { ChevronDownIcon } from '../icons/ChevronDownIcon';

interface ActionPanelProps {
    isOpen: boolean;
    setIsOpen: (isOpen: boolean) => void;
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

const ActionPanel: React.FC<ActionPanelProps> = (props) => {
    return (
        <div className={`bg-[#150e1c]/90 rounded-2xl border border-solid border-[#633aab]/70 shadow-[0_0_20px_rgba(99,58,171,0.4)] transition-all duration-300 overflow-hidden ${props.isOpen ? 'p-4' : 'p-0'}`}>
            <button
                onClick={() => props.setIsOpen(!props.isOpen)}
                className={`w-full flex justify-between items-center text-left transition-colors duration-300 ${props.isOpen ? 'pb-4' : 'p-4 hover:bg-white/5'}`}
            >
                <span className="font-rajdhani uppercase tracking-wider font-bold text-lg text-white">
                    {props.isOpen ? 'Bảng Sự Kiện' : 'Hiển thị Bảng Sự Kiện'}
                </span>
                <ChevronDownIcon className={`h-6 w-6 text-[#a08cb6] transition-transform duration-300 ${props.isOpen ? 'rotate-180' : ''}`} />
            </button>
            
            <div className={`transition-all duration-500 ease-in-out ${props.isOpen ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'}`}>
                 <ChoiceBox 
                    choices={props.choices}
                    onChoice={props.onChoice}
                    isLoading={props.isLoading}
                    customAction={props.customAction}
                    onCustomActionChange={props.onCustomActionChange}
                    canRewrite={props.canRewrite}
                    onRequestRewrite={props.onRequestRewrite}
                    canCorrect={props.canCorrect}
                    onRequestCorrection={props.onRequestCorrection}
                />
            </div>
        </div>
    );
};

export default ActionPanel;