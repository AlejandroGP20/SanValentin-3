// ==========================================
// CONFIGURACIÓN DE PREGUNTAS
// ==========================================

const questions = [
    {
        question: "¿En qué fecha nos conocimos?",
        options: ["21 de julio", "28 de julio", "21 de agosto"],
        correct: 0
    },
    {
        question: "¿Cuál es mi soda favorita?",
        options: ["Pepsi Black", "Fanta", "Vico"],
        correct: 0
    },
    {
        question: "¿Cual es mi cancion favorita de Airbag en vivo?",
        options: ["Bajos instintos", "Kalashnikov", "VERTE DE CERCAAAA JAJA"],
        correct: 1
    },
    {
        question: "¿Cuál es mi postre favorito?",
        options: ["Pie de limón", "Queque", "Gelatina"],
        correct: 0
    },
    {
        question: "¿Cuál es mi comida favorita?",
        options: ["Papalisa", "Chancho", "Pasta 😍"],
        correct: 2
    },
    {
        question: "¿Qué es lo que más te gusta de mi?",
        options: [
            "Mi increible personalidad",
            "Mi belleza descomunal",
            "Mi fisico 1000 de 10",
            "↓ TODAS LAS ANTERIORES ↓"
        ],
        correct: 3
    }
];

// Videos info
const videosInfo = [
    {
        title: " Nuestro Primer Momento",
        description: "Un recuerdo especial de nuestros primeros días juntos"
    },
    {
        title: "Tiempo de calidad",
        description: ""
    },
    {
        title: "Nuestro Amor",
        description: ""
    }
];

// VARIABLES DE CONFIGURACIÓN
const SPOTIFY_TRACK_URL = 'https://open.spotify.com/intl-es/track/2tGIjytBp6wBcPxiBrDu90?si=5300fc7b6d1c4358';
const SPOTIFY_IMAGE_URL = 'https://scontent.fcbb3-1.fna.fbcdn.net/v/t39.30808-6/489822420_1220410120086794_4968232122029770683_n.jpg?_nc_cat=111&ccb=1-7&_nc_sid=127cfc&_nc_ohc=PwYkR13xbBYQ7kNvwFeDmxD&_nc_oc=AdkbWanhZP1Ffspvc8mqseswGGesHweyOiWyRExa23ld9Gq38W8U-gOU_Fz7ZG5d9BA&_nc_zt=23&_nc_ht=scontent.fcbb3-1.fna&_nc_gid=9A5iaIXPXuoFMJfV6xIysg&oh=00_AfvRrysU_wwLfS71qhURlyr9AYGaJadTvuGV42fhj8cIMg&oe=6993361B';

let selectedFlower = null;
let selectedFlowerName = null;
let currentQuestionCard = null;
let currentQuestionIndex = -1;
let attempts = {};
let currentVideoIndex = 0;

// ==========================================
// CARRUSEL DE VIDEOS
// ==========================================

function goToVideo(index) {
    const videos = document.querySelectorAll('.carousel-video');
    const indicators = document.querySelectorAll('.indicator');
    
    if (videos.length === 0) return;
    
    videos.forEach(video => video.classList.remove('active'));
    indicators.forEach(indicator => indicator.classList.remove('active'));
    
    videos[index].classList.add('active');
    indicators[index].classList.add('active');
    
    currentVideoIndex = index;
    updateVideoInfo(index);
}

function nextVideo() {
    const videos = document.querySelectorAll('.carousel-video');
    if (videos.length === 0) return;
    
    currentVideoIndex = (currentVideoIndex + 1) % videos.length;
    goToVideo(currentVideoIndex);
}

function prevVideo() {
    const videos = document.querySelectorAll('.carousel-video');
    if (videos.length === 0) return;
    
    currentVideoIndex = (currentVideoIndex - 1 + videos.length) % videos.length;
    goToVideo(currentVideoIndex);
}

function updateVideoInfo(index) {
    if (videosInfo[index]) {
        document.getElementById('videoTitle').textContent = videosInfo[index].title;
        document.getElementById('videoDescription').textContent = videosInfo[index].description;
    }
}

// ==========================================
// CONTADOR DE DÍAS JUNTOS
// ==========================================

function calculateDaysTogether() {
    try {
        // Fecha de inicio: 21 de septiembre de 2025
        const startDate = new Date(2025, 8, 21);
        const today = new Date();
        
        // Calcular diferencia en milisegundos
        const diffMs = today.getTime() - startDate.getTime();
        const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
        
        // Calcular meses y días
        const months = Math.floor(diffDays / 30.44);
        const days = Math.floor(diffDays % 30.44);
        
        // Buscar los elementos y actualizar
        const monthsElement = document.getElementById('monthsCount');
        const daysElement = document.getElementById('daysCount');
        
        if (monthsElement) {
            monthsElement.textContent = months;
        }
        
        if (daysElement) {
            daysElement.textContent = days;
        }
        
        console.log(`✅ Contador: ${months} meses, ${days} días (Total: ${diffDays} días)`);
        
        animateCounters();
        
    } catch (error) {
        console.error('Error al calcular días:', error);
    }
}

function animateCounters() {
    const counters = document.querySelectorAll('[id$="Count"]');
    counters.forEach(counter => {
        counter.style.animation = 'none';
        void counter.offsetWidth;
        counter.style.animation = 'pulse 1.5s ease-in-out';
    });
}

// ==========================================
// CONFETTI AUTOMÁTICO AL CARGAR
// ==========================================

function createConfetti() {
    const colors = ['#E91E63', '#FFD700', '#FF1493', '#FF69B4', '#C2185B', '#8B0C35'];
    const confettiCount = 80;
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * window.innerWidth + 'px';
        confetti.style.top = '-10px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.width = (Math.random() * 10 + 5) + 'px';
        confetti.style.height = (Math.random() * 10 + 5) + 'px';
        confetti.style.borderRadius = '50%';
        
        document.body.appendChild(confetti);
        
        const duration = Math.random() * 2 + 2;
        const leftDrift = (Math.random() - 0.5) * 250;
        
        let top = -10;
        let opacity = 1;
        const startTime = Date.now();
        
        const animate = () => {
            const elapsed = (Date.now() - startTime) / 1000;
            const progress = elapsed / duration;
            
            if (progress >= 1) {
                confetti.remove();
                return;
            }
            
            top = window.innerHeight * progress;
            opacity = 1 - progress;
            const leftPos = parseFloat(confetti.style.left) + (leftDrift * progress);
            
            confetti.style.top = top + 'px';
            confetti.style.left = leftPos + 'px';
            confetti.style.opacity = opacity;
            confetti.style.transform = `rotate(${progress * 360}deg)`;
            
            requestAnimationFrame(animate);
        };
        
        animate();
    }
}

// ==========================================
// CORAZONES FLOTANTES
// ==========================================

function createFloatingHearts() {
    const hearts = ['❤️', '💕', '💗', '💖', '💝'];
    
    setInterval(() => {
        const randomHeart = hearts[Math.floor(Math.random() * hearts.length)];
        const floatingHeart = document.createElement('div');
        floatingHeart.className = 'floating-heart';
        floatingHeart.textContent = randomHeart;
        
        const randomLeft = Math.random() * window.innerWidth;
        floatingHeart.style.left = randomLeft + 'px';
        floatingHeart.style.top = window.innerHeight + 'px';
        floatingHeart.style.animationDuration = (Math.random() * 2 + 3) + 's';
        
        document.body.appendChild(floatingHeart);
        
        setTimeout(() => floatingHeart.remove(), 5000);
    }, 800);
}

// ==========================================
// ANIMACIÓN CONTINUA DE GLOBOS Y CORAZONES
// ==========================================

function createContinuousAnimation() {
    setInterval(() => {
        const redBalloon = document.createElement('div');
        redBalloon.className = 'floating-balloon';
        redBalloon.textContent = '🎈';
        redBalloon.style.left = Math.random() * window.innerWidth + 'px';
        redBalloon.style.top = window.innerHeight + 'px';
        redBalloon.style.color = '#E91E63';
        
        const duration = Math.random() * 3 + 4;
        const tx = (Math.random() - 0.5) * 300;
        
        redBalloon.style.setProperty('--tx', tx + 'px');
        redBalloon.style.animation = `balloonFloat ${duration}s ease-out forwards`;
        document.body.appendChild(redBalloon);
        setTimeout(() => redBalloon.remove(), duration * 1000);

        setTimeout(() => {
            const pinkBalloon = document.createElement('div');
            pinkBalloon.className = 'floating-balloon';
            pinkBalloon.textContent = '🎈';
            pinkBalloon.style.left = Math.random() * window.innerWidth + 'px';
            pinkBalloon.style.top = window.innerHeight + 'px';
            pinkBalloon.style.color = '#FFB6C1';
            
            const duration2 = Math.random() * 3 + 4;
            const tx2 = (Math.random() - 0.5) * 300;
            
            pinkBalloon.style.setProperty('--tx', tx2 + 'px');
            pinkBalloon.style.animation = `balloonFloat ${duration2}s ease-out forwards`;
            document.body.appendChild(pinkBalloon);
            setTimeout(() => pinkBalloon.remove(), duration2 * 1000);
        }, 500);

        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'floating-heart-animation';
            heart.textContent = '💕';
            heart.style.left = Math.random() * window.innerWidth + 'px';
            heart.style.top = window.innerHeight + 'px';
            
            const duration3 = Math.random() * 3 + 4;
            const tx3 = (Math.random() - 0.5) * 300;
            
            heart.style.setProperty('--tx', tx3 + 'px');
            heart.style.animation = `heartFloat ${duration3}s ease-out forwards`;
            document.body.appendChild(heart);
            setTimeout(() => heart.remove(), duration3 * 1000);
        }, 1000);

        setTimeout(() => {
            const flowers = ['🌹', '🌷', '🌸', '🌺', '🌼'];
            const randomFlower = flowers[Math.floor(Math.random() * flowers.length)];
            
            const flower = document.createElement('div');
            flower.className = 'floating-flower-animation';
            flower.textContent = randomFlower;
            flower.style.left = Math.random() * window.innerWidth + 'px';
            flower.style.top = window.innerHeight + 'px';
            
            const duration4 = Math.random() * 3 + 4;
            const tx4 = (Math.random() - 0.5) * 300;
            
            flower.style.setProperty('--tx', tx4 + 'px');
            flower.style.animation = `flowerFloat ${duration4}s ease-out forwards`;
            document.body.appendChild(flower);
            setTimeout(() => flower.remove(), duration4 * 1000);
        }, 1500);

    }, 3000);
}

// ==========================================
// SISTEMA DE PREGUNTAS
// ==========================================

function startQuestion(element, index) {
    if (element.classList.contains('revealed')) {
        const img = element.querySelector('.photo-content img');
        if (img) {
            openModal(element);
        }
        return;
    }
    
    currentQuestionCard = element;
    currentQuestionIndex = index;
    
    if (!attempts[index]) {
        attempts[index] = 2; // 2 intentos
    }
    
    showQuestionModal(index);
}

function showQuestionModal(index) {
    const modal = document.getElementById('questionModal');
    const questionText = document.getElementById('questionText');
    const optionsContainer = document.getElementById('optionsContainer');
    const attemptsText = document.getElementById('attemptsText');
    
    if (!modal || !questionText || !optionsContainer || !attemptsText) {
        console.error('No se encontraron elementos del modal');
        return;
    }
    
    const q = questions[index];
    
    questionText.textContent = q.question;
    attemptsText.innerHTML = `Intentos restantes: <span style="color: #E91E63; font-weight: 700;">${attempts[index]}</span>`;
    
    optionsContainer.innerHTML = '';
    
    q.options.forEach((option, optionIndex) => {
        const button = document.createElement('button');
        button.className = 'option-button';
        button.textContent = option;
        
        // Estilo especial para la opción "Todas las anteriores"
        if (option.includes('TODAS LAS ANTERIORES')) {
            button.style.background = 'linear-gradient(135deg, #E91E63, #FF1493)';
            button.style.color = '#FFFFFF';
            button.style.borderColor = '#E91E63';
            button.style.fontWeight = '700';
            button.style.fontSize = '1.15rem';
            button.style.padding = '20px 25px';
        }
        
        button.onclick = () => checkAnswer(index, optionIndex);
        optionsContainer.appendChild(button);
    });
    
    modal.classList.add('show');
}

function checkAnswer(questionIndex, selectedOption) {
    const q = questions[questionIndex];
    const buttons = document.querySelectorAll('.option-button');
    
    buttons.forEach(btn => btn.disabled = true);
    
    if (selectedOption === q.correct) {
        // RESPUESTA CORRECTA
        buttons[selectedOption].classList.add('correct');
        
        // Confetti extra si es la pregunta 6
        if (questionIndex === 5) {
            setTimeout(() => {
                createConfetti();
                createConfetti();
            }, 200);
        }
        
        setTimeout(() => {
            createConfetti();
            revealCard(questionIndex);
            closeQuestionModal();
        }, 800);
    } else {
        // RESPUESTA INCORRECTA
        buttons[selectedOption].classList.add('incorrect');
        attempts[questionIndex]--;
        
        setTimeout(() => {
            if (attempts[questionIndex] > 0) {
                // Mostrar modal de pregunta nuevamente
                document.getElementById('questionModal').classList.remove('show');
                setTimeout(() => {
                    showQuestionModal(questionIndex);
                }, 500);
            } else {
                // Sin intentos restantes
                alert('❌ Lo siento, se acabaron los intentos. Intenta de nuevo en otro momento.');
                closeQuestionModal();
            }
        }, 800);
    }
}

function revealCard(index) {
    if (currentQuestionCard) {
        currentQuestionCard.classList.add('revealed');
        createPhotoEffect(currentQuestionCard);
    }
}

function closeQuestionModal(event) {
    if (event && event.target.id !== 'questionModal') {
        return;
    }
    
    const modal = document.getElementById('questionModal');
    if (modal) {
        modal.classList.remove('show');
    }
}

// ==========================================
// FUNCIONES DE FOTO
// ==========================================

function createPhotoEffect(element) {
    const rect = element.getBoundingClientRect();
    
    for (let i = 0; i < 8; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'fixed';
        particle.style.left = rect.left + rect.width / 2 + 'px';
        particle.style.top = rect.top + rect.height / 2 + 'px';
        particle.style.width = '10px';
        particle.style.height = '10px';
        particle.style.backgroundColor = '#E91E63';
        particle.style.borderRadius = '50%';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '1000';
        
        document.body.appendChild(particle);
        
        const angle = (i / 8) * Math.PI * 2;
        const velocity = 5;
        let vx = Math.cos(angle) * velocity;
        let vy = Math.sin(angle) * velocity;
        let opacity = 1;
        let x = rect.left + rect.width / 2;
        let y = rect.top + rect.height / 2;
        
        const animateParticle = () => {
            x += vx;
            y += vy;
            opacity -= 0.02;
            
            particle.style.left = x + 'px';
            particle.style.top = y + 'px';
            particle.style.opacity = opacity;
            
            if (opacity > 0) {
                requestAnimationFrame(animateParticle);
            } else {
                particle.remove();
            }
        };
        
        animateParticle();
    }
}

// ==========================================
// FUNCIONES DE SPOTIFY
// ==========================================

function openSpotifyTrack() {
    window.open(SPOTIFY_TRACK_URL, '_blank');
}

function initSpotifySection() {
    const spotifyImage = document.getElementById('spotifyImage');
    const spotifyTitle = document.getElementById('spotifyTitle');
    const spotifyArtist = document.getElementById('spotifyArtist');
    
    if (spotifyImage) spotifyImage.src = SPOTIFY_IMAGE_URL;
    if (spotifyTitle) spotifyTitle.textContent = '1:13 seg';
    if (spotifyArtist) spotifyArtist.textContent = 'Por algo coincidimos en este lugar';
}

// ==========================================
// FUNCIONES DE FLORES
// ==========================================

function selectFlower(element, flowerEmoji, flowerName) {
    document.querySelectorAll('.flower-item').forEach(item => {
        item.style.borderColor = 'transparent';
        item.style.borderWidth = '3px';
    });
    
    element.style.borderColor = '#E91E63';
    element.style.borderWidth = '3px';
    
    selectedFlower = flowerEmoji;
    selectedFlowerName = flowerName;
    
    const selectedFlowersDiv = document.getElementById('selectedFlowers');
    if (selectedFlowersDiv) {
        selectedFlowersDiv.innerHTML = `${flowerName} seleccionado: ${flowerEmoji.repeat(3)} ¡Listo para enviar!`;
    }
}

function sendFlowers() {
    if (!selectedFlower) {
        alert('Por favor, selecciona un ramo primero');
        return;
    }

    createConfetti();

    for (let i = 0; i < 15; i++) {
        setTimeout(() => {
            const flower = document.createElement('div');
            flower.className = 'floating-flower';
            flower.textContent = selectedFlower;
            flower.style.left = Math.random() * window.innerWidth + 'px';
            flower.style.top = window.innerHeight + 'px';
            document.body.appendChild(flower);
            
            setTimeout(() => flower.remove(), 3000);
        }, i * 80);
    }

    alert(`¡El ${selectedFlowerName} ${selectedFlower.repeat(3)} ha sido enviado con amor! 💕`);
    
    const selectedFlowersDiv = document.getElementById('selectedFlowers');
    if (selectedFlowersDiv) {
        selectedFlowersDiv.innerHTML = `${selectedFlowerName} enviado con éxito 💕`;
    }
}

// ==========================================
// FUNCIONES DE MODAL
// ==========================================

function openModal(element) {
    const modal = document.getElementById('photoModal');
    const modalImage = document.getElementById('modalImage');
    const img = element.querySelector('img');
    
    if (modal && modalImage && img) {
        modalImage.src = img.src;
        modal.style.display = 'block';
    }
}

function closeModal(event) {
    const modal = document.getElementById('photoModal');
    
    if (modal) {
        if (event === undefined || event.target === modal || event.target.classList.contains('close-modal')) {
            modal.style.display = 'none';
        }
    }
}

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        const modal = document.getElementById('photoModal');
        if (modal) {
            modal.style.display = 'none';
        }
    }
});

// ==========================================
// INICIALIZACIÓN
// ==========================================

function init() {
    calculateDaysTogether();
    
    setTimeout(() => {
        createConfetti();
    }, 500);
    
    createFloatingHearts();
    createContinuousAnimation();
    initSpotifySection();
    
    console.log('🎉 ');
    console.log('💕 ');
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}