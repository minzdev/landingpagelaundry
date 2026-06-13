// Getklin Laundry Express - Scripts

// ===========================
// Hamburger Menu Toggle (Req 1.3)
// ===========================
const hamburgerBtn = document.getElementById('hamburgerBtn');
const navMenu = document.getElementById('navMenu');

if (hamburgerBtn && navMenu) {
    hamburgerBtn.addEventListener('click', () => {
        const isOpen = navMenu.classList.toggle('is-open');
        hamburgerBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
}

// ===========================
// Close Mobile Menu on Nav Link Click (Req 1.2)
// ===========================
const navLinks = document.querySelectorAll('.navbar__link');

navLinks.forEach((link) => {
    link.addEventListener('click', () => {
        if (navMenu && navMenu.classList.contains('is-open')) {
            navMenu.classList.remove('is-open');
            if (hamburgerBtn) {
                hamburgerBtn.setAttribute('aria-expanded', 'false');
            }
        }
    });
});

// ===========================
// Scroll Animations (IntersectionObserver)
// ===========================
const animatedEls = document.querySelectorAll(
    '.services__card, .highlights__card, .testimonials__card, ' +
    '.pricing__card, .hero__container, .contact__info, .contact__map, ' +
    '.services__heading, .highlights__heading, .testimonials__header, ' +
    '.pricing__heading, .pricing__subheading, .contact__heading, ' +
    '.pricing__note, .pricing__cta'
);

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.12 });

animatedEls.forEach((el, i) => {
    // Stagger delay for grid cards
    const isCard = el.classList.contains('services__card') ||
        el.classList.contains('highlights__card') ||
        el.classList.contains('testimonials__card') ||
        el.classList.contains('pricing__card');
    if (isCard) {
        // Find index among siblings
        const siblings = el.parentElement ? el.parentElement.children : [];
        const idx = Array.from(siblings).indexOf(el);
        el.style.transitionDelay = `${idx * 80}ms`;
    }
    observer.observe(el);
});

// ===========================
// Promo Popup
// ===========================
const POPUP_DISMISSED_KEY = 'getklin_promo_dismissed';

function createPromoPopup() {
    const overlay = document.createElement('div');
    overlay.id = 'promoOverlay';
    overlay.className = 'promo-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-labelledby', 'promoTitle');

    overlay.innerHTML = `
        <div class="promo-popup">
            <button class="promo-popup__close" id="promoClose" aria-label="Tutup promo">✕</button>
            <div class="promo-popup__badge">🎉 Promo Spesial</div>
            <h2 class="promo-popup__title" id="promoTitle">Diskon 20% untuk Order Pertama!</h2>
            <p class="promo-popup__body">
                Coba layanan Getklin Laundry Express sekarang dan dapatkan
                <strong>diskon 20%</strong> untuk order pertama kamu.
                Berlaku untuk semua jenis layanan, min. 3 kg.
            </p>
            <div class="promo-popup__code">
                <span class="promo-popup__code-label">Kode Promo</span>
                <span class="promo-popup__code-value" id="promoCode">GETKLIN20</span>
                <button class="promo-popup__copy" id="promoCopy" aria-label="Salin kode promo">Salin</button>
            </div>
            <a href="https://wa.me/6282112997172?text=Halo%20Getklin%2C%20saya%20ingin%20pakai%20kode%20promo%20GETKLIN20%20untuk%20order%20pertama%20saya"
               target="_blank" rel="noopener noreferrer" class="promo-popup__cta">
               Klaim Sekarang via WhatsApp
            </a>
            <button class="promo-popup__dismiss" id="promoDismiss">Jangan tampilkan lagi</button>
        </div>
    `;

    document.body.appendChild(overlay);

    // Show with animation on next frame
    requestAnimationFrame(() => {
        requestAnimationFrame(() => overlay.classList.add('is-open'));
    });

    function closePopup() {
        overlay.classList.remove('is-open');
        overlay.addEventListener('transitionend', () => overlay.remove(), { once: true });
    }

    document.getElementById('promoClose').addEventListener('click', closePopup);

    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closePopup();
    });

    document.getElementById('promoDismiss').addEventListener('click', () => {
        sessionStorage.setItem(POPUP_DISMISSED_KEY, '1');
        closePopup();
    });

    document.getElementById('promoCopy').addEventListener('click', () => {
        const code = document.getElementById('promoCode').textContent;
        navigator.clipboard.writeText(code).then(() => {
            const btn = document.getElementById('promoCopy');
            if (btn) { btn.textContent = 'Tersalin!'; setTimeout(() => { btn.textContent = 'Salin'; }, 2000); }
        }).catch(() => { });
    });

    document.addEventListener('keydown', function onKey(e) {
        if (e.key === 'Escape') { closePopup(); document.removeEventListener('keydown', onKey); }
    });
}

// Show popup after 3s, skip if dismissed this session
if (!sessionStorage.getItem(POPUP_DISMISSED_KEY)) {
    setTimeout(createPromoPopup, 3000);
}
