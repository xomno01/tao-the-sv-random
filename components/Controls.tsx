
import React from 'react';
import { Country, University, CountryCode, Background } from '../types';

interface ControlsProps {
    countries: Country[];
    activeUniversities: University[];
    selectedCountry: CountryCode;
    selectedUniversityIndex: number;
    name: string;
    email: string;
    isLoading: boolean;
    onCountryChange: (countryCode: CountryCode) => void;
    onUniversityChange: (index: number) => void;
    onNameChange: (name: string) => void;
    onGenerate: () => void;
    onImageUpload: (event: React.ChangeEvent<HTMLInputElement>) => void;
    onLogoUpload: (event: React.ChangeEvent<HTMLInputElement>) => void;
    onDownload: () => void;
    backgrounds: Background[];
    selectedBackground: string;
    onBackgroundChange: (id: string) => void;
}

const IconButton: React.FC<{ id?: string, htmlFor?: string, onClick?: () => void, disabled?: boolean, children: React.ReactNode, bgColor: string, hoverColor: string, ringColor: string, isLink?: boolean, href?: string, target?: string, rel?: string }> = 
({ id, htmlFor, onClick, disabled, children, bgColor, hoverColor, ringColor, isLink=false, href, target, rel }) => {
    const commonClasses = `flex items-center gap-2 px-5 py-2.5 font-semibold rounded-lg shadow-lg focus:outline-none focus:ring-2 focus:ring-opacity-75 transition duration-300 ease-in-out transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed`;
    const colorClasses = `${bgColor} ${hoverColor} ${ringColor}`;
    
    if (isLink) {
        return <a href={href} target={target} rel={rel} className={`${commonClasses} ${colorClasses} text-white`}>{children}</a>
    }

    const Tag = htmlFor ? 'label' : 'button';
    
    return (
        <Tag id={id} htmlFor={htmlFor} onClick={onClick} className={`${commonClasses} ${colorClasses} ${htmlFor ? 'cursor-pointer' : ''} text-white`} style={{ pointerEvents: disabled ? 'none' : 'auto' }}>
            {children}
        </Tag>
    );
};

const Controls: React.FC<ControlsProps> = ({
    countries, activeUniversities, selectedCountry, selectedUniversityIndex, name, email, isLoading,
    onCountryChange, onUniversityChange, onNameChange, onGenerate, onImageUpload, onLogoUpload, onDownload,
    backgrounds, selectedBackground, onBackgroundChange
}) => {
    return (
        <div className="w-full max-w-xl px-4 mt-8">
            <div className="mb-6">
                <p className="text-gray-300 text-sm font-bold mb-3 text-center">Select a country to generate a card:</p>
                <div className="flex flex-wrap justify-center gap-3">
                    {countries.map(country => (
                        <button 
                            key={country.code} 
                            onClick={() => onCountryChange(country.code)}
                            className={`country-btn px-4 py-2 font-semibold rounded-lg shadow-md hover:bg-cyan-700 transition duration-200 ease-in-out ${selectedCountry === country.code ? 'bg-cyan-500 transform -translate-y-0.5 shadow-lg' : 'bg-cyan-600' } text-white`}
                        >
                            {country.name}
                        </button>
                    ))}
                </div>
            </div>

            <div className="w-full max-w-md mx-auto mb-4">
                <label htmlFor="university-select" className="block text-gray-300 text-sm font-bold mb-2">Select a university:</label>
                <select 
                    id="university-select"
                    value={selectedUniversityIndex}
                    onChange={(e) => onUniversityChange(Number(e.target.value))}
                    disabled={isLoading}
                    className="bg-gray-700 border border-gray-600 text-white shadow appearance-none rounded-lg w-full py-3 px-4 leading-tight focus:outline-none focus:ring-2 focus:ring-cyan-400"
                >
                    {activeUniversities.map((uni, index) => (
                        <option key={`${uni.shortName}-${index}`} value={index}>{uni.name}</option>
                    ))}
                </select>
            </div>
            
            <div className="w-full max-w-md mx-auto mb-4">
                <label htmlFor="name-input" className="block text-gray-300 text-sm font-bold mb-2">Student Name (or click "✨ Generate AI Card"):</label>
                <input 
                    type="text" 
                    id="name-input" 
                    placeholder="e.g. An Nguyen"
                    value={name}
                    onChange={(e) => onNameChange(e.target.value)}
                    disabled={isLoading}
                    className="bg-gray-700 border border-gray-600 text-white shadow appearance-none rounded-lg w-full py-3 px-4 leading-tight focus:outline-none focus:ring-2 focus:ring-cyan-400"
                />
            </div>

            <div className="w-full max-w-md mx-auto mb-6">
                <label htmlFor="email-display" className="block text-gray-300 text-sm font-bold mb-2">Generated Email:</label>
                 <div id="email-display" className="bg-gray-800 border border-gray-600 text-gray-400 shadow rounded-lg w-full py-3 px-4 leading-tight min-h-[50px]">
                    {email}
                 </div>
            </div>

            <div className="mb-6">
                <p className="text-gray-300 text-sm font-bold mb-3 text-center">Select a background:</p>
                <div className="flex flex-wrap justify-center gap-3">
                    {backgrounds.map(bg => (
                        <button 
                            key={bg.id} 
                            onClick={() => onBackgroundChange(bg.id)}
                            title={bg.name}
                            className={`w-12 h-8 rounded-lg shadow-md transition duration-200 ease-in-out border-2 ${selectedBackground === bg.id ? 'border-cyan-400 scale-110' : 'border-transparent'}`}
                            style={bg.style}
                        >
                        </button>
                    ))}
                </div>
            </div>

            <div className="flex flex-wrap justify-center gap-4 mb-6">
                <IconButton onClick={onGenerate} disabled={isLoading} bgColor="bg-cyan-500" hoverColor="hover:bg-cyan-600" ringColor="focus:ring-cyan-400">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><path d="M12 3c.3 0 .5.1.8.4l.2.2c.4.4.5.9.2 1.4l-.2.2c-.3.6-1 .9-1.6.8l-.3-.1c-.4-.1-.8-.4-1-1C10 3.8 10.8 3 12 3zm7 5c.3 0 .5.1.8.4l.2.2c.4.4.5.9.2 1.4l-.2.2c-.3.6-1 .9-1.6.8l-.3-.1c-.4-.1-.8-.4-1-1c-.2-.7.5-1.5 1.5-1.5zm-14 0c.3 0 .5.1.8.4l.2.2c.4.4.5.9.2 1.4l-.2.2c-.3.6-1 .9-1.6.8l-.3-.1c-.4-.1-.8-.4-1-1C3 8.8 3.8 8 5 8zm7 13c-.3 0-.5-.1-.8-.4l-.2-.2c-.4-.4-.5-.9-.2-1.4l.2-.2c.3-.6 1-.9 1.6-.8l.3.1c.4.1.8.4 1 1c.3.7-.4 1.5-1.5 1.5z"/><path d="M22 11.5c0 .8-.5 1.4-1.2 1.5h-.3c-.7 0-1.3-.5-1.5-1.2v-.3c0-.7.5-1.3 1.2-1.5h.3c.8 0 1.5.7 1.5 1.5zM2 11.5c0 .8.5 1.4 1.2 1.5h.3c.7 0 1.3-.5 1.5-1.2v-.3c0-.7-.5-1.3-1.2-1.5h-.3C2.5 10 2 10.7 2 11.5z"/></svg>
                    ✨ Generate AI Card
                </IconButton>
                <IconButton htmlFor="image-upload" disabled={isLoading} bgColor="bg-green-500" hoverColor="hover:bg-green-600" ringColor="focus:ring-green-400">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM6.293 6.707a1 1 0 010-1.414l3-3a1 1 0 011.414 0l3 3a1 1 0 01-1.414 1.414L11 5.414V13a1 1 0 11-2 0V5.414L7.707 6.707a1 1 0 01-1.414 0z" clipRule="evenodd" /></svg>
                    Upload Photo
                </IconButton>
                <input type="file" id="image-upload" accept="image/*" className="hidden" onChange={onImageUpload} disabled={isLoading} />
                <IconButton htmlFor="logo-upload" disabled={isLoading} bgColor="bg-indigo-500" hoverColor="hover:bg-indigo-600" ringColor="focus:ring-indigo-400">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" /></svg>
                    Upload Logo
                </IconButton>
                <input type="file" id="logo-upload" accept="image/*" className="hidden" onChange={onLogoUpload} disabled={isLoading} />
                <IconButton onClick={onDownload} disabled={isLoading} bgColor="bg-amber-500" hoverColor="hover:bg-amber-600" ringColor="focus:ring-amber-400">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" /></svg>
                    Download Card
                </IconButton>
                <IconButton isLink={true} href="https://one.google.com/ai-student?g1_landing_page=75" target="_blank" rel="noopener noreferrer" bgColor="bg-red-600" hoverColor="hover:bg-red-700" ringColor="focus:ring-red-500">
                    Bem Gu Gồ SV
                </IconButton>
            </div>
        </div>
    );
};

export default Controls;
