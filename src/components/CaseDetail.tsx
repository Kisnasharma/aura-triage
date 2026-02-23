"use client";

import React, { useState } from 'react';
import { X, AlertTriangle, Activity, Calendar, FileText, ChevronRight, Loader2, Check } from 'lucide-react';

interface CaseDetailProps {
    data: any;
    onClose: () => void;
}

export default function CaseDetail({ data, onClose }: CaseDetailProps) {
    const [isGenerating, setIsGenerating] = useState(false);
    const [clinicalNote, setClinicalNote] = useState<string | null>(null);

    if (!data) return null;

    const getUrgencyColor = (urgency: string) => {
        switch (urgency) {
            case 'High': return 'var(--urgency-high)';
            case 'Medium': return 'var(--urgency-medium)';
            case 'Low': return 'var(--urgency-low)';
            default: return 'var(--text-secondary)';
        }
    };

    const generateClinicalNote = async () => {
        setIsGenerating(true);
        // Simulate complex clinical note generation
        setTimeout(() => {
            const note = `
CLINICAL CONSULTATION NOTE
--------------------------
PATIENT: ${data.patientName}
DATE: ${new Date().toLocaleDateString()}
URGENCY: ${data.urgency}

SUBJECTIVE:
Patient presents with symptoms including ${data.symptoms?.join(', ')}. 
Progression timeline: ${data.timeline?.join(' -> ')}.

ASSESSMENT:
Extracted risk indicators include: ${data.riskIndicators?.join('; ')}.
AI Triage suggests ${data.urgency} urgency based on: ${data.reasoning}.

SUMMARY:
${data.summary}

PLAN:
1. Immediate clinical evaluation recommended for ${data.urgency === 'High' ? 'emergency' : 'routine'} follow-up.
2. Monitor symptoms: ${data.symptoms?.slice(0, 2).join(', ')}.
      `.trim();
            setClinicalNote(note);
            setIsGenerating(false);
        }, 1500);
    };

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            right: 0,
            bottom: 0,
            width: '500px',
            backgroundColor: '#0d0d10',
            borderLeft: '1px solid var(--card-border)',
            zIndex: 1100,
            padding: '2rem',
            overflowY: 'auto',
            boxShadow: '-10px 0 30px rgba(0,0,0,0.5)'
        }}>
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
                <div>
                    <span style={{
                        fontSize: '0.7rem',
                        textTransform: 'uppercase',
                        color: 'var(--text-secondary)',
                        letterSpacing: '0.1em'
                    }}>
                        Case Analysis
                    </span>
                    <h2 style={{ fontFamily: 'var(--font-outfit)', fontSize: '1.75rem' }}>{data.patientName}</h2>
                </div>
                <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}>
                    <X size={24} />
                </button>
            </header>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                {/* Urgency Badge */}
                <div style={{
                    padding: '1.25rem',
                    borderRadius: '16px',
                    backgroundColor: `${getUrgencyColor(data.urgency)}15`,
                    border: `1px solid ${getUrgencyColor(data.urgency)}30`,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px'
                }}>
                    <AlertTriangle color={getUrgencyColor(data.urgency)} size={24} />
                    <div>
                        <div style={{ fontWeight: 700, color: getUrgencyColor(data.urgency), fontSize: '1.1rem' }}>
                            {data.urgency} Urgency
                        </div>
                        <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)' }}>
                            {data.reasoning}
                        </div>
                    </div>
                </div>

                {/* Note Display OR Analysis */}
                {clinicalNote ? (
                    <section>
                        <h4 style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Check size={14} color="var(--urgency-low)" /> Generated Clinical Note
                        </h4>
                        <pre style={{
                            background: 'rgba(255,255,255,0.03)',
                            padding: '1.5rem',
                            borderRadius: '12px',
                            whiteSpace: 'pre-wrap',
                            fontSize: '0.85rem',
                            lineHeight: '1.6',
                            border: '1px solid var(--card-border)',
                            color: 'var(--text-secondary)',
                            fontFamily: 'monospace'
                        }}>
                            {clinicalNote}
                        </pre>
                        <button
                            className="glow-btn"
                            style={{ width: '100%', marginTop: '1.5rem' }}
                            onClick={() => setClinicalNote(null)}
                        >
                            Back to Analysis
                        </button>
                    </section>
                ) : (
                    <>
                        <section>
                            <h4 style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <FileText size={14} /> Clinical Summary
                            </h4>
                            <p style={{ fontSize: '1rem', lineHeight: '1.7', color: 'rgba(255,255,255,0.9)' }}>
                                {data.summary}
                            </p>
                        </section>

                        <section>
                            <h4 style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <Activity size={14} /> Symptoms
                            </h4>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                {data.symptoms?.map((s: string, i: number) => (
                                    <span key={i} style={{ padding: '6px 12px', background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '8px', fontSize: '0.9rem' }}>
                                        {s}
                                    </span>
                                ))}
                            </div>
                        </section>

                        <section>
                            <h4 style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <Calendar size={14} /> Progression Timeline
                            </h4>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                {data.timeline?.map((t: string, i: number) => (
                                    <div key={i} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                                        <div style={{ color: 'var(--accent)', marginTop: '4px' }}><ChevronRight size={14} /></div>
                                        <div style={{ fontSize: '0.95rem' }}>{t}</div>
                                    </div>
                                ))}
                            </div>
                        </section>

                        <footer style={{ marginTop: '1rem', paddingTop: '1.5rem', borderTop: '1px solid var(--card-border)' }}>
                            <button
                                className="glow-btn"
                                style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}
                                onClick={generateClinicalNote}
                                disabled={isGenerating}
                            >
                                {isGenerating ? <Loader2 size={18} className="animate-spin" /> : <FileText size={18} />}
                                {isGenerating ? 'Synthesizing Note...' : 'Generate Clinical Note'}
                            </button>
                        </footer>
                    </>
                )}
            </div>
        </div>
    );
}
