(function () {
    const container = document.getElementById('autor-menu');
    if (!container) return;

    const cleanPath = window.location.pathname.split('?')[0].split('#')[0];
    const fileName = cleanPath.substring(cleanPath.lastIndexOf('/') + 1) || 'autor.html';
    const isEn = /^en-/i.test(fileName) || document.documentElement.lang.toLowerCase().startsWith('en');

    const items = isEn ? [
        { label: 'Back top Catering · Live Fire', href: 'en-index.html' },
        { label: 'Back to Literature · Editions', href: 'livros.html' }
    ] : [
        { label: 'Voltar ao Catering · O Fogo', href: 'index.html' },
        { label: 'Voltar à Literatura · Edições', href: 'livros.html' }
    ];

    const styleId = 'aestus-autor-menu-styles';
    if (!document.getElementById(styleId)) {
        const styleEl = document.createElement('style');
        styleEl.id = styleId;
        styleEl.textContent = `
            body.autor-menu-open {
                overflow: hidden;
            }

            #autor-menu .autor-header {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 70px;
                padding: 0 32px;
                display: flex;
                justify-content: space-between;
                align-items: center;
                background: rgba(14, 14, 14, 0.94);
                border-bottom: 1px solid rgba(198, 168, 124, 0.18);
                z-index: 100;
                box-sizing: border-box;
                backdrop-filter: blur(6px);
            }

            #autor-menu .autor-logo {
                font-family: 'Inter', sans-serif;
                font-size: 1.15rem;
                font-weight: bold;
                color: #c6a87c;
                letter-spacing: 2.5px;
                text-transform: uppercase;
                text-decoration: none;
            }

            #autor-menu .header-right {
                display: flex;
                align-items: center;
                gap: 20px;
            }

            #autor-menu .lang-switch {
                font-size: 1.2rem;
                display: inline-flex;
                align-items: center;
                gap: 8px;
            }

            #autor-menu .lang-switch a {
                text-decoration: none;
                line-height: 1;
                transition: opacity 0.2s, filter 0.2s;
            }

            #autor-menu .autor-toggle {
                display: inline-flex;
                align-items: center;
                gap: 10px;
                background: transparent;
                border: 1px solid rgba(198, 168, 124, 0.45);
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

            #autor-menu .autor-toggle:hover {
                background-color: #c6a87c;
                color: #121212;
            }

            #autor-menu .autor-hamburger {
                display: flex;
                flex-direction: column;
                gap: 4px;
                width: 18px;
            }

            #autor-menu .autor-hamburger span {
                display: block;
                height: 1.5px;
                width: 100%;
                background-color: currentColor;
            }

            #autor-menu .autor-backdrop {
                position: fixed;
                inset: 0;
                background: rgba(0, 0, 0, 0.65);
                opacity: 0;
                visibility: hidden;
                transition: opacity 0.3s ease, visibility 0.3s ease;
                z-index: 190;
            }

            #autor-menu .autor-backdrop.open {
                opacity: 1;
                visibility: visible;
            }

            #autor-menu .autor-drawer {
                position: fixed;
                top: 0;
                right: 0;
                width: 270px;
                max-width: 82vw;
                height: 100vh;
                background-color: #141414;
                border-left: 1px solid rgba(198, 168, 124, 0.2);
                box-shadow: -10px 0 30px rgba(0, 0, 0, 0.6);
                transform: translateX(100%);
                transition: transform 0.3s ease;
                z-index: 200;
                display: flex;
                flex-direction: column;
                padding: 24px 28px 32px;
                box-sizing: border-box;
            }

            #autor-menu .autor-drawer.open {
                transform: translateX(0);
            }

            #autor-menu .drawer-top {
                display: flex;
                justify-content: flex-end;
                margin-bottom: 24px;
            }

            #autor-menu .drawer-close {
                background: transparent;
                border: none;
                font-size: 1.7rem;
                line-height: 1;
                color: #A09A90;
                cursor: pointer;
                padding: 4px 8px;
                transition: color 0.2s;
            }

            #autor-menu .drawer-close:hover {
                color: #c6a87c;
            }

            #autor-menu .autor-links {
                display: flex;
                flex-direction: column;
            }

            #autor-menu .autor-links a {
                color: #EAE6DF;
                font-family: 'Inter', sans-serif;
                font-size: 1rem;
                text-decoration: none;
                letter-spacing: 1px;
                padding: 18px 4px;
                border-bottom: 1px solid rgba(255, 255, 255, 0.08);
                transition: color 0.2s, padding-left 0.2s;
            }

            #autor-menu .autor-links a:hover {
                color: #c6a87c;
                padding-left: 8px;
            }

            @media (max-width: 768px) {
                #autor-menu .autor-header {
                    padding: 0 18px;
                    height: 64px;
                }
                #autor-menu .autor-logo {
                    font-size: 0.95rem;
                    letter-spacing: 1.8px;
                }
                #autor-menu .header-right {
                    gap: 12px;
                }
                #autor-menu .autor-toggle {
                    padding: 7px 10px;
                    font-size: 0.75rem;
                    gap: 8px;
                }
            }
        `;
        document.head.appendChild(styleEl);
    }

    const linksHtml = items.map(item => `
        <a href="${item.href}">${item.label}</a>
    `).join('');

    container.innerHTML = `
        <header class="autor-header">
            <a href="${isEn ? 'en-index.html' : 'index.html'}" class="autor-logo">AESTUS NÓMADA</a>
            <div class="header-right">
                <div class="lang-switch">
                    <a href="autor.html" style="${isEn ? 'opacity: 0.4; filter: grayscale(100%);' : 'opacity: 1;'}" title="Português">🇵🇹</a>
                    <a href="en-autor.html" style="${!isEn ? 'opacity: 0.4; filter: grayscale(100%);' : 'opacity: 1;'}" title="English">🇬🇧</a>
                </div>
                <button type="button" class="autor-toggle" id="autorMenuToggle" aria-label="${isEn ? 'Open menu' : 'Abrir menu'}" aria-expanded="false" aria-controls="autorDrawer">
                    <span>Menu</span>
                    <span class="autor-hamburger" aria-hidden="true">
                        <span></span>
                        <span></span>
                        <span></span>
                    </span>
                </button>
            </div>
        </header>

        <div class="autor-backdrop" id="autorBackdrop"></div>
        <nav class="autor-drawer" id="autorDrawer" aria-label="${isEn ? 'Navigation' : 'Navegação'}">
            <div class="drawer-top">
                <button type="button" class="drawer-close" id="autorMenuClose" aria-label="${isEn ? 'Close menu' : 'Fechar menu'}">&times;</button>
            </div>
            <div class="autor-links">
                ${linksHtml}
            </div>
        </nav>
    `;

    const toggleBtn = document.getElementById('autorMenuToggle');
    const closeBtn = document.getElementById('autorMenuClose');
    const drawer = document.getElementById('autorDrawer');
    const backdrop = document.getElementById('autorBackdrop');

    function closeMenu() {
        drawer.classList.remove('open');
        backdrop.classList.remove('open');
        document.body.classList.remove('autor-menu-open');
        toggleBtn.setAttribute('aria-expanded', 'false');
    }

    toggleBtn.addEventListener('click', function () {
        const willOpen = !drawer.classList.contains('open');
        drawer.classList.toggle('open', willOpen);
        backdrop.classList.toggle('open', willOpen);
        document.body.classList.toggle('autor-menu-open', willOpen);
        toggleBtn.setAttribute('aria-expanded', String(willOpen));
    });

    backdrop.addEventListener('click', closeMenu);
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && drawer.classList.contains('open')) {
            closeMenu();
        }
    });
})();
