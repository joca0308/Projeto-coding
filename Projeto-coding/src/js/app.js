import { ClarenceFaceController } from './ClarenceFaceController.js';
import { ConversationalMathEngine } from './ConversationalMathEngine.js';
import { CompetitiveQuizEngine } from './CompetitiveQuizEngine.js';

function escapeHtml(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

document.addEventListener('DOMContentLoaded', () => {
    const clarence = new ClarenceFaceController();
    const engine = new ConversationalMathEngine();
    const quiz = new CompetitiveQuizEngine(engine);

    const botComicCloud = document.getElementById('bot-comic-cloud');
    const botSpeechContent = document.getElementById('bot-speech-content');
    const clarenceTouchArea = document.getElementById('clarence-touch-area');
    const lastUserEcho = document.getElementById('last-user-echo');
    const chatForm = document.getElementById('chat-form');
    const userInput = document.getElementById('user-input');
    const clearInputBtn = document.getElementById('clear-input-btn');
    const charCounter = document.getElementById('char-counter');
    const clearBtn = document.getElementById('clear-btn');
    const ansIndicator = document.getElementById('ans-indicator');
    const userBubbleTitle = document.getElementById('user-bubble-title');
    const sendBtnLabel = document.getElementById('send-btn-label');

    // Elementos do Modo Competitivo
    const competitiveBtn = document.getElementById('competitive-btn');
    const competitiveBtnLabel = document.getElementById('competitive-btn-label');
    const streakBadge = document.getElementById('streak-badge');
    const streakFlame = document.getElementById('streak-flame');
    const streakCount = document.getElementById('streak-count');
    const chipsContainer = document.getElementById('chips-container');
    const competitiveFooter = document.getElementById('competitive-footer');
    const difficultyPill = document.getElementById('difficulty-pill');
    const bestStreakLabel = document.getElementById('best-streak-label');
    const skipQuestionBtn = document.getElementById('skip-question-btn');
    const exitCompetitiveBtn = document.getElementById('exit-competitive-btn');

    // Elementos do Histórico
    const historyToggleBtn = document.getElementById('history-toggle-btn');
    const closeHistoryBtn = document.getElementById('close-history-btn');
    const historyDrawer = document.getElementById('history-drawer');
    const historyList = document.getElementById('history-list');
    const historyCount = document.getElementById('history-count');

    const comicHistory = [];
    let isProcessing = false;
    let tickleRestoreTimer = null;
    let savedSpeechHtml = '';
    let savedMoodBeforeTickle = 'empolgado';

    function triggerClarenceTickle() {
        if (isProcessing) return;

        if (clarence.currentMood !== 'cosquinha') {
            savedSpeechHtml = botSpeechContent.innerHTML;
            savedMoodBeforeTickle = clarence.currentMood;
        }

        const ticklePhrases = [
            { laugh: 'Kkkkkk! Para, para! Isso faz cócegas!! 🤣', sub: 'Haha! Minha barriga vai doer de tanto rir!' },
            { laugh: 'Hihihi! Ei, aí na bochecha não! 😂', sub: 'Kkkk! Você me pegou desprevenido!' },
            { laugh: 'Ahahaha! Cosquinha não vale no meio da conta! 😆', sub: 'Hihi! Que divertido!' },
            { laugh: 'Uahahaha! Parei, parei, eu me rendo! 🤣', sub: 'Kkkk! Vamos fazer mais uma continha?' }
        ];
        const chosen = ticklePhrases[Math.floor(Math.random() * ticklePhrases.length)];

        clarence.setMood('cosquinha');
        clarence.speak(1500);
        triggerCloudPop();

        botSpeechContent.innerHTML = `
            <p class="font-comic font-bold text-base sm:text-lg text-brand-700">
                ${escapeHtml(chosen.laugh)}
            </p>
            <p class="text-xs sm:text-sm text-gray-600 mt-1">
                ${escapeHtml(chosen.sub)}
            </p>
        `;

        clearTimeout(tickleRestoreTimer);
        tickleRestoreTimer = setTimeout(() => {
            if (clarence.currentMood === 'cosquinha' && !isProcessing) {
                clarence.setMood(savedMoodBeforeTickle);
                triggerCloudPop();
                botSpeechContent.innerHTML = savedSpeechHtml;
            }
        }, 2200);
    }

    function syncInputBox() {
        userInput.style.height = 'auto';
        userInput.style.height = Math.min(userInput.scrollHeight, 150) + 'px';

        const len = userInput.value.length;
        if (len > 0) {
            clearInputBtn.classList.remove('hidden');
            charCounter.textContent = `${len} caractere${len > 1 ? 's' : ''}`;
        } else {
            clearInputBtn.classList.add('hidden');
            charCounter.textContent = 'Enter envia • Shift+Enter pula linha';
        }
    }

    function triggerCloudPop() {
        botComicCloud.classList.remove('animate-comic-pop');
        void botComicCloud.offsetWidth;
        botComicCloud.classList.add('animate-comic-pop');
    }

    function showToast(msg) {
        const toast = document.getElementById('toast');
        toast.textContent = msg;
        toast.classList.remove('opacity-0');
        setTimeout(() => toast.classList.add('opacity-0'), 1800);
    }

    function copyToClipboard(text) {
        const temp = document.createElement('textarea');
        temp.value = text;
        document.body.appendChild(temp);
        temp.select();
        try {
            document.execCommand('copy');
            showToast(`Copiado: ${text}`);
        } catch (e) {
            showToast('Não foi possível copiar.');
        }
        document.body.removeChild(temp);
    }

    function updateAnsIndicator() {
        if (quiz.active) {
            ansIndicator.textContent = `Modo Competitivo • Recorde: ${quiz.bestStreak} 🔥`;
        } else if (engine.ultimoResultado !== null) {
            ansIndicator.textContent = `Memória (ans): ${engine.formatNumber(engine.ultimoResultado)}`;
        } else {
            ansIndicator.textContent = 'Memória livre';
        }
    }

    function updateStreakUI() {
        streakCount.textContent = String(quiz.streak);
        bestStreakLabel.textContent = String(quiz.bestStreak);

        if (quiz.streak > 0) {
            streakFlame.classList.add('animate-flame');
            streakBadge.className = 'flex items-center gap-1 bg-amber-100 border-2 border-amber-500 text-amber-900 px-2.5 py-1 rounded-xl text-xs font-extrabold shadow-xs transition-all';
        } else {
            streakFlame.classList.remove('animate-flame');
            streakBadge.className = 'flex items-center gap-1 bg-gray-50 border-2 border-gray-300 text-gray-600 px-2.5 py-1 rounded-xl text-xs font-extrabold transition-all';
        }

        const diff = quiz.getDifficultyInfo();
        difficultyPill.textContent = diff.name;
        difficultyPill.className = `font-bold px-2.5 py-0.5 rounded-full border ${diff.badgeClass}`;
    }

    function addHistoryEntry(userText, botSummary, resultText = '') {
        comicHistory.unshift({
            userText,
            botSummary,
            resultText,
            time: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
        });
        historyCount.textContent = String(comicHistory.length);
        renderHistoryList();
    }

    function renderHistoryList() {
        if (comicHistory.length === 0) {
            historyList.innerHTML = `
                <div class="text-center text-gray-400 text-sm py-12">
                    Nenhuma página salva ainda! Faça uma pergunta ao Clarêncio para começar.
                </div>
            `;
            return;
        }

        historyList.innerHTML = comicHistory.map(item => `
            <div class="bg-surface border-2 border-gray-900 rounded-2xl p-3.5 shadow-[3px_3px_0px_#111827]">
                <div class="flex items-center justify-between text-[11px] text-gray-500 mb-1">
                    <span class="font-bold text-brand-700">Você: "${escapeHtml(item.userText)}"</span>
                    <span>${item.time}</span>
                </div>
                <p class="text-xs text-gray-700">${item.botSummary}</p>
                ${item.resultText ? `<div class="mt-1.5 font-comic font-bold text-base text-gray-900">= ${escapeHtml(item.resultText)}</div>` : ''}
            </div>
        `).join('');
    }

    function showThinkingCloud() {
        triggerCloudPop();
        botSpeechContent.innerHTML = `
            <div class="py-2 flex flex-col items-center justify-center gap-2">
                <div class="flex items-center gap-1.5">
                    <span class="typing-dot w-2.5 h-2.5 bg-brand-600 rounded-full"></span>
                    <span class="typing-dot w-2.5 h-2.5 bg-brand-600 rounded-full"></span>
                    <span class="typing-dot w-2.5 h-2.5 bg-brand-600 rounded-full"></span>
                </div>
                <p class="font-comic font-bold text-xs text-gray-500">Deixa eu contar nos dedos aqui...</p>
            </div>
        `;
    }

    function initWelcome() {
        clarence.setMood('empolgado');
        clarence.speak(1600);
        triggerCloudPop();

        botSpeechContent.innerHTML = `
            <p class="font-comic font-bold text-base sm:text-lg text-gray-900">
                Oiii! Eu sou o Clarêncio! 🎉
            </p>
            <p class="text-gray-700 text-xs sm:text-sm mt-1">
                Escreve qualquer conta completa no seu balão aí embaixo que eu calculo na hora (e se der <strong>67</strong>, faço a dancinha do meme)!
            </p>
            <p class="mt-2.5 pt-2 border-t border-dashed border-gray-200 font-comic font-bold text-brand-700 text-sm">
                💬 Qual conta você quer que eu resolva agora?
            </p>
        `;
    }

    function renderCompetitivePrompt(question, feedbackHtml = null) {
        triggerCloudPop();
        updateStreakUI();
        updateAnsIndicator();

        botSpeechContent.innerHTML = `
            ${feedbackHtml ? `<div class="mb-2 pb-2 border-b border-dashed border-gray-200 text-xs sm:text-sm text-gray-800">${feedbackHtml}</div>` : ''}
            <div class="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-800 bg-amber-50 border border-amber-300 px-2.5 py-0.5 rounded-full mb-1">
                🏆 Desafio #${question.number}
            </div>
            <p class="font-comic font-bold text-base sm:text-lg text-gray-900">
                ${escapeHtml(question.promptText)}
            </p>
            <div class="mt-1.5 inline-block bg-surface border-2 border-gray-900 rounded-xl px-4 py-1 font-comic font-bold text-xl text-brand-700">
                ${escapeHtml(question.displayMath)} = ?
            </div>
        `;
    }

    function enterCompetitiveMode() {
        const firstQuestion = quiz.start();

        competitiveBtn.classList.remove('bg-surface', 'text-gray-700', 'border-gray-200');
        competitiveBtn.classList.add('bg-amber-400', 'text-gray-900', 'border-gray-900', 'shadow-[2px_2px_0px_#111827]');
        competitiveBtnLabel.textContent = 'Jogando';

        streakBadge.classList.remove('hidden');
        streakBadge.classList.add('flex');

        chipsContainer.classList.add('hidden');
        competitiveFooter.classList.remove('hidden');
        competitiveFooter.classList.add('flex');

        userBubbleTitle.textContent = 'SUA RESPOSTA NO DESAFIO:';
        userInput.placeholder = 'Digite o resultado da conta completa aqui (ex: 42)...';
        sendBtnLabel.textContent = 'Responder';
        lastUserEcho.textContent = '';

        updateAnsIndicator();
        clarence.setMood('empolgado');
        clarence.speak(1400);
        renderCompetitivePrompt(
            firstQuestion,
            '<strong>Modo Competitivo ativado!</strong> Cada acerto aumenta seu foguinho 🔥. Bora começar!'
        );
        userInput.focus();
    }

    function exitCompetitiveMode() {
        quiz.stop();

        competitiveBtn.classList.add('bg-surface', 'text-gray-700', 'border-gray-200');
        competitiveBtn.classList.remove('bg-amber-400', 'text-gray-900', 'border-gray-900', 'shadow-[2px_2px_0px_#111827]');
        competitiveBtnLabel.textContent = 'Competitivo';

        streakBadge.classList.add('hidden');
        streakBadge.classList.remove('flex');

        competitiveFooter.classList.add('hidden');
        competitiveFooter.classList.remove('flex');
        chipsContainer.classList.remove('hidden');

        userBubbleTitle.textContent = 'VOCÊ PERGUNTA:';
        userInput.placeholder = 'Escreva sua conta completa ou pergunta aqui (ex: (125 + 340) * 2 ou 15% de 320)...';
        sendBtnLabel.textContent = 'Falar com Clarêncio';

        initWelcome();
        showToast('Voltou para a Calculadora Livre!');
    }

    function handleCompetitiveSubmit(cleanText) {
        const lower = cleanText.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
        if (/^(sair|parar|voltar|exit|cancelar)[\s!?.,]*$/.test(lower)) {
            exitCompetitiveMode();
            return;
        }

        lastUserEcho.textContent = `Sua resposta: "${cleanText}"`;
        userInput.value = '';
        syncInputBox();
        userInput.focus();

        const result = quiz.checkAnswer(cleanText);
        if (!result) return;

        if (result.status === 'INVALID_FORMAT') {
            clarence.setMood('pensando');
            clarence.speak(1200);
            renderCompetitivePrompt(quiz.currentQuestion, `<span class="text-rose-600 font-semibold">${escapeHtml(result.message)}</span>`);
            return;
        }

        if (result.status === 'CORRECT') {
            const mood = result.isSixSeven ? 'sixseven' : (result.streak >= 4 ? 'maravilhado' : 'empolgado');
            clarence.setMood(mood);
            clarence.speak(1700);
            addHistoryEntry(
                `Desafio: ${result.previousQ.displayMath} → ${cleanText}`,
                `Acertou! Sequência: ${result.streak} 🔥`,
                result.previousQ.formattedAnswer
            );
            renderCompetitivePrompt(result.nextQ, `<span class="text-emerald-700 font-bold">${result.praise}</span>`);
        } else {
            clarence.setMood('chorando');
            clarence.speak(1800);
            addHistoryEntry(
                `Desafio: ${result.previousQ.displayMath} → ${cleanText}`,
                `Errou (era ${result.previousQ.formattedAnswer})`,
                result.previousQ.formattedAnswer
            );
            renderCompetitivePrompt(result.nextQ, `<span class="text-rose-700">${result.reaction}</span>`);
        }
    }

    function renderBotResponse(res, userText) {
        triggerCloudPop();

        if (res.type === 'CLEAR') {
            engine.reset();
            updateAnsIndicator();
            clarence.setMood('empolgado');
            clarence.speak(1200);
            botSpeechContent.innerHTML = `
                <p class="font-comic font-bold text-base text-gray-900">Zerei minha cabeça! Tudo limpinho! ✨</p>
                <p class="mt-2 font-comic font-bold text-brand-700 text-sm">💬 Qual conta nova vamos fazer agora?</p>
            `;
            return;
        }

        clarence.setMood(res.mood || 'neutro');
        clarence.speak(1600);

        if (res.type === 'CHAT') {
            botSpeechContent.innerHTML = `
                <p class="font-comic font-bold text-base text-gray-900">${escapeHtml(res.message)}</p>
                <p class="mt-2 pt-2 border-t border-dashed border-gray-200 font-comic font-bold text-brand-700 text-sm">
                    💬 ${escapeHtml(res.followUpQuestion)}
                </p>
            `;
            addHistoryEntry(userText, res.message);
            return;
        }

        if (res.type === 'HELP') {
            botSpeechContent.innerHTML = `
                <p class="font-comic font-bold text-base text-gray-900 mb-1.5">${escapeHtml(res.message)}</p>
                <ul class="text-left text-xs text-gray-700 space-y-1 bg-surface p-2.5 rounded-xl border border-gray-200">
                    ${res.tips.map(t => `<li>• ${t}</li>`).join('')}
                </ul>
                <p class="mt-2 font-comic font-bold text-brand-700 text-sm">
                    💬 ${escapeHtml(res.followUpQuestion)}
                </p>
            `;
            return;
        }

        if (res.type === 'ERROR') {
            botSpeechContent.innerHTML = `
                <p class="font-comic font-bold text-base text-rose-700">Buááá! ${escapeHtml(res.errorMsg)}</p>
                <p class="mt-2 pt-2 border-t border-dashed border-gray-200 font-comic font-bold text-brand-700 text-sm">
                    💬 ${escapeHtml(res.followUpQuestion)}
                </p>
            `;
            addHistoryEntry(userText, `Erro: ${res.errorMsg}`);
            return;
        }

        if (res.type === 'MATH') {
            updateAnsIndicator();
            const sixSevenBanner = res.isSixSeven
                ? `<div class="inline-block bg-brand-600 text-white font-comic font-bold text-xs px-2.5 py-0.5 rounded-full mb-1 border border-gray-900">🤷‍♂️ SIX SEVEN!! 6-7!!</div>`
                : '';

            botSpeechContent.innerHTML = `
                ${sixSevenBanner}
                <div class="text-xs text-gray-500 font-medium">
                    Entendi: <span class="font-semibold text-gray-800">${escapeHtml(res.interpreted)}</span>
                    ${res.breakdown ? `<span class="block text-[11px] text-brand-600">${escapeHtml(res.breakdown)}</span>` : ''}
                </div>
                <div class="my-1.5 flex items-center justify-center gap-2">
                    <span class="font-comic font-bold text-2xl sm:text-3xl text-gray-900 tracking-tight">
                        = ${escapeHtml(res.formattedResult)}
                    </span>
                    <button 
                        type="button" 
                        id="copy-result-btn"
                        title="Copiar resultado"
                        class="text-xs font-semibold text-brand-700 bg-brand-50 hover:bg-brand-100 border border-brand-200 px-2.5 py-1 rounded-xl transition-colors cursor-pointer"
                    >
                        Copiar
                    </button>
                </div>
                <p class="mt-1.5 pt-2 border-t border-dashed border-gray-200 font-comic font-bold text-brand-700 text-sm">
                    💬 ${escapeHtml(res.followUpQuestion)}
                </p>
            `;

            const copyBtn = document.getElementById('copy-result-btn');
            if (copyBtn) {
                copyBtn.addEventListener('click', () => copyToClipboard(res.formattedResult));
            }

            addHistoryEntry(userText, `Conta: ${res.interpreted}`, res.formattedResult);
        }
    }

    function handleSend(rawValue) {
        const cleanText = rawValue.trim();
        if (!cleanText || isProcessing) return;

        if (quiz.active) {
            handleCompetitiveSubmit(cleanText);
            return;
        }

        lastUserEcho.textContent = `Última: "${cleanText}"`;
        userInput.value = '';
        syncInputBox();
        userInput.focus();

        clarence.setMood('pensando');
        showThinkingCloud();
        isProcessing = true;

        setTimeout(() => {
            isProcessing = false;
            const response = engine.processInput(cleanText);
            renderBotResponse(response, cleanText);
        }, 360);
    }

    // Listeners
    userInput.addEventListener('input', syncInputBox);

    userInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend(userInput.value);
        }
    });

    clearInputBtn.addEventListener('click', () => {
        userInput.value = '';
        syncInputBox();
        userInput.focus();
    });

    chatForm.addEventListener('submit', (e) => {
        e.preventDefault();
        handleSend(userInput.value);
    });

    competitiveBtn.addEventListener('click', () => {
        if (quiz.active) {
            exitCompetitiveMode();
        } else {
            enterCompetitiveMode();
        }
    });

    exitCompetitiveBtn.addEventListener('click', exitCompetitiveMode);

    skipQuestionBtn.addEventListener('click', () => {
        if (!quiz.active || !quiz.currentQuestion) return;
        const skipped = quiz.currentQuestion;
        const lost = quiz.streak;
        quiz.streak = 0;
        const nextQ = quiz.generateNextQuestion();

        clarence.setMood('chorando');
        clarence.speak(1500);
        renderCompetitivePrompt(
            nextQ,
            `Pulou! A resposta de <strong>${escapeHtml(skipped.displayMath)}</strong> era <strong>${skipped.formattedAnswer}</strong>${lost > 0 ? ` (zerou o foguinho de ${lost} 🔥)` : ''}.`
        );
        userInput.focus();
    });

    document.querySelectorAll('.chip-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const prompt = btn.getAttribute('data-prompt');
            if (prompt) handleSend(prompt);
        });
    });

    clearBtn.addEventListener('click', () => {
        clearTimeout(tickleRestoreTimer);
        if (quiz.active) {
            enterCompetitiveMode();
            showToast('Jogo reiniciado!');
        } else {
            engine.reset();
            lastUserEcho.textContent = '';
            updateAnsIndicator();
            initWelcome();
            showToast('Conversa reiniciada!');
        }
    });

    clarenceTouchArea.addEventListener('click', triggerClarenceTickle);

    historyToggleBtn.addEventListener('click', () => {
        renderHistoryList();
        historyDrawer.classList.remove('hidden');
    });

    closeHistoryBtn.addEventListener('click', () => {
        historyDrawer.classList.add('hidden');
    });

    // Inicialização
    updateAnsIndicator();
    syncInputBox();
    initWelcome();
    userInput.focus();
});