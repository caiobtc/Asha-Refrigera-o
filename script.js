// script.js - ATUALIZADO

// Constantes
const NUMERO_WHATSAPP = '5521975242041';
const LINK_WHATSAPP = `https://wa.me/${NUMERO_WHATSAPP}?text=Olá! Gostaria de solicitar um orçamento.`;
const EMAIL = 'asharefrigeracao@gmail.com';
const LOGO_URL = 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_68df040edb4b0cc41cb02471/3d03b6927_logo-asha.png';

// Dados dos Serviços (ATUALIZADO)
const servicos = [
    { 
        icone: 'bi-tools', 
        titulo: 'Instalação', 
        descricao: 'Instalação profissional de ar condicionado com garantia' 
    },
    { 
        icone: 'bi-box', 
        titulo: 'Desinstalação', 
        descricao: 'Remoção segura do seu equipamento' 
    },
    { 
        icone: 'bi-arrow-right', 
        titulo: 'Remanejamento', 
        descricao: 'Mudança de local do aparelho com segurança' 
    },
    { 
        icone: 'bi-shield-check', 
        titulo: 'Manutenção Preventiva', 
        descricao: 'Prevenção de problemas e economia de energia' 
    },
    { 
        icone: 'bi-speedometer2', 
        titulo: 'Manutenção Corretiva', 
        descricao: 'Reparo rápido e eficiente de falhas' 
    },
    { 
        icone: 'bi-file-text', 
        titulo: 'PMOC', 
        descricao: 'Plano de Manutenção, Operação e Controle' 
    }
];

// Dados dos Equipamentos (ATUALIZADO com nomes das imagens)
const equipamentos = [
    { nome: 'Split HW', icone: 'bi-wind' },
    { nome: 'K7', icone: 'bi-fan' },
    { nome: 'Piso Teto', icone: 'bi-thermometer-half' },
    { nome: 'ACJ (Janela)', icone: 'bi-window' },
    { nome: 'Self', icone: 'bi-gear' },
    { nome: 'Fan Coil', icone: 'bi-wind' },
    { nome: 'Chiller', icone: 'bi-snow' },
    { nome: 'Torre de Arrefecimento', icone: 'bi-tower' },
    { nome: 'Câmara Fria', icone: 'bi-snow' },
    { nome: 'VRF', icone: 'bi-thermometer' }
];

// Dados dos Segmentos (ATUALIZADO)
const segmentos = [
    { 
        icone: 'bi-house-door', 
        titulo: 'Residencial', 
        descricao: 'Atendimento para casas e apartamentos com horários flexíveis' 
    },
    { 
        icone: 'bi-buildings', 
        titulo: 'Empresarial', 
        descricao: 'Soluções completas para empresas de todos os portes' 
    },
    { 
        icone: 'bi-file-earmark-text', 
        titulo: 'Licitações', 
        descricao: 'Serviços públicos com experiência em processos licitatórios' 
    }
];

// Dados dos Contatos (ATUALIZADO com dados das imagens)
const contatos = [
    {
        tipo: 'WhatsApp',
        icone: 'bi-whatsapp',
        texto: '(21) 975242041',
        link: LINK_WHATSAPP,
        classe: 'whatsapp'
    },
    {
        tipo: 'E-mail',
        icone: 'bi-envelope',
        texto: 'asharefrigeracao@gmail.com',
        link: `mailto:${EMAIL}`,
        classe: 'email'
    },
    {
        tipo: 'Instagram',
        icone: 'bi-instagram',
        texto: '@asharefrigeracao',
        link: 'https://instagram.com/asharefrigeracao/',
        classe: 'instagram'
    },
    {
        tipo: 'LinkedIn',
        icone: 'bi-linkedin',
        texto: 'Asha Refrigeração',
        link: 'https://linkedin.com',
        classe: 'linkedin'
    }
];

// Dados dos Benefícios (ATUALIZADO das imagens)
const beneficios = [
    'Profissionais certificados e experientes',
    'Atendimento rápido e eficiente',
    'Garantia em todos os serviços',
    'Preços competitivos',
    'Suporte técnico especializado'
];

// Funções Principais
function rolarParaSecao(idSecao) {
    const secao = document.getElementById(idSecao);
    if (secao) {
        secao.scrollIntoView({ behavior: 'smooth' });
        // Fechar menu mobile no Bootstrap 5
        const navbarToggler = document.querySelector('.navbar-toggler');
        const navbarCollapse = document.querySelector('.navbar-collapse');
        if (navbarToggler && !navbarToggler.classList.contains('collapsed')) {
            navbarToggler.click();
        }
    }
}

function lidarComScroll() {
    const navbar = document.getElementById('navbarPrincipal');
    if (window.scrollY > 50) {
        if (navbar) {
            navbar.classList.add('scrolled');
        }
    } else {
        if (navbar) {
            navbar.classList.remove('scrolled');
        }
    }
}

// Funções de Renderização (ATUALIZADAS)
function renderizarServicos() {
    const container = document.getElementById('containerServicos');
    if (!container) return;
    
    container.innerHTML = servicos.map((servico, index) => `
        <div class="col-md-6 col-lg-4 animacao-aparecer" style="animation-delay: ${index * 0.1}s">
            <div class="servico-card">
                <div class="icone-servico">
                    <i class="bi ${servico.icone} fs-2 text-white"></i>
                </div>
                <h3 class="h4 fw-bold mb-3">${servico.titulo}</h3>
                <p class="text-muted mb-0">${servico.descricao}</p>
            </div>
        </div>
    `).join('');
}

function renderizarEquipamentos() {
    const container = document.getElementById('containerEquipamentos');
    if (!container) return;
    
    container.innerHTML = equipamentos.map((equipamento, index) => `
        <div class="equipamento-item animacao-aparecer" style="animation-delay: ${index * 0.05}s">
            <i class="bi ${equipamento.icone} equipamento-icone"></i>
            <p class="equipamento-nome">${equipamento.nome}</p>
        </div>
    `).join('');
}

function renderizarSegmentos() {
    const container = document.getElementById('containerSegmentos');
    if (!container) return;
    
    container.innerHTML = segmentos.map((segmento, index) => `
        <div class="col-md-4 animacao-aparecer" style="animation-delay: ${index * 0.1}s">
            <div class="segmento-card text-center">
                <i class="bi ${segmento.icone} segmento-icone"></i>
                <h3 class="h3 fw-bold text-white mb-3">${segmento.titulo}</h3>
                <p class="text-white opacity-80 mb-0">${segmento.descricao}</p>
            </div>
        </div>
    `).join('');
}

function renderizarBeneficios() {
    const container = document.getElementById('listaBeneficios');
    if (!container) return;
    
    container.innerHTML = beneficios.map((beneficio, index) => `
        <li class="animacao-aparecer" style="animation-delay: ${index * 0.1}s">
            ${beneficio}
        </li>
    `).join('');
}

function renderizarContatos() {
    const container = document.getElementById('containerContatos');
    if (!container) return;
    
    container.innerHTML = contatos.map((contato, index) => `
        <a href="${contato.link}" 
           ${contato.tipo !== 'E-mail' ? 'target="_blank" rel="noopener noreferrer"' : ''}
           class="contato-card ${contato.classe} animacao-aparecer" 
           style="animation-delay: ${index * 0.1}s">
            <i class="bi ${contato.icone} contato-icone"></i>
            <h3 class="h4 fw-bold mb-2">${contato.tipo}</h3>
            <p class="mb-0 ${contato.tipo === 'E-mail' ? 'small' : ''}">
                ${contato.texto}
            </p>
        </a>
    `).join('');
}

function atualizarAnoAtual() {
    const anoElemento = document.getElementById('anoAtual');
    if (anoElemento) {
        anoElemento.textContent = new Date().getFullYear();
    }
}

function adicionarEstilosDinamicos() {
    const style = document.createElement('style');
    style.textContent = `
        .text-azul { color: #3498db !important; }
        .btn-azul { 
            background: #3498db !important; 
            border-color: #3498db !important;
            color: white !important;
        }
        .btn-azul:hover { 
            background: #2980b9 !important;
            border-color: #2980b9 !important;
        }
        .rotate-3 { transform: rotate(3deg); }
        .letter-spacing { letter-spacing: 0.1em; }
        .opacity-80 { opacity: 0.8; }
        .opacity-90 { opacity: 0.9; }
        
        /* Classes para ícones específicos */
        .bi-tower::before { content: "🏢"; font-family: initial; }
        .bi-window::before { content: "🪟"; font-family: initial; }
    `;
    document.head.appendChild(style);
}

// Observador de Intersecção para animações
function inicializarObservadorAnimacoes() {
    const elementosAnimaveis = document.querySelectorAll('.animacao-aparecer');
    
    const observador = new IntersectionObserver((entradas) => {
        entradas.forEach((entrada) => {
            if (entrada.isIntersecting) {
                entrada.target.style.animationPlayState = 'running';
            }
        });
    }, { threshold: 0.1 });
    
    elementosAnimaveis.forEach((elemento) => {
        elemento.style.animationPlayState = 'paused';
        observador.observe(elemento);
    });
}

// Inicialização
function inicializar() {
    // Renderizar todos os componentes
    renderizarServicos();
    renderizarEquipamentos();
    renderizarSegmentos();
    renderizarBeneficios();
    renderizarContatos();
    atualizarAnoAtual();
    
    // Adicionar estilos dinâmicos
    adicionarEstilosDinamicos();
    
    // Configurar observador de animações
    inicializarObservadorAnimacoes();
    
    // Adicionar event listeners
    window.addEventListener('scroll', lidarComScroll);
    
    // Inicializar estado do scroll
    lidarComScroll();
    
    // Adicionar tooltips aos botões
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
    
    // Adicionar efeito de digitação ao título (opcional)
    const tituloHero = document.querySelector('.hero-titulo');
    if (tituloHero) {
        tituloHero.style.opacity = '1';
        tituloHero.style.transform = 'translateY(0)';
    }
}

// Inicializar quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', inicializar);

// Adicionar botão de voltar ao topo (opcional)
document.addEventListener('DOMContentLoaded', function() {
    const botaoTopo = document.createElement('button');
    botaoTopo.innerHTML = '<i class="bi bi-chevron-up"></i>';
    botaoTopo.className = 'btn-topo';
    botaoTopo.style.cssText = `
        position: fixed;
        bottom: 5rem;
        right: 2rem;
        width: 50px;
        height: 50px;
        background: #3498db;
        color: white;
        border: none;
        border-radius: 50%;
        display: none;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        z-index: 999;
        transition: all 0.3s ease;
        box-shadow: 0 4px 15px rgba(52, 152, 219, 0.3);
    `;
    
    botaoTopo.onmouseover = () => {
        botaoTopo.style.transform = 'scale(1.1)';
        botaoTopo.style.boxShadow = '0 6px 20px rgba(52, 152, 219, 0.4)';
    };
    
    botaoTopo.onmouseout = () => {
        botaoTopo.style.transform = 'scale(1)';
        botaoTopo.style.boxShadow = '0 4px 15px rgba(52, 152, 219, 0.3)';
    };
    
    botaoTopo.onclick = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    
    document.body.appendChild(botaoTopo);
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            botaoTopo.style.display = 'flex';
        } else {
            botaoTopo.style.display = 'none';
        }
    });
});