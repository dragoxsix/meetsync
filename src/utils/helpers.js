// Utility: sanitize HTML to prevent XSS
export function sanitizeText(str) {
    if (typeof str !== 'string') return '';
    return str
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#x27;')
        .replace(/\//g, '&#x2F;');
}

// Format date to French locale
export function formatDate(dateStr) {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    return d.toLocaleDateString('fr-FR', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });
}

// Format short date
export function formatDateShort(dateStr) {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    return d.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

// Validate non-empty string (client-side)
export function validateRequired(value) {
    if (!value || value.toString().trim().length === 0) {
        return 'Ce champ est requis.';
    }
    return null;
}

// Validate date format
export function validateDate(value) {
    const required = validateRequired(value);
    if (required) return required;
    const d = new Date(value);
    if (isNaN(d.getTime())) return 'Date invalide.';
    return null;
}

// Get priority color class
export function getPriorityClass(priority) {
    switch (priority) {
        case 'high': return 'badge-danger';
        case 'medium': return 'badge-warning';
        case 'low': return 'badge-info';
        default: return 'badge-accent';
    }
}

// Get priority label in French
export function getPriorityLabel(priority) {
    switch (priority) {
        case 'high': return 'Haute';
        case 'medium': return 'Moyenne';
        case 'low': return 'Basse';
        default: return priority;
    }
}

// Get sentiment badge
export function getSentimentConfig(sentiment) {
    switch (sentiment) {
        case 'excellent': return { cls: 'badge-success', label: 'Excellent' };
        case 'positif': return { cls: 'badge-accent', label: 'Positif' };
        case 'neutre': return { cls: 'badge-warning', label: 'Neutre' };
        case 'négatif': return { cls: 'badge-danger', label: 'Négatif' };
        default: return { cls: 'badge-info', label: sentiment };
    }
}

// Truncate text safely
export function truncate(str, max = 120) {
    if (!str) return '';
    return str.length > max ? str.substring(0, max) + '…' : str;
}

// Generate unique ID
export function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

// Debounce
export function debounce(fn, delay) {
    let timer;
    return (...args) => {
        clearTimeout(timer);
        timer = setTimeout(() => fn(...args), delay);
    };
}
