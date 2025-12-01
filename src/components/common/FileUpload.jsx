import React, { useState } from 'react';
import { Upload, X, Loader2, CheckCircle2 } from 'lucide-react';

const FileUpload = ({ 
    label, 
    icon: Icon = Upload, 
    onUploadComplete, 
    initialPreview = '',
    accept = "image/*",
    required = false,
    className = ""
}) => {
    const [uploading, setUploading] = useState(false);
    const [progress, setProgress] = useState(0);
    const [preview, setPreview] = useState(initialPreview);
    const [status, setStatus] = useState(''); // 'uploading', 'complete'

    const handleFileChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        // Check if file is too large (10MB limit)
        if (file.size > 10 * 1024 * 1024) {
            alert("File is too large. Max 10MB allowed.");
            return;
        }

        setUploading(true);
        setProgress(10);
        setStatus('uploading');

        // Create a fast local preview
        try {
            const objectUrl = URL.createObjectURL(file);
            setPreview(objectUrl);
        } catch (e) {
            console.warn("Could not create local preview");
        }

        // Simulate local "upload"
        let currentProgress = 10;
        const interval = setInterval(() => {
            currentProgress += Math.random() * 30;
            if (currentProgress >= 100) {
                clearInterval(interval);
                setProgress(100);
                setStatus('complete');
                setUploading(false);
                // In a real app, this would be a URL from the server.
                // For now, we use the local object URL for demonstration.
                onUploadComplete(preview || URL.createObjectURL(file));
            } else {
                setProgress(currentProgress);
            }
        }, 300);
    };

    return (
        <div className={`space-y-3 ${className}`}>
            <label className="text-[10px] uppercase font-black text-theme-muted tracking-widest flex items-center gap-2 mb-2">
                {Icon && <Icon className="w-3 h-3 text-primary-500/50" />} {label}
                {required && <span className="text-red-500 ml-0.5">*</span>}
            </label>
            
            <div className={`relative group border-2 border-dashed rounded-[2rem] transition-all min-h-[140px] flex items-center justify-center overflow-hidden ${uploading ? 'border-primary-500/50 bg-primary-500/5' : 'border-white/10 hover:border-primary-500/30 bg-white/5'}`}>
                <input 
                    type="file" 
                    accept={accept}
                    onChange={handleFileChange}
                    className="absolute inset-0 opacity-0 cursor-pointer z-10"
                    disabled={uploading}
                />
                
                <div className="p-6 flex flex-col items-center justify-center gap-4 text-center transition-all group-hover:scale-105 duration-300">
                    <div className="relative">
                        {preview ? (
                            <div className="relative group/preview w-32 h-20 overflow-hidden rounded-2xl shadow-2xl border border-white/10">
                                <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/preview:opacity-100 flex items-center justify-center transition-opacity">
                                    <CheckCircle2 className="w-6 h-6 text-white" />
                                </div>
                            </div>
                        ) : (
                            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center bg-primary-500/5 border border-primary-500/10 ${uploading ? 'animate-pulse' : ''}`}>
                                {uploading ? <Loader2 className="w-7 h-7 text-primary-500 animate-spin" /> : <Upload className="w-7 h-7 text-primary-500/50" />}
                            </div>
                        )}
                    </div>
                    
                    <div className="flex flex-col gap-1">
                        <span className="text-[10px] uppercase font-black tracking-[0.2em] text-theme-primary">
                            {uploading ? 'Processing Assets...' : (preview ? 'Replace Media' : 'Select File')}
                        </span>
                        {!uploading && !preview && (
                            <span className="text-[8px] uppercase tracking-tighter text-theme-muted font-bold">Max 10MB (JPG, PNG, PDF)</span>
                        )}
                    </div>
                </div>

                {uploading && (
                    <div className="absolute bottom-0 left-0 h-1.5 bg-gradient-to-r from-primary-600 to-primary-400 transition-all duration-300" style={{ width: `${progress}%` }} />
                )}
            </div>
        </div>
    );
};

export default FileUpload;
