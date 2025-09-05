
import React, { useEffect } from 'react';
import { StudentProfile, University, Labels } from '../types';

declare const JsBarcode: any;

interface StudentCardProps {
    profile: StudentProfile | null;
    photo: string;
    logo: string;
    university: University | null;
    cardStyle: React.CSSProperties;
    labels: Labels;
    isGeneratingProfile: boolean;
    isGeneratingImage: boolean;
    isGeneratingLogo: boolean;
}

const InfoField: React.FC<{ label: string; value: string; isLoading: boolean; isMono?: boolean }> = ({ label, value, isLoading, isMono = false }) => (
    <div>
        <p className="text-xs text-blue-200 uppercase">{label}</p>
        <p className={`${isMono ? 'font-mono' : ''} font-semibold ${isLoading ? 'text-loader h-4 mt-1' : ''}`}>
            <span>{isLoading ? 'Loading...' : value}</span>
        </p>
    </div>
);

const StudentCard: React.FC<StudentCardProps> = ({ 
    profile, photo, logo, university, cardStyle, labels, isGeneratingProfile, isGeneratingImage, isGeneratingLogo 
}) => {

    useEffect(() => {
        if (profile?.studentId) {
            try {
                JsBarcode("#barcode", profile.studentId, {
                    format: "CODE128",
                    lineColor: "#000",
                    width: 2,
                    height: 40,
                    displayValue: false
                });
            } catch (e) {
                console.error("Barcode generation error:", e);
            }
        }
    }, [profile?.studentId]);

    const signatureName = profile?.name.split(' ').slice(0, 2).join(' ') || 'Student Name';

    return (
        <div id="student-card" className="card-container rounded-2xl overflow-hidden text-white w-full max-w-[550px] aspect-[85.6/54] relative transition-transform duration-300 ease-out shadow-2xl hover:scale-105 hover:rotate-1" style={cardStyle}>
            <div className="flex-grow relative flex flex-col">
                {photo && <img src={photo} className="ghost-image absolute bottom-[15%] right-[15%] w-[45%] h-auto opacity-15 filter grayscale brightness-[3] pointer-events-none" alt="Ghost" />}
                
                {/* Header */}
                <div className="p-4 flex justify-between items-center bg-black bg-opacity-20">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 text-white flex-shrink-0 relative flex items-center justify-center">
                            {isGeneratingLogo && <div className="loader loader-sm"></div>}
                            {!isGeneratingLogo && logo && <img src={logo} className="w-full h-full object-contain" alt="University Logo" crossOrigin="anonymous" />}
                        </div>
                        <div>
                            <h1 className="text-xl font-bold leading-tight">{university?.name || 'University Name'}</h1>
                            <p className="text-xs font-light uppercase tracking-widest text-blue-200">{labels.title}</p>
                        </div>
                    </div>
                    <div className="smart-chip w-12 h-9 bg-gradient-to-br from-yellow-400 via-yellow-500 to-yellow-700 rounded-md relative border border-black/20">
                        <div className="absolute w-full h-px top-1/2 -translate-y-1/2 bg-black/10"></div>
                        <div className="absolute h-full w-px left-[35%] -translate-x-1/2 bg-black/10"></div>
                    </div>
                </div>

                {/* Body */}
                <div className="p-4 flex gap-4 flex-grow">
                    <div className="w-1/3 flex-shrink-0 relative">
                        <div className="w-full aspect-[3/4] rounded-lg overflow-hidden border-2 border-white/20 shadow-lg bg-gray-800 flex items-center justify-center">
                            {isGeneratingImage && <div className="loader"></div>}
                            {!isGeneratingImage && photo && <img src={photo} alt="Student" className="w-full h-full object-cover" crossOrigin="anonymous"/>}
                        </div>
                        <div className="hologram-seal absolute bottom-2 right-2 w-12 h-12"></div>
                    </div>
                    
                    <div className="w-2/3 flex flex-col justify-between z-10">
                        <div>
                            <p className="text-xs text-blue-200 uppercase">{labels.name}</p>
                            <p className={`font-bold text-2xl leading-tight ${isGeneratingProfile ? 'text-loader h-8' : ''}`}>
                                <span>{isGeneratingProfile ? 'Loading...' : profile?.name}</span>
                            </p>
                            <div className="grid grid-cols-2 gap-x-3 gap-y-2 mt-2 text-xs">
                                <InfoField label={labels.id} value={profile?.studentId || ''} isLoading={isGeneratingProfile} isMono />
                                <InfoField label={labels.dob} value={profile?.dob || ''} isLoading={isGeneratingProfile} />
                                <InfoField label={labels.course} value={profile?.course || ''} isLoading={isGeneratingProfile} />
                                <InfoField label={labels.expires} value={profile?.validUntil || ''} isLoading={isGeneratingProfile} />
                                <InfoField label={labels.schedule} value={profile?.schedule || ''} isLoading={isGeneratingProfile} />
                                <InfoField label={labels.room} value={profile?.room || ''} isLoading={isGeneratingProfile} />
                                <div className="col-span-2">
                                  <InfoField label={labels.email} value={profile?.email || ''} isLoading={isGeneratingProfile} />
                                </div>
                            </div>
                        </div>

                        <div className="flex items-end justify-between mt-2">
                            {university?.website && <div className="w-16 h-16 p-1 bg-white rounded-md shadow-inner"><img src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${university.website}`} alt="QR Code" className="w-full h-full" crossOrigin="anonymous" /></div>}
                            <div className="w-2/3 h-12 bg-white/70 rounded flex items-center justify-center p-1">
                                <p className={`signature font-['Dancing_Script'] text-2xl font-bold text-gray-800 mix-blend-multiply ${isGeneratingProfile ? 'text-loader h-8 w-3/4' : ''}`}>
                                    <span>{isGeneratingProfile ? '...' : signatureName}</span>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer Barcode */}
                <div className="bg-white px-4 py-2 flex justify-center items-center mt-auto">
                    <svg id="barcode"></svg>
                </div>
            </div>
             <style>{`
                .card-container { transition: transform 0.3s ease-out, background-image 0.5s ease; }
                .hologram-seal { background: linear-gradient(135deg, #ff00ff, #00ffff, #ffff00, #ff00ff); background-size: 400% 400%; border-radius: 50%; mix-blend-mode: overlay; opacity: 0.6; animation: holographic-shine 4s ease infinite; -webkit-mask-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="black"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z"/></svg>'); mask-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="black"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z"/></svg>'); }
                .card-container:hover .hologram-seal { opacity: 0.9; }
                @keyframes holographic-shine { 0%{background-position:0% 50%} 50%{background-position:100% 50%} 100%{background-position:0% 50%} }
                .loader { border: 4px solid #f3f3f3; border-radius: 50%; border-top: 4px solid #3498db; width: 40px; height: 40px; animation: spin 1s linear infinite; }
                @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
                .loader-sm { width: 24px; height: 24px; border-width: 3px; }
                .text-loader { background-color: rgba(200, 200, 220, 0.2); border-radius: 4px; animation: pulse 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite; }
                .text-loader span { opacity: 0; }
                @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: .5; } }
            `}</style>
        </div>
    );
};

export default StudentCard;
