(function () {
    const container = document.getElementById('site-menu');
    if (!container) return;

    const base = container.getAttribute('data-base') || '';
    const active = container.getAttribute('data-active') || '';
    const theme = container.getAttribute('data-theme') || 'light';

    // Configura aqui o Livro em Destaque num único sítio para todo o site:
    const livroDestaqueUrl = base + 'livros/OLdE/livro_OLdE_AGdS.html';
    const cateringUrl = base + '../index.html';

    const items = [
        { id: 'inicio', label: 'Início', sub: 'Aestus Nómada Edições', href: base + 'livros.html' },
        { id: 'terra-firme', label: 'Terra Firme', sub: 'Os livros', href: base + 'terra_firme.html' },
        { id: 'ao-largo', label: 'Ao Largo', sub: 'Histórias e ensaios que se afastam da costa', href: base + 'ao_largo.html' },
        { id: 'mares', label: 'Marés', sub: 'Textos que vêm e vão', href: base + 'mares.html' },
        { id: 'autor', label: 'Por detrás das palavras', sub: 'Sérgio Rito', href: base + 'autor.html' }
    ];

    const linksHtml = items.map(item => `
        <a href="${item.href}" class="side-nav-link${active === item.id ? ' active' : ''}">
            <span class="link-label">${item.label}</span>
            <span class="link-sub">${item.sub}</span>
        </a>
    `).join('');

    const darkCss = theme === 'dark' ? `
        <style>
            #site-menu header {
                background: rgba(18, 18, 18, 0.94);
                border-bottom: 1px solid rgba(212, 175, 122, 0.18);
            }
            #site-menu .logo {
                color: #D4AF7A;
            }
            #site-menu .menu-toggle {
                border-color: rgba(212, 175, 122, 0.35);
                color: #EAE6DF;
            }
            #site-menu .menu-toggle:hover {
                border-color: #D4AF7A;
                color: #D4AF7A;
            }
            #site-menu .menu-backdrop {
                background: rgba(0, 0, 0, 0.65);
            }
            #site-menu .side-nav {
                background-color: #161616;
                border-left: 1px solid rgba(212, 175, 122, 0.2);
                box-shadow: -10px 0 30px rgba(0, 0, 0, 0.5);
            }
            #site-menu .side-nav-header {
                border-bottom-color: rgba(212, 175, 122, 0.15);
            }
            #site-menu .side-nav-title {
                color: #D4AF7A;
            }
            #site-menu .menu-close {
                color: #A09A90;
            }
            #site-menu .menu-close:hover {
                color: #D4AF7A;
            }
            #site-menu .side-nav-link {
                color: #EAE6DF;
            }
            #site-menu .side-nav-link:hover,
            #site-menu .side-nav-link.active {
                background-color: rgba(212, 175, 122, 0.1);
                color: #D4AF7A;
            }
            #site-menu .side-nav-link.active {
                border-left-color: #D4AF7A;
            }
            #site-menu .side-nav-link .link-sub {
                color: #9E988E;
            }
            #site-menu .side-nav-divider {
                background-color: rgba(212, 175, 122, 0.15);
            }
            #site-menu .side-nav-back {
                color: #9E988E;
            }
            #site-menu .side-nav-back:hover {
                color: #D4AF7A;
            }
            #site-menu .btn-solid {
                background-color: transparent;
                border: 1px solid #D4AF7A;
                color: #D4AF7A;
            }
            #site-menu .btn-solid:hover {
                background-color: #D4AF7A;
                color: #121212;
            }
        </style>
    ` : '';

    container.innerHTML = `
        ${darkCss}
        <header>
            <a href="${base}livros.html" class="logo">AESTUS NÓMADA EDIÇÕES</a>
            <button class="menu-toggle" id="menuToggle" aria-label="Abrir menu" aria-expanded="false" aria-controls="sideNav">
                <span class="menu-label">Menu</span>
                <span class="hamburger" aria-hidden="true">
                    <span></span>
                    <span></span>
                    <span></span>
                </span>
            </button>
        </header>

        <div class="menu-backdrop" id="menuBackdrop"></div>
        <nav class="side-nav" id="sideNav" aria-label="Navegação principal">
            <div class="side-nav-header">
                <span class="side-nav-title">Navegação</span>
                <button class="menu-close" id="menuClose" aria-label="Fechar menu">&times;</button>
            </div>

            <div class="side-nav-links">
                ${linksHtml}
            </div>

            <div class="side-nav-secondary">
                <div class="side-nav-divider" style="margin: 0;"></div>
                <a href="${cateringUrl}" class="side-nav-back">← Voltar a Catering (Aestus.pt)</a>
                <a href="${livroDestaqueUrl}" class="btn btn-solid" style="padding: 12px 20px; font-size: 0.82rem;">Livro em destaque</a>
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
