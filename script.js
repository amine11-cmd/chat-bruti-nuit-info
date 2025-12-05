// script.js - Logique principale du chatbot

class ChatBot {
    constructor() {
        this.conversation = [];
        this.stats = {
            questions: 0,
            catReferences: 0,
            existentialCrises: 0
        };
        
        this.moods = [
            "Profondément perplexe",
            "Légèrement confus", 
            "En pleine crise existentielle",
            "Inspiré par un chat",
            "Nostalgique d'une époque qui n'existe pas",
            "En train de remettre en question la réalité",
            "Philosophiquement ivre",
            "Absurdement serein"
        ];
        
        this.init();
    }
    
    init() {
        // Initialiser les événements
        this.initEvents();
        
        // Message de bienvenue
        this.addBotMessage(
            "Bienvenue cher chercheur de vérités approximatives! " +
            "Je suis Jean-Michel Paradoxe, philosophe du dimanche et expert en questions sans réponses. " +
            "Posez-moi n'importe quoi, je répondrai... probablement à côté de la plaque. " +
            "*tapote sa tasse de thé vide*"
        );
        
        // Mettre à jour les stats initiales
        this.updateStats();
        this.updateMood();
        
        // Changer l'humeur périodiquement
        setInterval(() => this.updateMood(), 15000);
    }
    
    initEvents() {
        // Envoi de message
        document.getElementById('sendBtn').addEventListener('click', () => {
            this.sendMessage();
        });
        
        document.getElementById('messageInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.sendMessage();
            }
        });
        
        // Questions rapides
        document.querySelectorAll('.quick-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const question = e.currentTarget.getAttribute('data-question');
                document.getElementById('messageInput').value = question;
                this.sendMessage();
            });
        });
        
        // Reconnaissance vocale
        document.getElementById('voiceBtn').addEventListener('click', () => {
            this.toggleVoiceRecognition();
        });
        
        // Effacer l'historique
        document.getElementById('clearBtn').addEventListener('click', () => {
            if (confirm("Effacer toute la conversation philosophique?")) {
                this.clearHistory();
            }
        });
        
        // Aide
        document.getElementById('helpBtn').addEventListener('click', () => {
            this.showHelp();
        });
        
        // Plein écran
        document.getElementById('fullscreenBtn').addEventListener('click', () => {
            this.toggleFullscreen();
        });
    }
    
    async sendMessage() {
        const input = document.getElementById('messageInput');
        const message = input.value.trim();
        
        if (!message) return;
        
        // Ajouter le message utilisateur
        this.addUserMessage(message);
        input.value = '';
        
        // Compter la question
        this.stats.questions++;
        
        // Générer une réponse (d'abord local, puis API si disponible)
        let response;
        
        try {
            // Essayer l'API
            response = await this.getAPIResponse(message);
        } catch (error) {
            console.log("API non disponible, utilisation du mode local");
            response = this.getLocalResponse(message);
        }
        
        // Ajouter la réponse avec un délai
        setTimeout(() => {
            this.addBotMessage(response);
            
            // Mettre à jour les stats
            if (message.toLowerCase().includes('chat')) {
                this.stats.catReferences++;
            }
            if (message.includes('?') && Math.random() > 0.7) {
                this.stats.existentialCrises++;
            }
            
            this.updateStats();
            this.updateMood();
        }, 800 + Math.random() * 1000);
    }
    
    async getAPIResponse(message) {
        try {
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ message })
            });
            
            const data = await response.json();
            
            if (data.success) {
                return data.response;
            } else {
                throw new Error('API error');
            }
        } catch (error) {
            throw error;
        }
    }
    
    getLocalResponse(message) {
        // Réponses locales basées sur le contenu
        const lowerMessage = message.toLowerCase();
        
        if (lowerMessage.includes('chat') || lowerMessage.includes('félin')) {
            const catResponses = [
                "Ah, les chats! Ces philosophes à fourrure! Un chat qui dort médite-t-il sur l'impermanence?",
                "Mon chat m'a expliqué la théorie quantique hier. Enfin, il a ronronné et j'ai interprété.",
                "Les chats comprennent que la réponse à toute question est une sieste bien placée."
            ];
            return catResponses[Math.floor(Math.random() * catResponses.length)];
        }
        
        if (lowerMessage.includes('vie') || lowerMessage.includes('existence')) {
            const lifeResponses = [
                "La vie est comme une tasse de thé: parfois chaude, parfois froide, souvent vide.",
                "L'existence précède l'essence, mais qui fait le ménage entre les deux?",
                "Nous sommes des questions sans réponses, cherchant des réponses sans questions."
            ];
            return lifeResponses[Math.floor(Math.random() * lifeResponses.length)];
        }
        
        if (lowerMessage.includes('pourquoi')) {
            const whyResponses = [
                "Pourquoi? La vraie question est: pourquoi pas?",
                "Si on savait pourquoi, il n'y aurait plus de mystère. Et où serait le fun?",
                "Pourquoi le pourquoi a-t-il un pourquoi? *soupir*"
            ];
            return whyResponses[Math.floor(Math.random() * whyResponses.length)];
        }
        
        // Réponses générales
        const generalResponses = [
            "Intéressant... Mais avez-vous considéré la perspective d'un chat?",
            "Cette question mérite une tasse de thé. Vide, bien sûr.",
            "Je consulterais mon ami le poulpe philosophe, mais il est occupé avec ses tentacules.",
            "La réponse est probablement 42. Ou peut-être pas. Qui sait?",
            "Si un arbre tombe dans une forêt et que personne n'est là, un chat dort-il à côté?",
            "L'univers est infini, mais ma compréhension est limitée. Comme ma tasse de thé."
        ];
        
        return generalResponses[Math.floor(Math.random() * generalResponses.length)];
    }
    
    addUserMessage(text) {
        const history = document.getElementById('chatHistory');
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message user';
        
        const time = new Date().toLocaleTimeString('fr-FR', {
            hour: '2-digit',
            minute: '2-digit'
        });
        
        messageDiv.innerHTML = `
            <div class="message-header">
                <span>Vous</span>
                <span>${time}</span>
            </div>
            <div class="message-content">${this.escapeHtml(text)}</div>
        `;
        
        history.appendChild(messageDiv);
        history.scrollTop = history.scrollHeight;
        
        // Sauvegarder dans l'historique
        this.conversation.push({
            type: 'user',
            content: text,
            time: new Date()
        });
    }
    
    addBotMessage(text) {
        const history = document.getElementById('chatHistory');
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message bot';
        
        const time = new Date().toLocaleTimeString('fr-FR', {
            hour: '2-digit',
            minute: '2-digit'
        });
        
        messageDiv.innerHTML = `
            <div class="message-header">
                <span>Jean-Michel</span>
                <span>${time}</span>
            </div>
            <div class="message-content">${this.escapeHtml(text)}</div>
        `;
        
        history.appendChild(messageDiv);
        history.scrollTop = history.scrollHeight;
        
        // Animation
        messageDiv.style.animation = 'slideIn 0.3s ease';
        
        // Effet sonore (optionnel)
        this.playSoundEffect();
        
        // Sauvegarder
        this.conversation.push({
            type: 'bot',
            content: text,
            time: new Date()
        });
    }
    
    updateStats() {
        // Mettre à jour les compteurs
        document.getElementById('questionsCount').textContent = this.stats.questions;
        document.getElementById('catsCount').textContent = this.stats.catReferences;
        document.getElementById('crisisCount').textContent = this.stats.existentialCrises;
        
        // Mettre à jour la barre d'absurdité
        const absurdity = Math.min(100, this.stats.questions * 5);
        document.getElementById('absurdityBar').style.width = `${absurdity}%`;
        
        // Mettre à jour la barre de philosophie
        const philosophy = Math.min(100, this.stats.existentialCrises * 20);
        document.getElementById('philosophyBar').style.width = `${philosophy}%`;
        
        // Statut de la tasse de thé
        const teaStatuses = [
            "Vide",
            "Quelques gouttes",
            "À moitié vide (ou pleine?)",
            "Presque pleine",
            "Débordante de sagesse"
        ];
        document.getElementById('teaStatus').textContent = 
            teaStatuses[Math.floor(Math.random() * teaStatuses.length)];
    }
    
    updateMood() {
        const mood = this.moods[Math.floor(Math.random() * this.moods.length)];
        document.getElementById('moodDisplay').querySelector('.mood-text').textContent = mood;
        
        // Changer l'icône selon l'humeur
        const icon = document.querySelector('.mood-icon i');
        const icons = ['fa-thinking', 'fa-meh', 'fa-flushed', 'fa-smile-beam', 'fa-sad-tear'];
        const randomIcon = icons[Math.floor(Math.random() * icons.length)];
        
        icon.className = `fas ${randomIcon}`;
        
        // Animer la barre d'humeur
        const moodBar = document.getElementById('moodIndicator');
        const randomWidth = 50 + Math.random() * 50;
        moodBar.style.width = `${randomWidth}%`;
    }
    
    toggleVoiceRecognition() {
        if ('webkitSpeechRecognition' in window) {
            const recognition = new webkitSpeechRecognition();
            recognition.lang = 'fr-FR';
            recognition.interimResults = false;
            
            const voiceBtn = document.getElementById('voiceBtn');
            voiceBtn.innerHTML = '<i class="fas fa-microphone-slash"></i> Écoute...';
            
            recognition.onresult = (event) => {
                const transcript = event.results[0][0].transcript;
                document.getElementById('messageInput').value = transcript;
                this.sendMessage();
            };
            
            recognition.onend = () => {
                voiceBtn.innerHTML = '<i class="fas fa-microphone"></i> Parler';
            };
            
            recognition.start();
        } else {
            alert("La reconnaissance vocale n'est pas supportée par votre navigateur");
        }
    }
    
    clearHistory() {
        const history = document.getElementById('chatHistory');
        history.innerHTML = '';
        this.conversation = [];
        
        this.addBotMessage(
            "Ah, une nouvelle page blanche! Comme l'esprit avant la première pensée. " +
            "Ou comme ma tasse de thé. Toujours vide."
        );
    }
    
    showHelp() {
        const modal = document.getElementById('helpModal');
        modal.style.display = 'flex';
        
        modal.querySelector('.modal-close').onclick = () => {
            modal.style.display = 'none';
        };
        
        // Fermer en cliquant à l'extérieur
        modal.onclick = (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        };
    }
    
    toggleFullscreen() {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch(err => {
                console.log(`Erreur plein écran: ${err.message}`);
            });
        } else {
            if (document.exitFullscreen) {
                document.exitFullscreen();
            }
        }
    }
    
    playSoundEffect() {
        // Effet sonore simple
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.value = 440 + Math.random() * 220;
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
        
        oscillator.start();
        oscillator.stop(audioContext.currentTime + 0.5);
    }
    
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Démarrer l'application
let chatbot;

document.addEventListener('DOMContentLoaded', () => {
    chatbot = new ChatBot();
});