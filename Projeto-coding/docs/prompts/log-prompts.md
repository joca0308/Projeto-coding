# 1. Log de Engenharia de Prompt e Auditoria Técnica

Em conformidade com o **Protocolo de Uso Consciente e Responsável de IA** da disciplina de ADS, documentamos abaixo os prompts estruturados utilizados durante o desenvolvimento do **Clarêncio Calc**, bem como as validações e ajustes realizados pela equipe.

### Prompt 1 — Arquitetura Base e Avaliador Matemático Seguro
* **Técnica:** Role-Prompting + Restrição de Segurança.
* **Prompt utilizado:** *"Crie um chatbot de calculadora conversacional em JavaScript puro que entenda português natural (porcentagens, raízes, potências e memória ans) sem utilizar `eval()`."*
* **Resposta gerada pela IA:** Implementação do algoritmo *Shunting-Yard* (`tokenize` e `evaluateSafeExpression`) para converter expressões infixas em pós-fixas com validação de parênteses e operadores.
* **Auditoria e Ajustes da Equipe:** Testamos casos extremos como divisão por zero (`10 / 0`), raízes negativas (`raiz de -9`) e operadores unários (`-5 + 3`), garantindo que todas as exceções sejam tratadas com mensagens amigáveis sem quebrar o DOM.

### Prompt 2 — Ilustração Vetorial SVG e Princípio da Responsabilidade Única (SRP)
* **Técnica:** Few-Shot / Especificação Visual.
* **Prompt utilizado:** *"Desenhe apenas o rosto do personagem Clarêncio em SVG vetorial no centro da tela com balões de história em quadrinhos (gibi) e 6 expressões faciais dinâmicas."*
* **Resposta gerada pela IA:** Criação do palco SVG com grupos `<g>` alternáveis para sobrancelhas, olhos, bocas e animações CSS (`@keyframes`).
* **Auditoria e Ajustes da Equipe:** Refatoramos o controle visual isolando-o na classe `ClarenceFaceController`, garantindo que o motor matemático não tenha acoplamento com o SVG (SRP).

### Prompt 3 — Easter Egg ("Six Seven") e Interação de Cócegas
* **Técnica:** Iteração Incremental.
* **Prompt utilizado:** *"Adicione uma reação especial quando o resultado for 67 fazendo o gesto do meme 'six seven' e permita clicar no rosto do Clarêncio para fazer cócegas."*
* **Auditoria e Ajustes da Equipe:** Ajustamos os temporizadores (`setTimeout` / `clearTimeout`) para que clicar várias vezes seguidas no rosto do Clarêncio não sobreponha a fala anterior nem corrompa o estado do Modo Competitivo.

### Prompt 4 — Modo Competitivo e Modularização para Produção
* **Técnica:** Refatoração Guiada + Geração de Testes.
* **Prompt utilizado:** *"Separe o projeto em módulos ES6 (`src/js/`), crie um modo competitivo com sequência de acertos (🔥) e configure testes automatizados."*
* **Auditoria e Ajustes da Equipe:** Extraímos `CompetitiveQuizEngine.js`, configuramos o `package.json` usando o `node:test` nativo (sem dependências pesadas) e criamos a esteira `.github/workflows/ci.yml` para validação automática no GitHub Actions.
