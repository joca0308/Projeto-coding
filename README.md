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
