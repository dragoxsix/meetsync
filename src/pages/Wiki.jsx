import { useState } from 'react';
import { BookOpen, Search, ChevronDown, ChevronUp, Tag, Calendar, ExternalLink } from 'lucide-react';
import { WIKI_ARTICLES } from '../data/mockData';
import { formatDateShort, sanitizeText } from '../utils/helpers';

export default function Wiki() {
    const [search, setSearch] = useState('');
    const [openIds, setOpenIds] = useState([1]);
    const [selectedCat, setSelectedCat] = useState('Tous');

    const categories = ['Tous', ...new Set(WIKI_ARTICLES.map(a => a.category))];

    const filtered = WIKI_ARTICLES.filter(article => {
        const matchSearch = search === '' ||
            article.title.toLowerCase().includes(search.toLowerCase()) ||
            article.content.toLowerCase().includes(search.toLowerCase()) ||
            article.tags.some(t => t.toLowerCase().includes(search.toLowerCase()));
        const matchCat = selectedCat === 'Tous' || article.category === selectedCat;
        return matchSearch && matchCat;
    });

    const toggle = (id) => {
        setOpenIds(prev =>
            prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
        );
    };

    // Render markdown-like content (basic)
    const renderContent = (content) => {
        const lines = content.split('\n');
        return lines.map((line, i) => {
            if (line.startsWith('## ')) return <h3 key={i} style={{ color: 'var(--text-primary)', fontSize: '1rem', marginTop: 14, marginBottom: 6 }}>{line.slice(3)}</h3>;
            if (line.startsWith('### ')) return <h4 key={i} style={{ color: 'var(--accent)', fontSize: '0.88rem', marginTop: 12, marginBottom: 4 }}>{line.slice(4)}</h4>;
            if (line.startsWith('**') && line.endsWith('**')) {
                return <p key={i} style={{ fontWeight: 700, color: 'var(--text-primary)', marginBottom: 4 }}>{line.slice(2, -2)}</p>;
            }
            if (line.startsWith('- ')) {
                const text = line.slice(2).replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
                return <li key={i} style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: 3, marginLeft: 16 }} dangerouslySetInnerHTML={{ __html: text }} />;
            }
            if (line.trim() === '') return <br key={i} />;
            const text = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/`(.*?)`/g, '<code style="background:var(--bg-primary);padding:2px 6px;border-radius:4px;font-family:var(--font-mono);font-size:0.8em">$1</code>');
            return <p key={i} style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: 6, lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: text }} />;
        });
    };

    return (
        <main className="page animate-fade-up" id="wiki-page">
            <div className="page-header">
                <h1>Base de <span className="gradient-text">Connaissances</span></h1>
                <p>Documentation, guides et bonnes pratiques pour optimiser vos réunions.</p>
            </div>

            {/* Search & Filter */}
            <div className="filter-bar" role="search">
                <div style={{ position: 'relative', flex: 1, minWidth: 240 }}>
                    <Search size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} aria-hidden="true" />
                    <input
                        type="search"
                        className="form-input"
                        placeholder="Rechercher dans le wiki…"
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        style={{ paddingLeft: 36 }}
                        aria-label="Rechercher dans le wiki"
                    />
                </div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {categories.map(cat => (
                        <button
                            key={cat}
                            className={`btn btn-sm ${selectedCat === cat ? 'btn-primary' : 'btn-secondary'}`}
                            onClick={() => setSelectedCat(cat)}
                            type="button"
                            aria-pressed={selectedCat === cat}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            {/* Stats bar */}
            <div style={{ display: 'flex', gap: 24, marginBottom: 20, padding: '14px 20px', background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-primary)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <BookOpen size={16} color="var(--accent)" aria-hidden="true" />
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}><strong style={{ color: 'var(--text-primary)' }}>{WIKI_ARTICLES.length}</strong> articles</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Tag size={16} color="var(--info)" aria-hidden="true" />
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}><strong style={{ color: 'var(--text-primary)' }}>{categories.length - 1}</strong> catégories</span>
                </div>
                <div style={{ marginLeft: 'auto', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    {filtered.length} résultat{filtered.length !== 1 ? 's' : ''}
                </div>
            </div>

            {/* Articles */}
            <div role="list" aria-label="Articles du wiki">
                {filtered.length === 0 ? (
                    <div className="card" style={{ textAlign: 'center', padding: 40 }}>
                        <BookOpen size={40} color="var(--text-muted)" style={{ margin: '0 auto 12px' }} aria-hidden="true" />
                        <p style={{ color: 'var(--text-muted)' }}>Aucun article trouvé pour « {search} »</p>
                    </div>
                ) : (
                    filtered.map(article => {
                        const isOpen = openIds.includes(article.id);
                        return (
                            <div key={article.id} className="wiki-article" role="listitem">
                                <div
                                    className="wiki-article-header"
                                    onClick={() => toggle(article.id)}
                                    role="button"
                                    tabIndex={0}
                                    onKeyDown={e => e.key === 'Enter' && toggle(article.id)}
                                    aria-expanded={isOpen}
                                    aria-controls={`wiki-body-${article.id}`}
                                    id={`wiki-header-${article.id}`}
                                >
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, flex: 1, minWidth: 0 }}>
                                        <div style={{ padding: '7px', background: 'var(--accent-dim)', borderRadius: 'var(--radius-sm)', flexShrink: 0 }}>
                                            <BookOpen size={16} color="var(--accent)" aria-hidden="true" />
                                        </div>
                                        <div style={{ minWidth: 0 }}>
                                            <h3 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: 3, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                                {article.title}
                                            </h3>
                                            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                                                <span className="badge badge-accent" style={{ fontSize: '0.65rem' }}>{article.category}</span>
                                                {article.tags.map(tag => (
                                                    <span key={tag} style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 3 }}>
                                                        <Tag size={10} aria-hidden="true" />#{tag}
                                                    </span>
                                                ))}
                                                <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 3 }}>
                                                    <Calendar size={10} aria-hidden="true" />Mis à jour le {formatDateShort(article.updatedAt)}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    <div style={{ color: 'var(--text-muted)', flexShrink: 0 }}>
                                        {isOpen ? <ChevronUp size={18} aria-hidden="true" /> : <ChevronDown size={18} aria-hidden="true" />}
                                    </div>
                                </div>
                                <div
                                    className={`wiki-article-body${isOpen ? ' open' : ''}`}
                                    id={`wiki-body-${article.id}`}
                                    role="region"
                                    aria-labelledby={`wiki-header-${article.id}`}
                                >
                                    <div style={{ paddingTop: 4 }}>{renderContent(article.content)}</div>
                                </div>
                            </div>
                        );
                    })
                )}
            </div>
        </main>
    );
}
