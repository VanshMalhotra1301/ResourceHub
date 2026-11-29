/**
 * BU Resource Hub - Authentication & Telemetry Module
 */

(function () {
    // 1. Auth Guard (Session Storage)
    const ssUser = sessionStorage.getItem('ss_user');
    if (!ssUser) {
        window.location.href = '/login';
        return;
    }

    let currentUser = null;
    try {
        currentUser = JSON.parse(ssUser);
    } catch (e) {
        sessionStorage.clear();
        window.location.href = '/login';
        return;
    }

    // Validate that the parsed user object has the minimum required fields
    if (!currentUser || typeof currentUser !== 'object' || !currentUser.email) {
        sessionStorage.clear();
        window.location.href = '/login';
        return;
    }

    window.currentUser = currentUser;

    // 1B. Proactive JWT Expiration Check & Silent Refresh
    function isJwtNearExpiry(token, bufferSec = 60) {
        if (!token || typeof token !== 'string') return true;
        const parts = token.split('.');
        if (parts.length !== 3) return false;
        try {
            const payload = JSON.parse(atob(parts[1].replace(/-/g, '+').replace(/_/g, '/')));
            if (!payload || !payload.exp) return false;
            return (payload.exp - bufferSec) <= Math.floor(Date.now() / 1000);
        } catch (e) {
            return false;
        }
    }

    window.reauthenticateSession = function () {
        sessionStorage.removeItem('ss_user');
        sessionStorage.removeItem('ss_token');
        sessionStorage.removeItem('ss_refresh_token');
        window.location.href = '/login?expired=1';
    };

    window.ssSessionReadyPromise = (async function ensureFreshToken() {
        const token = sessionStorage.getItem('ss_token');
        const refreshToken = sessionStorage.getItem('ss_refresh_token');
        if ((!token || isJwtNearExpiry(token, 60)) && refreshToken) {
            try {
                const res = await fetch('/api/auth/refresh', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ refresh_token: refreshToken })
                });
                const json = await res.json().catch(() => ({}));
                if (res.ok && json.success && json.session?.access_token) {
                    sessionStorage.setItem('ss_token', json.session.access_token);
                    if (json.session.refresh_token) {
                        sessionStorage.setItem('ss_refresh_token', json.session.refresh_token);
                    }
                    return true;
                }
            } catch (e) { /* handled by caller if 401 occurs */ }
        }
        return Boolean(sessionStorage.getItem('ss_token'));
    })();

    // 2. Populate User Profile in Navbar
    function updateUserNavbar() {
        if (!currentUser) return;
        const loginBtn = document.getElementById('login-btn');
        const userProfile = document.getElementById('user-profile');
        const userName = document.getElementById('user-name');
        const userAvatar = document.getElementById('user-avatar');

        if (loginBtn) loginBtn.classList.add('hidden');
        if (userProfile) {
            userProfile.classList.remove('hidden');
            userProfile.classList.add('flex');
        }

        const displayName = (currentUser.name || currentUser.full_name || currentUser.email?.split('@')[0] || 'User').trim();

        if (userName) {
            userName.innerText = displayName;
        }

        if (userAvatar) {
            // Generates initials like "VM" for "Vansh Malhotra", "SD" for "Samman Dev", etc.
            userAvatar.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(displayName)}&background=6366f1&color=fff&bold=true&size=128`;
            userAvatar.alt = displayName;
            userAvatar.title = displayName;
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', updateUserNavbar);
    } else {
        updateUserNavbar();
    }

    // 3. Sign Out Function
    window.signOut = async function () {
        try {
            await fetch('/api/logout', {
                method: 'POST',
                headers: { 'Authorization': 'Bearer ' + (sessionStorage.getItem('ss_token') || '') }
            });
        } catch (e) { /* non-blocking */ }

        sessionStorage.removeItem('ss_user');
        sessionStorage.removeItem('ss_token');
        sessionStorage.removeItem('ss_refresh_token');
        window.location.href = '/login';
    };

    // 4. Feature Tracking Telemetry (with efficient LRU-style cooldown)
    const _trackSent = new Map();
    const _TRACK_COOLDOWN = 5000; // 5s cooldown per unique event
    const _TRACK_MAX_ENTRIES = 500;

    window.trackFeatureUsage = async function (featureName, action) {
        if (!currentUser || !currentUser.id) return;
        // Validate UUID format
        if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(currentUser.id)) return;

        const key = currentUser.id + ':' + featureName + ':' + action;
        const now = Date.now();

        if (_trackSent.has(key) && now - _trackSent.get(key) < _TRACK_COOLDOWN) return;

        // LRU-style eviction: delete oldest entries when map grows too large
        if (_trackSent.size >= _TRACK_MAX_ENTRIES) {
            const cutoff = now - _TRACK_COOLDOWN * 2;
            for (const [k, v] of _trackSent) {
                if (v < cutoff) _trackSent.delete(k);
            }
            // If still too large, remove the oldest half
            if (_trackSent.size >= _TRACK_MAX_ENTRIES) {
                const entries = Array.from(_trackSent.entries());
                entries.sort((a, b) => a[1] - b[1]);
                const toRemove = Math.floor(entries.length / 2);
                for (let i = 0; i < toRemove; i++) {
                    _trackSent.delete(entries[i][0]);
                }
            }
        }

        _trackSent.set(key, now);

        try {
            const token = sessionStorage.getItem('ss_token') || '';
            const headers = { 'Content-Type': 'application/json' };
            if (token) {
                headers['Authorization'] = 'Bearer ' + token;
            }
            fetch('/api/track', {
                method: 'POST',
                headers: headers,
                body: JSON.stringify({
                    user_id: currentUser.id,
                    feature_name: featureName,
                    action: action
                }),
                keepalive: true
            }).catch(() => {});
        } catch (err) { /* non-critical */ }
    };

    // 5. Global Telemetry Event Delegation
    document.addEventListener('click', (e) => {
        if (e.target.closest('.sem-tab')) {
            trackFeatureUsage('Semester Tab', 'Viewed ' + e.target.closest('.sem-tab').textContent.trim());
        } else if (e.target.closest('.pomo-btn-start')) {
            trackFeatureUsage('Pomodoro Timer', 'Started Timer');
        } else if (e.target.closest('.pomo-btn-reset')) {
            trackFeatureUsage('Pomodoro Timer', 'Reset Timer');
        } else if (e.target.closest('.add-note-btn')) {
            trackFeatureUsage('Sticky Notes', 'Added New Note');
        } else if (e.target.closest('.sticky-note-del')) {
            trackFeatureUsage('Sticky Notes', 'Deleted Note');
        } else if (e.target.closest('[onclick*="toggleModal(\'cgpaModal\')"]') || e.target.closest('[onclick*="toggleModal(\\\'cgpaModal\\\')"]')) {
            trackFeatureUsage('CGPA Calculator', 'Opened Modal');
        } else if (e.target.closest('.bm-btn')) {
            trackFeatureUsage('Bookmarks', 'Toggled Bookmark on Resource');
        } else if (e.target.id === 'searchInput') {
            trackFeatureUsage('Search', 'Focused Search Bar');
        }
    });
})();
