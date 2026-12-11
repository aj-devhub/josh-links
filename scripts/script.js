// Select the button and the root HTML element
const themeToggleBtn = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;

// 1. Check for saved theme in Local Storage on page load
const savedTheme = localStorage.getItem('theme');

if (savedTheme === 'dark') {
    htmlElement.setAttribute('data-theme', 'dark');
    themeToggleBtn.textContent = '☀️';
} else {
    htmlElement.removeAttribute('data-theme');
    themeToggleBtn.textContent = '🌙';
}

// 2. Add click event listener to the toggle button
themeToggleBtn.addEventListener('click', () => {
    const currentTheme = htmlElement.getAttribute('data-theme');

    if (currentTheme === 'dark') {
        htmlElement.removeAttribute('data-theme');
        themeToggleBtn.textContent = '🌙';
        localStorage.setItem('theme', 'light');
    } else {
        htmlElement.setAttribute('data-theme', 'dark');
        themeToggleBtn.textContent = '☀️';
        localStorage.setItem('theme', 'dark');
    }
});

// 3. Random gaming background image (light mode only)
const gamingBackgrounds = [
    "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1600&q=80",
    "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1600&q=80",
    "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1600&q=80",
    "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?auto=format&fit=crop&w=1600&q=80",
    "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=1600&q=80",
    "https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=1600&q=80",
    "https://images.unsplash.com/photo-1560253023-3ec5d502959f?auto=format&fit=crop&w=1600&q=80",
    "https://images.unsplash.com/photo-1580327344181-c1163234e5a0?auto=format&fit=crop&w=1600&q=80"
];

const bgLayer = document.getElementById('bg-layer');

if (bgLayer) {
    const randomImg = gamingBackgrounds[Math.floor(Math.random() * gamingBackgrounds.length)];
    bgLayer.style.backgroundImage = `url("${randomImg}")`;
}

// 4. Copy OPay account number
const copyBtn = document.getElementById('copy-opay-btn');
const copyToast = document.getElementById('copy-toast');
const opayArrow = document.getElementById('opay-arrow');

const OPAY_NUMBER = '7071514178';
const OPAY_NAME = 'Joshua Oluwatimileyin';

if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
        const textToCopy = `${OPAY_NUMBER} (${OPAY_NAME})`;

        try {
            // Modern clipboard API
            if (navigator.clipboard && window.isSecureContext) {
                await navigator.clipboard.writeText(textToCopy);
            } else {
                // Fallback for older browsers / non-HTTPS
                const ta = document.createElement('textarea');
                ta.value = textToCopy;
                ta.style.position = 'fixed';
                ta.style.opacity = '0';
                document.body.appendChild(ta);
                ta.select();
                document.execCommand('copy');
                document.body.removeChild(ta);
            }

            // Show toast + change arrow briefly
            if (copyToast) {
                copyToast.classList.add('show');
                setTimeout(() => copyToast.classList.remove('show'), 2200);
            }
            if (opayArrow) {
                opayArrow.textContent = '✅';
                setTimeout(() => { opayArrow.textContent = '›'; }, 2200);
            }

            // Try to open OPay app (best-effort on mobile)
            setTimeout(() => {
                window.location.href = 'opay://';
            }, 400);
        } catch (err) {
            console.error('Copy failed:', err);
            alert('Could not copy automatically. Your OPay number is: ' + OPAY_NUMBER);
        }
    });
}
