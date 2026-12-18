(function () {
   
    // Cloudflare Web Analytics (gratuito e sem cookies)
    if (!document.getElementById('cf-web-analytics')) {
        const cfScript = document.createElement('script');
        cfScript.id = 'cf-web-analytics';
        cfScript.defer = true;
        cfScript.src = 'https://static.cloudflareinsights.com/beacon.min.js';
        cfScript.setAttribute('data-cf-beacon', '{"token": "fa0cfcc8c2c441de9987414e11298c22"}');
        document.head.appendChild(cfScript);
    }
    
    const container = document.getElementById('catering-menu');
    if (!container) return;

    const active = container.getAttribute('data-active') || '';
    const base = container.getAttribute('data-base') || '';

    const cleanPath = window.location.pathname.split('?')[0].split('#')[0];
    const fileName = cleanPath.substring(cleanPath.lastIndexOf('/') + 1) || 'index.html';
    const isEn = /^en-/i.test(fileName) || document.documentElement.lang.toLowerCase().startsWith('en');

    const ptFile = fileName.replace(/^en-/i, '') || 'index.html';
    const enFile = /^en-/i.test(fileName) ? fileName : 'en-' + ptFile;

    const items = isEn ? [
        { id: 'inicio', label: 'Home', href: base + 'en-index.html' },
        { id: 'eventos', label: 'Private Events', href: base + 'en-consumer.html' },
        { id: 'corporate', label: 'Corporate / B2B', href: base + 'en-corporate.html' },
        { id: 'fogo', label: 'Behind the fire 🔥', sub: 'Sérgio Rito', href: base + 'en-autor.html' },
        { id: 'livros', label: 'Fiction Literature', href: base + 'livros.html' }
    ] : [
        { id: 'inicio', label: 'Início', href: base + 'index.html' },
        { id: 'eventos', label: 'Eventos Privados', href: base + 'consumer.html' },
        { id: 'corporate', label: 'Corporate / B2B', href: base + 'corporate.html' },
        { id: 'fogo', label: 'Por detrás do fogo 🔥', sub: 'Sérgio Rito', href: base + 'autor.html' },
        { id: 'livros', label: 'Literatura de Ficção', href: base + 'livros.html' }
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
                padding: 20px 40px;
                display: flex;
                justify-content: space-between;
                align-items: center;
                background: linear-gradient(to bottom, rgba(0, 0, 0, 0.9), transparent);
                z-index: 100;
                box-sizing: border-box;
                transition: background 0.3s ease;
            }

            #catering-menu .catering-header.scrolled {
                background: rgba(14, 14, 14, 0.96);
                border-bottom: 1px solid rgba(198, 168, 124, 0.15);
            }

            #catering-menu .catering-logo {
                font-family: 'Inter', sans-serif;
                font-size: 1.3rem;
                font-weight: bold;
                color: #c6a87c;
                letter-spacing: 2px;
                text-transform: uppercase;
                text-decoration: none;
            }

            #catering-menu .header-right {
                display: flex;
                align-items: center;
                gap: 20px;
            }

            #catering-menu .lang-switch {
                font-size: 1.2rem;
                display: inline-flex;
                align-items: center;
                gap: 8px;
            }

            #catering-menu .lang-switch a {
                text-decoration: none;
                line-height: 1;
                cursor: pointer;
                transition: opacity 0.2s, filter 0.2s;
            }

            #catering-menu .catering-toggle {
                display: inline-flex;
                align-items: center;
                gap: 10px;
                background: none;
                border: 1px solid rgba(198, 168, 124, 0.5);
                border-radius: 3px;
                color: #c6a87c;
                font-family: 'Inter', sans-serif;
                font-size: 0.82rem;
                text-transform: uppercase;
                letter-spacing: 1.5px;
                padding: 8px 14px;
                cursor: pointer;
                line-height: 1;
                transition: 0.3s;
            }

            #catering-menu .catering-toggle:hover {
                background-color: #c6a87c;
                color: #121212;
            }

            #catering-menu .catering-hamburger {
                display: flex;
                flex-direction: column;
                gap: 4px;
                width: 18px;
            }

            #catering-menu .catering-hamburger span {
                display: block;
                height: 1.5px;
                width: 100%;
                background-color: currentColor;
                transition: 0.25s;
            }

            #catering-menu .catering-backdrop {
                position: fixed;
                inset: 0;
                background: rgba(0, 0, 0, 0.6);
                opacity: 0;
                visibility: hidden;
                transition: opacity 0.3s ease, visibility 0.3s ease;
                z-index: 98;
            }

            #catering-menu .catering-backdrop.open {
                opacity: 1;
                visibility: visible;
            }

            #catering-menu .vertical-nav {
                position: fixed;
                top: 0;
                right: -280px;
                width: 260px;
                height: 100vh;
                background-color: rgba(14, 14, 14, 0.98);
                border-left: 1px solid #2a2a2a;
                display: flex;
                flex-direction: column;
                padding: 90px 30px 30px;
                box-sizing: border-box;
                transition: right 0.3s ease;
                z-index: 99;
                overflow-y: auto;
            }

            #catering-menu .vertical-nav.open {
                right: 0;
            }

            #catering-menu .vertical-nav a {
                display: flex;
                flex-direction: column;
                color: #fff;
                font-family: 'Inter', sans-serif;
                text-decoration: none;
                padding: 15px 4px;
                border-bottom: 1px solid #222;
                transition: 0.3s;
            }

            #catering-menu .vertical-nav a .link-label {
                font-size: 1rem;
                letter-spacing: 1px;
                line-height: 1.3;
            }

            #catering-menu .vertical-nav a .link-sub {
                font-size: 0.78rem;
                color: #9E988E;
                margin-top: 3px;
                letter-spacing: 0.5px;
                font-weight: 400;
            }

            #catering-menu .vertical-nav a:hover,
            #catering-menu .vertical-nav a.active {
                color: #c6a87c;
                padding-left: 8px;
            }

            #catering-menu .vertical-nav a.active .link-label {
                font-weight: 600;
            }

            @media (max-width: 768px) {
                #catering-menu .catering-header {
                    padding: 15px;
                }
                #catering-menu .catering-logo {
                    font-size: 1rem;
                }
                #catering-menu .header-right {
                    gap: 12px;
                }
                #catering-menu .catering-toggle {
                    padding: 7px 10px;
                    font-size: 0.75rem;
                    gap: 8px;
                }
            }
        `;
        document.head.appendChild(styleEl);
    }

    const linksHtml = items.map(item => `
        <a href="${item.href}" class="${active === item.id ? 'active' : ''}">
            <span class="link-label">${item.label}</span>
            ${item.sub ? `<span class="link-sub">${item.sub}</span>` : ''}
        </a>
    `).join('');

    container.innerHTML = `
        <header class="catering-header" id="cateringHeader">
            <a href="${base}${isEn ? 'en-index.html' : 'index.html'}" class="catering-logo">AESTUS NÓMADA</a>
            <div class="header-right">
                <div class="lang-switch">
                    <a href="${ptFile}" style="${isEn ? 'opacity: 0.4; filter: grayscale(100%);' : 'opacity: 1;'}" title="Português">🇵🇹</a>
                    <a href="${enFile}" style="${!isEn ? 'opacity: 0.4; filter: grayscale(100%);' : 'opacity: 1;'}" title="English">🇬🇧</a>
                </div>
                <button type="button" class="catering-toggle" id="cateringMenuToggle" aria-label="${isEn ? 'Open menu' : 'Abrir menu'}" aria-expanded="false" aria-controls="verticalNav">
                    <span class="menu-label">Menu</span>
                    <span class="catering-hamburger" aria-hidden="true">
                        <span></span>
                        <span></span>
                        <span></span>
                    </span>
                </button>
            </div>
        </header>

        <div class="catering-backdrop" id="cateringBackdrop"></div>
        <nav class="vertical-nav" id="verticalNav">
            ${linksHtml}
        </nav>
    `;

    const headerEl = document.getElementById('cateringHeader');
    const toggleBtn = document.getElementById('cateringMenuToggle');
    const nav = document.getElementById('verticalNav');
    const backdrop = document.getElementById('cateringBackdrop');

    function closeMenu() {
        nav.classList.remove('open');
        backdrop.classList.remove('open');
        document.body.classList.remove('catering-menu-open');
        toggleBtn.setAttribute('aria-expanded', 'false');
    }

    toggleBtn.addEventListener('click', function () {
        const willOpen = !nav.classList.contains('open');
        nav.classList.toggle('open', willOpen);
        backdrop.classList.toggle('open', willOpen);
        document.body.classList.toggle('catering-menu-open', willOpen);
        toggleBtn.setAttribute('aria-expanded', String(willOpen));
    });

    backdrop.addEventListener('click', closeMenu);
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && nav.classList.contains('open')) {
            closeMenu();
        }
    });

    window.addEventListener('scroll', function () {
        headerEl.classList.toggle('scrolled', window.scrollY > 40);
    });
})();
