/**
 * ============================================================================
 * CONTROLADOR DE EXPRESSÕES DO ROSTO CENTRAL DO CLARÊNCIO (SRP)
 * Responsável exclusivamente pela manipulação visual do SVG e animações.
 * ============================================================================
 */
export class ClarenceFaceController {
    constructor() {
        this.svg = document.getElementById('clarence-face-svg');
        this.faceWrapper = document.getElementById('clarence-face-wrapper');
        this.botCloud = document.getElementById('bot-comic-cloud');

        // Sobrancelhas
        this.browsNormal = document.getElementById('brows-normal');
        this.browsThinking = document.getElementById('brows-thinking');
        this.browsCrying = document.getElementById('brows-crying');
        this.browsSixSeven = document.getElementById('brows-sixseven');

        // Olhos, Bochechas e Pupilas
        this.eyesStandard = document.getElementById('eyes-standard');
        this.eyesAmazed = document.getElementById('eyes-amazed');
        this.eyesCrying = document.getElementById('eyes-crying');
        this.eyesTickle = document.getElementById('eyes-tickle');
        this.cheeksTickle = document.getElementById('cheeks-tickle');
        this.pupilLeft = document.getElementById('pupil-left');
        this.pupilRight = document.getElementById('pupil-right');

        // Bocas e Gestos
        this.mouthNeutral = document.getElementById('mouth-neutral');
        this.mouthExcited = document.getElementById('mouth-excited');
        this.mouthAmazed = document.getElementById('mouth-amazed');
        this.mouthThinking = document.getElementById('mouth-thinking');
        this.mouthCrying = document.getElementById('mouth-crying');
        this.mouthSixSeven = document.getElementById('mouth-sixseven');
        this.sixSevenHands = document.getElementById('sixseven-hands');

        // Badge e Botões
        this.moodBadge = document.getElementById('clarence-mood-badge');
        this.moodBtns = document.querySelectorAll('.mood-btn');

        this.currentMood = 'empolgado';
        this.talkTimeout = null;
        this.startBlinkingLoop();
    }

    startBlinkingLoop() {
        const triggerBlink = () => {
            if (this.currentMood !== 'maravilhado' && this.currentMood !== 'chorando' && this.currentMood !== 'cosquinha') {
                this.svg.classList.add('is-blinking');
                setTimeout(() => {
                    this.svg.classList.remove('is-blinking');
                }, 130);
            }
            const nextBlink = 2300 + Math.random() * 2700;
            setTimeout(triggerBlink, nextBlink);
        };
        setTimeout(triggerBlink, 1800);
    }

    speak(durationMs = 1500) {
        this.svg.classList.add('is-talking');
        clearTimeout(this.talkTimeout);
        this.talkTimeout = setTimeout(() => {
            this.svg.classList.remove('is-talking');
        }, durationMs);
    }

    setMood(mood) {
        let targetMood = mood;

        if (mood === 'surpreso') {
            const pool = ['maravilhado', 'empolgado', 'neutro', 'pensando', 'sixseven'];
            const candidates = pool.filter(m => m !== this.currentMood);
            targetMood = candidates[Math.floor(Math.random() * candidates.length)];
        }

        this.currentMood = targetMood;

        [this.browsNormal, this.browsThinking, this.browsCrying, this.browsSixSeven].forEach(el => {
            if (el) el.classList.add('hidden');
        });
        [this.eyesStandard, this.eyesAmazed, this.eyesCrying, this.eyesTickle].forEach(el => {
            if (el) el.classList.add('hidden');
        });
        [this.mouthNeutral, this.mouthExcited, this.mouthAmazed, this.mouthThinking, this.mouthCrying, this.mouthSixSeven].forEach(el => {
            if (el) el.classList.add('hidden');
        });
        if (this.cheeksTickle) this.cheeksTickle.classList.add('hidden');
        if (this.sixSevenHands) this.sixSevenHands.classList.add('hidden');

        this.faceWrapper.classList.remove('animate-cry-shake', 'animate-67-head', 'animate-tickle-giggle');
        this.faceWrapper.classList.add('clarence-face-idle');
        this.botCloud.classList.remove('is-thinking-bubble');

        this.pupilLeft.setAttribute('cx', '122');
        this.pupilLeft.setAttribute('cy', '99');
        this.pupilRight.setAttribute('cx', '178');
        this.pupilRight.setAttribute('cy', '99');

        const moodConfigs = {
            neutro: {
                badge: '😊 Feliz & Otimista',
                apply: () => {
                    this.browsNormal.classList.remove('hidden');
                    this.eyesStandard.classList.remove('hidden');
                    this.mouthNeutral.classList.remove('hidden');
                }
            },
            empolgado: {
                badge: '😄 Super Empolgado',
                apply: () => {
                    this.browsNormal.classList.remove('hidden');
                    this.eyesStandard.classList.remove('hidden');
                    this.mouthExcited.classList.remove('hidden');
                }
            },
            maravilhado: {
                badge: '🤩 Maravilhado',
                apply: () => {
                    this.browsNormal.classList.remove('hidden');
                    this.eyesAmazed.classList.remove('hidden');
                    this.mouthAmazed.classList.remove('hidden');
                }
            },
            pensando: {
                badge: '🤔 Pensando...',
                apply: () => {
                    this.browsThinking.classList.remove('hidden');
                    this.eyesStandard.classList.remove('hidden');
                    this.mouthThinking.classList.remove('hidden');
                    this.botCloud.classList.add('is-thinking-bubble');
                    this.pupilLeft.setAttribute('cx', '118');
                    this.pupilLeft.setAttribute('cy', '91');
                    this.pupilRight.setAttribute('cx', '174');
                    this.pupilRight.setAttribute('cy', '91');
                }
            },
            chorando: {
                badge: '😭 Buááá! Deu Erro',
                apply: () => {
                    this.browsCrying.classList.remove('hidden');
                    this.eyesCrying.classList.remove('hidden');
                    this.mouthCrying.classList.remove('hidden');
                    this.faceWrapper.classList.remove('clarence-face-idle');
                    this.faceWrapper.classList.add('animate-cry-shake');
                }
            },
            sixseven: {
                badge: '🤷‍♂️ SIX SEVEN!! (6-7)',
                apply: () => {
                    this.browsSixSeven.classList.remove('hidden');
                    this.eyesStandard.classList.remove('hidden');
                    this.mouthSixSeven.classList.remove('hidden');
                    this.sixSevenHands.classList.remove('hidden');
                    this.faceWrapper.classList.remove('clarence-face-idle');
                    this.faceWrapper.classList.add('animate-67-head');
                    this.pupilLeft.setAttribute('cx', '128');
                    this.pupilLeft.setAttribute('cy', '96');
                    this.pupilRight.setAttribute('cx', '186');
                    this.pupilRight.setAttribute('cy', '96');
                }
            },
            cosquinha: {
                badge: '🤣 Hahaha! Faz Cócegas!',
                apply: () => {
                    this.browsNormal.classList.remove('hidden');
                    this.eyesTickle.classList.remove('hidden');
                    this.cheeksTickle.classList.remove('hidden');
                    this.mouthExcited.classList.remove('hidden');
                    this.faceWrapper.classList.remove('clarence-face-idle');
                    this.faceWrapper.classList.add('animate-tickle-giggle');
                }
            }
        };

        const config = moodConfigs[targetMood] || moodConfigs.neutro;
        config.apply();

        this.moodBadge.textContent = mood === 'surpreso' ? '🎲 Expressão Surpresa!' : config.badge;

        this.moodBtns.forEach(btn => {
            const btnMood = btn.getAttribute('data-mood');
            const isActive = (mood === 'surpreso' && btnMood === 'surpreso') || (mood !== 'surpreso' && btnMood === targetMood);
            btn.className = isActive
                ? 'mood-btn font-comic font-bold text-xs px-2 py-0.5 rounded-full bg-brand-100 ring-1 ring-brand-400 scale-110 transition-all cursor-pointer'
                : 'mood-btn font-comic font-bold text-xs px-2 py-0.5 rounded-full hover:bg-gray-100 opacity-75 hover:opacity-100 transition-all cursor-pointer';
        });
    }
}