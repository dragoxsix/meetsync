import { useState } from 'react';
import {
    CheckSquare, Plus, Trash2, Calendar, Users, Filter,
    ArrowUp, ArrowDown, Minus, Check, AlertCircle, BarChart2
} from 'lucide-react';
import { TASKS, MEETINGS } from '../data/mockData';
import { formatDateShort, getPriorityLabel, validateRequired, validateDate, generateId } from '../utils/helpers';

const PRIORITY_ICONS = {
    high: <ArrowUp size={13} aria-hidden="true" />,
    medium: <Minus size={13} aria-hidden="true" />,
    low: <ArrowDown size={13} aria-hidden="true" />,
};

const PRIORITY_CLASS = {
    high: 'badge-danger',
    medium: 'badge-warning',
    low: 'badge-info',
};

export default function Tasks() {
    const [tasks, setTasks] = useState(TASKS);
    const [filterStatus, setFilterStatus] = useState('all');
    const [filterPriority, setFilterPriority] = useState('all');
    const [sortBy, setSortBy] = useState('dueDate');
    const [showForm, setShowForm] = useState(false);
    const [form, setForm] = useState({ title: '', assignee: '', dueDate: '', priority: 'medium', meetingId: '', description: '' });
    const [formErrors, setFormErrors] = useState({});

    const toggleTask = (id) => {
        setTasks(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));
    };

    const deleteTask = (id) => {
        if (window.confirm('Supprimer cette tâche ?')) {
            setTasks(prev => prev.filter(t => t.id !== id));
        }
    };

    const validateForm = () => {
        const errors = {};
        const titleErr = validateRequired(form.title);
        if (titleErr) errors.title = titleErr;
        const assigneeErr = validateRequired(form.assignee);
        if (assigneeErr) errors.assignee = assigneeErr;
        const dateErr = validateDate(form.dueDate);
        if (dateErr) errors.dueDate = dateErr;
        return errors;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const errors = validateForm();
        if (Object.keys(errors).length > 0) { setFormErrors(errors); return; }

        const newTask = {
            id: generateId(),
            title: form.title.trim(),
            assignee: form.assignee.trim(),
            dueDate: form.dueDate,
            priority: form.priority,
            done: false,
            meetingId: form.meetingId || null,
            meetingTitle: form.meetingId ? MEETINGS.find(m => m.id === parseInt(form.meetingId))?.title : '',
            description: form.description.trim(),
        };

        setTasks(prev => [newTask, ...prev]);
        setForm({ title: '', assignee: '', dueDate: '', priority: 'medium', meetingId: '', description: '' });
        setFormErrors({});
        setShowForm(false);
    };

    // Filter & Sort
    const filtered = tasks
        .filter(t => {
            if (filterStatus === 'pending') return !t.done;
            if (filterStatus === 'done') return t.done;
            return true;
        })
        .filter(t => filterPriority === 'all' || t.priority === filterPriority)
        .sort((a, b) => {
            if (sortBy === 'dueDate') return new Date(a.dueDate) - new Date(b.dueDate);
            if (sortBy === 'priority') {
                const order = { high: 0, medium: 1, low: 2 };
                return order[a.priority] - order[b.priority];
            }
            return a.title.localeCompare(b.title);
        });

    const doneCount = tasks.filter(t => t.done).length;
    const totalCount = tasks.length;
    const pct = Math.round((doneCount / totalCount) * 100);

    return (
        <main className="page animate-fade-up" id="tasks-page">
            <div className="page-header">
                <h1>Liste des <span className="gradient-text">Tâches</span></h1>
                <p>Action items extraits de vos réunions. {doneCount}/{totalCount} tâches complétées.</p>
            </div>

            {/* Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12, marginBottom: 20 }}>
                {[
                    { label: 'En cours', val: tasks.filter(t => !t.done).length, cls: 'badge-warning', icon: AlertCircle },
                    { label: 'Complétées', val: doneCount, cls: 'badge-success', icon: Check },
                    { label: 'Haute priorité', val: tasks.filter(t => t.priority === 'high' && !t.done).length, cls: 'badge-danger', icon: ArrowUp },
                ].map((s, i) => {
                    const Icon = s.icon;
                    return (
                        <div className="card" key={i} style={{ padding: '14px 18px', display: 'flex', alignItems: 'center', gap: 14 }}>
                            <Icon size={20} color={s.cls.includes('success') ? 'var(--success)' : s.cls.includes('warning') ? 'var(--warning)' : 'var(--danger)'} aria-hidden="true" />
                            <div>
                                <div style={{ fontSize: '1.4rem', fontWeight: 800, lineHeight: 1 }}>{s.val}</div>
                                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{s.label}</div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Progress */}
            <div className="card" style={{ marginBottom: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                    <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Progression globale</span>
                    <span className="badge badge-accent">{pct}%</span>
                </div>
                <div className="progress-bar" role="progressbar" aria-valuenow={pct} aria-valuemin="0" aria-valuemax="100" aria-label={`${pct}% des tâches complétées`}>
                    <div className="progress-fill" style={{ width: `${pct}%` }} />
                </div>
            </div>

            {/* Filters + Add */}
            <div className="filter-bar">
                <div style={{ display: 'flex', gap: 8 }}>
                    {[['all', 'Toutes'], ['pending', 'En cours'], ['done', 'Terminées']].map(([val, label]) => (
                        <button key={val} type="button" className={`btn btn-sm ${filterStatus === val ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setFilterStatus(val)} aria-pressed={filterStatus === val}>
                            {label}
                        </button>
                    ))}
                </div>
                <select className="form-select" style={{ width: 'auto', padding: '7px 36px 7px 12px' }} value={filterPriority} onChange={e => setFilterPriority(e.target.value)} aria-label="Filtrer par priorité">
                    <option value="all">Toutes priorités</option>
                    <option value="high">Haute</option>
                    <option value="medium">Moyenne</option>
                    <option value="low">Basse</option>
                </select>
                <select className="form-select" style={{ width: 'auto', padding: '7px 36px 7px 12px' }} value={sortBy} onChange={e => setSortBy(e.target.value)} aria-label="Trier par">
                    <option value="dueDate">Trier : Échéance</option>
                    <option value="priority">Trier : Priorité</option>
                    <option value="title">Trier : Nom</option>
                </select>
                <button className="btn btn-primary btn-sm" onClick={() => setShowForm(f => !f)} style={{ marginLeft: 'auto' }} type="button" aria-expanded={showForm} aria-controls="add-task-form">
                    <Plus size={15} aria-hidden="true" />
                    Nouvelle tâche
                </button>
            </div>

            {/* New Task Form */}
            {showForm && (
                <div className="card animate-fade-up" id="add-task-form" style={{ marginBottom: 20 }}>
                    <h2 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 16 }}>Créer une nouvelle tâche</h2>
                    <form onSubmit={handleSubmit} noValidate style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                        <div className="form-group" style={{ gridColumn: '1/-1' }}>
                            <label className="form-label" htmlFor="task-title">Titre de la tâche *</label>
                            <input id="task-title" type="text" className={`form-input${formErrors.title ? ' error' : ''}`} placeholder="Ex: Mettre à jour la charte projet" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} maxLength={200} aria-required="true" aria-describedby={formErrors.title ? 'task-title-error' : undefined} />
                            {formErrors.title && <span id="task-title-error" className="form-error" role="alert">{formErrors.title}</span>}
                        </div>
                        <div className="form-group">
                            <label className="form-label" htmlFor="task-assignee">Responsable *</label>
                            <input id="task-assignee" type="text" className={`form-input${formErrors.assignee ? ' error' : ''}`} placeholder="Ex: Marie Dupont" value={form.assignee} onChange={e => setForm(f => ({ ...f, assignee: e.target.value }))} maxLength={100} aria-required="true" />
                            {formErrors.assignee && <span className="form-error" role="alert">{formErrors.assignee}</span>}
                        </div>
                        <div className="form-group">
                            <label className="form-label" htmlFor="task-date">Échéance *</label>
                            <input id="task-date" type="date" className={`form-input${formErrors.dueDate ? ' error' : ''}`} value={form.dueDate} onChange={e => setForm(f => ({ ...f, dueDate: e.target.value }))} aria-required="true" />
                            {formErrors.dueDate && <span className="form-error" role="alert">{formErrors.dueDate}</span>}
                        </div>
                        <div className="form-group">
                            <label className="form-label" htmlFor="task-priority">Priorité</label>
                            <select id="task-priority" className="form-select" value={form.priority} onChange={e => setForm(f => ({ ...f, priority: e.target.value }))}>
                                <option value="high">Haute</option>
                                <option value="medium">Moyenne</option>
                                <option value="low">Basse</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label className="form-label" htmlFor="task-meeting">Réunion associée</label>
                            <select id="task-meeting" className="form-select" value={form.meetingId} onChange={e => setForm(f => ({ ...f, meetingId: e.target.value }))}>
                                <option value="">Aucune réunion</option>
                                {MEETINGS.map(m => <option key={m.id} value={m.id}>{m.title}</option>)}
                            </select>
                        </div>
                        <div className="form-group" style={{ gridColumn: '1/-1' }}>
                            <label className="form-label" htmlFor="task-desc">Description</label>
                            <textarea id="task-desc" className="form-textarea" placeholder="Décrivez la tâche en détail…" value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} rows={2} maxLength={500} />
                        </div>
                        <div style={{ gridColumn: '1/-1', display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
                            <button type="button" className="btn btn-ghost" onClick={() => setShowForm(false)}>Annuler</button>
                            <button type="submit" className="btn btn-primary"><Check size={15} /> Créer la tâche</button>
                        </div>
                    </form>
                </div>
            )}

            {/* Task List */}
            <div className="card">
                {filtered.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: 40 }}>
                        <CheckSquare size={40} color="var(--text-muted)" style={{ margin: '0 auto 12px' }} aria-hidden="true" />
                        <p style={{ color: 'var(--text-muted)' }}>Aucune tâche ne correspond aux filtres actifs.</p>
                    </div>
                ) : (
                    <ul role="list" aria-label="Liste des tâches" style={{ listStyle: 'none' }}>
                        {filtered.map(task => (
                            <li key={task.id} role="listitem">
                                <div className="task-item" onClick={() => toggleTask(task.id)}>
                                    <div
                                        className={`task-check${task.done ? ' done' : ''}`}
                                        role="checkbox"
                                        aria-checked={task.done}
                                        aria-label={`Tâche ${task.done ? 'complétée' : 'en cours'}: ${task.title}`}
                                        tabIndex={0}
                                        onKeyDown={e => e.key === 'Enter' && toggleTask(task.id)}
                                    >
                                        {task.done && <Check size={12} aria-hidden="true" />}
                                    </div>
                                    <div className="task-content">
                                        <div className={`task-title${task.done ? ' done' : ''}`}>{task.title}</div>
                                        <div className="task-meta">
                                            <span><Users size={11} aria-hidden="true" />{task.assignee}</span>
                                            <span><Calendar size={11} aria-hidden="true" />{formatDateShort(task.dueDate)}</span>
                                            {task.meetingTitle && (
                                                <span style={{ color: 'var(--accent)', fontSize: '0.72rem', maxWidth: 180, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                                    📋 {task.meetingTitle}
                                                </span>
                                            )}
                                            <span className={`badge ${PRIORITY_CLASS[task.priority]}`} style={{ fontSize: '0.65rem', padding: '1px 7px' }}>
                                                {PRIORITY_ICONS[task.priority]}{getPriorityLabel(task.priority)}
                                            </span>
                                        </div>
                                        {task.description && (
                                            <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: 4, lineHeight: 1.5 }}>{task.description}</p>
                                        )}
                                    </div>
                                    <button
                                        className="btn btn-ghost btn-sm no-print"
                                        onClick={e => { e.stopPropagation(); deleteTask(task.id); }}
                                        aria-label={`Supprimer la tâche: ${task.title}`}
                                        title="Supprimer"
                                        style={{ flexShrink: 0, color: 'var(--text-muted)' }}
                                    >
                                        <Trash2 size={15} aria-hidden="true" />
                                    </button>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </main>
    );
}
