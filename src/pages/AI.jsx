import { useState, useRef, useEffect } from 'react';
import { Bot, Send, User, Mic, RefreshCw, Download, Lightbulb, TrendingUp, AlertTriangle } from 'lucide-react';
import { AI_CONVERSATIONS, MEETINGS, TASKS } from '../data/mockData';
import { sanitizeText } from '../utils/helpers';

const AI_SUGGESTIONS = [
    "Quels sont les points critiques de cette semaine ?",
    "Résume les décisions du projet NeoBridge",
    "Quelles tâches sont en retard ?",
    "Génère un compte rendu de la réunion Sprint Q1",
    "Quel est le sentiment général des réunions ?",
];

const QUICK_INSIGHTS = [
    {
        icon: AlertTriangle,
        color: 'var(--danger)',
        bg: 'var(--danger-dim)',
        label: 'Tâches urgentes',
        value: '2 échéances < 7j',
    },
    {
        icon: TrendingUp,
        color: 'var(--success)',
        bg: 'var(--success-dim)',
        label: 'Taux d\'action',
        value: '57% complétées',
    },
    {
        icon: Lightbulb,
        color: 'var(--warning)',
        bg: 'var(--warning-dim)',
        label: 'Points à risque',
        value: '3 identifiés',
    },
];

// Simple markdown-to-HTML renderer for AI responses
function renderMarkdown(text) {
    const lines = text.split('\n');
    const elements = [];
    lines.forEach((line, i) => {
        let processed = line
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/__(.*?)__/g, '<em>$1</em>');
        if (processed.startsWith('**') && processed.endsWith('**')) {
            elements.push(<p key={i} style={{ fontWeight: 700, color: 'var(--text-primary)', marginBottom: 4 }} dangerouslySetInnerHTML={{ __html: processed }} />);
        } else if (line.trim() === '') {
            elements.push(<br key={i} />);
        } else {
            elements.push(<p key={i} style={{ margin: '3px 0' }} dangerouslySetInnerHTML={{ __html: processed }} />);
        }
    });
    return elements;
}

export default function AI() {
    const [messages, setMessages] = useState(AI_CONVERSATIONS);
    const [input, setInput] = useState('');
    const [typing, setTyping] = useState(false);
    const [error, setError] = useState('');
    const scrollRef = useRef(null);
    const inputRef = useRef(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, typing]);

    const validateInput = (val) => {
        const clean = val.trim();
        if (!clean) return 'Veuillez saisir un message.';
        if (clean.length > 500) return 'Message trop long (max 500 caractères).';
        // Block potential XSS patterns
        if (/<script|javascript:|on\w+=/i.test(clean)) return 'Contenu non autorisé.';
        return null;
    };

    const sendMessage = () => {
        const err = validateInput(input);
        if (err) { setError(err); return; }
        setError('');
        const userMsg = {
            id: `msg-${Date.now()}`,
            role: 'user',
            content: input.trim(),
            time: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
        };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setTyping(true);

        // Simulated AI response with meeting context
        setTimeout(() => {
            const aiResponse = generateAIResponse(userMsg.content);
            setMessages(prev => [...prev, {
                id: `ai-${Date.now()}`,
                role: 'assistant',
                content: aiResponse,
                time: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
            }]);
            setTyping(false);
        }, 1500 + Math.random() * 1000);
    };

    const generateAIResponse = (userInput) => {
        const lower = userInput.toLowerCase();
        if (lower.includes('neobridge') || lower.includes('kickoff')) {
            return `**Analyse du projet NeoBridge** 📊\n\nD'après la réunion du 28 février, voici les points clés :\n\n• **MVP prévu le 15 avril 2026** — délai serré, 6 semaines à compter d'aujourd'hui\n• **Méthodologie** : Agile Scrum avec sprints bimensuels\n• **Tâche critique** : Charte projet non finalisée (Marc Duval, deadline 7 mars)\n\n**Recommandation IA** : Organisez un point de suivi avant le 7 mars pour valider la charte et le backlog initial. Le risque de désalignement est modéré.`;
        }
        if (lower.includes('retard') || lower.includes('urgente') || lower.includes('tâche')) {
            const urgentTasks = TASKS.filter(t => !t.done && t.priority === 'high');
            return `**Tâches urgentes détectées** ⚠️\n\nJ'ai identifié **${urgentTasks.length} tâches haute priorité** non complétées :\n\n${urgentTasks.map(t => `• **${t.title}** → ${t.assignee} (deadline : ${t.dueDate})`).join('\n')}\n\n**Action recommandée** : Planifiez un rappel immédiat pour chaque responsable. La tâche sur la conformité RGPD est particulièrement critique pour la protection des données.`;
        }
        if (lower.includes('compte rendu') || lower.includes('résumé') || lower.includes('resume')) {
            const meeting = MEETINGS[0];
            return `**Compte rendu automatique** — ${meeting.title}\n\n**Date** : ${meeting.date} à ${meeting.time}\n**Durée** : ${meeting.duration}\n**Participants** : ${meeting.participants.join(', ')}\n\n**Résumé exécutif** :\n${meeting.summary}\n\n**Décisions prises** :\n${meeting.keyDecisions.map((d, i) => `${i + 1}. ${d}`).join('\n')}\n\n**Sentiment général** : ${meeting.sentiment === 'positif' ? '😊 Positif' : meeting.sentiment}\n\n*Compte rendu généré automatiquement par MeetSync AI.*`;
        }
        if (lower.includes('sentiment') || lower.includes('ton') || lower.includes('ambiance')) {
            return `**Analyse des sentiments** 📊\n\nSur vos 4 dernières réunions :\n\n• **Excellent** : 1 réunion (Kickoff NeoBridge) — équipe très motivée\n• **Positif** : 2 réunions (Sprint Q1, OKR Trimestriel)\n• **Neutre** : 1 réunion (Comité RGPD) — ton technique et factuel\n\n**Tendance** : Le moral de l'équipe est globalement bon. Aucun signal négatif détecté. Je recommande de maintenir la cadence des stand-ups pour le projet NeoBridge.`;
        }
        return `**Analyse en cours…** 🤖\n\nJ'ai traité votre demande en analysant vos ${MEETINGS.length} réunions et ${TASKS.length} tâches.\n\nbasé sur le contexte disponible, **voici mon analyse** :\n\nVous gérez actuellement plusieurs projets en parallèle (Sprint Q1, NeoBridge, Conformité RGPD). La charge de travail est élevée avec ${TASKS.filter(t => !t.done).length} tâches en attente.\n\n**Recommandation** : Priorisez les tâches RGPD (deadline légale) et la charte NeoBridge avant de traiter les autres points. Souhaitez-vous un plan d'action détaillé ?`;
    };

    const handleKey = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    };

    const clearChat = () => {
        setMessages([AI_CONVERSATIONS[0]]);
        inputRef.current?.focus();
    };

    return (
        <main className="page animate-fade-up" id="ai-page">
            <div className="page-header">
                <h1>Conseil <span className="gradient-text">IA</span></h1>
                <p>Assistant intelligent pour analyser vos réunions et générer des recommandations actionnables.</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: 20, alignItems: 'start' }}>

                {/* ---- Chat window ---- */}
                <div className="card" style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column', height: '70vh' }}>
                    {/* Chat header */}
                    <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border-primary)', display: 'flex', alignItems: 'center', gap: 12 }}>
                        <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'linear-gradient(135deg, var(--accent), var(--accent-bright))', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--accent-glow)' }}>
                            <Bot size={18} color="#000" aria-hidden="true" />
                        </div>
                        <div>
                            <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-primary)' }}>MeetSync AI</div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.75rem', color: 'var(--success)' }}>
                                <div className="pulse-dot" aria-hidden="true" />
                                En ligne · Modèle: MeetSync-7B
                            </div>
                        </div>
                        <button className="btn btn-ghost btn-sm no-print" onClick={clearChat} style={{ marginLeft: 'auto' }} aria-label="Réinitialiser la conversation" title="Réinitialiser">
                            <RefreshCw size={15} aria-hidden="true" />
                        </button>
                    </div>

                    {/* Messages */}
                    <div
                        ref={scrollRef}
                        style={{ flex: 1, overflowY: 'auto', padding: '20px', display: 'flex', flexDirection: 'column', gap: 16 }}
                        aria-live="polite"
                        aria-label="Conversation avec l'IA"
                        role="log"
                    >
                        {messages.map(msg => (
                            <div key={msg.id} className={`chat-message ${msg.role}`}>
                                <div className={`chat-avatar ${msg.role === 'assistant' ? 'ai' : 'user-av'}`} aria-hidden="true">
                                    {msg.role === 'assistant' ? <Bot size={16} /> : 'SM'}
                                </div>
                                <div>
                                    <div className={`chat-bubble ${msg.role === 'assistant' ? 'ai' : 'user'}`}>
                                        {msg.role === 'assistant' ? renderMarkdown(msg.content) : <p style={{ margin: 0 }}>{msg.content}</p>}
                                    </div>
                                    <div className={`chat-time`} style={{ textAlign: msg.role === 'user' ? 'right' : 'left' }}>
                                        {msg.role === 'assistant' ? 'MeetSync AI' : 'Vous'} · {msg.time}
                                    </div>
                                </div>
                            </div>
                        ))}

                        {typing && (
                            <div className="chat-message" aria-label="L'IA est en train de répondre…">
                                <div className="chat-avatar ai" aria-hidden="true"><Bot size={16} /></div>
                                <div className="chat-bubble ai">
                                    <div className="typing-indicator" aria-hidden="true">
                                        <div className="typing-dot" />
                                        <div className="typing-dot" />
                                        <div className="typing-dot" />
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Input area */}
                    <div style={{ padding: '16px 20px', borderTop: '1px solid var(--border-primary)', display: 'flex', flexDirection: 'column', gap: 8 }}>
                        {error && <div className="form-error" role="alert">{error}</div>}
                        <div style={{ display: 'flex', gap: 8 }}>
                            <textarea
                                ref={inputRef}
                                className="form-textarea"
                                placeholder="Posez une question sur vos réunions… (Entrée pour envoyer, Maj+Entrée pour sauter une ligne)"
                                value={input}
                                onChange={e => { setInput(e.target.value); setError(''); }}
                                onKeyDown={handleKey}
                                rows={2}
                                style={{ minHeight: 'unset', resize: 'none', flex: 1 }}
                                maxLength={500}
                                aria-label="Message pour l'assistant IA"
                                aria-describedby="ai-input-hint"
                            />
                            <button
                                className="btn btn-primary"
                                onClick={sendMessage}
                                disabled={typing || !input.trim()}
                                aria-label="Envoyer le message"
                                style={{ alignSelf: 'flex-end', paddingLeft: 14, paddingRight: 14 }}
                            >
                                <Send size={16} aria-hidden="true" />
                            </button>
                        </div>
                        <span id="ai-input-hint" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                            {input.length}/500 caractères
                        </span>
                    </div>
                </div>

                {/* ---- Right panel ---- */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                    {/* Quick Insights */}
                    <div className="card">
                        <h2 className="card-title" style={{ marginBottom: 14 }}>
                            <TrendingUp size={17} aria-hidden="true" />
                            Insights rapides
                        </h2>
                        {QUICK_INSIGHTS.map((insight, i) => {
                            const Icon = insight.icon;
                            return (
                                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: i < QUICK_INSIGHTS.length - 1 ? '1px solid var(--border-primary)' : 'none' }}>
                                    <div style={{ width: 36, height: 36, borderRadius: 'var(--radius-md)', background: insight.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                        <Icon size={16} color={insight.color} aria-hidden="true" />
                                    </div>
                                    <div>
                                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{insight.label}</div>
                                        <div style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--text-primary)' }}>{insight.value}</div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Suggested Questions */}
                    <div className="card">
                        <h2 className="card-title" style={{ marginBottom: 12 }}>
                            <Lightbulb size={17} aria-hidden="true" />
                            Suggestions
                        </h2>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                            {AI_SUGGESTIONS.map((s, i) => (
                                <button
                                    key={i}
                                    className="btn btn-secondary btn-sm"
                                    style={{ justifyContent: 'flex-start', textAlign: 'left', whiteSpace: 'normal', height: 'auto', paddingTop: 8, paddingBottom: 8 }}
                                    onClick={() => { setInput(s); inputRef.current?.focus(); }}
                                    type="button"
                                >
                                    {s}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
