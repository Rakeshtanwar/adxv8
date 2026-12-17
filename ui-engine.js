(function () {
    const firebaseConfig = {
        apiKey: "AIzaSyDok_FDYb5RnJZDLbO-1n2WzN2Tgp0uyqc",
        projectId: "the-tomorrow-b0a49"
    };
    const CACHE_KEY = 'ui_engine_cache_v10';
    const CACHE_TTL = 10 * 60 * 1000; // 10 minutes cache (saves ~90% Firebase reads)

    // =========================================================
    // 1. ADSENSE-STYLE STEALTH CSS (AUTO DARK & LIGHT)
    // =========================================================
    const injectStyles = () => {
        if (document.getElementById('ui-eng-v10-css')) return;
        const style = document.createElement('style');
        style.id = 'ui-eng-v10-css';
        style.innerHTML = `
            :root {
                --ui-bg: #ffffff; --ui-surf: #f8f9fa; --ui-bdr: #dadce0;
                --ui-txt: #202124; --ui-mut: #5f6368; --ui-blue: #1a73e8;
                --ui-tg: #0088cc; --ui-shd: 0 1px 3px rgba(60,64,67,0.12);
            }
            @media (prefers-color-scheme: dark) {
                :root {
                    --ui-bg: #1f1f1f; --ui-surf: #28292a; --ui-bdr: #3c4043;
                    --ui-txt: #e8eaed; --ui-mut: #9aa0a6; --ui-blue: #8ab4f8;
                    --ui-shd: 0 2px 8px rgba(0,0,0,0.4);
                }
            }
            .ui-wrap { width: 100%; margin: 16px auto; font-family: 'Roboto', 'Inter', system-ui, sans-serif; }
            .ui-wrap * { box-sizing: border-box; }
            .ui-skel { width: 100%; min-height: 106px; border-radius: 8px; border: 1px solid var(--ui-bdr); background: linear-gradient(90deg, var(--ui-surf) 25%, var(--ui-bg) 50%, var(--ui-surf) 75%); background-size: 200% 100%; animation: uiShim 1.4s infinite linear; }
            @keyframes uiShim { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }
            .ui-fade { animation: uiFade 0.35s ease forwards; }
            @keyframes uiFade { from { opacity: 0; } to { opacity: 1; } }

            /* Display Banner & In-Article Native */
            .ui-card {
                position: relative; display: flex; align-items: center; gap: 16px; width: 100%;
                background: var(--ui-bg); border: 1px solid var(--ui-bdr); border-radius: 8px;
                padding: 14px 16px; text-decoration: none; color: var(--ui-txt);
                box-shadow: var(--ui-shd); transition: box-shadow 0.2s, border-color 0.2s; overflow: hidden;
            }
            .ui-card:hover { border-color: var(--ui-mut); box-shadow: 0 4px 14px rgba(60,64,67,0.18); }
            .ui-badge {
                position: absolute; top: 0; right: 0; display: inline-flex; align-items: center; gap: 4px;
                background: var(--ui-surf); color: var(--ui-mut); font-size: 10px; font-weight: 500;
                padding: 2px 7px; border-bottom-left-radius: 6px; border-left: 1px solid var(--ui-bdr); border-bottom: 1px solid var(--ui-bdr);
            }
            .ui-badge-i { display: inline-flex; align-items: center; justify-content: center; width: 12px; height: 12px; border-radius: 50%; border: 1px solid #00aecd; color: #00aecd; font-size: 8px; font-weight: 700; }
            .ui-media { width: 130px; height: 86px; border-radius: 6px; overflow: hidden; background: var(--ui-surf); flex-shrink: 0; }
            .ui-media img { width: 100%; height: 100%; object-fit: cover; display: block; }
            .ui-card.ui-native .ui-media { width: 190px; height: 118px; }
            .ui-body { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 4px; }
            .ui-kicker { font-size: 11px; color: var(--ui-mut); display: flex; align-items: center; gap: 6px; }
            .ui-pill-tag { font-size: 10px; font-weight: 700; color: var(--ui-txt); border: 1px solid var(--ui-bdr); padding: 0 4px; border-radius: 3px; }
            .ui-title { font-size: 16px; font-weight: 600; color: var(--ui-txt); margin: 0; line-height: 1.3; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
            .ui-desc { font-size: 13px; color: var(--ui-mut); margin: 0; line-height: 1.45; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
            .ui-cta { display: inline-flex; align-items: center; justify-content: center; padding: 9px 18px; border-radius: 20px; background: var(--ui-cta-bg, var(--ui-blue)); color: #fff; font-size: 13px; font-weight: 600; white-space: nowrap; }
            .ui-prog { position: absolute; bottom: 0; left: 0; height: 2px; background: var(--ui-cta-bg, var(--ui-blue)); opacity: 0.45; animation: uiProg 9s linear forwards; }
            @keyframes uiProg { from { width: 0%; } to { width: 100%; } }

            /* Multiplex 4-Card Responsive Grid */
            .ui-mpx-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
            .ui-mpx-card {
                display: flex; flex-direction: column; background: var(--ui-bg); border: 1px solid var(--ui-bdr);
                border-radius: 8px; overflow: hidden; text-decoration: none; color: var(--ui-txt); box-shadow: var(--ui-shd);
                transition: transform 0.2s ease;
            }
            .ui-mpx-card:hover { transform: translateY(-2px); border-color: var(--ui-mut); }
            .ui-mpx-img { width: 100%; height: 135px; object-fit: cover; background: var(--ui-surf); }
            .ui-mpx-body { padding: 10px 12px; display: flex; flex-direction: column; gap: 4px; }
            .ui-mpx-body .ui-title { font-size: 14px; }

            /* Sticky Bottom Anchor */
            .ui-sticky-bar {
                position: fixed; bottom: 0; left: 0; right: 0; z-index: 999990;
                background: var(--ui-bg); border-top: 1px solid var(--ui-bdr);
                padding: 8px 14px; display: flex; align-items: center; justify-content: space-between; gap: 12px;
                box-shadow: 0 -4px 18px rgba(0,0,0,0.12);
            }
            .ui-sticky-link { display: flex; align-items: center; gap: 10px; text-decoration: none; color: var(--ui-txt); flex: 1; min-width: 0; }
            .ui-sticky-thumb { width: 42px; height: 42px; border-radius: 6px; object-fit: cover; flex-shrink: 0; }

            /* Vignette Popup */
            .ui-vig-bg { position: fixed; inset: 0; z-index: 9999999; background: rgba(32,33,36,0.72); backdrop-filter: blur(8px); display: flex; align-items: center; justify-content: center; padding: 20px; }
            .ui-vig-box { width: 100%; max-width: 390px; background: var(--ui-bg); border: 1px solid var(--ui-bdr); border-radius: 12px; overflow: hidden; box-shadow: 0 20px 50px rgba(0,0,0,0.35); }
            .ui-vig-top { display: flex; justify-content: space-between; align-items: center; padding: 8px 12px; background: var(--ui-surf); border-bottom: 1px solid var(--ui-bdr); font-size: 11px; color: var(--ui-mut); }
            .ui-vig-close { background: transparent; border: none; color: var(--ui-txt); font-size: 16px; cursor: pointer; }
            .ui-vig-body { display: block; text-decoration: none; color: var(--ui-txt); padding: 16px; text-align: center; }
            .ui-vig-img { width: 100%; height: 175px; object-fit: cover; border-radius: 8px; margin-bottom: 12px; }

            /* Telegram Pill */
            .ui-tg-pill {
                position: fixed; bottom: 72px; right: 16px; z-index: 999995; background: var(--ui-tg); color: #fff;
                padding: 10px 16px 10px 12px; border-radius: 50px; display: flex; align-items: center; gap: 8px;
                font-size: 13px; font-weight: 600; text-decoration: none; box-shadow: 0 6px 20px rgba(0,136,204,0.35);
            }

            @media (max-width: 600px) {
                .ui-card, .ui-card.ui-native { flex-direction: column; align-items: stretch; padding: 12px; gap: 10px; }
                .ui-media, .ui-card.ui-native .ui-media { width: 100%; height: 160px; }
                .ui-cta { width: 100%; border-radius: 8px; }
                .ui-mpx-grid { grid-template-columns: 1fr; }
            }
        `;
        document.head.appendChild(style);
    };

    // =========================================================
    // 2. FIREBASE LOADER & 10-MIN LOCALSTORAGE CACHE
    // =========================================================
    function loadFirebase(cb) {
        if (window.firebase && window.firebase.firestore) {
            if (!firebase.apps.length) firebase.initializeApp(firebaseConfig);
            return cb(firebase.firestore());
        }
        const s1 = document.createElement('script');
        s1.src = "https://www.gstatic.com/firebasejs/8.10.1/firebase-app.js";
        document.head.appendChild(s1);
        s1.onload = () => {
            const s2 = document.createElement('script');
            s2.src = "https://www.gstatic.com/firebasejs/8.10.1/firebase-firestore.js";
            document.head.appendChild(s2);
            s2.onload = () => {
                if (!firebase.apps.length) firebase.initializeApp(firebaseConfig);
                cb(firebase.firestore());
            };
        };
    }

    async function getCachedUnits(db) {
        try {
            const raw = localStorage.getItem(CACHE_KEY);
            if (raw) {
                const parsed = JSON.parse(raw);
                if (Date.now() - parsed.ts < CACHE_TTL && Array.isArray(parsed.data)) return parsed.data;
            }
        } catch {}
        const snap = await db.collection("ad_units").get();
        const data = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        try { localStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data })); } catch {}
        return data;
    }

    // =========================================================
    // 3. TARGETING, AUTO-UTM, ANTI-FRAUD TRACKING
    // =========================================================
    const countedImps = new Set();

    function isEligible(ad) {
        if (ad.status === 'paused') return false;
        if (ad.expiry_date && ad.expiry_date < new Date().toISOString().split('T')[0]) return false;

        // Device check
        const isMob = window.innerWidth <= 768 || /Mobi|Android|iPhone/i.test(navigator.userAgent);
        if (ad.device === 'mobile' && !isMob) return false;
        if (ad.device === 'desktop' && isMob) return false;

        // Domain targeting
        if (ad.allowed_domains && ad.allowed_domains.trim()) {
            const host = window.location.hostname.toLowerCase();
            const allowed = ad.allowed_domains.toLowerCase().split(',').map(d => d.trim()).filter(Boolean);
            if (allowed.length && !allowed.some(d => host.includes(d))) return false;
        }

        // URL keyword targeting
        if (ad.url_keyword && ad.url_keyword.trim()) {
            if (!window.location.href.toLowerCase().includes(ad.url_keyword.trim().toLowerCase())) return false;
        }
        return true;
    }

    function weightedQueue(list) {
        if (list.length <= 1) return list;
        const pool = [];
        list.forEach(a => { for (let i = 0; i < Math.max(1, Math.min(10, Number(a.weight) || 5)); i++) pool.push(a); });
        for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
        const seen = new Set();
        return pool.filter(a => !seen.has(a.id) && seen.add(a.id));
    }

    function buildUtmUrl(url, name) {
        if (!url || url === '#') return '#';
        try {
            const u = new URL(url);
            if (!u.searchParams.has('utm_source')) u.searchParams.set('utm_source', 'custom_ad_network');
            if (!u.searchParams.has('utm_campaign') && name) u.searchParams.set('utm_campaign', name.replace(/\s+/g, '_').toLowerCase());
            return u.toString();
        } catch { return url; }
    }

    function domainOf(url) { try { return new URL(url).hostname.replace(/^www\./, ''); } catch { return 'Sponsored'; } }

    function trackImp(db, id) {
        if (!id || countedImps.has(id)) return;
        countedImps.add(id);
        db.collection("ad_units").doc(id).update({ impressions: firebase.firestore.FieldValue.increment(1) }).catch(() => {});
    }

    // Anti-Fraud Click Protection (Max 1 valid click per ad per session)
    function trackClick(db, id) {
        if (!id) return;
        const key = 'ui_clk_' + id;
        if (sessionStorage.getItem(key)) return;
        sessionStorage.setItem(key, '1');
        db.collection("ad_units").doc(id).update({ clicks: firebase.firestore.FieldValue.increment(1) }).catch(() => {});
    }

    function observeEl(el, db, id) {
        if (!('IntersectionObserver' in window)) return trackImp(db, id);
        const obs = new IntersectionObserver((entries, o) => {
            entries.forEach(e => { if (e.isIntersecting) { trackImp(db, id); o.unobserve(e.target); } });
        }, { threshold: 0.4 });
        obs.observe(el);
    }

    function renderCard(ad, format) {
        const href = buildUtmUrl(ad.target_url, ad.unit_name);
        return `
            <a href="${href}" target="_blank" rel="noopener sponsored" class="ui-card ${format === 'native_article' ? 'ui-native' : ''} ui-fade" data-uid-track="${ad.id}" style="--ui-cta-bg:${ad.bg_color || '#1a73e8'};">
                <div class="ui-badge"><span class="ui-badge-i">i</span><span>Ad</span></div>
                ${ad.image ? `<div class="ui-media"><img src="${ad.image}" alt="" loading="lazy"></div>` : ''}
                <div class="ui-body">
                    <div class="ui-kicker"><span class="ui-pill-tag">Ad</span><span>${domainOf(ad.target_url)}</span></div>
                    <h3 class="ui-title">${ad.title || 'Featured'}</h3>
                    <p class="ui-desc">${ad.desc || ''}</p>
                </div>
                <div><span class="ui-cta">${ad.btn_text || 'Open'}</span></div>
                <div class="ui-prog"></div>
            </a>`;
    }

    // =========================================================
    // 4. MASTER ENGINE
    // =========================================================
    async function runEngine(db) {
        document.addEventListener('click', e => {
            const el = e.target.closest('[data-uid-track]');
            if (el) trackClick(db, el.getAttribute('data-uid-track'));
        });

        const rawAds = await getCachedUnits(db);
        const eligible = rawAds.filter(isEligible);

        const banners = weightedQueue(eligible.filter(a => a.type === 'banner'));
        const natives = weightedQueue(eligible.filter(a => a.type === 'native_article'));
        const multiplex = weightedQueue(eligible.filter(a => a.type === 'multiplex'));
        const stickies = weightedQueue(eligible.filter(a => a.type === 'sticky_anchor'));
        const popups = weightedQueue(eligible.filter(a => a.type === 'popup'));
        const telegrams = eligible.filter(a => a.type === 'telegram');
        const downloads = eligible.filter(a => a.type === 'direct_download');

        // 1. Dynamic Slots (Supports both new .ui-slot and legacy .ad-serve-dynamic)
        document.querySelectorAll('.ui-slot, .ad-serve-dynamic').forEach(slot => {
            const fmt = slot.getAttribute('data-format');
            if (fmt === 'multiplex') {
                const cards = (multiplex.length ? multiplex : natives).slice(0, 4);
                if (!cards.length) { slot.innerHTML = ''; return; }
                slot.innerHTML = `<div class="ui-wrap"><div class="ui-mpx-grid">${cards.map(c => `
                    <a href="${buildUtmUrl(c.target_url, c.unit_name)}" target="_blank" rel="noopener sponsored" class="ui-mpx-card" data-uid-track="${c.id}">
                        ${c.image ? `<img src="${c.image}" class="ui-mpx-img" loading="lazy">` : ''}
                        <div class="ui-mpx-body">
                            <div class="ui-kicker"><span class="ui-pill-tag">Ad</span><span>${domainOf(c.target_url)}</span></div>
                            <h4 class="ui-title">${c.title || 'Recommended'}</h4>
                        </div>
                    </a>`).join('')}</div></div>`;
                cards.forEach(c => observeEl(slot, db, c.id));
                return;
            }

            const list = fmt === 'banner' ? banners : natives;
            if (!list.length) { slot.innerHTML = ''; return; }
            let idx = 0;
            const draw = () => {
                const ad = list[idx];
                slot.innerHTML = `<div class="ui-wrap">${renderCard(ad, fmt)}</div>`;
                observeEl(slot, db, ad.id);
            };
            draw();
            if (list.length > 1) setInterval(() => { if (!document.hidden) { idx = (idx + 1) % list.length; draw(); } }, 9000);
        });

        // 2. Sticky Bottom Anchor Banner
        if (stickies.length && !sessionStorage.getItem('ui_sticky_off')) {
            const st = stickies[0];
            document.body.insertAdjacentHTML('beforeend', `
                <div class="ui-sticky-bar" id="uiStickyBar">
                    <a href="${buildUtmUrl(st.target_url, st.unit_name)}" target="_blank" rel="noopener sponsored" class="ui-sticky-link" data-uid-track="${st.id}">
                        ${st.image ? `<img src="${st.image}" class="ui-sticky-thumb">` : ''}
                        <div style="min-width:0;">
                            <div class="ui-title" style="font-size:13.5px;">${st.title || st.unit_name}</div>
                            <div class="ui-desc" style="font-size:11.5px; -webkit-line-clamp:1;">${st.desc || domainOf(st.target_url)}</div>
                        </div>
                    </a>
                    <a href="${buildUtmUrl(st.target_url, st.unit_name)}" target="_blank" class="ui-cta" style="padding:7px 14px; font-size:12px; --ui-cta-bg:${st.bg_color || '#1a73e8'};" data-uid-track="${st.id}">${st.btn_text || 'Open'}</a>
                    <button onclick="document.getElementById('uiStickyBar').remove(); sessionStorage.setItem('ui_sticky_off','1');" style="background:none;border:none;color:var(--ui-mut);font-size:16px;cursor:pointer;">✕</button>
                </div>`);
            trackImp(db, st.id);
        }

        // 3. Vignette Popup + Desktop Exit-Intent (12h Frequency Cap)
        const lastPop = Number(localStorage.getItem('ui_vig_ts') || 0);
        if (popups.length && (Date.now() - lastPop > 12 * 3600 * 1000)) {
            let shown = false;
            const showPopup = () => {
                if (shown) return; shown = true;
                const ad = popups[0];
                const el = document.createElement('div');
                el.className = 'ui-wrap ui-vig-bg';
                el.innerHTML = `
                    <div class="ui-vig-box">
                        <div class="ui-vig-top"><span>Sponsored · ${domainOf(ad.target_url)}</span><button class="ui-vig-close" id="uiVigX">✕</button></div>
                        <a href="${buildUtmUrl(ad.target_url, ad.unit_name)}" target="_blank" rel="noopener sponsored" class="ui-vig-body" data-uid-track="${ad.id}" style="--ui-cta-bg:${ad.bg_color || '#1a73e8'};">
                            ${ad.image ? `<img src="${ad.image}" class="ui-vig-img">` : ''}
                            <h3 class="ui-title" style="margin-bottom:6px;">${ad.title || 'Special Offer'}</h3>
                            <p class="ui-desc" style="margin-bottom:14px;">${ad.desc || ''}</p>
                            <span class="ui-cta" style="width:100%; border-radius:8px;">${ad.btn_text || 'Visit'}</span>
                        </a>
                    </div>`;
                document.body.appendChild(el);
                trackImp(db, ad.id);
                document.getElementById('uiVigX').onclick = () => { el.remove(); localStorage.setItem('ui_vig_ts', String(Date.now())); };
            };
            setTimeout(showPopup, 4000);
            document.addEventListener('mouseleave', e => { if (e.clientY < 10) showPopup(); }, { once: true });
        }

        // 4. Direct Download Rotation Buttons (.ui-action-btn & legacy .ad-serve-btn)
        document.querySelectorAll('.ui-action-btn[data-uid], .ad-serve-btn[data-ad-id]').forEach(btn => {
            const id = btn.getAttribute('data-uid') || btn.getAttribute('data-ad-id');
            const ad = downloads.find(a => a.id === id);
            if (!ad) return;
            btn.addEventListener('click', e => {
                e.preventDefault();
                trackClick(db, ad.id);
                const links = Array.isArray(ad.ad_links) ? ad.ad_links : [];
                const k = 'ui_dl_' + ad.id, step = Number(sessionStorage.getItem(k) || 0);
                if (step < links.length) { sessionStorage.setItem(k, String(step + 1)); window.open(links[step], '_blank'); }
                else { sessionStorage.removeItem(k); window.location.href = buildUtmUrl(ad.target_url, ad.unit_name); }
            });
        });

        // 5. Telegram Pill
        if (telegrams.length && !sessionStorage.getItem('ui_tg_off')) {
            const tg = telegrams[0];
            document.body.insertAdjacentHTML('beforeend', `
                <a href="${tg.target_url || '#'}" target="_blank" class="ui-tg-pill" data-uid-track="${tg.id}">
                    <span>✈️</span><span>${tg.btn_text || 'Join Telegram'}</span>
                </a>`);
            trackImp(db, tg.id);
        }
    }

    function boot() {
        injectStyles();
        document.querySelectorAll('.ui-slot, .ad-serve-dynamic').forEach(s => s.innerHTML = `<div class="ui-wrap"><div class="ui-skel"></div></div>`);
        loadFirebase(db => runEngine(db));
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
    else boot();
})();
