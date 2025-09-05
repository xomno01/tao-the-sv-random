
import React, { useState, useEffect, useCallback, useRef } from 'react';
import StudentCard from './components/StudentCard';
import Controls from './components/Controls';
import { StudentProfile, University, CountryCode, Labels } from './types';
import { ALL_UNIVERSITIES, COUNTRIES, FIRST_NAMES, LAST_NAMES, COURSES, SCHEDULES, ROOMS, LABELS, CARD_COLORS, BACKGROUNDS } from './constants';
import * as GeminiService from './services/geminiService';

declare const html2canvas: any;

const App: React.FC = () => {
    const [studentProfile, setStudentProfile] = useState<StudentProfile | null>(null);
    const [studentPhoto, setStudentPhoto] = useState<string>('');
    const [universityLogo, setUniversityLogo] = useState<string>('');
    const [cardStyle, setCardStyle] = useState<React.CSSProperties>({});
    
    const [selectedCountry, setSelectedCountry] = useState<CountryCode>('VN');
    const [activeUniversities, setActiveUniversities] = useState<University[]>([]);
    const [selectedUniversityIndex, setSelectedUniversityIndex] = useState(0);
    const [selectedBackgroundId, setSelectedBackgroundId] = useState<string>('default');

    const [nameInput, setNameInput] = useState('');
    const [error, setError] = useState('');

    const [isGeneratingProfile, setIsGeneratingProfile] = useState(false);
    const [isGeneratingImage, setIsGeneratingImage] = useState(false);
    const [isGeneratingLogo, setIsGeneratingLogo] = useState(false);
    const [isRemovingLogoBg, setIsRemovingLogoBg] = useState(false);
    
    const cardWrapperRef = useRef<HTMLDivElement>(null);
    const isInitialMount = useRef(true);
    const generatedLogosCache = useRef<{[key: string]: string}>({});

    const isLoading = isGeneratingProfile || isGeneratingImage || isGeneratingLogo || isRemovingLogoBg;
    const currentUniversity = activeUniversities[selectedUniversityIndex];

    const getRandomItem = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
    
    const generateEmail = (name: string, studentId: string, domain: string): string => {
        if (!name || !studentId || !domain) return '';
        const normalizedName = name
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/đ/g, 'd').replace(/Đ/g, 'D')
            .toLowerCase();

        const nameParts = normalizedName.trim().split(' ').filter(p => p);
        if (nameParts.length === 0) return '';
        
        const firstName = nameParts[nameParts.length - 1];
        const lastName = nameParts[0];
        const last4Id = studentId.slice(-4);
        return `${firstName}.${lastName}.${last4Id}@${domain}`;
    };

    const generateCard = useCallback(async (isNewCard: boolean = false, triggeredBy: 'user' | 'system' = 'user') => {
        if (isLoading && triggeredBy === 'user') return;

        const university = activeUniversities[selectedUniversityIndex];
        if (!university) return;

        // 1. Update University Info & Logo
        if (!generatedLogosCache.current[university.name]) {
            setIsGeneratingLogo(true);
            try {
                const countryName = COUNTRIES.find(c => c.code === selectedCountry)?.name || 'the world';
                const logo = await GeminiService.generateAILogo(university.name, countryName);
                if (logo) {
                    setUniversityLogo(logo);
                    generatedLogosCache.current[university.name] = logo;
                } else {
                    // Create a fallback SVG logo if generation fails
                    const fallbackSvg = `data:image/svg+xml;base64,${btoa(`<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="5" y="5" width="90" height="90" fill="#4B5563" stroke="#fff" stroke-width="2" rx="10"/><text x="50" y="55" text-anchor="middle" fill="#fff" font-size="24" font-family="Inter, sans-serif" font-weight="bold">${university.shortName}</text></svg>`)}`;
                    setUniversityLogo(fallbackSvg);
                    generatedLogosCache.current[university.name] = fallbackSvg;
                }
            } catch (e) {
                console.error(e);
                setError('Failed to generate university logo.');
            } finally {
                setIsGeneratingLogo(false);
            }
        } else {
            setUniversityLogo(generatedLogosCache.current[university.name]);
        }
        
        // Generate random details for a new card
        const studentId = `${university.shortName.replace(/ /g, '').toUpperCase()}${new Date().getFullYear()}.${Math.floor(100000 + Math.random() * 900000)}`;
        const validUntilDate = new Date();
        validUntilDate.setFullYear(validUntilDate.getFullYear() + 4);
        const validUntil = `${String(validUntilDate.getDate()).padStart(2, '0')}/${String(validUntilDate.getMonth() + 1).padStart(2, '0')}/${validUntilDate.getFullYear()}`;

        if (isNewCard) {
            setCardStyle({ backgroundImage: `${getRandomItem(CARD_COLORS)}, url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI1IiBoZWlnaHQ9IjUiPgo8cmVjdCB3aWR0aD0iNSIgaGVpZHRoPSI1IiBmaWxsPSJ0cmFuc3BhcmVudCI+PC9yZWN0Pgo8cGF0aCBkPSJNMCA1TDQgM1ptMiA1TDYgM1ptLTIgMkwyIDB6TTQgMkw2IDB6IiBzdHJva2Utd2lkdGg9IjEiIHN0cm9rZT0iIzIyNGU5ZSIgb3BhY2l0eT0iMC4xIj48L3BhdGg+Cjwvc3ZnPg==')` });
            
            const imagePromise = (studentPhoto && !isNewCard) ? Promise.resolve(null) : (setIsGeneratingImage(true), GeminiService.generateStudentImage(COUNTRIES.find(c => c.code === selectedCountry)?.name || 'university'));
            const profilePromise = (setIsGeneratingProfile(true), GeminiService.generateAIProfile(university, COUNTRIES.find(c => c.code === selectedCountry)?.name || 'university'));
            
            const [newPhoto, newProfileData] = await Promise.all([imagePromise, profilePromise]);
            
            setIsGeneratingImage(false);
            if (newPhoto) setStudentPhoto(newPhoto);

            setIsGeneratingProfile(false);
            if (newProfileData) {
                const newProfile: StudentProfile = {
                    ...newProfileData,
                    studentId,
                    validUntil,
                    email: generateEmail(newProfileData.name, studentId, university.domain)
                };
                setStudentProfile(newProfile);
                setNameInput(newProfile.name);
            } else { // Fallback to random local data if API fails
                const randomName = `${getRandomItem(FIRST_NAMES[selectedCountry])} ${getRandomItem(LAST_NAMES[selectedCountry])}`;
                 const fallbackProfile: StudentProfile = {
                    name: randomName,
                    dob: '2005-01-21',
                    course: getRandomItem(COURSES),
                    schedule: getRandomItem(SCHEDULES),
                    room: getRandomItem(ROOMS),
                    studentId,
                    validUntil,
                    email: generateEmail(randomName, studentId, university.domain)
                };
                setStudentProfile(fallbackProfile);
                setNameInput(fallbackProfile.name);
            }

        } else { // Update existing card (name change, university change)
            const currentName = nameInput.trim() || studentProfile?.name || `${getRandomItem(FIRST_NAMES[selectedCountry])} ${getRandomItem(LAST_NAMES[selectedCountry])}`;
            if(nameInput.trim() === '') setNameInput(currentName);

            setStudentProfile(prev => ({
                ...prev,
                name: currentName,
                studentId,
                validUntil,
                email: generateEmail(currentName, studentId, university.domain),
                dob: prev?.dob || '2005-01-21',
                course: prev?.course || getRandomItem(COURSES),
                schedule: prev?.schedule || getRandomItem(SCHEDULES),
                room: prev?.room || getRandomItem(ROOMS),
            }));

            if (!studentPhoto) {
                setIsGeneratingImage(true);
                const photo = await GeminiService.generateStudentImage(COUNTRIES.find(c => c.code === selectedCountry)?.name || 'university');
                if(photo) setStudentPhoto(photo);
                setIsGeneratingImage(false);
            }
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [activeUniversities, selectedUniversityIndex, selectedCountry, nameInput, isLoading, studentPhoto]);

    // Filter universities when country changes
    useEffect(() => {
        const filtered = ALL_UNIVERSITIES.filter(u => u.country === selectedCountry);
        setActiveUniversities(filtered);
        setSelectedUniversityIndex(0);
    }, [selectedCountry]);

    // Re-generate card when university list is updated
    useEffect(() => {
        if (isInitialMount.current) {
            isInitialMount.current = false;
            generateCard(true, 'system');
        } else {
            generateCard(true, 'system');
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [activeUniversities]);

    const handleCountryChange = (countryCode: CountryCode) => {
        setSelectedCountry(countryCode);
        // The useEffect above will trigger the card generation
    };

    const handleUniversityChange = (index: number) => {
        setSelectedUniversityIndex(index);
        generateCard(false);
    };
    
    const handleNameChange = (name: string) => {
        setNameInput(name);
        if (currentUniversity) {
            setStudentProfile(prev => prev ? {
                ...prev,
                name: name,
                email: generateEmail(name, prev.studentId, currentUniversity.domain)
            } : null);
        }
    };
    
    const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => setStudentPhoto(e.target?.result as string);
            reader.readAsDataURL(file);
        }
    };
    
    const handleLogoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = async (e) => {
                setIsRemovingLogoBg(true);
                const newLogo = await GeminiService.removeLogoBackground(e.target?.result as string);
                if (newLogo) {
                    setUniversityLogo(newLogo);
                    if (currentUniversity) {
                        generatedLogosCache.current[currentUniversity.name] = newLogo;
                    }
                }
                setIsRemovingLogoBg(false);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleDownload = async () => {
        if (!cardWrapperRef.current) return;
        setError('');
        try {
            const canvas = await html2canvas(cardWrapperRef.current, {
                useCORS: true,
                scale: 2,
                logging: false,
                backgroundColor: null,
            });
            const link = document.createElement('a');
            link.href = canvas.toDataURL('image/png');
            link.download = 'student-id-card.png';
            link.click();
        } catch (error) {
            console.error("Download error:", error);
            setError("Download failed. This can happen if images are blocked by the browser. Try uploading your own images and downloading again.");
        }
    };

    const handleBackgroundChange = (id: string) => {
        setSelectedBackgroundId(id);
    };

    const currentLabels: Labels = LABELS[selectedCountry === 'VN' ? 'VN' : 'EN'];
    const selectedBackgroundStyle = BACKGROUNDS.find(b => b.id === selectedBackgroundId)?.style || {};

    return (
        <div className="flex flex-col items-center justify-center min-h-screen w-full transition-colors duration-500" style={selectedBackgroundStyle}>
            <div 
                ref={cardWrapperRef} 
                className="p-8 rounded-lg"
            >
                <StudentCard
                    profile={studentProfile}
                    photo={studentPhoto}
                    logo={universityLogo}
                    university={currentUniversity}
                    cardStyle={cardStyle}
                    labels={currentLabels}
                    isGeneratingProfile={isGeneratingProfile}
                    isGeneratingImage={isGeneratingImage}
                    isGeneratingLogo={isGeneratingLogo || isRemovingLogoBg}
                />
            </div>
            <Controls
                countries={COUNTRIES}
                activeUniversities={activeUniversities}
                selectedCountry={selectedCountry}
                selectedUniversityIndex={selectedUniversityIndex}
                name={nameInput}
                email={studentProfile?.email || ''}
                isLoading={isLoading}
                onCountryChange={handleCountryChange}
                onUniversityChange={handleUniversityChange}
                onNameChange={handleNameChange}
                onGenerate={() => generateCard(true)}
                onImageUpload={handleImageUpload}
                onLogoUpload={handleLogoUpload}
                onDownload={handleDownload}
                backgrounds={BACKGROUNDS}
                selectedBackground={selectedBackgroundId}
                onBackgroundChange={handleBackgroundChange}
            />
            {error && <div className="text-red-400 text-center mt-4 font-semibold">{error}</div>}
        </div>
    );
};

export default App;
