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
    
    const container = document.getElementById('site-menu');
    if (!container) return;

    const base = container.getAttribute('data-base') || '';
    const active = container.getAttribute('data-active') || '';
    const theme = container.getAttribute('data-theme') || 'light';

    // Deteta se a página atual é em inglês (ex.: en-livros.html ou <html lang="en">)
    const cleanPath = window.location.pathname.split('?')[0].split('#')[0];
    const fileName = cleanPath.substring(cleanPath.lastIndexOf('/') + 1) || 'livros.html';
    const isEn = /^en-/i.test(fileName) || document.documentElement.lang.toLowerCase().startsWith('en');

    // Configura aqui o Livro em Destaque e o link de Catering num único sítio:
    const livroDestaqueUrl = base + '/livros/OLdE/livro_OLdE_AGdS.html';
    const cateringUrl = base + (isEn ? '/en-index.html' : '../index.html');

    const items = isEn ? [
        { id: 'inicio', label: 'Home', sub: 'Aestus Nómada Editions', href: base + '/livros.html' },
        { id: 'terra-firme', label: 'Terra Firme', sub: 'The books', href: base + '/terra_firme.html' },
        { id: 'ao-largo', label: 'Ao Largo', sub: 'Stories and essays drifting from the shore', href: base + '/ao_largo.html' },
        { id: 'mares', label: 'Marés', sub: 'Texts that ebb and flow', href: base + '/mares.html' },
        { id: 'autor', label: 'Behind the words', sub: 'Sérgio Rito', href: base + '/en-autor.html' }
    ] : [
        { id: 'inicio', label: 'Início', sub: 'Aestus Nómada Edições', href: base + '/livros.html' },
        { id: 'terra-firme', label: 'Terra Firme', sub: 'Os livros', href: base + '/terra_firme.html' },
        { id: 'ao-largo', label: 'Ao Largo', sub: 'Histórias e ensaios que se afastam da costa', href: base + '/ao_largo.html' },
        { id: 'mares', label: 'Marés', sub: 'Textos que vêm e vão', href: base + '/mares.html' },
        { id: 'autor', label: 'Por detrás das palavras', sub: 'Sérgio Rito', href: base + '/autor.html' }
    ];

    const linksHtml = items.map(item => `
        <a href="${item.href}" class="side-nav-link${active === item.id ? ' active' : ''}">
            <span class="link-label">${item.label}</span>
            <span class="link-sub">${item.sub}</span>
        </a>
    `).join('');

    const styleId = 'aestus-editora-menu-styles';
    if (!document.getElementById(styleId)) {
        const styleEl = document.createElement('style');
        styleEl.id = styleId;
        styleEl.textContent = `
            body.menu-open {
                overflow: hidden;
            }

            /* --- HEADER COMPACTO --- */
            #site-menu header {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 70px;
                padding: 0 32px;
                display: flex;
                justify-content: space-between;
                align-items: center;
                background: rgba(252, 249, 249, 0.96);
                border-bottom: 1px solid rgba(163, 109, 117, 0.15);
                z-index: 100;
                box-sizing: border-box;
                backdrop-filter: blur(6px);
            }

            #site-menu .logo {
                font-family: 'Inter', sans-serif;
                font-size: 1.2rem;
                font-weight: bold;
                color: #A36D75;
                letter-spacing: 2px;
                text-transform: uppercase;
                white-space: nowrap;
                text-decoration: none;
                transition: 0.3s;
            }

            #site-menu .menu-toggle {
                display: inline-flex;
                align-items: center;
                gap: 10px;
                background: transparent;
                border: 1px solid rgba(163, 109, 117, 0.35);
                border-radius: 3px;
                padding: 8px 14px;
                color: #4A3F41;
                font-family: 'Inter', sans-serif;
                font-size: 0.82rem;
                text-transform: uppercase;
                letter-spacing: 1.5px;
                cursor: pointer;
                line-height: 1;
                transition: all 0.25s ease;
            }

            #site-menu .menu-toggle:hover {
                border-color: #A36D75;
                color: #A36D75;
            }

            #site-menu .hamburger {
                display: flex;
                flex-direction: column;
                gap: 4px;
                width: 18px;
            }

            #site-menu .hamburger span {
                display: block;
                height: 1.5px;
                width: 100%;
                background-color: currentColor;
                transition: 0.25s;
            }

            /* --- MENU VERTICAL (GAVETA LATERAL) --- */
            #site-menu .menu-backdrop {
                position: fixed;
                inset: 0;
                background: rgba(74, 63, 65, 0.35);
                backdrop-filter: blur(2px);
                opacity: 0;
                visibility: hidden;
                transition: opacity 0.3s ease, visibility 0.3s ease;
                z-index: 190;
            }

            #site-menu .menu-backdrop.open {
                opacity: 1;
                visibility: visible;
            }

            #site-menu .side-nav {
                position: fixed;
                top: 0;
                right: 0;
                width: 300px;
                max-width: 85vw;
                height: 100vh;
                background-color: #FCF9F9;
                border-left: 1px solid rgba(163, 109, 117, 0.18);
                box-shadow: -10px 0 30px rgba(74, 63, 65, 0.12);
                transform: translateX(100%);
                transition: transform 0.3s ease;
                z-index: 200;
                display: flex;
                flex-direction: column;
                padding: 24px 28px 32px;
                box-sizing: border-box;
                overflow-y: auto;
            }

            #site-menu .side-nav.open {
                transform: translateX(0);
            }

            #site-menu .side-nav-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding-bottom: 18px;
                margin-bottom: 20px;
                border-bottom: 1px solid rgba(163, 109, 117, 0.15);
            }

            #site-menu .side-nav-title {
                font-family: 'Playfair Display', serif;
                font-size: 0.95rem;
                text-transform: uppercase;
                letter-spacing: 2px;
                color: #A36D75;
            }

            #site-menu .menu-close {
                background: transparent;
                border: none;
                font-size: 1.7rem;
                line-height: 1;
                color: #736567;
                cursor: pointer;
                padding: 4px 8px;
                transition: color 0.2s;
            }

            #site-menu .menu-close:hover {
                color: #A36D75;
            }

            #site-menu .side-nav-links {
                display: flex;
                flex-direction: column;
                gap: 6px;
            }

            #site-menu .side-nav-link {
                display: flex;
                flex-direction: column;
                padding: 12px 14px;
                border-radius: 4px;
                color: #4A3F41;
                text-decoration: none;
                transition: background-color 0.2s, color 0.2s;
            }

            #site-menu .side-nav-link:hover {
                background-color: #F3EAEB;
                color: #A36D75;
            }

            #site-menu .side-nav-link.active {
                background-color: #F3EAEB;
                color: #A36D75;
                border-left: 3px solid #A36D75;
                padding-left: 11px;
            }

            #site-menu .side-nav-link .link-label {
                font-family: 'Playfair Display', serif;
                font-size: 1.15rem;
                line-height: 1.3;
            }

            #site-menu .side-nav-link .link-sub {
                font-family: 'Inter', sans-serif;
                font-size: 0.78rem;
                color: #736567;
                margin-top: 2px;
            }

            #site-menu .side-nav-divider {
                height: 1px;
                background-color: rgba(163, 109, 117, 0.15);
                margin: 0;
            }

            #site-menu .side-nav-secondary {
                display: flex;
                flex-direction: column;
                gap: 14px;
                margin-top: auto;
                padding-top: 20px;
            }

            #site-menu .side-nav-back {
                font-family: 'Inter', sans-serif;
                font-size: 0.9rem;
                color: #736567;
                padding: 8px 14px;
                text-decoration: none;
                transition: 0.3s;
            }

            #site-menu .side-nav-back:hover {
                color: #A36D75;
            }

            #site-menu .btn-destaque {
                display: inline-block;
                padding: 12px 20px;
                border: 1px solid #A36D75;
                background-color: #A36D75;
                color: #fff;
                text-decoration: none;
                text-transform: uppercase;
                font-family: 'Inter', sans-serif;
                font-size: 0.82rem;
                letter-spacing: 2px;
                text-align: center;
                transition: 0.3s;
            }

            #site-menu .btn-destaque:hover {
                background-color: #86535B;
                border-color: #86535B;
                color: #fff;
            }

            /* --- TEMA ESCURO (PÁGINA DE PERFIL / AUTOR) --- */
            #site-menu[data-theme="dark"] header {
                background: rgba(18, 18, 18, 0.94);
                border-bottom: 1px solid rgba(212, 175, 122, 0.18);
            }
            #site-menu[data-theme="dark"] .logo {
                color: #D4AF7A;
            }
            #site-menu[data-theme="dark"] .menu-toggle {
                border-color: rgba(212, 175, 122, 0.35);
                color: #EAE6DF;
            }
            #site-menu[data-theme="dark"] .menu-toggle:hover {
                border-color: #D4AF7A;
                color: #D4AF7A;
            }
            #site-menu[data-theme="dark"] .menu-backdrop {
                background: rgba(0, 0, 0, 0.65);
            }
            #site-menu[data-theme="dark"] .side-nav {
                background-color: #161616;
                border-left: 1px solid rgba(212, 175, 122, 0.2);
                box-shadow: -10px 0 30px rgba(0, 0, 0, 0.5);
            }
            #site-menu[data-theme="dark"] .side-nav-header {
                border-bottom-color: rgba(212, 175, 122, 0.15);
            }
            #site-menu[data-theme="dark"] .side-nav-title {
                color: #D4AF7A;
            }
            #site-menu[data-theme="dark"] .menu-close {
                color: #A09A90;
            }
            #site-menu[data-theme="dark"] .menu-close:hover {
                color: #D4AF7A;
            }
            #site-menu[data-theme="dark"] .side-nav-link {
                color: #EAE6DF;
            }
            #site-menu[data-theme="dark"] .side-nav-link:hover,
            #site-menu[data-theme="dark"] .side-nav-link.active {
                background-color: rgba(212, 175, 122, 0.1);
                color: #D4AF7A;
            }
            #site-menu[data-theme="dark"] .side-nav-link.active {
                border-left-color: #D4AF7A;
            }
            #site-menu[data-theme="dark"] .side-nav-link .link-sub {
                color: #9E988E;
            }
            #site-menu[data-theme="dark"] .side-nav-divider {
                background-color: rgba(212, 175, 122, 0.15);
            }
            #site-menu[data-theme="dark"] .side-nav-back {
                color: #9E988E;
            }
            #site-menu[data-theme="dark"] .side-nav-back:hover {
                color: #D4AF7A;
            }
            #site-menu[data-theme="dark"] .btn-destaque {
                background-color: transparent;
                border: 1px solid #D4AF7A;
                color: #D4AF7A;
            }
            #site-menu[data-theme="dark"] .btn-destaque:hover {
                background-color: #D4AF7A;
                color: #121212;
            }

            /* --- RESPONSIVIDADE (PALAVRA MENU SEMPRE VISÍVEL) --- */
            @media (max-width: 900px) {
                #site-menu header {
                    padding: 0 18px;
                    height: 64px;
                }
                #site-menu .logo {
                    font-size: 0.92rem;
                    letter-spacing: 1.5px;
                }
                #site-menu .menu-toggle {
                    padding: 7px 10px;
                    font-size: 0.75rem;
                    gap: 8px;
                }
            }
        `;
        document.head.appendChild(styleEl);
    }

    container.innerHTML = `
        <header>
            <a href="${base}livros.html" class="logo">AESTUS NÓMADA EDIÇÕES</a>
            <button type="button" class="menu-toggle" id="menuToggle" aria-label="${isEn ? 'Open menu' : 'Abrir menu'}" aria-expanded="false" aria-controls="sideNav">
                <span class="menu-label">Menu</span>
                <span class="hamburger" aria-hidden="true">
                    <span></span>
                    <span></span>
                    <span></span>
                </span>
            </button>
        </header>

        <div class="menu-backdrop" id="menuBackdrop"></div>
        <nav class="side-nav" id="sideNav" aria-label="${isEn ? 'Main navigation' : 'Navegação principal'}">
            <div class="side-nav-header">
                <span class="side-nav-title">${isEn ? 'Navigation' : 'Navegação'}</span>
                <button type="button" class="menu-close" id="menuClose" aria-label="${isEn ? 'Close menu' : 'Fechar menu'}">&times;</button>
            </div>

            <div class="side-nav-links">
                ${linksHtml}
            </div>

            <div class="side-nav-secondary">
                <div class="side-nav-divider"></div>
                <a href="${cateringUrl}" class="side-nav-back">${isEn ? '← Back to Catering (Aestus.pt)' : '← Voltar a Catering (Aestus.pt)'}</a>
                <a href="${livroDestaqueUrl}" class="btn-destaque">${isEn ? 'Featured Book' : 'Livro em destaque'}</a>
            </div>
        </nav>
    `;

    const toggleBtn = document.getElementById('menuToggle');
    const closeBtn = document.getElementById('menuClose');
    const sideNav = document.getElementById('sideNav');
    const backdrop = document.getElementById('menuBackdrop');

    function openMenu() {
        sideNav.classList.add('open');
        backdrop.classList.add('open');
        document.body.classList.add('menu-open');
        toggleBtn.setAttribute('aria-expanded', 'true');
    }

    function closeMenu() {
        sideNav.classList.remove('open');
        backdrop.classList.remove('open');
        document.body.classList.remove('menu-open');
        toggleBtn.setAttribute('aria-expanded', 'false');
    }

    toggleBtn.addEventListener('click', openMenu);
    closeBtn.addEventListener('click', closeMenu);
    backdrop.addEventListener('click', closeMenu);
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && sideNav.classList.contains('open')) {
            closeMenu();
        }
    });
})();
