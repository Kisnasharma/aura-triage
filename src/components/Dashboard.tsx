"use client";

import React, { useState } from 'react';
import IntakeForm from './IntakeForm';
import CaseDetail from './CaseDetail';
import { Activity, Clock, AlertCircle, CheckCircle2, MoreVertical, Plus, Mic, Search } from 'lucide-react';

interface Case {
    id: string;
    patientName: string;
    summary: string;
    urgency: 'High' | 'Medium' | 'Low';
    status: 'Pending' | 'Reviewing' | 'Completed';
    time: string;
    symptoms?: string[];
    timeline?: string[];
    riskIndicators?: string[];
    reasoning?: string;
}

const mockCases: Case[] = [
    {
        id: "1",
        patientName: "John Doe",
        summary: "History of chest pain radiating to left arm. High blood pressure reported.",
        urgency: "High",
        status: "Pending",
        time: "2 mins ago",
        symptoms: ["Chest pain", "Radiating pain to left arm"],
        timeline: ["10:00 AM: Pain started", "10:15 AM: Intensity increased"],
        riskIndicators: ["Potential myocardial infarction", "Hypertension"],
        reasoning: "Chest pain with radiation is a critical indicator of cardiac distress."
    },
    {
        id: "2",
        patientName: "Jane Smith",
        summary: "Suspected common cold but persistent cough for 2 weeks. No fever.",
        urgency: "Low",
        status: "Reviewing",
        time: "15 mins ago"
    },
    {
        id: "3",
        patientName: "Alice Brown",
        summary: "Sudden onset of dizziness and confusion. Possible diabetic complication.",
        urgency: "Medium",
        status: "Pending",
        time: "32 mins ago"
    }
];

export default function Dashboard() {
    const [cases, setCases] = useState<Case[]>(mockCases);
    const [showIntake, setShowIntake] = useState(false);
    const [selectedCase, setSelectedCase] = useState<Case | null>(null);

    const getUrgencyColor = (urgency: string) => {
        switch (urgency) {
            case 'High': return 'var(--urgency-high)';
            case 'Medium': return 'var(--urgency-medium)';
            case 'Low': return 'var(--urgency-low)';
            default: return 'var(--text-secondary)';
        }
    };

    const handleNewIntake = (newCase: Case) => {
        setCases([newCase, ...cases]);
        setShowIntake(false);
    };

    return (
        <div className="container">
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
                <div>
                    <h1 style={{ fontSize: '2.5rem', fontFamily: 'var(--font-outfit)', fontWeight: 700 }}>AuraTriage</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>Intelligent Clinical Decision Support</p>
                </div>
                <button
                    className="glow-btn"
                    onClick={() => setShowIntake(true)}
                    style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
                >
                    <Plus size={20} /> New Intake
                </button>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 3fr', gap: '2rem' }}>
                {/* Stats Column */}
                <aside style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div className="premium-card">
                        <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Activity size={20} color="var(--accent)" /> Stats
                        </h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span style={{ color: 'var(--text-secondary)' }}>Active Cases</span>
                                <span style={{ fontWeight: 600 }}>{cases.length}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span style={{ color: 'var(--text-secondary)' }}>High Urgency</span>
                                <span style={{ color: 'var(--urgency-high)', fontWeight: 600 }}>
                                    {cases.filter(c => c.urgency === 'High').length}
                                </span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span style={{ color: 'var(--text-secondary)' }}>Avg Response</span>
                                <span style={{ fontWeight: 600 }}>4.2m</span>
                            </div>
                        </div>
                    </div>

                    <div className="premium-card" style={{ background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(59, 130, 246, 0.05) 100%)' }}>
                        <h3 style={{ marginBottom: '0.5rem' }}>AI Assistant</h3>
                        <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                            {selectedCase ? `Analyzing ${selectedCase.patientName}'s case...` : "Awaiting new input to analyze..."}
                        </p>
                    </div>
                </aside>

                {/* Case List Column */}
                <main>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <h2 style={{ fontFamily: 'var(--font-outfit)' }}>Case Queue</h2>
                        <div style={{ position: 'relative' }}>
                            <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                            <input
                                type="text"
                                placeholder="Search cases..."
                                style={{
                                    background: 'var(--card-bg)',
                                    border: '1px solid var(--card-border)',
                                    borderRadius: '10px',
                                    padding: '0.5rem 1rem 0.5rem 2.5rem',
                                    color: 'white',
                                    width: '250px',
                                    outline: 'none'
                                }}
                            />
                        </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {cases.map((c) => (
                            <div
                                key={c.id}
                                className="premium-card"
                                onClick={() => setSelectedCase(c)}
                                style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', cursor: 'pointer', borderLeft: selectedCase?.id === c.id ? `4px solid var(--accent)` : '1px solid var(--card-border)' }}
                            >
                                <div style={{
                                    width: '4px',
                                    height: '40px',
                                    backgroundColor: getUrgencyColor(c.urgency),
                                    borderRadius: '2px'
                                }} />

                                <div style={{ flex: 1 }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
                                        <h4 style={{ fontSize: '1.1rem' }}>{c.patientName}</h4>
                                        <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                            <Clock size={12} /> {c.time}
                                        </span>
                                    </div>
                                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', display: '-webkit-box', WebkitLineClamp: 1, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                                        {c.summary}
                                    </p>
                                </div>

                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    <span style={{
                                        fontSize: '0.75rem',
                                        padding: '4px 10px',
                                        borderRadius: '20px',
                                        backgroundColor: `${getUrgencyColor(c.urgency)}20`,
                                        color: getUrgencyColor(c.urgency),
                                        border: `1px solid ${getUrgencyColor(c.urgency)}40`
                                    }}>
                                        {c.urgency}
                                    </span>
                                    <button style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}>
                                        <MoreVertical size={20} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </main>
            </div>

            {showIntake && <IntakeForm onProcessed={handleNewIntake} onCancel={() => setShowIntake(false)} />}
            {selectedCase && <CaseDetail data={selectedCase} onClose={() => setSelectedCase(null)} />}
        </div>
    );
}
