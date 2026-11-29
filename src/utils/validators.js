const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isValidUUID(str) {
    return typeof str === 'string' && UUID_REGEX.test(str);
}

function isValidEmail(email) {
    return typeof email === 'string' && EMAIL_REGEX.test(email.trim()) && email.trim().length <= 254;
}

function normalizeEmail(email) {
    return sanitizeString(email, 254).toLowerCase();
}

function stripControlChars(str) {
    if (typeof str !== 'string') return '';
    // Remove ASCII control characters except standard whitespace (\t, \n, \r)
    return str.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '');
}

function sanitizeString(str, maxLen = 200) {
    if (typeof str !== 'string') return '';
    return stripControlChars(str).trim().substring(0, maxLen);
}

function validatePagination(query = {}, defaults = { page: 1, limit: 20, maxLimit: 100 }) {
    const rawPage = parseInt(query.page, 10);
    const rawLimit = parseInt(query.limit, 10);
    const page = Number.isFinite(rawPage) && rawPage > 0 ? rawPage : defaults.page;
    const limit = Number.isFinite(rawLimit) && rawLimit > 0
        ? Math.min(rawLimit, defaults.maxLimit)
        : defaults.limit;
    const offset = (page - 1) * limit;
    return { page, limit, offset };
}

module.exports = {
    isValidUUID,
    isValidEmail,
    normalizeEmail,
    stripControlChars,
    sanitizeString,
    validatePagination
};
