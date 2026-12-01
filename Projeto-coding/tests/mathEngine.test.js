import test from 'node:test';
import assert from 'node:assert/strict';
import { ConversationalMathEngine } from '../src/js/ConversationalMathEngine.js';
import { CompetitiveQuizEngine } from '../src/js/CompetitiveQuizEngine.js';

test('Deve calcular expressões matemáticas padrão respeitando precedência', () => {
    const engine = new ConversationalMathEngine();
    const res = engine.processInput('10 + 5 * 4');
    assert.equal(res.type, 'MATH');
    assert.equal(res.result, 30);
});

test('Deve ativar o humor sixseven quando o resultado for 67', () => {
    const engine = new ConversationalMathEngine();
    const res = engine.processInput('60 + 7');
    assert.equal(res.result, 67);
    assert.equal(res.isSixSeven, true);
    assert.equal(res.mood, 'sixseven');
});

test('Deve interpretar linguagem natural e porcentagens', () => {
    const engine = new ConversationalMathEngine();
    const pct = engine.processInput('15% de 320');
    assert.equal(pct.result, 48);

    const sqrt = engine.processInput('raiz de 144');
    assert.equal(sqrt.result, 12);
    assert.equal(sqrt.mood, 'maravilhado');
});

test('Deve manter a memória (ans) para cálculos encadeados', () => {
    const engine = new ConversationalMathEngine();
    engine.processInput('100 + 50');
    const followUp = engine.processInput('e dividido por 2?');
    assert.equal(followUp.result, 75);
});

test('Deve tratar divisão por zero de forma amigável com humor chorando', () => {
    const engine = new ConversationalMathEngine();
    const err = engine.processInput('10 / 0');
    assert.equal(err.type, 'ERROR');
    assert.equal(err.mood, 'chorando');
});

test('CompetitiveQuizEngine deve aumentar o streak ao acertar e zerar ao errar', () => {
    const mathEngine = new ConversationalMathEngine();
    const quiz = new CompetitiveQuizEngine(mathEngine);

    const q1 = quiz.start();
    const correctCheck = quiz.checkAnswer(String(q1.answer));
    assert.equal(correctCheck.status, 'CORRECT');
    assert.equal(quiz.streak, 1);

    const wrongCheck = quiz.checkAnswer('999999');
    assert.equal(wrongCheck.status, 'WRONG');
    assert.equal(quiz.streak, 0);
});