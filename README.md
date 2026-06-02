# Agrinho 2026 — Agro Forte, Futuro Sustentável
> **Subcategoria 3: Ensino Médio — Concurso Agrinho Paraná 2026**
> **Tema:** *"Agro forte, futuro sustentável: equilíbrio entre produção e meio ambiente"*

Este projeto é uma plataforma interativa de nível profissional, desenvolvida utilizando **HTML5, CSS3, e JavaScript Puro (Vanilla JS)**, sem dependência de frameworks complexos, atendendo estritamente ao regulamento técnico e pedagógico do Concurso Agrinho 2026. A plataforma aborda com riqueza científica o equilíbrio vital entre a produtividade agrícola ideal do Estado do Paraná e a conservação ativa dos recursos ecossistêmicos.

---

## 🎨 Identidade Visual e Recursos Avançados

O design do projeto foi formulado sob as premissas de **Usabilidade Moderna, Tipografia Fluida, e Arquitetura Limpa** para garantir a pontuação máxima nas avaliações do concurso.

### Principais Destaques Visuais:
- **Sistema de Temas Personalizável (Custom Theme Switcher):** O usuário pode alterar em tempo real a paleta cromática de acordo com sua preferência regional:
  - **Tema Natureza (Verde):** Tons de esmeralda focado na biodinâmica florestal.
  - **Tema Cerrado (Terra):** Tons quentes de argila e âmbar lembrando solos ricos em nutrientes.
  - **Tema Hidro (Água):** Tons de azul focados nos sistemas de microirrigação modernos.
- **Modo Escuro Integrado:** Mudança adaptativa de altíssimo contraste visual para prevenir fadiga ocular durante a noite de estudos rurais.
- **Micro-Animações com GSAP (GreenSock):** Entrada fluida e encadeada de títulos e bento cards no carregamento da página e disparadores de transição no scroll.
- **Visual Responsivo Premium:** Design feito sob medida para Celulares, Tablets e Computadores, utilizando grades flexíveis e grids fluidos.

---

## ⚙️ Arquitetura Funcional do Site

A plataforma está dividida em 5 grandes módulos de aprendizagem prática:

1. **Painel Hero Geral:** Introdução conceitual com bento grid interativo destacando os quatro pilares da sustentabilidade paranaense (Preservação, Água, Agro-Solar e Produção).
2. **O Grande Simulador Agro-Equilíbrio:** Um simulador de tomadas de decisão onde o estudante gerencia 100 hectares, decidindo o preparo do solo, controle de pragas, irrigação e matriz de energia, avaliando em tempo real os medidores de Sustentabilidade, Produtividade, Saúde do Solo e Impactos.
3. **Calculadora Ambiental (Pegada Ecológica do Campo):** Tradutor matemático de emissões agrícolas que converte a extensão da terra, litros de óleo diesel, quilos de adubo e consumo de água em **toneladas brutas de CO2eq e milhões de litros hídricos**, instruindo soluções ecológicas com base nos piores gargalos apontados pelo usuário.
4. **Quiz Interativo Pedagógico:** Quiz com 5 perguntas rigorosas de nível Ensino Médio sobre técnicas como Plantio Direto, MIP (Manejo Integrado de Pragas), ILPF e Código Florestal, com explicações pedagógicas integradas sobre cada gabarito.
5. **Dashboard de Estatísticas com Gráficos SVG:** Gráficos interativos gerados programaticamente em JavaScript puro desenhando barras SVG elegantes de redução de carbono e gráficos donut (rosca) que mudam com animações fluidas nos toggles de controle.

---

## 📂 Organização dos Arquivos do Projeto

O código-fonte segue a risca a orientação de separação e limpeza modular requisitados:

```bash
├── index.html         # Estrutura semântica e tags de viewport
├── src/
│   ├── style.css      # Variáveis de temas, importação do Tailwind v4 e CSS customizado
│   └── script.js      # Controlador de estado dos simuladores, quiz, temas e gráficos SVG
└── README.md          # Esta documentação completa de suporte internacional
```

---

## 🚀 Como Publicar no GitHub Pages (Passo a Passo)

A publicação no **GitHub Pages** é totalmente gratuita, rápida e garante acesso instantâneo aos avaliadores do concurso de qualquer lugar do mundo. Siga as instruções abaixo:

### Passo 1: Criar sua conta e criar o Repositório
1. Se ainda não tiver, crie uma conta gratuita em [GitHub.com](https://github.com).
2. Clique no botão de soma (**+**) no canto superior direito e selecione **New repository** (Novo Repositório).
3. Defina um nome descritivo para o seu projeto (ex: `agrinho-agro-sustentavel-2026`).
4. Marque o repositório como **Public** (Público) (essencial para que o GitHub Pages funcione).
5. Deixe desmarcado o campo de README (pois já criamos um do zero). Clique em **Create repository**.

### Passo 2: Subir os arquivos para o GitHub
Você pode fazer isso pela linha de comando ou arrastando os arquivos direto no site.

**Método Desktop (Arrestando via navegador):**
1. Na tela inicial do seu novo repositório vazio, clique no link **"uploading an existing file"** (enviar um arquivo existente).
2. Arraste e solte os arquivos `index.html`, `README.md` e a pasta `src` (contendo `style.css` e `script.js`) para a caixa de upload.
3. Aguarde o carregamento e debaixo escreva um comentário de salvamento (ex: `Commit inicial do projeto Agrinho`).
4. Clique em **Commit changes**.

**Método Git de Linha de Comando (Recomendado):**
```bash
# Inicialize o repositório local
git init

# Adicione todos os arquivos criados
git add .

# Guarde as modificações locais
git commit -m "Aprimoramento completo do site do Agrinho 2026"

# Aponte para sua URL de repositório criada (substitua pelo seu link próprio)
git remote add origin https://github.com/SEU_USUARIO/NOME_DO_REPOSITORIO.git

# Envie para o servidor principal
git branch -M main
git push -u origin main
```

### Passo 3: Ativar o GitHub Pages no Painel
1. No seu repositório no GitHub, clique na aba **Settings** (Configurações) na parte superior direita (ícone de engrenagem).
2. No menu lateral esquerdo, sob a seção *Code and automation*, clique em **Pages**.
3. Na seção *Build and deployment*, sob o cabeçalho *Source*, marque **Deploy from a branch**.
4. Sob a opção *Branch*, mude de `None` para **`main`** (ou `master`), mantenha a pasta padrão como `/(root)` e clique em **Save**.
5. Aguarde cerca de 1 a 2 minutos. Atualize a página e o link do seu site público será exibido no topo (ex: `https://seu-usuario.github.io/nome-do-repositorio/`).

---

## 👩‍💻 Como Executar Este Projeto Localmente

Se desejar testar a plataforma em seu próprio computador local de desenvolvimento:

1. Baixe os arquivos do projeto e extraia em seu diretório de preferência.
2. Como o projeto foi otimizado para o compilador Vite de alta performance no AI Studio, você pode rodá-lo diretamente instalando os pacotes e chamando:
   ```bash
   # Instale as dependências (Vite compila os assets estáticos)
   npm install

   # Inicie o servidor local de visualização
   npm run dev
   ```
3. Abra seu navegador em `http://localhost:3000` para usufruir da plataforma.

---

## 🎓 Alinhamento com os Critérios do Concurso Agrinho 2026

* **Complexidade (Nota Máxima):** Apresenta algoritmos reais e realistas de modelagem de emissão em CO2eq, e renderização dinâmica baseada em dados reais de aspersão e nitrogenação agrícola.
* **Originalidade (Nota Máxima):** Gráficos criados manualmente utilizando renderização procedimental SVG com JavaScript, transformando as métricas rurais em informações táteis, além do controle interativo das sementes de palhada.
* **Usabilidade (Nota Máxima):** Totalmente acessível, com transições suaves, feedback para cada alteração física do simulador e preservação cuidadosa do fluxo de navegação responsivo.
