const ChatbotKB = require('../../js/chatbot-kb');
const pyqManifest = require('../data/pyqManifest');
const { sanitizeString } = require('../utils/validators');
const { NotFoundError } = require('../utils/errors');

function parsePriceNum(priceStr) {
    if (!priceStr) return null;
    const m = String(priceStr).match(/(\d[\d,]*)/);
    return m ? parseInt(m[1].replace(/,/g, ''), 10) : null;
}

function parseDiscountNum(discountStr) {
    if (!discountStr) return 0;
    const m = String(discountStr).match(/(\d+)\s*%/);
    return m ? parseInt(m[1], 10) : 0;
}

function normalizePyqItem(p) {
    return {
        ...p,
        url: (p.status === 'ready' && p.localPath) ? p.localPath : (p.sourceUrl || p.url || '')
    };
}

function getPyqs({ semester, subject, courseCode, type, year, q, sortBy = 'year', sortOrder = 'desc', page = 1, limit = 20, offset = 0 } = {}) {
    const manifestPapers = pyqManifest.getAllPapers();
    let items = (manifestPapers.length ? manifestPapers : (ChatbotKB.library || [])).map(normalizePyqItem);

    if (semester) {
        const semNum = parseInt(semester, 10);
        if (semNum >= 1 && semNum <= 5) {
            items = items.filter(p => p.semester === semNum || (Array.isArray(p.semesters) && p.semesters.includes(semNum)));
        }
    }

    if (courseCode) {
        const ccQ = sanitizeString(courseCode, 40).toLowerCase();
        items = items.filter(p => (p.courseCode || '').toLowerCase().includes(ccQ));
    }

    if (subject) {
        const subQ = sanitizeString(subject, 100).toLowerCase();
        items = items.filter(p =>
            (p.subject || '').toLowerCase().includes(subQ) ||
            (p.displaySubject || '').toLowerCase().includes(subQ)
        );
    }

    if (type) {
        const typeQ = sanitizeString(type, 40).toLowerCase();
        items = items.filter(p =>
            (p.type || '').toLowerCase().includes(typeQ) ||
            (p.examType || '').toLowerCase().includes(typeQ) ||
            (p.paperTitle || '').toLowerCase().includes(typeQ)
        );
    }

    if (year) {
        const yearQ = sanitizeString(year, 10);
        items = items.filter(p => String(p.year || '') === yearQ || (p.paperTitle || '').includes(yearQ));
    }

    if (q) {
        const searchQ = sanitizeString(q, 100).toLowerCase();
        items = items.filter(p =>
            (p.title || '').toLowerCase().includes(searchQ) ||
            (p.subject || '').toLowerCase().includes(searchQ) ||
            (p.courseCode || '').toLowerCase().includes(searchQ) ||
            (p.paperTitle || '').toLowerCase().includes(searchQ)
        );
    }

    const dir = sortOrder === 'asc' ? 1 : -1;
    items.sort((a, b) => {
        if (sortBy === 'subject') {
            return dir * (a.subject || '').localeCompare(b.subject || '');
        }
        if (sortBy === 'semester') {
            return dir * ((a.semester || 0) - (b.semester || 0));
        }
        return dir * (parseInt(a.year || '0', 10) - parseInt(b.year || '0', 10));
    });

    const total = items.length;
    const paged = items.slice(offset, offset + limit);

    return {
        success: true,
        items: paged,
        pagination: {
            page,
            limit,
            total,
            totalPages: Math.max(1, Math.ceil(total / limit))
        }
    };
}

function getPyqById(idOrRef) {
    const cleanRef = sanitizeString(idOrRef, 160);
    const paper = pyqManifest.getPaperByRef(cleanRef);
    if (!paper) {
        throw new NotFoundError('PYQ paper not found in manifest.');
    }
    return {
        success: true,
        item: normalizePyqItem(paper)
    };
}

function getCourses({ semester, subject, educator, maxPrice, q, sortBy = 'title', sortOrder = 'asc', page = 1, limit = 20, offset = 0 } = {}) {
    let items = [...(ChatbotKB.courses || [])];

    if (semester) {
        const semNum = parseInt(semester, 10);
        if (semNum >= 1 && semNum <= 5) {
            items = items.filter(c => Array.isArray(c.semesters) && c.semesters.includes(semNum));
        }
    }

    if (subject) {
        const subQ = sanitizeString(subject, 100).toLowerCase();
        items = items.filter(c =>
            (c.canonicalSubject || '').toLowerCase().includes(subQ) ||
            (c.title || '').toLowerCase().includes(subQ) ||
            (c.subjects || []).some(s => s.toLowerCase().includes(subQ))
        );
    }

    if (educator) {
        const edQ = sanitizeString(educator, 100).toLowerCase();
        items = items.filter(c => (c.educator || '').toLowerCase().includes(edQ));
    }

    if (maxPrice !== undefined && maxPrice !== null && maxPrice !== '') {
        const cap = parseInt(maxPrice, 10);
        if (Number.isFinite(cap) && cap >= 0) {
            items = items.filter(c => {
                const priceNum = parsePriceNum(c.price);
                return priceNum !== null && priceNum <= cap;
            });
        }
    }

    if (q) {
        const searchQ = sanitizeString(q, 100).toLowerCase();
        items = items.filter(c =>
            (c.title || '').toLowerCase().includes(searchQ) ||
            (c.description || '').toLowerCase().includes(searchQ) ||
            (c.educator || '').toLowerCase().includes(searchQ)
        );
    }

    const dir = sortOrder === 'desc' ? -1 : 1;
    items.sort((a, b) => {
        if (sortBy === 'price') {
            return dir * ((parsePriceNum(a.price) ?? 999999) - (parsePriceNum(b.price) ?? 999999));
        }
        if (sortBy === 'discount') {
            return dir * (parseDiscountNum(a.discount) - parseDiscountNum(b.discount));
        }
        return dir * (a.title || '').localeCompare(b.title || '');
    });

    const total = items.length;
    const paged = items.slice(offset, offset + limit);

    return {
        success: true,
        items: paged,
        pagination: {
            page,
            limit,
            total,
            totalPages: Math.max(1, Math.ceil(total / limit))
        }
    };
}

function getSubjects({ semester } = {}) {
    const semesters = ChatbotKB.semesters || {};
    const result = [];

    for (const [semKey, list] of Object.entries(semesters)) {
        const semNum = parseInt(semKey.replace('sem', ''), 10);
        if (semester && parseInt(semester, 10) !== semNum) continue;
        for (const sub of (list || [])) {
            result.push({
                semester: semNum,
                name: sub.name,
                canonicalSubject: sub.canonicalSubject || sub.name,
                credits: sub.credits || '',
                description: sub.description || '',
                status: sub.status || 'Available',
                paperCount: Array.isArray(sub.papers) ? sub.papers.length : 0,
                courseLink: sub.courseLink || null
            });
        }
    }

    return {
        success: true,
        items: result,
        total: result.length
    };
}

module.exports = {
    getPyqs,
    getPyqById,
    getCourses,
    getSubjects
};
