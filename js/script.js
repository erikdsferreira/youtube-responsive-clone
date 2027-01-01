// =========================================
// 1. EXPANDIR / RECOLHER SEÇÃO "EXPLORE"
// =========================================
const toggleBtn = document.getElementById('toggle-explore');
const exploreMore = document.getElementById('explore-more');
const toggleLabel = document.getElementById('toggle-explore-label');

// Verifica se os elementos existem no DOM antes de adicionar eventos (evita erros no console)
if (toggleBtn && exploreMore && toggleLabel) {
    toggleBtn.addEventListener('click', () => {
        // classList.toggle retorna true se adicionou a classe .open, e false se removeu
        const isOpen = exploreMore.classList.toggle('open');
        toggleBtn.classList.toggle('open', isOpen);
        toggleLabel.textContent = isOpen ? 'Show less' : 'Show more';
    });
}

// =========================================
// 2. MENU LATERAL (SIDEBAR) NO MOBILE
// =========================================
const menuBtn = document.getElementById('menu-btn');
const sidebar = document.querySelector('.sidebar');

if (menuBtn && sidebar) {
    menuBtn.addEventListener('click', (e) => {
        // stopPropagation impede que este clique dispare imediatamente o evento de "clicar fora" no document
        e.stopPropagation();
        const estaAberto = sidebar.classList.toggle('open');
        document.body.classList.toggle('menu-aberto', estaAberto);
    });

    // Fecha a sidebar caso o usuário clique fora dela e fora do botão de menu
    document.addEventListener('click', (e) => {
        if (
            sidebar.classList.contains('open') &&
            !sidebar.contains(e.target) &&
            !menuBtn.contains(e.target)
        ) {
            sidebar.classList.remove('open');
            document.body.classList.remove('menu-aberto');
        }
    });
}

// =========================================
// 3. DROPDOWN DO BOTÃO "CRIAR (+)"
// =========================================
const btnCriar = document.getElementById('btn-criar');
const criarDropdown = document.getElementById('criar-dropdown');

if (btnCriar && criarDropdown) {
    btnCriar.addEventListener('click', (e) => {
        e.stopPropagation();
        criarDropdown.classList.toggle('open');
    });

    document.addEventListener('click', (e) => {
        if (!btnCriar.contains(e.target) && !criarDropdown.contains(e.target)) {
            criarDropdown.classList.remove('open');
        }
    });
}

// =========================================
// 4. ATALHO DE TECLADO (TECLA ESC)
// =========================================
// Melhora a usabilidade permitindo fechar menus abertos com Escape
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (sidebar && sidebar.classList.contains('open')) {
            sidebar.classList.remove('open');
            document.body.classList.remove('menu-aberto');
        }
        if (criarDropdown && criarDropdown.classList.contains('open')) {
            criarDropdown.classList.remove('open');
        }
    }
});

// =========================================
// 5. BUSCA EXPANSÍVEL NO MOBILE
// =========================================
const topo = document.querySelector('.topo');
const searchBtn = document.getElementById('btn-search');
const backSearchBtn = document.getElementById('back-search-btn');
const searchInput = document.querySelector('.search--topo');

if (topo && searchBtn && backSearchBtn && searchInput) {
    // Ao clicar na lupa no mobile, expande a barra se ainda não estiver aberta
    searchBtn.addEventListener('click', () => {
        if (window.innerWidth <= 768 && !topo.classList.contains('search-ativa')) {
            topo.classList.add('search-ativa');
            searchInput.focus(); // Já abre o teclado no celular
        }
    });

    // Fecha a barra ao clicar na seta de voltar
    backSearchBtn.addEventListener('click', () => {
        topo.classList.remove('search-ativa');
        searchInput.blur();
    });

    // Fecha automaticamente se a tela for redimensionada para desktop
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768 && topo.classList.contains('search-ativa')) {
            topo.classList.remove('search-ativa');
        }
    });
}