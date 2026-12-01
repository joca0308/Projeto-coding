/**
 * ============================================================================
 * PARSER MATEMÁTICO SEGURO (SHUNTING-YARD) + DIÁLOGO INTERATIVO (SRP)
 * Responsável exclusivamente pela interpretação de linguagem natural e cálculo.
 * ============================================================================
 */
export class ConversationalMathEngine {
    constructor() {
        this.ultimoResultado = null;
    }

    reset() {
        this.ultimoResultado = null;
    }

    formatNumber(num) {
        if (!Number.isFinite(num)) return String(num);
        const rounded = Math.round((num + Number.EPSILON) * 1e10) / 1e10;
        return rounded.toLocaleString('pt-BR', { maximumFractionDigits: 8 });
    }

    processInput(rawText) {
        const text = rawText.trim();
        const lower = text
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '');

        if (/^(limpar|reset|zerar|reiniciar|cls|clear)[\s!?.,]*$/.test(lower)) {
            return { type: 'CLEAR' };
        }

        if (/^(oi|ola|opa|e ai|eai|bom dia|boa tarde|boa noite|tudo bem|td bem|hello|hi)[\s!?.,]*$/.test(lower)) {
            return {
                type: 'CHAT',
                mood: 'empolgado',
                message: "Oiii! Tudo ótimo por aqui! Que tal a gente somar uns números gigantes agora?",
                followUpQuestion: "Qual continha você quer fazer primeiro?"
            };
        }

        if (/(ajuda|help|como funciona|o que voce faz|comandos|exemplos)/.test(lower)) {
            return {
                type: 'HELP',
                mood: 'empolgado',
                message: "Pode escrever no seu balão aí embaixo do jeito que você fala!",
                tips: [
                    "<strong>Contas:</strong> <code>125 + 340</code>, <code>50 vezes 4</code>, <code>100 dividido por 8</code>",
                    "<strong>Porcentagem:</strong> <code>15% de 320</code> ou <code>200 + 10%</code>",
                    "<strong>Raiz e potência:</strong> <code>raiz de 144</code> ou <code>2 ^ 10</code>",
                    "<strong>Continuar conta:</strong> <code>e vezes 2?</code> ou <code>+ 50</code>"
                ],
                followUpQuestion: "E aí, qual desses você quer testar?"
            };
        }

        if (/^(obrigado|obrigada|valeu|vlw|top|perfeito|show|legal|demais)[\s!?.,]*$/.test(lower)) {
            return {
                type: 'CHAT',
                mood: 'neutro',
                message: "De nada, amigão! Adoro quando os números fazem sentido!",
                followUpQuestion: "Quer mandar mais algum desafio matemático?"
            };
        }

        try {
            const parsed = this.parseAndEvaluate(text);
            this.ultimoResultado = parsed.result;

            const isSixSeven = Math.abs(parsed.result - 67) < 1e-9;

            let reactionMood = 'neutro';
            if (isSixSeven) {
                reactionMood = 'sixseven';
            } else if (
                parsed.mathType === 'sqrt' ||
                text.includes('^') ||
                text.toLowerCase().includes('quadrado') ||
                text.toLowerCase().includes('cubo') ||
                Math.abs(parsed.result) >= 1000
            ) {
                reactionMood = 'maravilhado';
            } else if (parsed.mathType === 'followup' || parsed.mathType === 'percentage') {
                reactionMood = Math.random() > 0.4 ? 'empolgado' : 'neutro';
            }

            const followUpQuestions = isSixSeven
                ? [
                    `SIX SEVENNN!! 🤷‍♂️ Você fez de propósito pra dar 67, né?! Qual a próxima conta?`,
                    `Ayy, SIX SEVEN! 6-7! 😎 Quer somar mais alguma coisa nesse 67 ou mandar outro desafio?`
                ]
                : [
                    `E agora, o que a gente faz com ${parsed.formattedResult}? Quer somar ou multiplicar?`,
                    `Quer continuar a conta usando ${parsed.formattedResult} ou mandar outra nova?`,
                    `Gostou desse resultado? Manda outra conta no seu balão aí embaixo!`,
                    `Será que dá pra deixar esse ${parsed.formattedResult} ainda maior? Testa aí!`
                ];

            return {
                type: 'MATH',
                mood: reactionMood,
                isSixSeven,
                followUpQuestion: followUpQuestions[Math.floor(Math.random() * followUpQuestions.length)],
                ...parsed
            };
        } catch (err) {
            return {
                type: 'ERROR',
                mood: 'chorando',
                errorMsg: err.message,
                followUpQuestion: "Tenta escrever de outro jeitinho no balão aí embaixo?"
            };
        }
    }

    parseAndEvaluate(raw) {
        let expr = raw
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '');

        let mathType = 'standard';
        let breakdown = '';

        expr = expr
            .replace(/[?!]/g, ' ')
            .replace(/^(quanto\s+(e|da|fica|vale|seria)|calcule|calcula|faz\s+ai|me\s+diz|qual\s+(o\s+resultado\s+de|e))\s+/i, '')
            .trim();

        expr = expr.replace(/(\d),(\d)/g, '$1.$2');
        expr = expr.replace(/\bpi\b/g, String(Math.PI));

        expr = expr
            .replace(/\b(dividido\s+por|dividir\s+por|sobre)\b/g, '/')
            .replace(/\b(multiplicado\s+por|vezes|x)\b/g, '*')
            .replace(/\b(mais|somado\s+com|somado\s+a|adicionado\s+a)\b/g, '+')
            .replace(/\b(menos|subtraido\s+de|tira|tirando)\b/g, '-')
            .replace(/\b(elevado\s+a|potencia\s+de)\b/g, '^')
            .replace(/\bao\s+quadrado\b/g, '^2')
            .replace(/\bao\s+cubo\b/g, '^3')
            .replace(/\braiz\s+quadrada\s+de\s+(-?\d+(?:\.\d+)?)/g, 'sqrt($1)')
            .replace(/\braiz\s+de\s+(-?\d+(?:\.\d+)?)/g, 'sqrt($1)')
            .replace(/√\s*(-?\d+(?:\.\d+)?)/g, 'sqrt($1)')
            .replace(/×/g, '*')
            .replace(/÷/g, '/');

        expr = expr.replace(/^(e|agora|entao|ai|depois)\s+/g, '').trim();

        if (/^([+\-*/^]|%\s*de)/.test(expr)) {
            if (this.ultimoResultado === null) {
                throw new Error("Ainda não tenho um número na memória! Me dá uma conta completa primeiro, tipo 50 + 30.");
            }
            mathType = 'followup';
            expr = `${this.ultimoResultado} ${expr}`;
        }

        if (/\b(ans|anterior|resultado)\b/.test(expr)) {
            if (this.ultimoResultado === null) {
                throw new Error("Ainda não existe nenhum resultado anterior salvo!");
            }
            mathType = 'followup';
            expr = expr.replace(/\b(ans|anterior|resultado)\b/g, `(${this.ultimoResultado})`);
        }

        const pctOfRegex = /(\d+(?:\.\d+)?)\s*%\s*de\s*(\d+(?:\.\d+)?)/g;
        if (pctOfRegex.test(expr)) {
            mathType = 'percentage';
            expr = expr.replace(pctOfRegex, (_, p, val) => {
                const part = (parseFloat(p) / 100) * parseFloat(val);
                breakdown = `${p}% de ${this.formatNumber(parseFloat(val))} = ${this.formatNumber(part)}`;
                return `(${p}/100*${val})`;
            });
        }

        const pctAddSubRegex = /(\d+(?:\.\d+)?)\s*([+-])\s*(\d+(?:\.\d+)?)\s*%/g;
        if (pctAddSubRegex.test(expr)) {
            mathType = 'percentage';
            expr = expr.replace(pctAddSubRegex, (_, base, op, p) => {
                const delta = (parseFloat(base) * parseFloat(p)) / 100;
                const label = op === '+' ? 'Acréscimo' : 'Desconto';
                breakdown = `${label} de ${p}% (${op}${this.formatNumber(delta)})`;
                return `(${base}${op}(${base}*${p}/100))`;
            });
        }

        if (/(\d+(?:\.\d+)?)\s*%/.test(expr)) {
            mathType = 'percentage';
            expr = expr.replace(/(\d+(?:\.\d+)?)\s*%/g, '($1/100)');
        }

        if (expr.includes('sqrt(')) {
            mathType = 'sqrt';
        }

        const result = this.evaluateSafeExpression(expr);

        if (!Number.isFinite(result) || Number.isNaN(result)) {
            throw new Error("Essa conta deu um número impossível (tipo dividir por zero)!");
        }

        const cleanInterpreted = expr
            .replace(/\*/g, '×')
            .replace(/\//g, '÷')
            .replace(/sqrt\(([^)]+)\)/g, '√($1)');

        return {
            result,
            formattedResult: this.formatNumber(result),
            interpreted: cleanInterpreted,
            mathType,
            breakdown
        };
    }

    evaluateSafeExpression(expression) {
        const tokens = this.tokenize(expression);
        if (tokens.length === 0) {
            throw new Error("Não achei números aí! Escreve algo como '25 + 17' ou '15% de 200'.");
        }

        const outputQueue = [];
        const operatorStack = [];

        const precedence = { '+': 1, '-': 1, '*': 2, '/': 2, '^': 3, 'u-': 4, 'sqrt': 5 };
        const rightAssociative = { '^': true, 'u-': true, 'sqrt': true };

        for (let i = 0; i < tokens.length; i++) {
            const token = tokens[i];
            if (typeof token === 'number') {
                outputQueue.push(token);
            } else if (token === 'sqrt') {
                operatorStack.push(token);
            } else if (token in precedence) {
                while (operatorStack.length > 0) {
                    const top = operatorStack[operatorStack.length - 1];
                    if (
                        top in precedence &&
                        ((rightAssociative[token] && precedence[token] < precedence[top]) ||
                            (!rightAssociative[token] && precedence[token] <= precedence[top]))
                    ) {
                        outputQueue.push(operatorStack.pop());
                    } else {
                        break;
                    }
                }
                operatorStack.push(token);
            } else if (token === '(') {
                operatorStack.push(token);
            } else if (token === ')') {
                let foundLeftParen = false;
                while (operatorStack.length > 0) {
                    const top = operatorStack.pop();
                    if (top === '(') {
                        foundLeftParen = true;
                        break;
                    }
                    outputQueue.push(top);
                }
                if (!foundLeftParen) throw new Error("Faltou abrir um parêntese '(' nessa conta!");
                if (operatorStack[operatorStack.length - 1] === 'sqrt') {
                    outputQueue.push(operatorStack.pop());
                }
            }
        }

        while (operatorStack.length > 0) {
            const top = operatorStack.pop();
            if (top === '(' || top === ')') throw new Error("Tem um parêntese sobrando aí!");
            outputQueue.push(top);
        }

        const evalStack = [];
        for (const item of outputQueue) {
            if (typeof item === 'number') {
                evalStack.push(item);
            } else if (item === 'u-') {
                if (evalStack.length < 1) throw new Error("Conta incompleta.");
                evalStack.push(-evalStack.pop());
            } else if (item === 'sqrt') {
                if (evalStack.length < 1) throw new Error("Faltou o número dentro da raiz quadrada.");
                const val = evalStack.pop();
                if (val < 0) throw new Error("Não dá pra tirar raiz quadrada real de número negativo!");
                evalStack.push(Math.sqrt(val));
            } else {
                if (evalStack.length < 2) throw new Error("Faltou algum número perto dos sinais.");
                const b = evalStack.pop();
                const a = evalStack.pop();
                switch (item) {
                    case '+': evalStack.push(a + b); break;
                    case '-': evalStack.push(a - b); break;
                    case '*': evalStack.push(a * b); break;
                    case '/':
                        if (b === 0) throw new Error("Dividir por zero quebra o universo matemático!");
                        evalStack.push(a / b);
                        break;
                    case '^': evalStack.push(Math.pow(a, b)); break;
                }
            }
        }

        if (evalStack.length !== 1) throw new Error("Não entendi essa conta. Tenta de um jeito mais simples!");
        return evalStack[0];
    }

    tokenize(expr) {
        const tokens = [];
        let i = 0;
        while (i < expr.length) {
            const ch = expr[i];
            if (/\s/.test(ch)) { i++; continue; }

            if (/\d/.test(ch) || (ch === '.' && /\d/.test(expr[i + 1]))) {
                let numStr = '';
                while (i < expr.length && /[\d.]/.test(expr[i])) numStr += expr[i++];
                const parsedNum = parseFloat(numStr);
                if (Number.isNaN(parsedNum)) throw new Error(`Número inválido: "${numStr}".`);
                if (tokens.length > 0 && tokens[tokens.length - 1] === ')') tokens.push('*');
                tokens.push(parsedNum);
                continue;
            }

            if (expr.slice(i, i + 4) === 'sqrt') {
                if (tokens.length > 0 && (typeof tokens[tokens.length - 1] === 'number' || tokens[tokens.length - 1] === ')')) {
                    tokens.push('*');
                }
                tokens.push('sqrt');
                i += 4;
                continue;
            }

            if ('+-*/^()'.includes(ch)) {
                if (ch === '(' && tokens.length > 0) {
                    const prev = tokens[tokens.length - 1];
                    if (typeof prev === 'number' || prev === ')') tokens.push('*');
                }
                if (ch === '-') {
                    const prev = tokens[tokens.length - 1];
                    if (prev === undefined || prev === '(' || ['+', '-', '*', '/', '^', 'u-'].includes(prev)) {
                        tokens.push('u-');
                        i++;
                        continue;
                    }
                }
                if (ch === '+') {
                    const prev = tokens[tokens.length - 1];
                    if (prev === undefined || prev === '(' || ['+', '-', '*', '/', '^', 'u-'].includes(prev)) {
                        i++;
                        continue;
                    }
                }
                tokens.push(ch);
                i++;
                continue;
            }

            throw new Error(`Não entendi "${ch}" no meio da conta. Escreva "ajuda" para ver exemplos!`);
        }
        return tokens;
    }
}