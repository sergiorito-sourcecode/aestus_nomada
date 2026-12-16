(function () {
    const container = document.getElementById('catering-menu');
    if (!container) return;

    const base = container.getAttribute('data-base') || '';
    const active = container.getAttribute('data-active') || '';

    const items = [
        { id: 'inicio', pt: 'Início', en: 'Home', href: base + 'index.html' },
        { id: 'eventos', pt: 'Eventos Privados', en: 'Private Events', href: base + 'eventos_privados.html' },
        { id: 'corporate', pt: 'Corporate / B2B', en: 'Corporate / B2B', href: base + 'corporate.html' },
        { id: 'fogo', pt: 'Por detrás do fogo 🔥', en: 'Behind the fire 🔥', href: base + 'editora/autor.html' },
        { id: 'livros', pt: 'Literatura de Ficção', en: 'Fiction Literature', href: base + 'editora/livros.html' }
    ];

    const styleId = 'aestus-catering-menu-styles';
    if (!document.getElementById(styleId)) {
        const styleEl = document.createElement('style');
        styleEl.id = styleId;
        styleEl.textContent = `
            body.catering-menu-open {
                overflow: hidden;
            }

            #catering-menu .catering-header {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 74px;
                padding: 0 36px;
                display: flex;
                justify-content: space-between;
                align-items: center;
                background: linear-gradient(to bottom, rgba(12, 12, 12, 0.85), rgba(12, 12, 12, 0));
                z-index: 100;
                box-sizing: border-box;
                transition: background 0.3s ease;
            }

            #catering-menu .catering-header.scrolled {
                background: rgba(15, 15, 15, 0.96);
                border-bottom: 1px solid rgba(212, 175, 122, 0.15);
                backdrop-filter: blur(6px);
            }

            #catering-menu .catering-logo {
                font-family: 'Inter', sans-serif;
                font-size: 1.15rem;
                font-weight: 600;
                letter-spacing: 3px;
                text-transform: uppercase;
                color: #F5F2EB;
                text-decoration: none;
            }

            #catering-menu .header-controls {
                display: flex;
                align-items: center;
                gap: 16px;
            }

            #catering-menu .lang-switch {
                display: flex;
                align-items: center;
                gap: 8px;
            }

            #catering-menu .lang-btn {
                background: transparent;
                border: 1px solid transparent;
                border-radius: 3px;
                padding: 4px 6px;
                font-size: 1rem;
                line-height: 1;
                cursor: pointer;
                opacity: 0.55;
                transition: opacity 0.2s, border-color 0.2s;
            }

            #catering-menu .lang-btn:hover,
            #catering-menu .lang-btn.active {
                opacity: 1;
                border-color: rgba(212, 175, 122, 0.45);
            }

            #catering-menu .catering-toggle {
                display: inline-flex;
                align-items: center;
                justify-content: center;
                width: 38px;
                height: 36px;
                background: rgba(212, 175, 122, 0.85);
                border: none;
                border-radius: 3px;
                color: #141414;
                cursor: pointer;
                transition: background 0.25s ease;
            }

            #catering-menu .catering-toggle:hover {
                background: #E2C08D;
            }

            #catering-menu .catering-hamburger {
                display: flex;
                flex-direction: column;
                gap: 4px;
                width: 16px;
            }

            #catering-menu .catering-hamburger span {
                display: block;
                height: 1.5px;
                width: 100%;
                background-color: #141414;
            }

            /* --- DRAWER LATERAL ESCURO --- */
            #catering-menu .catering-backdrop {
                position: fixed;
                inset: 0;
                background: rgba(0, 0, 0, 0.65);
                backdrop-filter: blur(2px);
                opacity: 0;
                visibility: hidden;
                transition: opacity 0.3s ease, visibility 0.3s ease;
                z-index: 190;
            }

            #catering-menu .catering-backdrop.open {
                opacity: 1;
                visibility: visible;
            }

            #catering-menu .catering-drawer {
                position: fixed;
                top: 0;
                right: 0;
                width: 280px;
                max-width: 82vw;
                height: 100vh;
                background-color: #111111;
                border-left: 1px solid rgba(212, 175, 122, 0.16);
                box-shadow: -10px 0 30px rgba(0, 0, 0, 0.6);
                transform: translateX(100%);
                transition: transform 0.3s ease;
                z-index: 200;
                display: flex;
                flex-direction: column;
                padding: 24px 28px 32px;
                box-sizing: border-box;
                overflow-y: auto;
            }

            #catering-menu .catering-drawer.open {
                transform: translateX(0);
            }

            #catering-menu .drawer-top {
                display: flex;
                justify-content: flex-end;
                margin-bottom: 24px;
            }

            #catering-menu .drawer-close {
                background: transparent;
                border: none;
                font-size: 1.7rem;
                line-height: 1;
                color: #A09A90;
                cursor: pointer;
                padding: 4px 8px;
                transition: color 0.2s;
            }

            #catering-menu .drawer-close:hover {
                color: #D4AF7A;
            }

            #catering-menu .catering-links {
                display: flex;
                flex-direction: column;
            }

            #catering-menu .catering-link {
                font-family: 'Inter', sans-serif;
                font-size: 0.95rem;
                color: #E8E4DC;
                text-decoration: none;
                padding: 16px 4px;
                border-bottom: 1px solid rgba(255, 255, 255, 0.08);
                transition: color 0.2s, padding-left 0.2s;
            }

            #catering-menu .catering-link:hover,
            #catering-menu .catering-link.active {
                color: #D4AF7A;
                padding-left: 8px;
            }

            @media (max-width: 768px) {
                #catering-menu .catering-header {
                    padding: 0 20px;
                    height: 66px;
                }
                #catering-menu .catering-logo {
                    font-size: 1rem;
                    letter-spacing: 2px;
                }
            }
        `;
        document.head.appendChild(styleEl);
    }

    function getSavedLang() {
        return localStorage.getItem('aestus_lang') || document.documentElement.lang || 'pt';
    }

    const currentLang = getSavedLang().startsWith('en') ? 'en' : 'pt';

    const linksHtml = items.map(item => `
        <a href="${item.href}"
           class="catering-link${active === item.id ? ' active' : ''}"
           data-pt="${item.pt}"
           data-en="${item.en}">
           ${currentLang === 'en' ? item.en : item.pt}
        </a>
    `).join('');

    container.innerHTML = `
        <header class="catering-header" id="cateringHeader">
            <a href="${base}index.html" class="catering-logo">AESTUS NÓMADA</a>
            <div class="header-controls">
                <div class="lang-switch" aria-label="Idioma / Language">
                    <button type="button" class="lang-btn${currentLang === 'pt' ? ' active' : ''}" data-set-lang="pt" title="Português">🇵🇹</button>
                    <button type="button" class="lang-btn${currentLang === 'en' ? ' active' : ''}" data-set-lang="en" title="English">🇬🇧</button>
                </div>
                <button type="button" class="catering-toggle" id="cateringMenuToggle" aria-label="Abrir menu" aria-expanded="false" aria-controls="cateringDrawer">
                    <span class="catering-hamburger" aria-hidden="true">
                        <span></span>
                        <span></span>
                        <span></span>
                    </span>
                </button>
            </div>
        </header>

        <div class="catering-backdrop" id="cateringBackdrop"></div>
        <nav class="catering-drawer" id="cateringDrawer" aria-label="Menu Catering">
            <div class="drawer-top">
                <button type="button" class="drawer-close" id="cateringMenuClose" aria-label="Fechar menu">&times;</button>
            </div>
            <div class="catering-links">
                ${linksHtml}
            </div>
        </nav>
    `;

    const headerEl = document.getElementById('cateringHeader');
    const toggleBtn = document.getElementById('cateringMenuToggle');
    const closeBtn = document.getElementById('cateringMenuClose');
    const drawer = document.getElementById('cateringDrawer');
    const backdrop = document.getElementById('cateringBackdrop');

    function openMenu() {
        drawer.classList.add('open');
        backdrop.classList.add('open');
        document.body.classList.add('catering-menu-open');
        toggleBtn.setAttribute('aria-expanded', 'true');
    }

    function closeMenu() {
        drawer.classList.remove('open');
        backdrop.classList.remove('open');
        document.body.classList.remove('catering-menu-open');
        toggleBtn.setAttribute('aria-expanded', 'false');
    }

    toggleBtn.addEventListener('click', openMenu);
    closeBtn.addEventListener('click', closeMenu);
    backdrop.addEventListener('click', closeMenu);
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && drawer.classList.contains('open')) {
            closeMenu();
        }
    });

    window.addEventListener('scroll', function () {
        if (window.scrollY > 40) {
            headerEl.classList.add('scrolled');
        } else {
            headerEl.classList.remove('scrolled');
        }
    });

    // Sincronização de idioma PT/EN no menu e na página
    function applyLanguage(lang) {
        localStorage.setItem('aestus_lang', lang);
        document.documentElement.lang = lang;

        container.querySelectorAll('.lang-btn').forEach(btn => {
            btn.classList.toggle('active', btn.getAttribute('data-set-lang') === lang);
        });

        document.querySelectorAll('[data-pt][data-en]').forEach(el => {
            el.textContent = el.getAttribute('data-' + lang);
        });

        if (typeof window.setLanguage === 'function') {
            window.setLanguage(lang);
        }
    }

    container.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', function () {
            applyLanguage(this.getAttribute('data-set-lang'));
        });
    });
})();
