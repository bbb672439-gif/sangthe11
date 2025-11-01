import React from 'react';

interface FormSectionProps {
    title: string;
    description: string;
    children: React.ReactNode;
}

const FormSection: React.FC<FormSectionProps> = ({ title, description, children }) => {
    return (
        <section className="bg-gradient-to-br from-fuchsia-800/40 to-indigo-900/60 backdrop-blur-lg border-2 border-[#e02585] shadow-[0_0_40px_rgba(224,37,133,0.5),inset_0_0_20px_rgba(224,37,133,0.3)] p-6 rounded-2xl animate-fade-in-up">
            <h2 className="text-2xl font-bold text-white mb-1">{title}</h2>
            <p className="text-[#a08cb6] mb-6">{description}</p>
            <div className="space-y-5">
                {children}
            </div>
        </section>
    )
}

export default FormSection;