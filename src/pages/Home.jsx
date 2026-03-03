import { useState } from 'react';
import {
    Users, Clock, TrendingUp, CheckCircle, Calendar,
    ArrowUpRight, PlusCircle, BarChart2, Target, Zap, ChevronRight
} from 'lucide-react';
import { MEETINGS, TASKS } from '../data/mockData';
import { formatDateShort, getSentimentConfig, truncate } from '../utils/helpers';

const STAT_CONFIG = [
    {
        label: 'Réunions ce mois',
        value: '12',
        change: '+3',
        positive: true,
        icon: Calendar,
        color: 'var(--accent)',
        bg: 'var(--accent-dim)',
    },
    {
        label: 'Tâches en cours',
        value: '7',
        change: '2 urgentes',
        positive: false,
        icon: CheckCircle,
        color: 'var(--warning)',
        bg: 'var(--warning-dim)',
    },
    {
        label: 'Participants (mois)',
        value: '34',
        change: '+8',
        positive: true,
        icon: Users,
        color: 'var(--info)',
        bg: 'var(--info-dim)',
    },
    {
        label: 'Durée totale',
        value: '18h',
        change: '-2h vs mois dernier',
        positive: true,
        icon: Clock,
        color: 'var(--success)',
        bg: 'var(--success-dim)',
    },
];

export default function Home() {
    const completedMeetings = MEETINGS.filter(m => m.status === 'completed');
    const pendingTasks = TASKS.filter(t => !t.done);
    const doneTasks = TASKS.filter(t => t.done);
    const progressPct = Math.round((doneTasks.length / TASKS.length) * 100);

    return (
        <main className="page animate-fade-up" id="home-page">
            {/* ---- Print header ---- */}
            <div className="print-only" style={{ display: 'none' }}>
                <h1 style={{ fontSize: '1.5rem', marginBottom: 4 }}>MeetSync — Tableau de bord</h1>
                <p style={{ fontSize: '0.85rem', color: '#555' }}>Généré le {new Date().toLocaleDateString('fr-FR')}</p>
                <hr style={{ margin: '12px 0' }} />
            </div>

            {/* ---- Page Header ---- */}
            <div className="page-header">
                <h1>
                    Bonjour, <span className="gradient-text">Sophie</span> 👋
                </h1>
                <p>Voici votre résumé de la semaine — {new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</p>
            </div>

            {/* ---- Stats Grid ---- */}
            <section className="stats-grid" aria-label="Statistiques clés">
                {STAT_CONFIG.map((stat, i) => {
                    const Icon = stat.icon;
                    return (
                        <div className="stat-card" key={i} tabIndex={0}>
                            <div className="stat-icon" style={{ background: stat.bg }}>
                                <Icon size={20} color={stat.color} aria-hidden="true" />
                            </div>
                            <div className="stat-value">{stat.value}</div>
                            <div className="stat-label">{stat.label}</div>
                            <div className={`stat-change ${stat.positive ? 'positive' : 'negative'}`}>
                                <TrendingUp size={12} aria-hidden="true" />
                                {stat.change}
                            </div>
                        </div>
                    );
                })}
            </section>

            {/* ---- Two columns ---- */}
            <div className="grid-2" style={{ gap: '20px', marginBottom: '20px' }}>

                {/* ---- Recent Meetings ---- */}
                <section className="card" aria-labelledby="recent-meetings-title">
                    <div className="card-header">
                        <h2 className="card-title" id="recent-meetings-title">
                            <Calendar size={17} aria-hidden="true" />
                            Réunions récentes
                        </h2>
                        <a href="/transcription" className="btn btn-ghost btn-sm" style={{ color: 'var(--accent)' }}>
                            Voir tout <ChevronRight size={14} />
                        </a>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        {MEETINGS.map((meeting) => {
                            const sent = getSentimentConfig(meeting.sentiment);
                            return (
                                <article className="meeting-card" key={meeting.id} tabIndex={0} aria-label={`Réunion : ${meeting.title}`}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
                                        <div className="meeting-card-title">{meeting.title}</div>
                                        <span className={`badge ${sent.cls}`} style={{ flexShrink: 0 }}>{sent.label}</span>
                                    </div>
                                    <div className="meeting-card-meta" style={{ marginTop: 8 }}>
                                        <span><Calendar size={13} aria-hidden="true" />{formatDateShort(meeting.date)} à {meeting.time}</span>
                                        <span><Clock size={13} aria-hidden="true" />{meeting.duration}</span>
                                        <span><Users size={13} aria-hidden="true" />{meeting.participants.length} participants</span>
                                    </div>
                                    {meeting.summary && (
                                        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 8, lineHeight: 1.5 }}>
                                            {truncate(meeting.summary, 110)}
                                        </p>
                                    )}
                                </article>
                            );
                        })}
                    </div>
                </section>

                {/* ---- Right column ---- */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

                    {/* ---- Task Progress ---- */}
                    <section className="card" aria-labelledby="task-progress-title">
                        <div className="card-header">
                            <h2 className="card-title" id="task-progress-title">
                                <Target size={17} aria-hidden="true" />
                                Avancement des tâches
                            </h2>
                            <span className="badge badge-accent">{progressPct}%</span>
                        </div>

                        <div style={{ marginBottom: 20 }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{doneTasks.length} complétées</span>
                                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{TASKS.length} au total</span>
                            </div>
                            <div className="progress-bar" role="progressbar" aria-valuenow={progressPct} aria-valuemin="0" aria-valuemax="100" aria-label="Progression des tâches">
                                <div className="progress-fill" style={{ width: `${progressPct}%` }} />
                            </div>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
                            {pendingTasks.slice(0, 4).map(task => (
                                <div key={task.id} className="task-item" tabIndex={0} aria-label={`Tâche : ${task.title}`}>
                                    <div className="task-check" aria-hidden="true" />
                                    <div className="task-content">
                                        <div className="task-title">{task.title}</div>
                                        <div className="task-meta">
                                            <span><Users size={11} aria-hidden="true" />{task.assignee}</span>
                                            <span><Calendar size={11} aria-hidden="true" />{formatDateShort(task.dueDate)}</span>
                                            <span className={`badge ${task.priority === 'high' ? 'badge-danger' : task.priority === 'medium' ? 'badge-warning' : 'badge-info'}`} style={{ fontSize: '0.65rem', padding: '1px 7px' }}>
                                                {task.priority === 'high' ? 'Haute' : task.priority === 'medium' ? 'Moyenne' : 'Basse'}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* ---- Quick Actions ---- */}
                    <section className="card" aria-labelledby="quick-actions-title">
                        <h2 className="card-title" id="quick-actions-title" style={{ marginBottom: 14 }}>
                            <Zap size={17} aria-hidden="true" />
                            Actions rapides
                        </h2>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                            {[
                                { label: 'Imprimer le compte rendu', icon: '🖨', action: () => window.print() },
                                { label: 'Analyser avec l\'IA', icon: '🤖', href: '/ai' },
                                { label: 'Nouvelle transcription', icon: '📝', href: '/transcription' },
                                { label: 'Voir les tâches urgentes', icon: '🔥', href: '/tasks' },
                            ].map((action, i) => (
                                <button
                                    key={i}
                                    className="btn btn-secondary"
                                    style={{ justifyContent: 'flex-start', width: '100%' }}
                                    onClick={action.action}
                                    type="button"
                                >
                                    <span aria-hidden="true">{action.icon}</span>
                                    <BarChart2 size={15} style={{ marginLeft: 'auto', opacity: 0.4 }} aria-hidden="true" />
                                    {action.label}
                                </button>
                            ))}
                        </div>
                    </section>

                </div>
            </div>
        </main>
    );
}
