// Initialize Telegram Web App
let tg = window.Telegram.WebApp;

// Touch/swipe handling for card flip
let startX = 0;
let startY = 0;
let isFlipped = false;

const cardContainer = document.querySelector('.card-container');

// Touch events
cardContainer.addEventListener('touchstart', handleTouchStart, { passive: true });
cardContainer.addEventListener('touchmove', handleTouchMove, { passive: true });
cardContainer.addEventListener('touchend', handleTouchEnd, { passive: true });

// Mouse events for desktop
cardContainer.addEventListener('mousedown', handleMouseStart);
cardContainer.addEventListener('mousemove', handleMouseMove);
cardContainer.addEventListener('mouseup', handleMouseEnd);
cardContainer.addEventListener('mouseleave', handleMouseEnd);

let isDragging = false;

function handleTouchStart(e) {
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
}

function handleTouchMove(e) {
    if (!startX || !startY) return;

    const currentX = e.touches[0].clientX;
    const currentY = e.touches[0].clientY;

    const diffX = startX - currentX;
    const diffY = startY - currentY;

    // Check if horizontal swipe (more horizontal than vertical)
    if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 50) {
        e.preventDefault(); // Prevent scrolling only for valid swipes
    }
}

function handleTouchEnd(e) {
    if (!startX || !startY) return;

    const endX = e.changedTouches[0].clientX;
    const endY = e.changedTouches[0].clientY;

    const diffX = startX - endX;
    const diffY = startY - endY;

    // Check if it's a horizontal swipe (more horizontal than vertical)
    if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 50) {
        if (diffX > 0) {
            // Swiped left - show back
            flipCard(true);
        } else {
            // Swiped right - show front
            flipCard(false);
        }
    }

    startX = 0;
    startY = 0;
}

function handleMouseStart(e) {
    startX = e.clientX;
    startY = e.clientY;
    isDragging = true;
}

function handleMouseMove(e) {
    if (!isDragging) return;

    const currentX = e.clientX;
    const diffX = startX - currentX;

    // Visual feedback during drag
    if (Math.abs(diffX) > 20) {
        cardContainer.style.cursor = diffX > 0 ? 'w-resize' : 'e-resize';
    }
}

function handleMouseEnd(e) {
    if (!isDragging) return;

    const endX = e.clientX;
    const diffX = startX - endX;

    // Check if it's a significant horizontal movement
    if (Math.abs(diffX) > 50) {
        if (diffX > 0) {
            // Dragged left - show back
            flipCard(true);
        } else {
            // Dragged right - show front
            flipCard(false);
        }
    }

    isDragging = false;
    cardContainer.style.cursor = 'pointer';
    startX = 0;
    startY = 0;
}

function flipCard(toBack) {
    if (toBack && !isFlipped) {
        cardContainer.classList.add('flipped');
        isFlipped = true;
    } else if (!toBack && isFlipped) {
        cardContainer.classList.remove('flipped');
        isFlipped = false;
    }

    // Haptic feedback
    if (tg.HapticFeedback) {
        tg.HapticFeedback.impactOccurred('light');
    }
}

// Expand to full height
tg.expand();

// Configure Main Button
tg.MainButton.text = "Close Card";
tg.MainButton.show();
tg.MainButton.onClick(function() {
    tg.close();
});

// Apply Telegram theme colors if available
if (tg.themeParams.bg_color) {
    document.documentElement.style.setProperty('--tg-theme-bg-color', tg.themeParams.bg_color);
    document.body.style.background = tg.themeParams.bg_color;
}
if (tg.themeParams.text_color) {
    document.documentElement.style.setProperty('--tg-theme-text-color', tg.themeParams.text_color);
}
if (tg.themeParams.button_color) {
    document.documentElement.style.setProperty('--primary', tg.themeParams.button_color);
}

// Remove default background for Telegram
if (tg.initData) {
    document.body.style.background = 'transparent';
    document.body.classList.add('tg-viewport');
}

// Share card function
function shareCard() {
    const cardData = {
        name: "MacDac",
        description: "MacDac - Twój ulubiony sklep Online. Jakość, Szybkość i Dyskrecja. Zamów i przekonaj się sam!",
        contact: "https://tiny.pl/p1qjrw_j",
        grupa: "https://tiny.pl/p1qjrw_j",
        lc: "https://bit.ly/4eDnGDK"
    };

    const shareText = `🛍️ ${cardData.name}\n` +
                     `📝 ${cardData.description}\n\n` +
                     `📞 Kontakt: ${cardData.contact}\n` +
                     `👥 Grupa: ${cardData.grupa}\n` +
                     `💼 LC: ${cardData.lc}`;

    if (navigator.share) {
        navigator.share({
            title: `MacDac - Sklep Online`,
            text: shareText,
            url: window.location.href
        }).then(() => {
            showNotification('Karta udostępniona pomyślnie!', 'success');
        }).catch((error) => {
            console.log('Share cancelled:', error);
        });
    } else {
        // Fallback - copy to clipboard
        navigator.clipboard.writeText(shareText).then(() => {
            showNotification('Dane skopowane do schowka!', 'success');
        }).catch(err => {
            console.error('Failed to copy:', err);
            showNotification('Błąd kopiowania danych', 'error');
        });
    }

    // Haptic feedback
    if (tg.HapticFeedback) {
        tg.HapticFeedback.impactOccurred('light');
    }
}

// Save contact function
function saveContact() {
    // Create vCard format
    const vcard = `BEGIN:VCARD
VERSION:3.0
FN:MacDac
ORG:MacDac - Sklep Online
NOTE:MacDac - Twój ulubiony sklep Online. Jakość, Szybkość i Dyskrecja. Zamów i przekonaj się sam!
URL:https://tiny.pl/p1qjrw_j
URL:https://bit.ly/4eDnGDK
END:VCARD`;

    // Create blob and download
    const blob = new Blob([vcard], { type: 'text/vcard' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = 'macdac_sklep.vcf';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    showNotification('Kontakt zapisany!', 'success');

    // Haptic feedback
    if (tg.HapticFeedback) {
        tg.HapticFeedback.notificationOccurred('success');
    }
}

// Show notification function
function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;

    document.body.appendChild(notification);

    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideUp 0.3s ease-out';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add interactive animations on load
document.addEventListener('DOMContentLoaded', () => {
    // Animate card elements on load
    const card = document.querySelector('.card');
    const items = document.querySelectorAll('.item');

    // Add staggered animation to items
    items.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = 'all 0.5s ease-out';

        setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
        }, 500 + (index * 100));
    });

    // Add hover effect to avatar
    const avatar = document.querySelector('.card-avatar');
    if (avatar) {
        avatar.addEventListener('click', () => {
            avatar.style.animation = 'pulse 0.6s ease-out';
            setTimeout(() => {
                avatar.style.animation = '';
            }, 600);
        });
    }
});

// Add pulse animation keyframes
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0% {
            transform: scale(1);
        }
        50% {
            transform: scale(1.05);
        }
        100% {
            transform: scale(1);
        }
    }
`;
document.head.appendChild(style);

// Handle back button in Telegram
tg.BackButton.show();
tg.BackButton.onClick(function() {
    tg.close();
});

// Send data to bot when needed
function sendDataToBot() {
    const data = {
        action: 'view_card',
        timestamp: Date.now()
    };
    tg.sendData(JSON.stringify(data));
}

// Ready notification to Telegram
tg.ready();