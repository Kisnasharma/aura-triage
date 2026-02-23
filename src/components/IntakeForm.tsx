"use client";

import React, { useState, useEffect } from 'react';
import { Mic, Send, Loader2, StopCircle, User } from 'lucide-react';

interface IntakeFormProps {
    onProcessed: (data: any) => void;
    onCancel: () => void;
}

export default function IntakeForm({ onProcessed, onCancel }: IntakeFormProps) {
    const [input, setInput] = useState('');
    const [isRecording, setIsRecording] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);
    const [recognition, setRecognition] = useState<any>(null);
    const [patientName, setPatientName] = useState('');

    useEffect(() => {
        if (typeof window !== 'undefined' && ('WebkitSpeechRecognition' in window || 'speechRecognition' in window)) {
            const SpeechRecognition = (window as any).WebkitSpeechRecognition || (window as any).speechRecognition;
            const rec = new SpeechRecognition();
            rec.continuous = true;
            rec.interimResults = true;

            rec.onresult = (event: any) => {
                let transcript = '';
                for (let i = event.resultIndex; i < event.results.length; i++) {
                    transcript += event.results[i][0].transcript;
                }
                setInput(transcript);
            };

            rec.onerror = (event: any) => {
                console.error("Speech Recognition Error:", event.error);
                setIsRecording(false);
            };

            setRecognition(rec);
        }
    }, []);

    const toggleRecording = () => {
        if (isRecording) {
            recognition?.stop();
            setIsRecording(false);
        } else {
            recognition?.start();
            setIsRecording(true);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input || !patientName) return;

        setIsProcessing(true);
        try {
            const response = await fetch('/api/triage', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ input, patientName }),
            });

            const data = await response.json();
            onProcessed({ ...data, patientName, id: Date.now().toString(), time: 'Just now', status: 'Pending' });
        } catch (error) {
            console.error("Processing Error:", error);
        } finally {
            setIsProcessing(false);
        }
    };

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.8)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            backdropFilter: 'blur(8px)'
        }}>
            <div className="premium-card" style={{ width: '100%', maxWidth: '600px', backgroundColor: '#121216' }}>
                <h2 style={{ marginBottom: '1.5rem', fontFamily: 'var(--font-outfit)' }}>New Patient Intake</h2>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <User size={14} /> Patient Name
                        </label>
                        <input
                            type="text"
                            value={patientName}
                            onChange={(e) => setPatientName(e.target.value)}
                            placeholder="Enter patient name"
                            style={{
                                background: 'rgba(0,0,0,0.2)',
                                border: '1px solid var(--card-border)',
                                borderRadius: '10px',
                                padding: '0.75rem 1rem',
                                color: 'white',
                                outline: 'none'
                            }}
                            required
                        />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                            Clinical Description / Audio Transcript
                        </label>
                        <div style={{ position: 'relative' }}>
                            <textarea
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="Describe symptoms, medical history, or start recording..."
                                style={{
                                    background: 'rgba(0,0,0,0.2)',
                                    border: '1px solid var(--card-border)',
                                    borderRadius: '12px',
                                    padding: '1rem',
                                    color: 'white',
                                    width: '100%',
                                    minHeight: '150px',
                                    outline: 'none',
                                    resize: 'none',
                                    fontFamily: 'inherit'
                                }}
                                required
                            />
                            <button
                                type="button"
                                onClick={toggleRecording}
                                style={{
                                    position: 'absolute',
                                    right: '12px',
                                    bottom: '12px',
                                    background: isRecording ? 'var(--urgency-high)' : 'var(--card-bg)',
                                    border: 'none',
                                    borderRadius: '50%',
                                    width: '40px',
                                    height: '40px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    cursor: 'pointer',
                                    color: 'white',
                                    transition: 'all 0.3s ease'
                                }}
                            >
                                {isRecording ? <StopCircle size={20} /> : <Mic size={20} />}
                            </button>
                        </div>
                    </div>

                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '1rem' }}>
                        <button
                            type="button"
                            onClick={onCancel}
                            style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', fontWeight: 600 }}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="glow-btn"
                            disabled={isProcessing || !input || !patientName}
                            style={{ display: 'flex', alignItems: 'center', gap: '8px', opacity: (isProcessing || !input || !patientName) ? 0.6 : 1 }}
                        >
                            {isProcessing ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
                            {isProcessing ? 'Processing with AI...' : 'Submit Triage'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
