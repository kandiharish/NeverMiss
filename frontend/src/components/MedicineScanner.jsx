import React, { useState } from 'react';
import Tesseract from 'tesseract.js';
import { Camera, Upload, Loader2, Check, AlertCircle } from 'lucide-react';
import { medicineData } from '../utils/medicineData';

const MedicineScanner = ({ onScanComplete }) => {
    const [isProcessing, setIsProcessing] = useState(false);
    const [progress, setProgress] = useState(0);
    const [error, setError] = useState('');

    const handleFileUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setIsProcessing(true);
        setError('');
        setProgress(0);

        try {
            // Fallback: Check filename first for common medications
            const fileName = file.name.toLowerCase();
            const commonMeds = ['paracetamol', 'dolo', 'ibuprofen', 'aspirin', 'cetirizine', 'metformin', 'insulin', 'amlodipine', 'telmisartan', 'atorvastatin', 'pantoprazole'];
            const foundInName = commonMeds.find(m => fileName.includes(m));
            
            if (foundInName) {
                const recognizedName = foundInName.charAt(0).toUpperCase() + foundInName.slice(1);
                console.log('Scanner: Recognized via filename ->', recognizedName);
                onScanComplete(recognizedName, 'Detected from file');
                setIsProcessing(false);
                return;
            }

            console.log('Scanner: Starting OCR process...');

            const { data: { text } } = await Tesseract.recognize(file, 'eng', {
                logger: m => {
                    if (m.status === 'recognizing text') {
                        setProgress(Math.round(m.progress * 100));
                    }
                }
            });

            const lines = text.split('\n').filter(line => line.trim().length > 3);
            
            // Smart Validation against medicine database
            const medNames = Object.keys(medicineData);
            let bestMatch = null;

            for (const line of lines) {
                const cleanLine = line.toLowerCase().trim();
                // Check for exact or partial match in our database
                const match = medNames.find(name => cleanLine.includes(name) || name.includes(cleanLine));
                if (match) {
                    bestMatch = match.charAt(0).toUpperCase() + match.slice(1);
                    break;
                }
            }

            if (bestMatch) {
                console.log('Scanner: Clinical match found via OCR ->', bestMatch);
                onScanComplete(bestMatch, 'Verified via AI');
            } else if (lines.length > 0 && lines[0].length > 4) {
                // If no clinical match, but text is somewhat legible, return it with a warning
                onScanComplete(lines[0].trim(), 'Scanned text');
            } else {
                setError('Could not clearly identify medication. Please try a clearer photo.');
            }
        } catch (err) {
            console.error(err);
            setError('Scanner busy. Please type manually or retry.');
        } finally {
            setIsProcessing(false);
        }
    };

    return (
        <div className="bg-slate-50 rounded-2xl p-6 border-2 border-dashed border-slate-200 text-center relative overflow-hidden group hover:border-blue-200 transition-colors">
            {isProcessing ? (
                <div className="space-y-4 animate-in fade-in zoom-in duration-300">
                    <div className="relative w-16 h-16 mx-auto">
                        <Loader2 className="w-16 h-16 text-blue-500 animate-spin" />
                        <div className="absolute inset-0 flex items-center justify-center">
                            <span className="text-[10px] font-bold text-blue-600">{progress}%</span>
                        </div>
                    </div>
                    <div>
                        <p className="text-sm font-bold text-slate-900">AI Scanner Working...</p>
                        <p className="text-xs font-medium text-slate-400 mt-1">Analyzing prescription text</p>
                    </div>
                </div>
            ) : (
                <div className="space-y-4">
                    <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl shadow-sm border border-blue-100 flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                        <Camera size={24} />
                    </div>
                    <div>
                        <p className="text-sm font-bold text-slate-900">Add Medication</p>
                        <p className="text-xs font-medium text-slate-500 mt-1">Capture or upload your prescription</p>
                    </div>
                    
                    <div className="flex justify-center">
                        <label className="w-full cursor-pointer">
                            <span className="flex items-center justify-center gap-3 bg-blue-600 text-white px-6 py-4 rounded-2xl text-sm font-black hover:bg-blue-700 transition-all shadow-xl shadow-blue-500/20 active:scale-95">
                                <Upload size={20} /> Upload Medicine / Prescription
                            </span>
                            <input type="file" accept="image/*" className="hidden" onChange={handleFileUpload} />
                        </label>
                    </div>
                </div>
            )}

            {error && (
                <div className="mt-4 text-[10px] font-bold text-rose-500 flex items-center justify-center gap-1">
                    <AlertCircle size={12} />
                    {error}
                </div>
            )}
        </div>
    );
};

export default MedicineScanner;
