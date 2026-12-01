/**
 * ============================================================================
 * MOTOR DO MODO COMPETITIVO (PROGRESSÃO DE DIFICULDADE + SEQUÊNCIA 🔥) (SRP)
 * Responsável exclusivamente pelas regras do jogo, geração de perguntas e streak.
 * ============================================================================
 */
export class CompetitiveQuizEngine {
    constructor(mathEngine) {
        this.mathEngine = mathEngine;
        this.active = false;
        this.streak = 0;
        this.bestStreak = 0;
        this.currentQuestion = null;
        this.questionNumber = 0;
    }

    start() {
        this.active = true;
        this.streak = 0;
        this.questionNumber = 0;
        return this.generateNextQuestion();
    }

    stop() {
        this.active = false;
        this.currentQuestion = null;
    }

    getDifficultyInfo() {
        if (this.streak < 3) {
            return { level: 1, name: 'Nível 1 • Aquecimento', badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-300' };
        }
        if (this.streak < 6) {
            return { level: 2, name: 'Nível 2 • Esquentando', badgeClass: 'bg-amber-100 text-amber-800 border-amber-300' };
        }
        if (this.streak < 10) {
            return { level: 3, name: 'Nível 3 • Pegando Fogo', badgeClass: 'bg-orange-100 text-orange-800 border-orange-300' };
        }
        return { level: 4, name: 'Nível 4 • Mestre Supremo', badgeClass: 'bg-rose-100 text-rose-800 border-rose-300' };
    }

    randInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    generateNextQuestion() {
        this.questionNumber++;
        const { level, name, badgeClass } = this.getDifficultyInfo();
        let promptText = '';
        let displayMath = '';
        let answer = 0;

        const triggerSixSevenChallenge = (this.streak === 2 || (this.streak > 4 && Math.random() < 0.16));

        if (triggerSixSevenChallenge) {
            const variants = [
                { display: '60 + 7', prompt: 'Quanto dá 60 + 7?', ans: 67 },
                { display: '134 ÷ 2', prompt: 'Qual é a metade de 134?', ans: 67 },
                { display: '75 - 8', prompt: 'Quanto fica 75 menos 8?', ans: 67 },
                { display: '(8 × 8) + 3', prompt: 'Quanto dá (8 × 8) + 3?', ans: 67 }
            ];
            const chosen = variants[this.randInt(0, variants.length - 1)];
            displayMath = chosen.display;
            promptText = chosen.prompt;
            answer = chosen.ans;
        } else if (level === 1) {
            const op = this.randInt(1, 3);
            if (op === 1) {
                const a = this.randInt(8, 35);
                const b = this.randInt(6, 29);
                answer = a + b;
                displayMath = `${a} + ${b}`;
                promptText = `Quanto é ${a} + ${b}?`;
            } else if (op === 2) {
                const a = this.randInt(20, 55);
                const b = this.randInt(5, a - 3);
                answer = a - b;
                displayMath = `${a} - ${b}`;
                promptText = `Se você tem ${a} e tira ${b}, quanto sobra?`;
            } else {
                const a = this.randInt(3, 9);
                const b = this.randInt(4, 9);
                answer = a * b;
                displayMath = `${a} × ${b}`;
                promptText = `Quanto dá ${a} vezes ${b}?`;
            }
        } else if (level === 2) {
            const op = this.randInt(1, 3);
            if (op === 1) {
                const a = this.randInt(11, 18);
                const b = this.randInt(6, 12);
                answer = a * b;
                displayMath = `${a} × ${b}`;
                promptText = `Calcula rápido: quanto é ${a} × ${b}?`;
            } else if (op === 2) {
                const divisor = this.randInt(4, 12);
                const quotient = this.randInt(7, 19);
                const dividend = divisor * quotient;
                answer = quotient;
                displayMath = `${dividend} ÷ ${divisor}`;
                promptText = `Quanto dá ${dividend} dividido por ${divisor}?`;
            } else {
                const a = this.randInt(5, 11);
                const b = this.randInt(4, 9);
                const c = this.randInt(10, 35);
                answer = a * b + c;
                displayMath = `(${a} × ${b}) + ${c}`;
                promptText = `Primeiro multiplica e depois soma: (${a} × ${b}) + ${c}?`;
            }
        } else if (level === 3) {
            const op = this.randInt(1, 3);
            if (op === 1) {
                const pcts = [10, 20, 25, 50];
                const p = pcts[this.randInt(0, pcts.length - 1)];
                const base = this.randInt(4, 24) * 20;
                answer = (p / 100) * base;
                displayMath = `${p}% de ${base}`;
                promptText = `Quanto vale ${p}% de ${base}?`;
            } else if (op === 2) {
                const roots = [64, 81, 100, 121, 144, 169, 196, 225];
                const n = roots[this.randInt(0, roots.length - 1)];
                const bonus = this.randInt(5, 25);
                answer = Math.sqrt(n) + bonus;
                displayMath = `√${n} + ${bonus}`;
                promptText = `Qual é o resultado de √${n} + ${bonus}?`;
            } else {
                const base = this.randInt(6, 14);
                const sub = this.randInt(8, 30);
                answer = base * base - sub;
                displayMath = `${base}² - ${sub}`;
                promptText = `Quanto dá ${base} ao quadrado menos ${sub}?`;
            }
        } else {
            const op = this.randInt(1, 3);
            if (op === 1) {
                const a = this.randInt(12, 24);
                const b = this.randInt(7, 14);
                const c = this.randInt(15, 60);
                answer = a * b - c;
                displayMath = `(${a} × ${b}) - ${c}`;
                promptText = `Desafio Supremo: quanto é (${a} × ${b}) - ${c}?`;
            } else if (op === 2) {
                const p = [15, 30, 35, 40][this.randInt(0, 3)];
                const base = this.randInt(4, 16) * 20;
                answer = (p / 100) * base;
                displayMath = `${p}% de ${base}`;
                promptText = `Manda ver na porcentagem: quanto é ${p}% de ${base}?`;
            } else {
                const exp = this.randInt(5, 8);
                const add = this.randInt(11, 45);
                answer = Math.pow(2, exp) + add;
                displayMath = `2^${exp} + ${add}`;
                promptText = `Potência turbinada: quanto dá 2^${exp} + ${add}?`;
            }
        }

        this.currentQuestion = {
            number: this.questionNumber,
            level,
            levelName: name,
            badgeClass,
            displayMath,
            promptText,
            answer,
            formattedAnswer: this.mathEngine.formatNumber(answer)
        };

        return this.currentQuestion;
    }

    checkAnswer(userRawInput) {
        if (!this.currentQuestion) return null;

        let userNumeric;
        try {
            const evaluated = this.mathEngine.parseAndEvaluate(userRawInput);
            userNumeric = evaluated.result;
        } catch (e) {
            return {
                status: 'INVALID_FORMAT',
                message: 'Ei, digita o número da resposta aí no seu balão! Ex: 42'
            };
        }

        const expected = this.currentQuestion.answer;
        const isCorrect = Math.abs(userNumeric - expected) < 1e-6;
        const isSixSeven = Math.abs(expected - 67) < 1e-6;
        const previousQ = this.currentQuestion;

        if (isCorrect) {
            this.streak++;
            if (this.streak > this.bestStreak) {
                this.bestStreak = this.streak;
            }
            const nextQ = this.generateNextQuestion();

            const praises = isSixSeven
                ? [
                    `SIX SEVEN!! 🤷‍♂️ Você acertou o lendário 67!! Sequência em ${this.streak} 🔥!`,
                    `AYYY 6-7!! Acertou em cheio! O foguinho subiu para ${this.streak} 🔥!`
                ]
                : this.streak >= 5
                    ? [
                        `INACREDITÁVEL!! ${this.streak} acertos seguidos 🔥! Você é um gênio da matemática!`,
                        `UAAAU! Pegando fogo com ${this.streak} seguidos 🔥! Ninguém te segura!`
                    ]
                    : [
                        `ISSO AÍ!! Acertou em cheio! Sequência de ${this.streak} 🔥!`,
                        `BOAAA! Resposta exata! Mais um ponto no foguinho (${this.streak} 🔥)!`,
                        `MANDOU BEM DEMAIS! Você acertou (${this.streak} 🔥)!`
                    ];

            return {
                status: 'CORRECT',
                streak: this.streak,
                bestStreak: this.bestStreak,
                isSixSeven,
                praise: praises[this.randInt(0, praises.length - 1)],
                previousQ,
                nextQ
            };
        } else {
            const lostStreak = this.streak;
            this.streak = 0;
            const nextQ = this.generateNextQuestion();

            const reactions = lostStreak > 0
                ? [
                    `Buááá! Era <strong>${previousQ.formattedAnswer}</strong>! O foguinho de ${lostStreak} apagou, mas a gente acende de novo!`,
                    `Quaaase! A resposta certa era <strong>${previousQ.formattedAnswer}</strong>! Zeramos a sequência (${lostStreak} 🔥), bora recomeçar!`
                ]
                : [
                    `Opa, não foi dessa vez! A resposta certa era <strong>${previousQ.formattedAnswer}</strong>!`,
                    `Quase passou perto! Era <strong>${previousQ.formattedAnswer}</strong>! Vamos pra próxima!`
                ];

            return {
                status: 'WRONG',
                streak: 0,
                lostStreak,
                bestStreak: this.bestStreak,
                reaction: reactions[this.randInt(0, reactions.length - 1)],
                previousQ,
                nextQ
            };
        }
    }
}