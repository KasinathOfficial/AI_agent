class InteractionManager {
    constructor() {
        this.lion = null;
        this.scene = null;
        
        // Wait for scene to be ready
        const checkScene = () => {
            if (window.scene3D) {
                this.scene = window.scene3D;
                this.lion = this.scene.lion;
                this.init();
            } else {
                setTimeout(checkScene, 100);
            }
        };
        checkScene();
    }

    init() {
        this.setupSpeechRecognition();
        this.setupEventListeners();
        this.updateStatus('Ready', 'inactive');
    }

    setupEventListeners() {
        // Speak button
        document.getElementById('speakBtn').addEventListener('click', () => {
            this.handleSpeak();
        });

        // Listen button
        document.getElementById('listenBtn').addEventListener('click', () => {
            this.startListening();
        });

        // Preset buttons
        document.querySelectorAll('.preset-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const text = e.target.getAttribute('data-text');
                document.getElementById('messageInput').value = text;
                this.speakText(text);
            });
        });

        // Animation buttons
        document.querySelectorAll('.anim-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const action = e.target.getAttribute('data-action');
                this.triggerAnimation(action);
            });
        });

        // Keyboard support
        document.getElementById('messageInput').addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && e.ctrlKey) {
                this.handleSpeak();
            }
        });
    }

    setupSpeechRecognition() {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        
        if (SpeechRecognition) {
            this.recognition = new SpeechRecognition();
            this.recognition.continuous = false;
            this.recognition.interimResults = true;
            this.recognition.language = 'en-US';

            this.recognition.onstart = () => {
                this.updateStatus('Listening...', 'speaking');
                document.getElementById('listenBtn').disabled = true;
            };

            this.recognition.onresult = (event) => {
                let transcript = '';
                let isFinal = false;

                for (let i = event.resultIndex; i < event.results.length; i++) {
                    const transcriptSegment = event.results[i][0].transcript;
                    transcript += transcriptSegment;
                    isFinal = event.results[i].isFinal;
                }

                if (isFinal) {
                    document.getElementById('messageInput').value = transcript;
                    this.updateTranscript('You: ' + transcript);
                    this.speakText(transcript);
                }
            };

            this.recognition.onerror = (event) => {
                console.error('Speech recognition error:', event.error);
                this.updateStatus('Error: ' + event.error, 'inactive');
                document.getElementById('listenBtn').disabled = false;
            };

            this.recognition.onend = () => {
                this.updateStatus('Ready', 'inactive');
                document.getElementById('listenBtn').disabled = false;
            };
        } else {
            console.warn('Speech Recognition API not supported in this browser');
            document.getElementById('listenBtn').disabled = true;
            document.getElementById('listenBtn').title = 'Speech Recognition not supported in your browser';
        }
    }

    handleSpeak() {
        const text = document.getElementById('messageInput').value.trim();
        if (text) {
            this.speakText(text);
        } else {
            alert('Please enter some text or use a preset phrase!');
        }
    }

    speakText(text) {
        if (!text) return;

        this.updateTranscript('Agent Lion: ' + text);
        this.updateStatus('Speaking...', 'speaking');
        
        // Animate lion speaking
        this.lion.speak(text);
        
        // Use Web Speech API for text-to-speech
        const utterance = new SpeechSynthesisUtterance(text);
        
        utterance.rate = 1;
        utterance.pitch = 0.8;
        utterance.volume = 1;
        utterance.voice = this.selectOptimalVoice();
        
        utterance.onend = () => {
            this.updateStatus('Ready', 'inactive');
        };

        utterance.onerror = (event) => {
            console.error('Speech synthesis error:', event.error);
            this.updateStatus('Error: ' + event.error, 'inactive');
        };

        speechSynthesis.cancel();
        speechSynthesis.speak(utterance);
    }

    selectOptimalVoice() {
        const voices = speechSynthesis.getVoices();
        
        // Try to find a male voice that sounds powerful (good for lion)
        let selectedVoice = null;
        
        for (let voice of voices) {
            if (voice.name.includes('male') || voice.name.includes('Male')) {
                selectedVoice = voice;
                break;
            }
        }
        
        // If no male voice, just pick the first available
        if (!selectedVoice && voices.length > 0) {
            selectedVoice = voices[0];
        }
        
        return selectedVoice;
    }

    startListening() {
        if (this.recognition) {
            this.recognition.start();
        } else {
            alert('Speech Recognition is not supported in your browser. Please use Chrome, Edge, or Safari.');
        }
    }

    triggerAnimation(action) {
        switch(action) {
            case 'roar':
                this.lion.roar();
                this.updateTranscript('🦁 ROAAARRR!');
                this.playRoarSound();
                break;
            case 'jump':
                this.lion.jump();
                this.updateTranscript('🦁 Jumping!');
                break;
            case 'rotate':
                this.lion.rotate();
                this.updateTranscript('🦁 Spinning around!');
                break;
            case 'walk':
                this.lion.walk();
                this.updateTranscript('🦁 Walking...');
                break;
        }
    }

    playRoarSound() {
        // Create a roar sound using Web Audio API
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        
        // Create a short roar-like sound
        const now = audioContext.currentTime;
        const duration = 1.5;
        
        // Create oscillator for the roar
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(150, now);
        oscillator.frequency.exponentialRampToValueAtTime(50, now + duration);
        
        gainNode.gain.setValueAtTime(0.5, now);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + duration);
        
        // Add some noise filter for texture
        const noiseBuffer = audioContext.createBuffer(1, audioContext.sampleRate * duration, audioContext.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        for (let i = 0; i < noiseBuffer.length; i++) {
            output[i] = Math.random() * 2 - 1;
        }
        
        const noiseSource = audioContext.createBufferSource();
        noiseSource.buffer = noiseBuffer;
        
        const noiseGain = audioContext.createGain();
        noiseSource.connect(noiseGain);
        noiseGain.connect(audioContext.destination);
        
        noiseGain.gain.setValueAtTime(0.3, now);
        noiseGain.gain.exponentialRampToValueAtTime(0.01, now + duration);
        
        oscillator.start(now);
        oscillator.stop(now + duration);
        
        noiseSource.start(now);
        noiseSource.stop(now + duration);
    }

    updateStatus(text, state) {
        document.getElementById('statusText').textContent = text;
        
        const dot = document.getElementById('statusDot');
        dot.classList.remove('inactive', 'speaking');
        
        if (state === 'speaking') {
            dot.classList.add('speaking');
        } else if (state === 'inactive') {
            dot.classList.add('inactive');
        }
    }

    updateTranscript(text) {
        const transcriptDiv = document.getElementById('transcript');
        
        // Clear empty state
        if (transcriptDiv.classList.contains('empty')) {
            transcriptDiv.textContent = '';
            transcriptDiv.classList.remove('empty');
        }
        
        // Add new transcript
        if (transcriptDiv.textContent) {
            transcriptDiv.textContent = text + '\n' + transcriptDiv.textContent;
        } else {
            transcriptDiv.textContent = text;
        }
        
        // Keep transcript from getting too long
        const lines = transcriptDiv.textContent.split('\n');
        if (lines.length > 10) {
            transcriptDiv.textContent = lines.slice(0, 10).join('\n');
        }
    }
}

// Load voices and initialize interactions
document.addEventListener('DOMContentLoaded', () => {
    // Ensure voices are loaded before creating InteractionManager
    const loadVoices = () => {
        speechSynthesis.getVoices();
    };

    if (speechSynthesis.onvoiceschanged !== undefined) {
        speechSynthesis.onvoiceschanged = loadVoices;
    }
    
    new InteractionManager();
});
