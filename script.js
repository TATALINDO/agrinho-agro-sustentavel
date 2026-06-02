/**
 * SCRIPT PRINCIPAL - PROJETO AGRINHO 2026
 * Subcategoria 3 - Ensino Médio
 * Tema: "Agro forte, futuro sustentável: equilíbrio entre produção e meio ambiente"
 * 
 * Este arquivo contém as interações dinâmicas da plataforma:
 * 1. Controle de Temas e Modo Escuro
 * 2. Animações com GSAP (GreenSock)
 * 3. O Grande Simulador Agrícola "Equilíbrio Verde"
 * 4. Calculadora Ambiental (Pegada Ecológica)
 * 5. Quiz Interativo de Agricultura Sustentável
 * 6. Painel de Estatísticas com Gráficos dinâmicos rendered via SVG
 * 7. Botão Voltar ao Topo e Interações de Scroll
 */

// Inicialização de Ícones Lucide e GSAP
document.addEventListener("DOMContentLoaded", () => {
    // Renderiza os ícones do Lucide
    if (typeof lucide !== "undefined") {
        lucide.createIcons();
    }

    // Inicializa os sistemas principais do App
    initThemeSystem();
    initAcessibilidadeEPersonalizacao();
    initGSAPAnimations();
    initSimulador();
    initCalculadora();
    initQuiz();
    initGraficosEstatisticos();
    initScrollEffects();
});

/* ==========================================
   1. SISTEMA DE TEMAS (PERSONALIZADOR)
   ========================================== */
function initThemeSystem() {
    const btnDarkMode = document.getElementById("theme-toggle");
    const themeSelectors = document.querySelectorAll(".theme-picker-btn");
    const htmlElement = document.documentElement;

    // Carrega preferências salvas do localStorage
    const savedTheme = localStorage.getItem("agrinho-theme") || "verde";
    const savedDarkMode = localStorage.getItem("agrinho-dark-mode") === "true";

    // Aplica o tema inicial
    applyTheme(savedTheme);
    setDarkMode(savedDarkMode);

    // Ouvinte para alternar Modo Escuro
    if (btnDarkMode) {
        btnDarkMode.addEventListener("click", () => {
            const isDark = htmlElement.classList.contains("dark");
            setDarkMode(!isDark);
        });
    }

    // Ouvintes para seletor de paletas (Verde, Terra, Água)
    themeSelectors.forEach(btn => {
        btn.addEventListener("click", () => {
            const chosenTheme = btn.getAttribute("data-theme");
            applyTheme(chosenTheme);
            
            // Feedback visual no botão ativo
            themeSelectors.forEach(b => b.classList.remove("ring-4", "ring-emerald-500", "ring-cyan-500", "ring-amber-500"));
            const accentRingClass = chosenTheme === "verde" ? "ring-emerald-400" : (chosenTheme === "terra" ? "ring-amber-400" : "ring-sky-400");
            btn.classList.add("ring-4", accentRingClass);
        });
    });

    function applyTheme(theme) {
        // Remove temas antigos de paletas
        htmlElement.classList.remove("theme-verde", "theme-terra", "theme-agua");
        
        if (theme === "terra") {
            htmlElement.classList.add("theme-terra");
        } else if (theme === "agua") {
            htmlElement.classList.add("theme-agua");
        } else {
            htmlElement.classList.add("theme-verde"); // Padrão
        }
        
        localStorage.setItem("agrinho-theme", theme);
    }

    function setDarkMode(enable) {
        const darkIcon = document.getElementById("dark-icon");
        const lightIcon = document.getElementById("light-icon");

        if (enable) {
            htmlElement.classList.add("dark");
            if (darkIcon) darkIcon.classList.add("hidden");
            if (lightIcon) lightIcon.classList.remove("hidden");
        } else {
            htmlElement.classList.remove("dark");
            if (darkIcon) darkIcon.classList.remove("hidden");
            if (lightIcon) lightIcon.classList.add("hidden");
        }
        localStorage.setItem("agrinho-dark-mode", enable);
    }
}

/* ==========================================
   1B. ACESSIBILIDADE E PERSONALIZAÇÃO DE USUÁRIO
   ========================================== */
function initAcessibilidadeEPersonalizacao() {
    // --- Controle de Tamanho de Fonte (Acessibilidade - Rubrica Nível 4) ---
    const btnIncrease = document.getElementById("font-increase");
    const btnDecrease = document.getElementById("font-decrease");
    const htmlElement = document.documentElement;

    // Carrega tamanho de fonte salvo ou padrão (100%)
    let currentFontSize = parseInt(localStorage.getItem("agrinho-font-size")) || 100;
    htmlElement.style.fontSize = currentFontSize + "%";

    if (btnIncrease) {
        btnIncrease.addEventListener("click", () => {
            if (currentFontSize < 125) { // Limite máximo seguro para o layout
                currentFontSize += 5;
                htmlElement.style.fontSize = currentFontSize + "%";
                localStorage.setItem("agrinho-font-size", currentFontSize);
            }
        });
    }

    if (btnDecrease) {
        btnDecrease.addEventListener("click", () => {
            if (currentFontSize > 85) { // Limite mínimo de legibilidade
                currentFontSize -= 5;
                htmlElement.style.fontSize = currentFontSize + "%";
                localStorage.setItem("agrinho-font-size", currentFontSize);
            }
        });
    }

    // --- Nome Personalizado do Usuário (Processamento de variáveis - Rubrica Nível 4) ---
    const nameInput = document.getElementById("user-name-input");
    const btnSaveName = document.getElementById("btn-save-name");
    const greetingText = document.getElementById("greeting-text");

    // Recarrega nome salvo se houver
    const savedName = localStorage.getItem("agrinho-user-name");
    if (savedName) {
        applyUserGreeting(savedName);
    }

    if (btnSaveName && nameInput) {
        btnSaveName.addEventListener("click", () => {
            const userName = nameInput.value.trim();
            if (userName) {
                localStorage.setItem("agrinho-user-name", userName);
                applyUserGreeting(userName);
                
                // Pequeno feedback de pulsação suave com GSAP no card de boas vindas
                if (typeof gsap !== "undefined") {
                    gsap.fromTo("#greeting-box", { scale: 0.96 }, { scale: 1, duration: 0.3, ease: "back.out" });
                }
            } else {
                localStorage.removeItem("agrinho-user-name");
                if (greetingText) {
                    greetingText.innerHTML = `<i data-lucide="user-check" class="w-4 h-4 text-primary-base"></i> Olá, visitante! Digite seu nome para se identificar:`;
                    if (typeof lucide !== "undefined") lucide.createIcons();
                }
            }
        });

        // Permitir salvar pressionando Enter de forma fluida
        nameInput.addEventListener("keypress", (e) => {
            if (e.key === "Enter") {
                btnSaveName.click();
            }
        });
    }

    function applyUserGreeting(name) {
        if (greetingText) {
            greetingText.innerHTML = `Olá, <span class="text-primary-base font-extrabold">${name}</span>! Seja muito bem-vindo(a) ao AgroSustentável 2026!`;
        }
        if (nameInput) {
            nameInput.value = name;
        }
    }
}

/* ==========================================
   2. ANIMAÇÕES GSAP (LAYOUT E INTRODUÇÃO)
   ========================================== */
function initGSAPAnimations() {
    if (typeof gsap === "undefined") return;

    // Registra plugin se aplicável
    if (typeof ScrollTrigger !== "undefined") {
        gsap.registerPlugin(ScrollTrigger);
    }

    // Sequência de entrada da Home (Hero)
    const tl = gsap.timeline();
    tl.from("#nav-container", {
        y: -50,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out"
    });
    tl.from(".hero-animate-title", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out"
    }, "-=0.4");
    
    tl.from(".hero-animate-card", {
        scale: 0.9,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "back.out(1.7)"
    }, "-=0.2");

    // Animações de entrada no scroll usando GSAP ScrollTrigger
    if (typeof ScrollTrigger !== "undefined") {
        const sections = ["#section-simulador", "#section-calculadora", "#section-quiz", "#section-estatisticas"];
        sections.forEach(sec => {
            gsap.from(`${sec} .scroll-animate-header`, {
                scrollTrigger: {
                    trigger: sec,
                    start: "top 80%",
                    toggleActions: "play none none none"
                },
                y: 30,
                opacity: 0,
                duration: 0.6,
                ease: "power2.out"
            });
            
            gsap.from(`${sec} .scroll-animate-content`, {
                scrollTrigger: {
                    trigger: sec,
                    start: "top 75%",
                    toggleActions: "play none none none"
                },
                y: 40,
                opacity: 0,
                duration: 0.8,
                stagger: 0.15,
                ease: "power2.out"
            });
        });
    }
}

/* ==========================================
   3. O GRANDE SIMULADOR "EQUILÍBRIO VERDE"
   ========================================== */
function initSimulador() {
    // Escolhas padrões do usuário para tomada de decisão
    const escolhas = {
        sololoop: "sustentavel", // ou convencional
        pestcontrol: "sustentavel", // ou quimico
        water: "eficiente", // ou inundacao
        energy: "solar" // ou diesel
    };

    const simuladorButtons = document.querySelectorAll(".sim-opt");
    const indicatorSust = document.getElementById("sim-indicator-sust");
    const indicatorProd = document.getElementById("sim-indicator-prod");
    const indicatorSolo = document.getElementById("sim-indicator-solo");
    const indicatorEmiss = document.getElementById("sim-indicator-emiss");
    const statusFeedback = document.getElementById("sim-status-feedback");
    const textDescSimulacao = document.getElementById("sim-dynamic-opinion");

    if (!simuladorButtons.length) return;

    // Configurando cliques nas tomadas de decisões
    simuladorButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            const decisionCategory = btn.getAttribute("data-category");
            const decisionValue = btn.getAttribute("data-value");

            // Remove marcação ativa da categoria irmã e adiciona neste
            const siblingButtons = document.querySelectorAll(`.sim-opt[data-category="${decisionCategory}"]`);
            siblingButtons.forEach(b => b.classList.remove("selected", "bg-primary-base", "text-white", "border-primary-base"));
            siblingButtons.forEach(b => b.classList.add("bg-bg-card", "text-text-main", "border-border-color"));
            
            btn.classList.remove("bg-bg-card", "text-text-main", "border-border-color");
            btn.classList.add("selected", "border-primary-base");
            
            // Registra a escolha
            escolhas[decisionCategory] = decisionValue;

            // Recalcula cenário
            calcularImpactoAmbiental();
        });
    });

    function calcularImpactoAmbiental() {
        // Inicializa pontuação de produção e ecologia
        let sustentabilidade = 0;
        let produtividade = 0;
        let saudeSolo = 0;
        let impactoAmbiental = 0;

        // 1. Preparo do Solo
        if (escolhas.sololoop === "sustentavel") {
            sustentabilidade += 25;
            produtividade += 20; // Sustentável produz bem no longo prazo
            saudeSolo += 25;
            impactoAmbiental += 5;
        } else {
            sustentabilidade += 5;
            produtividade += 25; // Alta produção no início, mas desgasta
            saudeSolo += 5;
            impactoAmbiental += 25;
        }

        // 2. Manejo de Pragas
        if (escolhas.pestcontrol === "sustentavel") {
            sustentabilidade += 25;
            produtividade += 20;
            saudeSolo += 25;
            impactoAmbiental += 5;
        } else {
            sustentabilidade += 5;
            produtividade += 25;
            saudeSolo += 10;
            impactoAmbiental += 25;
        }

        // 3. Gestão Hídrica
        if (escolhas.water === "eficiente") {
            sustentabilidade += 25;
            produtividade += 25;
            saudeSolo += 25;
            impactoAmbiental += 5;
        } else {
            sustentabilidade += 5;
            produtividade += 20;
            saudeSolo += 15;
            impactoAmbiental += 25;
        }

        // 4. Matriz Energética
        if (escolhas.energy === "solar") {
            sustentabilidade += 25;
            produtividade += 25;
            saudeSolo += 25;
            impactoAmbiental += 5;
        } else {
            sustentabilidade += 5;
            produtividade += 20;
            saudeSolo += 21; // Diesel não desgasta solo diretamente
            impactoAmbiental += 25;
        }

        // Atualiza a interface com as novas porcentagens
        atualizarMedidorGlobal(indicatorSust, sustentabilidade, "%");
        atualizarMedidorGlobal(indicatorProd, produtividade, "%");
        atualizarMedidorGlobal(indicatorSolo, saudeSolo, "%");
        atualizarMedidorGlobal(indicatorEmiss, impactoAmbiental, "%");

        // Atualiza o veredito e o texto de feedback
        atualizarFeedbackVisual(sustentabilidade, produtividade, impactoAmbiental);
    }

    function atualizarMedidorGlobal(element, valorStr, suffix) {
        if (!element) return;
        const progressFill = element.querySelector(".progress-val-fill");
        const numericLabel = element.querySelector(".progress-numeric-label");

        // Define a largura
        if (progressFill) {
            progressFill.style.width = `${valorStr}%`;
            // Altera cor dependendo do nível se for medidor ecológico ou produtivo
            if (element.id === "sim-indicator-emiss") { // Impacto ambiental: quanto maior, pior (vermelho)
                if (valorStr > 60) {
                    progressFill.className = "progress-val-fill h-full bg-red-500 rounded-full transition-all duration-500";
                } else if (valorStr > 30) {
                    progressFill.className = "progress-val-fill h-full bg-amber-500 rounded-full transition-all duration-500";
                } else {
                    progressFill.className = "progress-val-fill h-full bg-emerald-500 rounded-full transition-all duration-500";
                }
            } else { // Outros: quanto maior, melhor (verde)
                if (valorStr > 75) {
                    progressFill.className = "progress-val-fill h-full bg-emerald-500 rounded-full transition-all duration-500";
                } else if (valorStr > 45) {
                    progressFill.className = "progress-val-fill h-full bg-amber-500 rounded-full transition-all duration-500";
                } else {
                    progressFill.className = "progress-val-fill h-full bg-red-400 rounded-full transition-all duration-500";
                }
            }
        }
        if (numericLabel) {
            numericLabel.textContent = `${valorStr}${suffix}`;
        }
    }

    function atualizarFeedbackVisual(sust, prod, impacto) {
        if (!statusFeedback) return;

        let verdict = "";
        let desc = "";
        let badgeColor = "";

        if (sust >= 80 && prod >= 80) {
            verdict = "Fazenda Ouro Ecológico 🏆";
            desc = "Parabéns! Suas escolhas alcançaram o equilíbrio máximo! Produção abundante impulsionada por alta saúde do solo, desperdício zero de água e matriz de energia limpa. Você prova que o agronegócio de ponta é o maior aliado da ecologia.";
            badgeColor = "bg-emerald-500 text-white";
        } else if (sust >= 60 && impacto <= 40) {
            verdict = "Fazenda de Transição Sustentável 🌱";
            desc = "Ótimo rumo! A maior parte das suas práticas protege o meio ambiente, e a produtividade permanece viável. Ao automatizar a irrigação ou transicionar totalmente para matriz solar, sua fazenda será modelo global de produção.";
            badgeColor = "bg-blue-500 text-white";
        } else if (prod > sust) {
            verdict = "Alerta de Desgaste de Solo e Recursos CO2 ⚠️";
            desc = "Cuidado. Suas escolhas priorizam ganhos financeiros de curtíssimo prazo que destroem a biodiversidade e esgotam os mananciais. A médio prazo, a acidez do solo e a escassez hídrica farão sua produtividade despencar. Considere rotação de culturas e defensivos sustentáveis.";
            badgeColor = "bg-amber-500 text-slate-900";
        } else {
            verdict = "Crise de Manejo Agrícola Relâmpago 🛑";
            desc = "Colapso à vista. Solo degradado devido a monoculturas agressivas aliado a despesas astronômicas com diesel para geradores. Mude drasticamente para fontes de energia renováveis e controle agro-biológico para salvar a safra e a floresta.";
            badgeColor = "bg-red-500 text-white";
        }

        statusFeedback.textContent = verdict;
        statusFeedback.className = `inline-flex text-xs md:text-sm font-bold tracking-wider uppercase px-4 py-1.5 rounded-full ${badgeColor} transition duration-500`;
        
        if (textDescSimulacao) {
            textDescSimulacao.textContent = desc;
        }

        // Efeito punch com GSAP na nota de sustentabilidade
        if (typeof gsap !== "undefined") {
            gsap.fromTo("#sim-badge-container", { scale: 0.93 }, { scale: 1, duration: 0.4, ease: "bounce.out" });
        }
    }

    // Inicializa simulação inicial padrão
    calcularImpactoAmbiental();
}

/* ==========================================
   4. CALCULADORA AMBIENTAL (PEGADA ECO)
   ========================================== */
function initCalculadora() {
    const calcArea = document.getElementById("calc-area");
    const calcFert = document.getElementById("calc-fert");
    const calcDisel = document.getElementById("calc-diesel");
    const calcAgua = document.getElementById("calc-agua");

    const spanCO2 = document.getElementById("result-co2");
    const spanH2O = document.getElementById("result-h2o");
    const spanEcoScore = document.getElementById("result-ecoscore");
    const divTips = document.getElementById("calc-tips-list");

    if (!calcArea || !calcFert) return;

    // Configurando escutas lineares nos inputs de alcance/range sliders
    [calcArea, calcFert, calcDisel, calcAgua].forEach(input => {
        input.addEventListener("input", (e) => {
            // Atualiza valores visuais em tempo real dos sliders
            const outputId = `val-${e.target.id}`;
            const outElement = document.getElementById(outputId);
            if (outElement) {
                outElement.textContent = e.target.value;
            }
            // Executa matemática ambiental
            recalcularPegadaEcológica();
        });
    });

    function recalcularPegadaEcológica() {
        const area = parseFloat(calcArea.value);
        const fert = parseFloat(calcFert.value);
        const diesel = parseFloat(calcDisel.value);
        const agua = parseFloat(calcAgua.value);

        // Constantes realistas de pegada ecológica no agro (Fatores de Conversão aproximados)
        // Fertilizantes nitrogenados convencionais geram cerca de 2.5 kg CO2eq por kg.
        // Cada litro de óleo diesel gera ~2.68 kg CO2eq
        const emissaoFertilizante = (fert * 2.5) / 1000; // Toneladas de CO2
        const emissaoDiesel = (diesel * 2.68) / 1000;    // Toneladas de CO2
        const totalCO2Line = emissaoFertilizante + emissaoDiesel;

        // Pegada hídrica em metros cúbicos em relação à escala da propriedade
        const pegadaHidricaM3 = agua; // Litros por segundo, representados pelo volume irriga anual
        const pegadaHidricaMilhoesL = (pegadaHidricaM3 * 1.25); // Estimado em milhões de litros ano

        // Cálculo de Score Ecológico (Eco-score de 0 a 100)
        // Multas por alta intensidade produtiva sem boas práticas
        let ecoScore = 100;
        
        // Penalidade por uso excessivo de fertilizantes por hectare
        const fertPorHectare = fert / area;
        if (fertPorHectare > 200) ecoScore -= 30;
        else if (fertPorHectare > 100) ecoScore -= 15;

        // Penalidade por alto diesel
        const dieselPorHectare = diesel / area;
        if (dieselPorHectare > 250) ecoScore -= 25;
        else if (dieselPorHectare > 120) ecoScore -= 10;

        // Penalidade por uso inadequado de água
        const aguaPorHectare = agua / area;
        if (aguaPorHectare > 4000) ecoScore -= 25;
        else if (aguaPorHectare > 1500) ecoScore -= 10;

        // Garante piso mínimo do score
        ecoScore = Math.max(ecoScore, 10);

        // Renderização suave na tela
        spanCO2.textContent = totalCO2Line.toFixed(2);
        spanH2O.textContent = pegadaHidricaMilhoesL.toLocaleString("pt-BR", { maximumFractionDigits: 1 });
        spanEcoScore.textContent = Math.round(ecoScore);

        // Altera cores do painel de eco-score
        if (ecoScore >= 75) {
            spanEcoScore.className = "text-5xl font-mono font-bold text-emerald-500 transition duration-300";
        } else if (ecoScore >= 45) {
            spanEcoScore.className = "text-5xl font-mono font-bold text-amber-500 transition duration-300";
        } else {
            spanEcoScore.className = "text-5xl font-mono font-bold text-red-500 transition duration-300";
        }

        // Geração dinâmica de Recomendações Sustentáveis personalizadas baseadas nos maiores gargalos
        gerarRecomendacoesCalculadora(area, fertPorHectare, dieselPorHectare, aguaPorHectare);
    }

    function gerarRecomendacoesCalculadora(area, fertHectare, dieselHectare, aguaHectare) {
        if (!divTips) return;
        divTips.innerHTML = ""; // Limpa orientações antigas

        const tips = [];

        // Verifica gargalo de Nitrogênio/Fertilizantes
        if (fertHectare > 100) {
            tips.push({
                icon: "shield-alert",
                title: "Excesso de Nitrogênio Alimentando Gases Estufa",
                desc: "Sua taxa de fertilizantes está acima do recomendado. Considere plantar Leguminosas em rotação (Fixação Biológica de Nitrogênio) para economizar até 40% em adubo químico e evitar acidez descontrolada no solo.",
                color: "border-amber-500 text-amber-500 bg-amber-500/5"
            });
        } else {
            tips.push({
                icon: "sparkles",
                title: "Excelente Manejo de Nutrientes Solos",
                desc: "Você utiliza uma quantidade balanceada de corretivos, o que protege os lençóis freáticos contra a eutrofização. Mantenha práticas de fertilizantes de liberação lenta.",
                color: "border-emerald-500 text-emerald-500 bg-emerald-500/5"
            });
        }

        // Verifica gargalo de Diesel
        if (dieselHectare > 150) {
            tips.push({
                icon: "leaf",
                title: "Consumo de Combustível Fóssil Elevado",
                desc: "Mapeie rotas mais inteligentes no trator usando GPS de precisão ou transicione para agrobiocombustível (biodiesel de soja ou biomassa local). Isso pode poupar até 35% de suas emissões de carbono brutas.",
                color: "border-red-400 text-red-400 bg-red-400/5"
            });
        }

        // Verifica consumo hídrico
        if (aguaHectare > 2000) {
            tips.push({
                icon: "droplet",
                title: "Gargalo Crítico de Irrigação Ativo",
                desc: "Invista em Pivô Central com Sensores Ambientais de Pressão de Vapor ou gotejamento de precisão subterrâneo. A irrigação baseada em horários frios reduz em até 50% as perdas ocorridas por evapotranspiração do solo.",
                color: "border-cyan-400 text-cyan-500 bg-cyan-400/5"
            });
        }

        // Se não houver pontos severos
        if (tips.length === 1) {
            tips.push({
                icon: "smile",
                title: "Fazenda Ecologicamente Otimizada!",
                desc: "Parabéns, sua pegada ecológica está entre as melhores do Sul do país. Adicione reflorestamento local nas Áreas de Preservação Permanente (APPs) para gerar créditos de carbono.",
                color: "border-emerald-500 text-emerald-500 bg-emerald-500/5"
            });
        }

        // Preenche com blocos de layout
        tips.forEach(tip => {
            const block = document.createElement("div");
            block.className = `flex gap-3 px-4 py-3.5 border rounded-xl ${tip.color} transition duration-300`;
            block.innerHTML = `
                <div class="mt-0.5"><i data-lucide="${tip.icon}"></i></div>
                <div>
                   <h5 class="text-sm font-bold font-display uppercase tracking-wide">${tip.title}</h5>
                   <p class="text-xs mt-1 text-text-muted leading-relaxed">${tip.desc}</p>
                </div>
            `;
            divTips.appendChild(block);
        });

        // Atualiza novos ícones renderizados
        if (typeof lucide !== "undefined") {
            lucide.createIcons();
        }
    }

    // Inicializa carregando a cálculos originais
    recalcularPegadaEcológica();
}

/* ==========================================
   5. QUIZ INTERATIVO DA SUSTENTABILIDADE
   ========================================== */
function initQuiz() {
    const perguntas = [
        {
            pergunta: "Qual das seguintes ações representa a espinha dorsal do plantio direto agrícola?",
            opcoes: [
                "Queimar a palhada após a colheita para limpar o terreno.",
                "Não arar o solo, semeando diretamente sob a palhada da cultura anterior.",
                "Utilizar grades de discos pesados para misturar matéria orgânica profundamente.",
                "Irrigar o campo até o solo atingir saturação total antes do plantio."
            ],
            correta: 1,
            explicacao: "O plantio direto deita as sementes sob a palhada anterior sem revolver mecanicamente o solo. Isso preserva a umidade natural, reduz a erosão em até 90% e sequestra carbono no subsolo."
        },
        {
            pergunta: "O Manejo Integrado de Pragas (MIP) preconiza como etapa prioritária:",
            opcoes: [
                "Aplicação preventiva semanal de pesticidas químicos de amplo espectro.",
                "Erradicação total de todas as espécies de insetos da fazenda.",
                "Monitoramento populacional antes de aplicar qualquer defensivo, priorizando controle biológico.",
                "Inundar os canais de plantio com compostos de enxofre."
            ],
            correta: 2,
            explicacao: "O MIP monitora a densidade de pragas e só age ao atingir níveis de perigo de dano econômico, preferindo inimigos naturais e bioinseticidas para proteger os polinizadores."
        },
        {
            pergunta: "Qual o tamanho obrigatório de Reserva Legal para propriedades rurais situadas na floresta da Amazônia Legal pelo Código Florestal?",
            opcoes: [
                "20% da propriedade.",
                "35% da propriedade.",
                "50% da propriedade.",
                "80% da propriedade."
            ],
            correta: 3,
            explicacao: "Conforme o art. 12 da Lei Federal 12.651/2012, imóveis rurais no bioma Amazônia Legal florestal devem reter e proteger nativos pelo menos 80% de sua área total de forma intocada."
        },
        {
            pergunta: "De que forma a integração Lavoura-Pecuária-Floresta (iLPF) melhora a resiliência produtiva?",
            opcoes: [
                "Reduzindo as pragas através da esterilização química rotativa.",
                "Excluindo árvores para deixar o gado circular livremente pelas glebas.",
                "Otimizando a ciclagem de nutrientes, reduzindo estresse térmico no gado e diversificando renda agrícola.",
                "Amplificando a venda de madeira sem a necessidade de cuidar da pastagem."
            ],
            correta: 2,
            explicacao: "O iLPF cria microclimas térmicos eficientes sob copas florestais, fertiliza o solo biologicamente com fezes bovinas e restos de gramíneas, gerando segurança financeira ao agricultor o ano todo."
        },
        {
            pergunta: "Qual técnica hidropônica ou microirrigação consome menos insumo e água na agricultura moderna?",
            opcoes: [
                "Irrigação por gotejamento de precisão (subsuperficial).",
                "Aspersão por canhão hidráulico de longo alcance.",
                "Irrigação por sulcos abertos com inundação lateral.",
                "Regador motorizado simples guiado por força física manual."
            ],
            correta: 0,
            explicacao: "O gotejamento de precisão aplica gotas diretamente nas raízes das plantas em momentos estratégicos do dia, reduzindo perdas por ventos e garantindo até 95% de eficiência hídrica no milho ou café."
        }
    ];

    let indexAtual = 0;
    let pontos = 0;
    let respondeu = false;

    const divIntro = document.getElementById("quiz-step-intro");
    const divMain = document.getElementById("quiz-step-main");
    const divResult = document.getElementById("quiz-step-results");

    const btnStart = document.getElementById("quiz-btn-start");
    const btnNext = document.getElementById("quiz-btn-next");
    const btnReset = document.getElementById("quiz-btn-reset");

    const labelQuestionNum = document.getElementById("quiz-current-num");
    const pbFill = document.getElementById("quiz-pb-fill");
    const h2Prompt = document.getElementById("quiz-question-prompt");
    const optionsGrid = document.getElementById("quiz-options-container");
    const explBox = document.getElementById("quiz-explicacao-container");
    const explText = document.getElementById("quiz-explicacao-text");
    const explBadge = document.getElementById("quiz-explicacao-status");

    const textFinalScore = document.getElementById("quiz-score-num");
    const textFinalVerdict = document.getElementById("quiz-score-veredicto");

    if (!btnStart) return;

    btnStart.addEventListener("click", () => {
        divIntro.classList.add("hidden");
        divMain.classList.remove("hidden");
        carregarQuestao();
    });

    btnNext.addEventListener("click", () => {
        indexAtual++;
        if (indexAtual < perguntas.length) {
            carregarQuestao();
        } else {
            revelarPlacarFinal();
        }
    });

    btnReset.addEventListener("click", () => {
        indexAtual = 0;
        pontos = 0;
        divResult.classList.add("hidden");
        divIntro.classList.remove("hidden");
    });

    function carregarQuestao() {
        respondeu = false;
        btnNext.classList.add("hidden");
        explBox.classList.add("hidden");

        const item = perguntas[indexAtual];
        
        // Atualiza textos e medidor de progresso
        labelQuestionNum.textContent = indexAtual + 1;
        const progressPct = ((indexAtual + 1) / perguntas.length) * 100;
        pbFill.style.width = `${progressPct}%`;
        
        h2Prompt.textContent = item.pergunta;

        // Limpa e recria as alternativas
        optionsGrid.innerHTML = "";
        item.opcoes.forEach((opcao, i) => {
            const btn = document.createElement("button");
            btn.className = "option-btn w-full text-left px-5 py-4 rounded-xl text-sm md:text-base font-semibold border flex gap-3 transition cursor-pointer";
            btn.innerHTML = `
                <span class="inline-flex shrink-0 items-center justify-center font-bold rounded-full w-6 h-6 text-xs uppercase" style="background-color: var(--border-color); color: var(--text-muted); transition: background-color 0.2s, color 0.15s;">${String.fromCharCode(65 + i)}</span>
                <span class="flex-1" style="color: var(--text-main); text-align: left;">${opcao}</span>
            `;
            
            btn.addEventListener("click", () => {
                if (!respondeu) {
                    processarResposta(i, btn);
                }
            });
            optionsGrid.appendChild(btn);
        });

        // Transição com GSAP nas novas opções da pergunta
        if (typeof gsap !== "undefined") {
            gsap.from(".option-btn", {
                x: -20,
                opacity: 0,
                duration: 0.4,
                stagger: 0.08,
                ease: "power2.out"
            });
        }
    }

    function processarResposta(indiceEscolhido, elementoClicado) {
        respondeu = true;
        const item = perguntas[indexAtual];
        const todosBotoes = optionsGrid.querySelectorAll(".option-btn");

        // Bloqueia as demais escolhas e mostra o gabarito
        todosBotoes.forEach((btn, idx) => {
            btn.classList.add("pointer-events-none");
            
            const badgeSpan = btn.querySelector("span");
            const textSpan = btn.querySelector(".flex-1");

            // Reset background inline styles so custom classes apply perfectly!
            if (badgeSpan) {
                badgeSpan.style.backgroundColor = "";
                badgeSpan.style.color = "";
            }

            if (idx === item.correta) {
                // Altera o correto para verde limão escuro de alta legibilidade
                btn.style.borderColor = "#10b981";
                btn.style.backgroundColor = "rgba(16, 185, 129, 0.12)";
                btn.style.color = "#059669";
                if (textSpan) {
                    textSpan.style.color = "#059669";
                }
                if (badgeSpan) {
                     badgeSpan.style.backgroundColor = "#10b981";
                     badgeSpan.style.color = "#ffffff";
                }
            } else if (idx === indiceEscolhido) {
                // Pinça o erro com vermelho vibrante
                btn.style.borderColor = "#ef4444";
                btn.style.backgroundColor = "rgba(239, 68, 68, 0.12)";
                btn.style.color = "#dc2626";
                if (textSpan) {
                    textSpan.style.color = "#dc2626";
                }
                if (badgeSpan) {
                     badgeSpan.style.backgroundColor = "#ef4444";
                     badgeSpan.style.color = "#ffffff";
                }
            } else {
                // Diminui ligeiramente opacidade das outras opçoes incorretas não clicadas
                btn.style.opacity = "0.5";
            }
        });

        // Adiciona pontuação se acertado
        if (indiceEscolhido === item.correta) {
            pontos++;
            explBadge.textContent = "Excelente! Resposta Correta";
            explBadge.className = "inline-flex px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-500 text-white absolute -top-3.5 right-6";
        } else {
            explBadge.textContent = "Ops, Resposta Incorreta";
            explBadge.className = "inline-flex px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-red-500 text-white absolute -top-3.5 right-6";
        }

        // Revela card explicativo pedagógico
        explText.textContent = item.explicacao;
        explBox.classList.remove("hidden");
        
        // Revela botão avançar
        btnNext.classList.remove("hidden");

        // Animação GSAP explicativa
        if (typeof gsap !== "undefined") {
            gsap.from(explBox, {
                height: 0,
                opacity: 0,
                duration: 0.5,
                ease: "power2.out"
            });
        }
    }

    function revelarPlacarFinal() {
        divMain.classList.add("hidden");
        divResult.classList.remove("hidden");

        textFinalScore.textContent = `${pontos} / ${perguntas.length}`;

        let statusText = "";
        if (pontos === perguntas.length) {
            statusText = "Incrível! Você possui o conhecimento de um verdadeiro Especialista em Agricultura de Conservação! O Paraná pode contar com suas habilidades para moldar fazendas ecologicamente seguras. 🌾🥇";
        } else if (pontos >= 3) {
            statusText = "Bom trabalho! Você possui boa base sobre sustentabilidade rural e sabe valorizar o equilíbrio ambiental. Com alguns ajustes metodológicos, você liderará o campo futuramente. 🚜✨";
        } else {
            statusText = "A agricultura moderna exige aperfeiçoamento constante. Leia as explicações pedagógicas da nossa aba e recomece o desafio para fixar as técnicas limpas de produção. 📚🌱";
        }

        textFinalVerdict.textContent = statusText;

        // Animação de celebração
        if (typeof gsap !== "undefined") {
            gsap.from("#quiz-trophy", {
                scale: 0.4,
                opacity: 0,
                duration: 0.8,
                ease: "back.out(1.8)"
            });
        }
    }
}

/* ==========================================
   6. SEÇÃO DE ESTATÍSTICAS COM GRÁFICOS SVG
   ========================================== */
function initGraficosEstatisticos() {
    const btnToggleGraph = document.querySelectorAll(".stat-mode-btn");
    let metricAtiva = "carbono"; // ou "agua"

    if (!btnToggleGraph.length) return;

    btnToggleGraph.forEach(btn => {
        btn.addEventListener("click", () => {
            metricAtiva = btn.getAttribute("data-metric");

            // Alternar estilo herói dos botões
            btnToggleGraph.forEach(b => {
                b.classList.remove("bg-primary-base", "text-white");
                b.classList.add("bg-bg-card", "text-text-main", "border-border-color");
            });

            btn.classList.remove("bg-bg-card", "text-text-main", "border-border-color");
            btn.classList.add("bg-primary-base", "text-white");

            // Regenerar gráficos informáticos
            renderizarSVGCharts();
        });
    });

    function renderizarSVGCharts() {
        const svgContainer1 = document.getElementById("stats-svg-barras");
        const svgContainer2 = document.getElementById("stats-svg-rosca");

        if (!svgContainer1 || !svgContainer2) return;

        if (metricAtiva === "carbono") {
            // GRÁFICO 1: COMPARATIVO DE CARBONO EM BARRA
            // Valores representam toneladas métricas equivalentes CO2 por safra de 100ha
            const dadosCarbono = [
                { ano: "Fase 1: Convencional", valor: 140, cor: "#f87171" }, // Vermelho
                { ano: "Fase 2: MIP Adotado", valor: 95, cor: "#fbbf24" },   // Amarelo
                { ano: "Fase 3: Plantio Direto", valor: 55, cor: "#34d399" }, // Verde Claro
                { ano: "Fase 4: Agro-Solar", valor: 25, cor: "#10b981" }     // Verde Escuro
            ];

            let htmlBarras = "";
            dadosCarbono.forEach((item, index) => {
                const posX = 40 + index * 105;
                const barHeight = (item.valor / 150) * 180; // Escala proporcional h
                const posY = 220 - barHeight;

                htmlBarras += `
                    <!-- Barra de Informações -->
                    <g class="group cursor-pointer">
                        <rect x="${posX}" y="${posY}" width="55" height="${barHeight}" fill="${item.cor}" rx="6" class="chart-bar transition-all duration-700 hover:opacity-85" data-val="${item.valor}">
                            <title>${item.ano}: ${item.valor} Toneladas de CO2</title>
                        </rect>
                        
                        <!-- Rótulo numérico flutuante -->
                        <text x="${posX + 27.5}" y="${posY - 10}" text-anchor="middle" fill="currentColor" class="text-xs font-mono font-bold" opacity="1">
                            ${item.valor}t
                        </text>

                        <!-- Ano no eixo horizontal -->
                        <text x="${posX + 27.5}" y="240" text-anchor="middle" fill="currentColor" class="text-[10px] md:text-xs">
                            ${item.ano.split(": ")[1]}
                        </text>
                    </g>
                `;
            });

            svgContainer1.innerHTML = `
                <svg width="100%" height="270" viewBox="0 0 500 270" style="background: transparent;">
                    <!-- Grade de Linhas Guia Horizontais -->
                    <line x1="30" y1="40" x2="480" y2="40" stroke="var(--border-color)" stroke-dasharray="4,4" />
                    <line x1="30" y1="100" x2="480" y2="100" stroke="var(--border-color)" stroke-dasharray="4,4" />
                    <line x1="30" y1="160" x2="480" y2="160" stroke="var(--border-color)" stroke-dasharray="4,4" />
                    
                    <!-- Linha do Eixo Horizontal -->
                    <line x1="30" y1="220" x2="480" y2="220" stroke="var(--border-color)" stroke-width="2" />
                    
                    ${htmlBarras}
                </svg>
            `;

            // GRÁFICO 2: GRÁFICO DE PIZZA/DONUT EM SVG (Emissões de GEE de Atividades Agrícolas)
            // Utilizando offsets de circunferência baseados em stroke-dasharray
            svgContainer2.innerHTML = `
                <svg width="100%" height="270" viewBox="0 0 300 270" class="mx-auto" style="background: transparent;">
                    <!-- Círculo Donut Central -->
                    <!-- Circunferência total = 2 * PI * r = 2 * 3.1415 * 70 = 439.8 -->
                    <g transform="rotate(-90 150 120)">
                        <!-- Segmento Nitrogênio (65% = 285.8 offset) -->
                        <circle cx="150" cy="120" r="70" fill="none" stroke="#ef4444" stroke-width="28" stroke-dasharray="440" stroke-dashoffset="154" class="transition-all duration-1000" />
                        <!-- Segmento Diesel (25% = 110 offset) -->
                        <circle cx="150" cy="120" r="70" fill="none" stroke="#f59e0b" stroke-width="28" stroke-dasharray="440" stroke-dashoffset="330" />
                        <!-- Segmento Resíduos (10% = 44 offset) -->
                        <circle cx="150" cy="120" r="70" fill="none" stroke="#10b981" stroke-width="28" stroke-dasharray="440" stroke-dashoffset="396" />
                    </g>
                    <!-- Centro do Donut -->
                    <circle cx="150" cy="120" r="50" fill="var(--bg-card)" stroke="var(--border-color)" stroke-width="1" />
                    
                    <text x="150" y="115" text-anchor="middle" fill="currentColor" class="text-sm font-bold font-display uppercase tracking-wide">Fontes GEE</text>
                    <text x="150" y="135" text-anchor="middle" fill="var(--p-base)" class="text-xs font-mono font-bold">Distribuição %</text>
                    
                    <!-- Legenda Lateral / Inferior -->
                    <g transform="translate(20, 215)" class="text-xs">
                        <rect x="0" y="0" width="12" height="12" fill="#ef4444" rx="2" />
                        <text x="18" y="10" fill="currentColor" class="text-[10px] md:text-xs font-semibold">Nitrogênio (65%)</text>
                        
                        <rect x="130" y="0" width="12" height="12" fill="#f59e0b" rx="2" />
                        <text x="148" y="10" fill="currentColor" class="text-[10px] md:text-xs font-semibold">Diesel (25%)</text>
                        
                        <rect x="230" y="0" width="12" height="12" fill="#10b981" rx="2" />
                        <text x="248" y="10" fill="currentColor" class="text-[10px] md:text-xs font-semibold">Resíduos (10%)</text>
                    </g>
                </svg>
            `;

        } else {
            // GRÁFICO 1: COMPARATIVO EM BARRAS DE CONSUMO HÍDRICO (L/m² cultivado por tonelagem)
            const dadosAgua = [
                { ano: "Fase 1: Aspersão Tradicional", valor: 900, cor: "#ab47bc" }, // Roxo
                { ano: "Fase 2: Gotejamento Simples", valor: 450, cor: "#38bdf8" },  // Azul Claro
                { ano: "Fase 3: Gotejamento Seletivo", valor: 280, cor: "#0284c7" }, // Azul Médio
                { ano: "Fase 4: Gotejamento de Precisão", valor: 110, cor: "#0369a1" } // Azul Escuro
            ];

            let htmlBarrasMax = "";
            dadosAgua.forEach((item, index) => {
                const posX = 40 + index * 105;
                const barHeight = (item.valor / 1000) * 180; // Escala proporcional
                const posY = 220 - barHeight;

                htmlBarrasMax += `
                    <g class="group cursor-pointer">
                        <rect x="${posX}" y="${posY}" width="55" height="${barHeight}" fill="${item.cor}" rx="6" class="chart-bar transition-all duration-700 hover:opacity-85">
                            <title>${item.ano}: ${item.valor} Litros por hectare equivalente</title>
                        </rect>
                        
                        <text x="${posX + 27.5}" y="${posY - 10}" text-anchor="middle" fill="currentColor" class="text-[10px] md:text-xs font-mono font-bold">
                            ${item.valor}L
                        </text>

                        <text x="${posX + 27.5}" y="240" text-anchor="middle" fill="currentColor" class="text-[9px] md:text-xs">
                            ${item.ano.split(": ")[1].replace("Gotejamento ", "G.").replace("Aspersão ", "Asp.")}
                        </text>
                    </g>
                `;
            });

            svgContainer1.innerHTML = `
                <svg width="100%" height="270" viewBox="0 0 500 270" style="background: transparent;">
                    <!-- Linhas Guia horizontais -->
                    <line x1="30" y1="40" x2="480" y2="40" stroke="var(--border-color)" stroke-dasharray="4,4" />
                    <line x1="30" y1="100" x2="480" y2="100" stroke="var(--border-color)" stroke-dasharray="4,4" />
                    <line x1="30" y1="160" x2="480" y2="160" stroke="var(--border-color)" stroke-dasharray="4,4" />
                    
                    <!-- Linha do Eixo Horizontal -->
                    <line x1="30" y1="220" x2="480" y2="220" stroke="var(--border-color)" stroke-width="2" />
                    
                    ${htmlBarrasMax}
                </svg>
            `;

            // GRÁFICO 2: GRÁFICO DE PIZZA/DONUT EM SVG (Destinação da água em irrigação convencional)
            svgContainer2.innerHTML = `
                <svg width="100%" height="270" viewBox="0 0 300 270" class="mx-auto" style="background: transparent;">
                    <g transform="rotate(-90 150 120)">
                        <!-- Segmento Evaporação Solo (55% = 241 offset) -->
                        <circle cx="150" cy="120" r="70" fill="none" stroke="#a78bfa" stroke-width="28" stroke-dasharray="440" stroke-dashoffset="198" />
                        <!-- Segmento Absorção Efetiva (35% = 154 offset) -->
                        <circle cx="150" cy="120" r="70" fill="none" stroke="#2563eb" stroke-width="28" stroke-dasharray="440" stroke-dashoffset="352" />
                        <!-- Segmento Escoamento Lateral (10% = 44 offset) -->
                        <circle cx="150" cy="120" r="70" fill="none" stroke="#fb923c" stroke-width="28" stroke-dasharray="440" stroke-dashoffset="396" />
                    </g>
                    <circle cx="150" cy="120" r="50" fill="var(--bg-card)" stroke="var(--border-color)" stroke-width="1" />
                    
                    <text x="150" y="115" text-anchor="middle" fill="currentColor" class="text-sm font-bold font-display uppercase tracking-wide">Perdas Hídricas</text>
                    <text x="150" y="135" text-anchor="middle" fill="var(--p-base)" class="text-xs font-mono font-bold">Canhão Tradic.</text>
                    
                    <!-- Legenda Donut -->
                    <g transform="translate(10, 215)" class="text-xs">
                        <rect x="0" y="0" width="10" height="10" fill="#a78bfa" rx="2" />
                        <text x="14" y="9" fill="currentColor" class="text-[9px] md:text-xs font-semibold">Evaporação (55%)</text>
                        
                        <rect x="115" y="0" width="10" height="10" fill="#2563eb" rx="2" />
                        <text x="129" y="9" fill="currentColor" class="text-[9px] md:text-xs font-semibold">Absorção (35%)</text>
                        
                        <rect x="220" y="0" width="10" height="10" fill="#fb923c" rx="2" />
                        <text x="234" y="9" fill="currentColor" class="text-[9px] md:text-xs font-semibold font-display">Escoamento (10%)</text>
                    </g>
                </svg>
            `;
        }

        // Reanimando suavemente as barras recém carregadas do gráfico através de GSAP
        if (typeof gsap !== "undefined") {
            gsap.from(".chart-bar", {
                scaleY: 0,
                transformOrigin: "bottom center",
                duration: 1,
                stagger: 0.1,
                ease: "power3.out"
            });
        }
    }

    // Carrega versão de Gráficos de carbonos imediatamente
    renderizarSVGCharts();
}

/* ==========================================
   7. BOTÃO VOLTAR AO TOPO E EFEITOS SCROLL
   ========================================== */
function initScrollEffects() {
    const btnTop = document.getElementById("btn-top");
    const navHeader = document.getElementById("nav-header");

    window.addEventListener("scroll", () => {
        const scrollDist = window.scrollY;

        // Ativação do botão de retorno
        if (scrollDist > 400) {
            btnTop.classList.add("active");
        } else {
            btnTop.classList.remove("active");
        }

        // Ativação de efeito translúcido/fundo no Header
        if (scrollDist > 50) {
            navHeader.classList.add("bg-bg-card/85", "backdrop-blur-md", "shadow-sm", "border-b", "border-border-color");
        } else {
            navHeader.classList.remove("bg-bg-card/85", "backdrop-blur-md", "shadow-sm", "border-b", "border-border-color");
        }
    });

    // Clique com animação suave de subida segura para todos browsers
    if (btnTop) {
        btnTop.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

    // Toggle para celular de menu hamburguer responsive
    const menuToggle = document.getElementById("mobile-menu-toggle");
    const mobileMenu = document.getElementById("mobile-menu");

    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener("click", () => {
            mobileMenu.classList.toggle("hidden");
        });

        // Fecha menu ao clicar nos links de navegação interna
        const mobileLinks = mobileMenu.querySelectorAll("a");
        mobileLinks.forEach(link => {
            link.addEventListener("click", () => {
                mobileMenu.classList.add("hidden");
            });
        });
    }
}
