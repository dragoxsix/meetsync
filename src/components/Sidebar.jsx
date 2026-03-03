import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
    LayoutDashboard, BookOpen, Bot, CheckSquare,
    FileText, Settings, Zap, LogOut, Bell, ChevronRight
} from 'lucide-react';
import { MEETINGS, TASKS } from '../data/mockData';

const NAV_ITEMS = [
    { to: '/', icon: LayoutDashboard, label: 'Accueil', section: 'principal' },
    { to: '/wiki', icon: BookOpen, label: 'Wiki', section: 'principal' },
    { to: '/transcription', icon: FileText, label: 'Transcription', section: 'analyse' },
    { to: '/ai', icon: Bot, label: 'Conseil IA', section: 'analyse', badge: '3' },
    { to: '/tasks', icon: CheckSquare, label: 'Tâches', section: 'analyse' },
    { to: '/admin', icon: Settings, label: 'Administration', section: 'config' },
];

export default function Sidebar({ isOpen, onClose }) {
    const location = useLocation();
    const pendingTasks = TASKS.filter(t => !t.done).length;

    const sections = {
        principal: 'Principal',
        analyse: 'Analyse',
        config: 'Configuration',
    };

    const grouped = {};
    NAV_ITEMS.forEach(item => {
        if (!grouped[item.section]) grouped[item.section] = [];
        grouped[item.section].push(item);
    });

    return (
        <>
            {/* Mobile overlay */}
            {isOpen && (
                <div className="overlay" onClick={onClose} aria-label="Fermer la navigation" />
            )}

            <aside className={`sidebar${isOpen ? ' open' : ''}`} role="navigation" aria-label="Navigation principale">
                {/* Logo */}
                <div className="sidebar-logo">
                    <div className="sidebar-logo-icon" aria-hidden="true">
                        <Zap size={20} color="#000" strokeWidth={2.5} />
                    </div>
                    <span className="sidebar-logo-text">Meet<span>Sync</span></span>
                </div>

                {/* Nav */}
                <nav className="sidebar-nav">
                    {Object.entries(grouped).map(([section, items]) => (
                        <div key={section}>
                            <div className="nav-section-title">{sections[section]}</div>
                            {items.map(({ to, icon: Icon, label, badge }) => {
                                const isActive = to === '/'
                                    ? location.pathname === '/'
                                    : location.pathname.startsWith(to);
                                const badgeVal = badge || (to === '/tasks' ? (pendingTasks > 0 ? pendingTasks : null) : null);
                                return (
                                    <NavLink
                                        key={to}
                                        to={to}
                                        className={`nav-item${isActive ? ' active' : ''}`}
                                        onClick={onClose}
                                        aria-current={isActive ? 'page' : undefined}
                                        tabIndex={0}
                                    >
                                        <Icon size={18} aria-hidden="true" />
                                        {label}
                                        {badgeVal && (
                                            <span className="nav-item-badge" aria-label={`${badgeVal} éléments en attente`}>
                                                {badgeVal}
                                            </span>
                                        )}
                                    </NavLink>
                                );
                            })}
                        </div>
                    ))}
                </nav>

                {/* User footer */}
                <div className="sidebar-footer">
                    <div className="sidebar-user" role="button" tabIndex={0} aria-label="Profil utilisateur">
                        <div className="user-avatar" aria-hidden="true">SM</div>
                        <div>
                            <div className="user-info-name">Sophie Martin</div>
                            <div className="user-info-role">Admin · Chef de projet</div>
                        </div>
                    </div>
                </div>
            </aside>
        </>
    );
}
