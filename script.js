// Global variables
let isMusicPlaying = false;
let currentAudio = null;

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize the application
    initApp();
});

// Initialize Application
function initApp() {
    // Show loading screen
    showLoadingScreen();
    
    // Initialize music
    initMusic();
    
    // Initialize event listeners
    initEventListeners();
    
    // Initialize animations
    initAnimations();
    
    // Hide loading screen after 3 seconds
    setTimeout(() => {
        hideLoadingScreen();
    }, 3000);
}

// Loading Screen Functions
function showLoadingScreen() {
    const loadingScreen = document.getElementById('loading-screen');
    loadingScreen.style.display = 'flex';
}

function hideLoadingScreen() {
    const loadingScreen = document.getElementById('loading-screen');
    loadingScreen.style.opacity = '0';
    setTimeout(() => {
        loadingScreen.style.display = 'none';
    }, 500);
}

// Music Control Functions
function initMusic() {
    const audio = document.getElementById('bg-music');
    const musicBtn = document.getElementById('music-toggle');
    
    // Set initial volume
    audio.volume = 0.3;
    
    // Music toggle functionality
    musicBtn.addEventListener('click', function() {
        if (isMusicPlaying) {
            pauseMusic();
        } else {
            playMusic();
        }
    });
    
    // Auto-play music (with user interaction)
    document.addEventListener('click', function() {
        if (!isMusicPlaying) {
            playMusic();
        }
    }, { once: true });
}

function playMusic() {
    const audio = document.getElementById('bg-music');
    const musicBtn = document.getElementById('music-toggle');
    
    audio.play().then(() => {
        isMusicPlaying = true;
        musicBtn.innerHTML = '<i class="fas fa-volume-up"></i>';
        musicBtn.style.color = '#e91e63';
    }).catch(error => {
        console.log('Music autoplay prevented:', error);
    });
}

function pauseMusic() {
    const audio = document.getElementById('bg-music');
    const musicBtn = document.getElementById('music-toggle');
    
    audio.pause();
    isMusicPlaying = false;
    musicBtn.innerHTML = '<i class="fas fa-music"></i>';
    musicBtn.style.color = '#e91e63';
}

// Event Listeners
function initEventListeners() {
    // Gallery lightbox
    initGallery();
    
    // Surprise button
    initSurpriseButton();
    
    // Smooth scrolling
    initSmoothScrolling();
    
    // Scroll animations
    initScrollAnimations();
}

// Gallery Functions
function initGallery() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose = document.querySelector('.lightbox-close');
    
    // Open lightbox
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const img = this.querySelector('img');
            const caption = this.getAttribute('data-caption');
            
            lightboxImg.src = img.src;
            lightboxCaption.textContent = caption;
            lightbox.style.display = 'block';
            
            // Add fade-in effect
            setTimeout(() => {
                lightbox.style.opacity = '1';
            }, 10);
        });
    });
    
    // Close lightbox
    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
    
    // Close on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && lightbox.style.display === 'block') {
            closeLightbox();
        }
    });
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.style.opacity = '0';
    setTimeout(() => {
        lightbox.style.display = 'none';
    }, 300);
}

// Surprise Button Functions
function initSurpriseButton() {
    const surpriseBtn = document.getElementById('surprise-btn');
    const surpriseContent = document.getElementById('surprise-content');
    
    surpriseBtn.addEventListener('click', function() {
        // Show surprise content
        surpriseContent.classList.remove('hidden');
        setTimeout(() => {
            surpriseContent.classList.add('show');
        }, 100);
        
        // Create fireworks
        createFireworks();
        
        // Play special sound effect (if available)
        playSurpriseSound();
        
        // Add heart animations
        createHeartAnimations();
    });
}

function createFireworks() {
    const fireworksContainer = document.querySelector('.fireworks');
    const colors = ['#e91e63', '#c2185b', '#ff4081', '#f50057', '#ff1744'];
    
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const firework = document.createElement('div');
            firework.className = 'firework';
            firework.style.left = Math.random() * 100 + '%';
            firework.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            firework.style.animationDelay = Math.random() * 0.5 + 's';
            
            fireworksContainer.appendChild(firework);
            
            // Remove firework after animation
            setTimeout(() => {
                firework.remove();
            }, 1000);
        }, i * 100);
    }
}

function createHeartAnimations() {
    const hearts = ['❤️', '💖', '💕', '💗', '💓'];
    const surpriseSection = document.getElementById('surprise');
    
    for (let i = 0; i < 15; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
            heart.style.position = 'absolute';
            heart.style.left = Math.random() * 100 + '%';
            heart.style.top = '100%';
            heart.style.fontSize = '2em';
            heart.style.pointerEvents = 'none';
            heart.style.zIndex = '1000';
            heart.style.animation = 'floatUp 3s ease-out forwards';
            
            surpriseSection.appendChild(heart);
            
            // Remove heart after animation
            setTimeout(() => {
                heart.remove();
            }, 3000);
        }, i * 200);
    }
}

function playSurpriseSound() {
    // Create a simple beep sound using Web Audio API
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
        oscillator.frequency.setValueAtTime(1000, audioContext.currentTime + 0.1);
        oscillator.frequency.setValueAtTime(1200, audioContext.currentTime + 0.2);
        
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.3);
    } catch (error) {
        console.log('Audio not supported');
    }
}

// Smooth Scrolling
function initSmoothScrolling() {
    const scrollIndicator = document.querySelector('.scroll-indicator');
    
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', function() {
            const timelineSection = document.getElementById('timeline');
            timelineSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        });
    }
    
    // Smooth scroll for all internal links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Scroll Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe timeline items
    document.querySelectorAll('.timeline-item').forEach(item => {
        observer.observe(item);
    });
    
    // Observe gallery items
    document.querySelectorAll('.gallery-item').forEach(item => {
        observer.observe(item);
    });
}

// Animation Functions
function initAnimations() {
    // Add CSS animations for floating hearts
    const style = document.createElement('style');
    style.textContent = `
        @keyframes floatUp {
            0% {
                transform: translateY(0) scale(0);
                opacity: 1;
            }
            50% {
                opacity: 1;
            }
            100% {
                transform: translateY(-100vh) scale(1);
                opacity: 0;
            }
        }
        
        .timeline-item {
            opacity: 0;
            transform: translateY(50px);
            transition: all 0.8s ease-out;
        }
        
        .timeline-item.animate {
            opacity: 1;
            transform: translateY(0);
        }
        
        .gallery-item {
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.6s ease-out;
        }
        
        .gallery-item.animate {
            opacity: 1;
            transform: translateY(0);
        }
    `;
    document.head.appendChild(style);
}

// Utility Functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Parallax effect for landing section
function initParallax() {
    const landingSection = document.querySelector('.landing-section');
    
    window.addEventListener('scroll', debounce(function() {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        if (landingSection) {
            landingSection.style.transform = `translateY(${rate}px)`;
        }
    }, 10));
}

// Initialize parallax
initParallax();

// Add some interactive hover effects
document.addEventListener('DOMContentLoaded', function() {
    // Add hover effects to timeline items
    const timelineItems = document.querySelectorAll('.timeline-content');
    timelineItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Add hover effects to gallery items
    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.05)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});

// Add typing effect for the main title
function initTypingEffect() {
    const title = document.querySelector('.typing-effect');
    if (title) {
        const text = title.textContent;
        title.textContent = '';
        title.style.borderRight = '3px solid #e91e63';
        
        let i = 0;
        const typeWriter = () => {
            if (i < text.length) {
                title.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            } else {
                title.style.borderRight = 'none';
            }
        };
        
        setTimeout(typeWriter, 1000);
    }
}

// Initialize typing effect
setTimeout(initTypingEffect, 2000);

function addRemoveButton(galleryItem) {
    // If already has a remove button, skip
    if (galleryItem.querySelector('.gallery-remove')) return;
    const removeBtn = document.createElement('button');
    removeBtn.className = 'gallery-remove';
    removeBtn.title = 'Remove photo';
    removeBtn.innerHTML = '<i class="fas fa-trash"></i>';
    removeBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        galleryItem.remove();
    });
    galleryItem.insertBefore(removeBtn, galleryItem.firstChild);
}

// Add remove buttons to default gallery items on load
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.gallery-item').forEach(addRemoveButton);
});

// Add Photo Upload Functionality
document.addEventListener('DOMContentLoaded', function() {
    const addPhotoBtn = document.getElementById('add-photo-btn');
    const galleryUpload = document.getElementById('gallery-upload');
    const galleryGrid = document.getElementById('gallery-grid');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');

    if (addPhotoBtn && galleryUpload && galleryGrid) {
        addPhotoBtn.addEventListener('click', function() {
            galleryUpload.click();
        });

        galleryUpload.addEventListener('change', function(event) {
            const files = Array.from(event.target.files);
            files.forEach(file => {
                if (file.type.startsWith('image/')) {
                    const reader = new FileReader();
                    reader.onload = function(e) {
                        const galleryItem = document.createElement('div');
                        galleryItem.className = 'gallery-item';
                        galleryItem.setAttribute('data-caption', 'This moment captured my heart...');
                        galleryItem.innerHTML = `
                            <img src="${e.target.result}" alt="Uploaded photo">
                            <div class="gallery-overlay">
                                <i class="fas fa-heart"></i>
                            </div>
                        `;
                        addRemoveButton(galleryItem);
                        galleryGrid.appendChild(galleryItem);

                        // Add lightbox functionality to new item
                        galleryItem.addEventListener('click', function() {
                            lightboxImg.src = e.target.result;
                            lightboxCaption.textContent = galleryItem.getAttribute('data-caption');
                            lightbox.style.display = 'block';
                            setTimeout(() => {
                                lightbox.style.opacity = '1';
                            }, 10);
                        });
                    };
                    reader.readAsDataURL(file);
                }
            });
            // Reset input so same file can be uploaded again if needed
            galleryUpload.value = '';
        });
    }
});
  
// Chat Box Functionality
function initChatBox() {
    const chatInput = document.getElementById('chat-input');
    const sendButton = document.getElementById('send-message');
    const chatMessages = document.getElementById('chat-messages');
    const emojiBtn = document.getElementById('emoji-btn');
    const heartBtn = document.getElementById('heart-btn');
    const chatToggle = document.getElementById('chat-toggle');

    // Load saved messages from localStorage
    loadChatMessages();

    // Send message on button click
    sendButton.addEventListener('click', sendMessage);
    
    // Send message on Enter key
    chatInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });

    // Emoji button
    emojiBtn.addEventListener('click', function() {
        const emojis = ['❤️', '💕', '💖', '💗', '💓', '😊', '😍', '🥰', '😘', '🤗', '🌹', '✨', '💑', '👫', '💏'];
        const randomEmoji = emojis[Math.floor(Math.random() * emojis.length)];
        chatInput.value += randomEmoji;
        chatInput.focus();
    });

    // Heart button
    heartBtn.addEventListener('click', function() {
        sendHeartMessage();
    });

    // Chat toggle
    if (chatToggle) {
        chatToggle.addEventListener('click', function() {
            const chatContainer = document.querySelector('.chat-container');
            chatContainer.style.display = chatContainer.style.display === 'none' ? 'block' : 'none';
        });
    }

    function sendMessage() {
        const message = chatInput.value.trim();
        if (message) {
            addMessage(message, 'sent');
            chatInput.value = '';
            saveChatMessages();
            
            // Auto-reply after 2 seconds
            setTimeout(() => {
                const replies = [
                    "I love you too! ❤️",
                    "You're the best thing that ever happened to me! 💕",
                    "Thank you for being you! 😊",
                    "You make my heart smile! 💖",
                    "I'm so lucky to have you! 🥰",
                    "You're my everything! 💑",
                    "Forever yours! 💕",
                    "You're amazing! ✨"
                ];
                const randomReply = replies[Math.floor(Math.random() * replies.length)];
                addMessage(randomReply, 'received');
                saveChatMessages();
            }, 2000);
        }
    }

    function sendHeartMessage() {
        const heartMessages = ['❤️', '💕', '💖', '💗', '💓'];
        const randomHeart = heartMessages[Math.floor(Math.random() * heartMessages.length)];
        addMessage(randomHeart, 'sent');
        saveChatMessages();
        
        // Auto-heart reply
        setTimeout(() => {
            addMessage('💕', 'received');
            saveChatMessages();
        }, 1000);
    }

    function addMessage(text, type) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${type}`;
        
        const now = new Date();
        const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        
        messageDiv.innerHTML = `
            <div class="message-content">
                <p>${text}</p>
                <span class="message-time">${timeString}</span>
            </div>
        `;
        
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function saveChatMessages() {
        const messages = chatMessages.innerHTML;
        localStorage.setItem('anniversaryChat', messages);
    }

    function loadChatMessages() {
        const savedMessages = localStorage.getItem('anniversaryChat');
        if (savedMessages) {
            chatMessages.innerHTML = savedMessages;
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }
    }
}

// Initialize chat box when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initChatBox();
});
  