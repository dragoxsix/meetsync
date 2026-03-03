import { useState } from 'react';
import { FileText, Clock, Users, Play, Pause, Download, Printer, ChevronDown, Calendar, Tag } from 'lucide-react';
import { MEETINGS, TRANSCRIPTS } from '../data/mockData';
import { formatDate, formatDateShort, getSentimentConfig, truncate } from '../utils/helpers';

export default function Transcription() {
    const [selectedMeeting, setSelectedMeeting] = useState(MEETINGS[0]);
    const [searchTerm, setSearchTerm] = useState('');

    const transcript = TRANSCRIPTS[selectedMeeting.id] || [];
    const filteredTranscript = searchTerm
        ? transcript.filter(l => l.text.toLowerCase().includes(searchTerm.toLowerCase()) || l.speaker.toLowerCase().includes(searchTerm.toLowerCase()))
        : transcript;

    const speakers = [...new Set(transcript.map(l => l.speaker))];
    const sentiment = getSentimentConfig(selectedMeeting.sentiment);

    const handlePrint = () => window.print();

    const highlightText = (text, term) => {
        if (!term) return text;
        const regex = new RegExp(`(${term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
        const parts = text.split(regex);
        return parts.map((part, i) =>
            regex.test(part)
                ? <mark key={i} style={{ background: 'var(--accent-dim)', color: 'var(--accent)', borderRadius: 2, padding: '0 2px' }}>{part}</mark>
                : part
        );
    };

    // Speaker color map
    const speakerColors = {};
    const colorPalette = ['var(--accent)', 'var(--info)', 'var(--success)', 'var(--warning)', 'var(--danger)'];
    speakers.forEach((s, i) => { speakerColors[s] = colorPalette[i % colorPalette.length]; });

    return (
        <main className="page animate-fade-up" id="transcription-page">
            <div className="page-header">
                <h1><span className="gradient-text">Transcription</span> de Réunion</h1>
                <p>Visualisez et analysez les retranscriptions de vos réunions. Compte rendu imprimable disponible.</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: 20, alignItems: 'start' }}>

                {/* ---- Meeting selector ---- */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    <h2 style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Réunions disponibles</h2>
                    {MEETINGS.slice(0, 3).map(meeting => {
                        const hasTrans = !!TRANSCRIPTS[meeting.id];
                        return (
                            <div
                                key={meeting.id}
                                className="meeting-card"
                                style={{
                                    borderColor: selectedMeeting.id === meeting.id ? 'var(--accent)' : undefined,
                                    boxShadow: selectedMeeting.id === meeting.id ? 'var(--accent-glow)' : undefined,
                                    opacity: hasTrans ? 1 : 0.5,
                                    cursor: hasTrans ? 'pointer' : 'not-allowed',
                                }}
                                onClick={() => hasTrans && setSelectedMeeting(meeting)}
                                tabIndex={hasTrans ? 0 : -1}
                                role="button"
                                aria-pressed={selectedMeeting.id === meeting.id}
                                aria-label={`Sélectionner la réunion: ${meeting.title}`}
                                onKeyDown={e => e.key === 'Enter' && hasTrans && setSelectedMeeting(meeting)}
                            >
                                <div className="meeting-card-title" style={{ fontSize: '0.85rem' }}>{meeting.title}</div>
                                <div className="meeting-card-meta" style={{ marginTop: 6 }}>
                                    <span><Calendar size={11} aria-hidden="true" />{formatDateShort(meeting.date)}</span>
                                    <span><Clock size={11} aria-hidden="true" />{meeting.duration}</span>
                                </div>
                                {!hasTrans && <span className="badge badge-warning" style={{ marginTop: 6, fontSize: '0.65rem' }}>Pas de transcription</span>}
                            </div>
                        );
                    })}
                </div>

                {/* ---- Transcript viewer ---- */}
                <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
                    {/* Header */}
                    <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border-primary)', background: 'var(--bg-secondary)' }}>
                        {/* Print header - only visible on print */}
                        <div className="print-header" style={{ marginBottom: 16 }}>
                            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: 4 }}>COMPTE RENDU DE RÉUNION — MEETSYNC</div>
                            <h3 style={{ fontSize: '1.3rem', color: 'var(--text-primary)', marginBottom: 8 }}>{selectedMeeting.title}</h3>
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, flexWrap: 'wrap' }}>
                            <div>
                                <h2 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 6, color: 'var(--text-primary)' }}>{selectedMeeting.title}</h2>
                                <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                                    <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Calendar size={12} aria-hidden="true" />{formatDate(selectedMeeting.date)}</span>
                                    <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Clock size={12} aria-hidden="true" />{selectedMeeting.time} · {selectedMeeting.duration}</span>
                                    <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Users size={12} aria-hidden="true" />{selectedMeeting.participants.length} participants</span>
                                    <span className={`badge ${sentiment.cls}`} style={{ fontSize: '0.65rem' }}>{sentiment.label}</span>
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: 8 }} className="no-print">
                                <button className="btn btn-secondary btn-sm" onClick={handlePrint} aria-label="Imprimer le compte rendu">
                                    <Printer size={14} aria-hidden="true" />Imprimer
                                </button>
                            </div>
                        </div>

                        {/* Participants */}
                        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 12 }}>
                            {selectedMeeting.participants.map((p, i) => (
                                <span key={i} style={{ display: 'flex', alignItems: 'center', gap: 4, background: 'var(--bg-card)', border: '1px solid var(--border-primary)', borderRadius: 20, padding: '3px 10px', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                                    <div style={{ width: 16, height: 16, borderRadius: '50%', background: colorPalette[i % colorPalette.length], opacity: 0.8 }} aria-hidden="true" />
                                    {p}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Key Decisions - printable */}
                    {selectedMeeting.keyDecisions?.length > 0 && (
                        <div style={{ padding: '16px 24px', borderBottom: '1px solid var(--border-primary)', background: 'var(--accent-dim)' }}>
                            <h3 style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--accent)', marginBottom: 10, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                                ✓ Décisions prises
                            </h3>
                            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 6 }}>
                                {selectedMeeting.keyDecisions.map((d, i) => (
                                    <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: '0.875rem', color: 'var(--text-primary)' }}>
                                        <span style={{ color: 'var(--accent)', fontWeight: 700, flexShrink: 0 }}>{i + 1}.</span>
                                        {d}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {/* Summary */}
                    <div style={{ padding: '14px 24px', borderBottom: '1px solid var(--border-primary)' }}>
                        <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                            <strong style={{ color: 'var(--text-primary)' }}>Résumé :</strong> {selectedMeeting.summary}
                        </p>
                    </div>

                    {/* Search transcript */}
                    {transcript.length > 0 && (
                        <div style={{ padding: '12px 24px', borderBottom: '1px solid var(--border-primary)' }} className="no-print">
                            <input
                                type="search"
                                className="form-input"
                                placeholder="Rechercher dans la transcription…"
                                value={searchTerm}
                                onChange={e => setSearchTerm(e.target.value)}
                                aria-label="Rechercher dans la transcription"
                            />
                        </div>
                    )}

                    {/* Transcript lines */}
                    <div style={{ padding: '16px 24px', overflowY: 'auto', maxHeight: 420 }} aria-label="Transcription de la réunion" role="document">
                        {transcript.length === 0 ? (
                            <div style={{ textAlign: 'center', padding: 32 }}>
                                <FileText size={36} color="var(--text-muted)" style={{ margin: '0 auto 10px' }} aria-hidden="true" />
                                <p style={{ color: 'var(--text-muted)' }}>Transcription non disponible pour cette réunion.</p>
                            </div>
                        ) : filteredTranscript.length === 0 ? (
                            <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: 20 }}>Aucun résultat pour « {searchTerm} »</p>
                        ) : (
                            <div className="transcript-block">
                                {filteredTranscript.map(line => (
                                    <div key={line.id} style={{ marginBottom: 16, paddingBottom: 16, borderBottom: '1px solid var(--border-primary)' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                                            <span className="speaker" style={{ color: speakerColors[line.speaker] || 'var(--accent)' }}>
                                                {line.speaker}
                                            </span>
                                            <span className="timestamp">[{line.time}]</span>
                                        </div>
                                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', lineHeight: 1.7, margin: 0 }}>
                                            {highlightText(line.text, searchTerm)}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Tags */}
                    {selectedMeeting.tags?.length > 0 && (
                        <div style={{ padding: '12px 24px', borderTop: '1px solid var(--border-primary)', display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                            <Tag size={14} color="var(--text-muted)" aria-hidden="true" />
                            {selectedMeeting.tags.map(tag => (
                                <span key={tag} className="badge badge-accent" style={{ fontSize: '0.7rem' }}>#{tag}</span>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </main>
    );
}
