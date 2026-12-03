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

<img width="1147" height="377" alt="Captura de tela 2026-12-03 134304" src="https://github.com/user-attachments/assets/fe94ac74-1106-4ed2-a5c9-9ec52c24d6e9" />
<img width="1147" height="377" alt="Captura de tela 2026-12-03 134304" src="https://github.com/user-attachments/assets/83284a65-faa6-42aa-8750-194697f90228" />
<img width="1072" height="537" alt="Captura de tela 2026-12-03 134246" src="https://github.com/user-attachments/assets/a6a083fb-6fe6-4311-8904-7a94ac6818b9" />
<img width="1112" height="707" alt="Captura de tela 2026-12-03 134234" src="https://github.com/user-attachments/assets/068e45ab-cb4a-43e4-9df1-656578004be6" />
<img width="1097" height="847" alt="Captura de tela 2026-12-03 134221" src="https://github.com/user-attachments/assets/f4801f3a-69ba-41e6-9e75-fa5bf8a97c25" />
<img width="1017" height="607" alt="Captura de tela 2026-12-03 134210" src="https://github.com/user-attachments/assets/a8612738-8dc7-4386-be82-26d17ca946f6" />
<img width="1153" height="712" alt="Captura de tela 2026-12-03 134201" src="https://github.com/user-attachments/assets/dc532efb-849c-4d68-885d-0794c959f1b4" />
<img width="972" height="420" alt="Captura de tela 2026-12-03 134153" src="https://github.com/user-attachments/assets/f23c4a71-4457-4d7c-b5ea-fafe6fc102cb" />
<img width="1021" height="696" alt="Captura de tela 2026-12-03 134137" src="https://github.com/user-attachments/assets/bc9d94e3-8ce8-425b-b2d9-64f16a64b603" />
