
import React from 'react';
import { WorldCreationState } from '../../types';
import FormSection from './FormSection';
import InputField from '../ui/InputField';
import TextareaField from '../ui/TextareaField';
import { useSettings } from '../../hooks/useSettings';

interface CharacterInfoFormProps {
    state: WorldCreationState;
    setState: React.Dispatch<React.SetStateAction<WorldCreationState>>;
    settingsHook: ReturnType<typeof useSettings>;
}

const CharacterInfoForm: React.FC<CharacterInfoFormProps> = ({ state, setState }) => {
    
    const handleCharacterChange = (field: string, value: any) => {
        setState(s => ({ ...s, character: { ...s.character, [field]: value } }));
    };

    return (
        <FormSection title="Thông Tin Nhân Vật" description="Kiến tạo linh hồn sẽ khuấy đảo vị diện này.">
            <InputField
                label="Tên Nhân Vật"
                id="char-name"
                placeholder="Tên gọi của bạn"
                value={state.character.name}
                onChange={e => handleCharacterChange('name', e.target.value)}
            />
            
            <div>
                <label className="block text-sm font-medium text-[#e8dff5] mb-2">Giới tính</label>
                <div className="flex flex-wrap gap-x-6 gap-y-3">
                    {['Nam', 'Nữ', 'Tự định nghĩa'].map(g => (
                        <label key={g} className="flex items-center cursor-pointer">
                            <input
                                type="radio"
                                name="gender"
                                value={g}
                                checked={state.character.gender === g}
                                onChange={() => handleCharacterChange('gender', g)}
                                className="h-4 w-4 text-[#e02585] bg-[#120c18] border-[#3a2d47] focus:ring-[#e02585] focus:ring-offset-[#1d1526]"
                            />
                            <span className="ml-2 text-sm text-[#e8dff5]">{g}</span>
                        </label>
                    ))}
                </div>
                 {state.character.gender === 'Tự định nghĩa' && (
                    <div className="mt-3">
                        <InputField
                            id="custom-gender"
                            placeholder="Nhập giới tính của bạn"
                            value={state.character.customGender}
                            onChange={e => handleCharacterChange('customGender', e.target.value)}
                        />
                    </div>
                )}
            </div>
        </FormSection>
    )
}

export default CharacterInfoForm;