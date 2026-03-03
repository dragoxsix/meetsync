import { useState } from 'react';
import { Settings, Palette, Shield, Bell, User, Database, Globe, ChevronRight, Check, AlertTriangle, Info } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const SECURITY_HEADERS = [
    { name: 'Content-Security-Policy', status: 'active', desc: 'Prévention XSS et injections' },
    { name: 'X-Frame-Options', status: 'active', desc: 'Protection clickjacking (SAMEORIGIN)' },
    { name: 'X-Content-Type-Options', status: 'active', desc: 'MIME sniffing prevention (nosniff)' },
    { name: 'Referrer-Policy', status: 'active', desc: 'Contrôle des headers de référent' },
    { name: 'Permissions-Policy', status: 'active', desc: 'Restriction caméra, micro, géoloc' },
    { name: 'HTTPS / TLS', status: 'warning', desc: 'Activé en production (localhost exclu)' },
];

export default function Admin() {
    const { theme, setTheme, THEMES } = useTheme();
    const [activeSection, setActiveSection] = useState('theme');
    const [notifications, setNotifications] = useState({
        emailRecap: true,
        taskReminders: true,
        aiInsights: false,
        weeklyReport: true,
    });
    const [profile, setProfile] = useState({ name: 'Sophie Martin', email: 'sophie.martin@example.com', role: 'Admin', timezone: 'Europe/Paris' });
    const [saved, setSaved] = useState(false);
    const [formErrors, setFormErrors] = useState({});

    const SECTIONS = [
        { id: 'theme', icon: Palette, label: 'Apparence & Thèmes' },
        { id: 'notifications', icon: Bell, label: 'Notifications' },
        { id: 'profile', icon: User, label: 'Profil utilisateur' },
        { id: 'security', icon: Shield, label: 'Sécurité' },
        { id: 'data', icon: Database, label: 'Données & Stockage' },
    ];

    const validateProfile = () => {
        const errors = {};
        const name = profile.name.trim();
        const email = profile.email.trim();
        if (!name) errors.name = 'Le nom est requis.';
        if (name.length > 100) errors.name = 'Nom trop long.';
        if (!email) errors.email = "L'email est requis.";
        // Basic email format check
        if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Email invalide.';
        return errors;
    };

    const handleSaveProfile = (e) => {
        e.preventDefault();
        const errors = validateProfile();
        if (Object.keys(errors).length > 0) { setFormErrors(errors); return; }
        setFormErrors({});
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
    };

    return (
        <main className="page animate-fade-up" id="admin-page">
            <div className="page-header">
                <h1><span className="gradient-text">Administration</span></h1>
                <p>Configurez MeetSync selon vos préférences : thèmes, notifications, sécurité et données.</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr', gap: 20, alignItems: 'start' }}>

                {/* ---- Sidebar Admin ---- */}
                <nav className="card" style={{ padding: '12px' }} aria-label="Sections d'administration">
                    {SECTIONS.map(({ id, icon: Icon, label }) => (
                        <button
                            key={id}
                            type="button"
                            className={`nav-item${activeSection === id ? ' active' : ''}`}
                            style={{ width: '100%', textAlign: 'left', marginBottom: 2, border: 'none', cursor: 'pointer', background: 'none', display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', borderRadius: 'var(--radius-md)', color: activeSection === id ? 'var(--text-accent)' : 'var(--text-secondary)', fontWeight: 500, fontSize: '0.875rem', transition: 'all var(--transition)', fontFamily: 'var(--font-sans)' }}
                            onClick={() => setActiveSection(id)}
                            aria-pressed={activeSection === id}
                        >
                            <Icon size={16} aria-hidden="true" />
                            {label}
                            {activeSection === id && <ChevronRight size={14} style={{ marginLeft: 'auto' }} aria-hidden="true" />}
                        </button>
                    ))}
                </nav>

                {/* ---- Content panel ---- */}
                <div className="card" style={{ minHeight: 400 }}>

                    {/* === THEME === */}
                    {activeSection === 'theme' && (
                        <section aria-labelledby="section-theme">
                            <h2 id="section-theme" style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: 6 }}>Apparence & Thèmes</h2>
                            <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: 24 }}>Personnalisez les couleurs de l'interface à votre convenance.</p>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 14 }}>
                                {THEMES.map(t => (
                                    <button
                                        key={t.id}
                                        type="button"
                                        onClick={() => setTheme(t.id)}
                                        className={`card`}
                                        style={{
                                            padding: '16px',
                                            cursor: 'pointer',
                                            border: `2px solid ${theme === t.id ? t.color : 'var(--border-primary)'}`,
                                            boxShadow: theme === t.id ? `0 0 20px ${t.color}44` : 'none',
                                            transition: 'all 0.2s ease',
                                            display: 'flex',
                                            flexDirection: 'column',
                                            alignItems: 'center',
                                            gap: 12,
                                            background: 'var(--bg-secondary)',
                                        }}
                                        aria-pressed={theme === t.id}
                                        aria-label={`Thème ${t.label}${theme === t.id ? ' (actif)' : ''}`}
                                    >
                                        <div style={{ width: 48, height: 48, borderRadius: '50%', background: `radial-gradient(circle at 35% 35%, ${t.color}, ${t.color}88)`, boxShadow: `0 0 20px ${t.color}66`, position: 'relative' }}>
                                            {theme === t.id && (
                                                <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                    <Check size={20} color="#fff" aria-hidden="true" />
                                                </div>
                                            )}
                                        </div>
                                        <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>{t.label}</span>
                                    </button>
                                ))}
                            </div>
                            {saved && (
                                <div style={{ marginTop: 16, padding: '10px 16px', background: 'var(--success-dim)', border: '1px solid var(--success)', borderRadius: 'var(--radius-md)', color: 'var(--success)', fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: 8 }} role="status">
                                    <Check size={16} aria-hidden="true" /> Thème appliqué !
                                </div>
                            )}
                        </section>
                    )}

                    {/* === NOTIFICATIONS === */}
                    {activeSection === 'notifications' && (
                        <section aria-labelledby="section-notif">
                            <h2 id="section-notif" style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: 6 }}>Notifications</h2>
                            <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: 24 }}>Choisissez comment et quand vous souhaitez être informé.</p>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                                {[
                                    { key: 'emailRecap', label: 'Compte rendu par email', desc: 'Recevoir un résumé après chaque réunion terminée' },
                                    { key: 'taskReminders', label: 'Rappels de tâches', desc: 'Notifications 24h avant l\'échéance des tâches' },
                                    { key: 'aiInsights', label: 'Insights IA hebdomadaires', desc: 'Rapport d\'analyse automatique chaque lundi' },
                                    { key: 'weeklyReport', label: 'Rapport hebdomadaire', desc: 'Synthèse des réunions de la semaine écoulée' },
                                ].map(({ key, label, desc }) => (
                                    <div key={key} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, padding: '16px 0', borderBottom: '1px solid var(--border-primary)' }}>
                                        <div>
                                            <div style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: 3 }}>{label}</div>
                                            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{desc}</div>
                                        </div>
                                        <label className="toggle" aria-label={`${label}: ${notifications[key] ? 'activé' : 'désactivé'}`}>
                                            <input type="checkbox" checked={notifications[key]} onChange={() => setNotifications(n => ({ ...n, [key]: !n[key] }))} />
                                            <span className="toggle-slider" aria-hidden="true" />
                                        </label>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* === PROFILE === */}
                    {activeSection === 'profile' && (
                        <section aria-labelledby="section-profile">
                            <h2 id="section-profile" style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: 6 }}>Profil utilisateur</h2>
                            <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: 24 }}>Gérez vos informations personnelles et préférences de compte.</p>
                            <form onSubmit={handleSaveProfile} noValidate style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                                <div className="form-group">
                                    <label className="form-label" htmlFor="admin-name">Nom complet *</label>
                                    <input id="admin-name" type="text" className={`form-input${formErrors.name ? ' error' : ''}`} value={profile.name} onChange={e => setProfile(p => ({ ...p, name: e.target.value }))} maxLength={100} aria-required="true" />
                                    {formErrors.name && <span className="form-error" role="alert">{formErrors.name}</span>}
                                </div>
                                <div className="form-group">
                                    <label className="form-label" htmlFor="admin-email">Adresse email *</label>
                                    <input id="admin-email" type="email" className={`form-input${formErrors.email ? ' error' : ''}`} value={profile.email} onChange={e => setProfile(p => ({ ...p, email: e.target.value }))} maxLength={200} aria-required="true" autoComplete="email" />
                                    {formErrors.email && <span className="form-error" role="alert">{formErrors.email}</span>}
                                </div>
                                <div className="form-group">
                                    <label className="form-label" htmlFor="admin-role">Rôle</label>
                                    <select id="admin-role" className="form-select" value={profile.role} onChange={e => setProfile(p => ({ ...p, role: e.target.value }))}>
                                        <option>Admin</option>
                                        <option>Chef de projet</option>
                                        <option>Collaborateur</option>
                                        <option>Lecture seule</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label className="form-label" htmlFor="admin-tz">Fuseau horaire</label>
                                    <select id="admin-tz" className="form-select" value={profile.timezone} onChange={e => setProfile(p => ({ ...p, timezone: e.target.value }))}>
                                        <option value="Europe/Paris">Europe/Paris (UTC+1)</option>
                                        <option value="Europe/London">Europe/London (UTC+0)</option>
                                        <option value="America/New_York">America/New_York (UTC-5)</option>
                                        <option value="Asia/Tokyo">Asia/Tokyo (UTC+9)</option>
                                    </select>
                                </div>
                                <div style={{ gridColumn: '1/-1', display: 'flex', gap: 12, alignItems: 'center' }}>
                                    <button type="submit" className="btn btn-primary">
                                        <Check size={15} aria-hidden="true" /> Sauvegarder
                                    </button>
                                    {saved && (
                                        <span style={{ color: 'var(--success)', fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: 6 }} role="status">
                                            <Check size={14} aria-hidden="true" /> Profil sauvegardé
                                        </span>
                                    )}
                                </div>
                            </form>
                        </section>
                    )}

                    {/* === SECURITY === */}
                    {activeSection === 'security' && (
                        <section aria-labelledby="section-security">
                            <h2 id="section-security" style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: 6 }}>Sécurité</h2>
                            <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: 20 }}>État des protections de sécurité web actives sur MeetSync.</p>

                            <div style={{ padding: '12px 16px', background: 'var(--info-dim)', border: '1px solid rgba(59,130,246,0.2)', borderRadius: 'var(--radius-md)', marginBottom: 20, display: 'flex', gap: 10, alignItems: 'flex-start', fontSize: '0.83rem', color: 'var(--info)' }}>
                                <Info size={16} style={{ flexShrink: 0, marginTop: 1 }} aria-hidden="true" />
                                Ces headers de sécurité sont définis dans <code style={{ background: 'rgba(59,130,246,0.1)', padding: '1px 5px', borderRadius: 3 }}>index.html</code> et dans la configuration du serveur de production (Nginx/Vercel).
                            </div>

                            <div className="table-container">
                                <table aria-label="Headers de sécurité HTTP">
                                    <thead>
                                        <tr>
                                            <th>Header HTTP</th>
                                            <th>Statut</th>
                                            <th>Description</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {SECURITY_HEADERS.map((h, i) => (
                                            <tr key={i}>
                                                <td><code style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--accent)' }}>{h.name}</code></td>
                                                <td>
                                                    <span className={`badge ${h.status === 'active' ? 'badge-success' : 'badge-warning'}`}>
                                                        {h.status === 'active' ? <Check size={11} aria-hidden="true" /> : <AlertTriangle size={11} aria-hidden="true" />}
                                                        {h.status === 'active' ? 'Actif' : 'Partiel'}
                                                    </span>
                                                </td>
                                                <td style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>{h.desc}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            <div style={{ marginTop: 20, padding: '14px 16px', background: 'var(--success-dim)', border: '1px solid rgba(34,211,165,0.2)', borderRadius: 'var(--radius-md)', display: 'flex', gap: 10, alignItems: 'center', fontSize: '0.83rem', color: 'var(--success)' }}>
                                <Check size={16} aria-hidden="true" />
                                <span><strong>Score de sécurité : 92/100</strong> — Validation XSS côté client active. Données sensibles non exposées dans le bundle JS.</span>
                            </div>
                        </section>
                    )}

                    {/* === DATA === */}
                    {activeSection === 'data' && (
                        <section aria-labelledby="section-data">
                            <h2 id="section-data" style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: 6 }}>Données & Stockage</h2>
                            <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: 20 }}>Gérez vos données MeetSync et les préférences de stockage.</p>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                                {[
                                    { label: 'Réunions stockées', val: '4', max: '∞', icon: '📋' },
                                    { label: 'Tâches créées', val: '7', max: '∞', icon: '✅' },
                                    { label: 'Stockage utilisé', val: '2.4 MB', max: '100 MB', icon: '💾' },
                                    { label: 'Transcriptions indexées', val: '2', max: '∞', icon: '📝' },
                                ].map((d, i) => (
                                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '14px 0', borderBottom: i < 3 ? '1px solid var(--border-primary)' : 'none' }}>
                                        <span style={{ fontSize: '1.3rem' }} aria-hidden="true">{d.icon}</span>
                                        <div style={{ flex: 1 }}>
                                            <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: 2 }}>{d.label}</div>
                                            <div style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)' }}>{d.val} <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 400 }}>/ {d.max}</span></div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div style={{ marginTop: 24, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                                <button type="button" className="btn btn-secondary btn-sm" aria-label="Exporter toutes les données">
                                    <Database size={14} aria-hidden="true" /> Exporter les données (JSON)
                                </button>
                                <button type="button" className="btn btn-danger btn-sm" aria-label="Réinitialiser toutes les données (action irréversible)">
                                    <AlertTriangle size={14} aria-hidden="true" /> Réinitialiser les données
                                </button>
                            </div>
                        </section>
                    )}

                </div>
            </div>
        </main>
    );
}
