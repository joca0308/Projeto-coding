# Clarêncio Calc — Calculadora Interativa

Projeto coding — Curso Superior de Tecnologia em Análise e Desenvolvimento de Sistemas (ADS)

Alunos:  
01887956 - Matheus Cainã Gomes da Silva 

01895570 - Joao carlos Inocencio de Lucena

01929256 - Luciandro dos Santos Cabral

01934637 - Miguel Carte Siqueira Angelote

01935658 - joao victor gomes monteiro

## 1. Visão Geral do Projeto

O Clarêncio Calc é uma aplicação web interativa que transforma uma calculadora tradicional em uma conversa dinâmica em estilo história em quadrinhos (gibi). Desenvolvida pela nossa equipe como projeto integrador de ADS, a solução une processamento de linguagem natural matemática, animações vetoriais reativas e gamificação.

No centro da interface, o rosto vetorial do Clarêncio reage em tempo real a cada interação do usuário com expressões faciais animadas, balões de diálogo dinâmicos, memória conversacional (ans) e um Modo Competitivo com sistema de sequência de acertos (streak 🔥) e progressão de dificuldade.

-Links Rápidos

Aplicação em Produção (Deploy): [Insira aqui o link da Vercel / Netlify / GitHub Pages]

Log de Engenharia de Prompt: /docs/prompts/log-prompts.md

## 2. Funcionalidades Principais

 -Calculadora Conversacional em Linguagem Natural: Interpreta expressões escritas de forma natural em português (ex.: "15% de 320", "raiz de 144", "2 ^ 10", "e dividido por 2?").

-Memória Encadeada (ans): Armazena o último resultado validado para que o usuário continue cálculos sequenciais sem precisar redigitar valores.

-Rosto Central Reativo & Estilo Gibi: Personagem desenhado 100% em SVG vetorial no centro da tela com 6 estados emocionais (empolgado, neutro, pensando, maravilhado, chorando e o easter egg sixseven ao obter o resultado 67), além de piscar de olhos periódico e sincronização labial.

-Modo Competitivo (Gamificação): Jogo de perguntas e respostas gerado dinamicamente em 4 níveis de dificuldade progressiva, contabilizando a sequência de acertos com indicador animado (🔥) e registro de recorde da sessão.

-Histórico de Páginas do Gibi: Gaveta deslizante que registra cronologicamente todas as interações, expressões interpretadas e resultados.


## Divisão de Responsabilidades:

ClarenceFaceController: Responsável exclusivamente pela camada visual do personagem (manipulação de grupos SVG, expressões faciais, animações CSS e temporizadores de piscar/falar). Não possui nenhuma regra de negócio matemática.

ConversationalMathEngine: Responsável exclusivamente pela interpretação de linguagem natural, gerenciamento da memória (ultimoResultado) e avaliação matemática segura.

CompetitiveQuizEngine: Responsável exclusivamente pela lógica do jogo competitivo, geração procedural de perguntas por nível de dificuldade, verificação de respostas e controle do contador de sequência (streak).

## 3. Segurança e Boas Práticas (Clean Code)

Avaliação Matemática Segura (Zero eval()): Em conformidade com as diretrizes de segurança (OWASP), não utilizamos eval() ou new Function() para resolver expressões digitadas pelo usuário. Implementamos um tokenizador próprio aliado ao algoritmo Shunting-Yard (notação polonesa reversa), eliminando riscos de injeção de código (XSS).

Tratamento Consistente de Exceções: Entradas inválidas, parênteses desbalanceados, raízes de números negativos e divisões por zero são capturados de forma controlada, exibindo feedback claro ao usuário sem quebrar o estado da aplicação.

UI/UX Acessível: Caixa de entrada expansível (<textarea>) que se adapta automaticamente ao tamanho da expressão digitada, evitando cortes de texto em telas menores.

## 4. Stack Tecnológica e Fluxo de Versionamento (GitHub Desktop)

Frontend: HTML5 Semântico, SVG Vetorial, CSS3 (Keyframe Animations) e Tailwind CSS.

Lógica & Estado: JavaScript Moderno (ES6+ Orientado a Objetos) com manipulação limpa do DOM.

Qualidade & Testes: Node.js (node:test) para testes unitários do motor matemático e do quiz.

Controle de Versão e DevOps: Gerenciado integralmente pela equipe através do GitHub Desktop e GitHub Actions (CI/CD):

Criação de Branches: Novas feature branches criadas diretamente pelo GitHub Desktop a partir da main para isolar cada funcionalidade sem afetar o código estável.

Commits Semânticos: Alterações revisadas visualmente e registradas com commits incrementais e descritivos (feat, fix, refactor, docs) via GitHub Desktop.

Sincronização e Pull Requests: Publicação das branches (Publish/Push) no repositório remoto do GitHub e abertura de Pull Requests (PRs) diretamente pelo GitHub Desktop para revisão da equipe e merge seguro após validação da esteira de testes.

## 5. Uso Responsável de IA Generativa
Em alinhamento com o protocolo da disciplina, utilizamos assistentes de IA Generativa (Google Gemini) como copiloto estratégico durante a concepção, prototipação de animações SVG, estruturação do algoritmo Shunting-Yard e refatoração modular.

Todo o código sugerido passou por auditoria técnica, testes e ajustes manuais pela equipe, garantindo domínio total sobre cada linha entregue. O histórico completo dos prompts utilizados, saídas obtidas e refatorações aplicadas pela equipe está documentado em:

👉 docs/prompts/log-prompts.md


## 6. Conclusão do Projeto

O desenvolvimento do Clarêncio Calc consolidou, na prática, os pilares fundamentais da engenharia de software moderna trabalhados ao longo da disciplina de Análise e Desenvolvimento de Sistemas. Ao transformar um problema clássico — uma calculadora — em uma experiência conversacional e gamificada, nossa equipe pôde exercitar desde a concepção de interfaces reativas no DOM até a arquitetura desacoplada orientada ao Princípio da Responsabilidade Única (SRP).
