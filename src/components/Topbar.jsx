import { Menu, Bell, Printer, Search, Moon } from 'lucide-react';
import { useLocation } from 'react-router-dom';

const PAGE_TITLES = {
    '/': 'Tableau de bord',
    '/wiki': 'Base de connaissances',
    '/ai': 'Conseil IA',
    '/tasks': 'Liste des tâches',
    '/transcription': 'Transcription',
    '/admin': 'Administration',
};

export default function Topbar({ onMenuClick }) {
    const location = useLocation();
    const title = PAGE_TITLES[location.pathname] || 'MeetSync';

    const handlePrint = () => window.print();

    return (
        <header className="topbar" role="banner">
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <button
                    className="hamburger"
                    onClick={onMenuClick}
                    aria-label="Ouvrir le menu de navigation"
                    aria-expanded="false"
                >
                    <Menu size={22} />
                </button>
                <h1 className="topbar-title" aria-live="polite">{title}</h1>
            </div>

            <div className="topbar-actions" role="toolbar" aria-label="Actions de la page">
                <button
                    className="icon-btn no-print"
                    aria-label="Rechercher"
                    title="Rechercher"
                >
                    <Search size={18} />
                </button>
                <button
                    className="icon-btn no-print"
                    aria-label="Notifications"
                    title="Notifications"
                    style={{ position: 'relative' }}
                >
                    <Bell size={18} />
                    <span
                        style={{
                            position: 'absolute',
                            top: '6px',
                            right: '6px',
                            width: '7px',
                            height: '7px',
                            borderRadius: '50%',
                            background: 'var(--accent)',
                            boxShadow: '0 0 6px var(--accent)',
                        }}
                        aria-hidden="true"
                    />
                </button>
                <button
                    className="icon-btn no-print"
                    onClick={handlePrint}
                    aria-label="Imprimer le compte rendu"
                    title="Imprimer"
                >
                    <Printer size={18} />
                </button>
            </div>
        </header>
    );
}
