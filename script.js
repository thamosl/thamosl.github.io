// Register GSAP ScrollTrigger if available
if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

// Daily Motivational Quotes (rotates once every 24 hours UTC)
const dailyQuotes = [
    "The only way to do great work is to love what you do. — Steve Jobs",
    "It always seems impossible until it's done. — Nelson Mandela",
    "Code is like humor. When you have to explain it, it’s bad. — Cory House",
    "First, solve the problem. Then, write the code. — John Johnson",
    "Simplicity is the soul of efficiency. — Austin Freeman",
    "Make it work, make it right, make it fast. — Kent Beck",
    "The best way to predict the future is to invent it. — Alan Kay",
    "Perfection is achieved not when there is nothing more to add, but rather when there is nothing more to take away. — A. Saint-Exupery",
    "If you can't explain it simply, you don't understand it well enough. — Albert Einstein",
    "Success is the sum of small efforts, repeated day-in and day-out. — Robert Collier",
    "Innovation distinguishes between a leader and a follower. — Steve Jobs",
    "The future depends on what you do today. — Mahatma Gandhi"
];

function setDailyQuote() {
    const quoteEl = document.getElementById('quoteText');
    if (!quoteEl) return;
    const daySinceEpoch = Math.floor(Date.now() / (1000 * 60 * 60 * 24));
    quoteEl.textContent = dailyQuotes[daySinceEpoch % dailyQuotes.length];
}
setDailyQuote();

// Navbar scroll blur
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (!navbar) return;
    navbar.classList.toggle('scrolled', window.scrollY > 40);
});

// Mobile Navigation Toggle
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navLinks = document.getElementById('navLinks');

if (mobileMenuToggle && navLinks) {
    mobileMenuToggle.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('open');
        mobileMenuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
            mobileMenuToggle.setAttribute('aria-expanded', 'false');
        });
    });
}

// Projects Filter & "Browse All Work (23)" Toggle
const projectFilterBar = document.getElementById('projectFilterBar');
const projectCards = Array.from(document.querySelectorAll('#projectsGrid .project-card'));
const toggleAllProjectsBtn = document.getElementById('toggleAllProjectsBtn');

let currentProjectFilter = 'all';
let showAllProjects = false;

function renderProjects() {
    let visibleCount = 0;
    projectCards.forEach(card => {
        const category = card.dataset.category;
        const matchesFilter = currentProjectFilter === 'all' || category === currentProjectFilter;
        const isExtra = card.classList.contains('extra-project');

        if (!matchesFilter) {
            card.classList.add('is-hidden');
        } else if (currentProjectFilter === 'all' && !showAllProjects && isExtra) {
            card.classList.add('is-hidden');
        } else {
            card.classList.remove('is-hidden');
            visibleCount++;
        }
    });

    if (toggleAllProjectsBtn) {
        if (currentProjectFilter !== 'all') {
            toggleAllProjectsBtn.style.display = 'none';
        } else {
            toggleAllProjectsBtn.style.display = 'inline-flex';
            toggleAllProjectsBtn.innerHTML = showAllProjects
                ? 'Show Featured Only (6) <i class="fas fa-chevron-up"></i>'
                : 'Browse All Work (23) <i class="fas fa-chevron-down"></i>';
        }
    }
    return visibleCount;
}

if (projectFilterBar) {
    projectFilterBar.addEventListener('click', (e) => {
        const btn = e.target.closest('.filter-btn');
        if (!btn) return;
        projectFilterBar.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentProjectFilter = btn.dataset.filter || 'all';
        renderProjects();
    });
}

if (toggleAllProjectsBtn) {
    toggleAllProjectsBtn.addEventListener('click', () => {
        showAllProjects = !showAllProjects;
        renderProjects();
    });
}

renderProjects();

// Certifications Filter
const certFilterBar = document.getElementById('certFilterBar');
const certCards = Array.from(document.querySelectorAll('#certGrid .cert-card'));

if (certFilterBar) {
    certFilterBar.addEventListener('click', (e) => {
        const btn = e.target.closest('.filter-btn');
        if (!btn) return;
        certFilterBar.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter || 'all';

        certCards.forEach(card => {
            const matches = filter === 'all' || card.dataset.category === filter;
            card.classList.toggle('is-hidden', !matches);
        });
    });
}

// Certificate Modal Logic
const certModal = document.getElementById('certModal');
const certModalClose = document.getElementById('certModalClose');
const certModalOverlay = document.getElementById('certModalOverlay');
const modalTitle = document.getElementById('modalCertTitle');
const modalOrg = document.getElementById('modalCertOrg');
const modalImg = document.getElementById('modalCertImage');
const modalPlaceholderIcon = document.getElementById('modalPlaceholderIcon');

window.openCertModal = function (title, org, imgSrc) {
    if (!certModal) return;
    modalTitle.textContent = title;
    modalOrg.textContent = org;

    if (imgSrc) {
        modalImg.src = 'Images/' + imgSrc;
        modalImg.style.display = 'block';
        if (modalPlaceholderIcon) modalPlaceholderIcon.style.display = 'none';
    } else {
        modalImg.style.display = 'none';
        if (modalPlaceholderIcon) modalPlaceholderIcon.style.display = 'block';
    }

    certModal.classList.add('active');
    document.body.style.overflow = 'hidden';
};

function closeCertModal() {
    if (!certModal) return;
    certModal.classList.remove('active');
    document.body.style.overflow = '';
}

if (certModalClose) certModalClose.addEventListener('click', closeCertModal);
if (certModalOverlay) certModalOverlay.addEventListener('click', closeCertModal);

// Resume Modal Logic
const resumeModal = document.getElementById('resumeModal');

window.openResumeModal = function () {
    if (!resumeModal) return;
    resumeModal.classList.add('active');
    document.body.style.overflow = 'hidden';
};

window.closeResumeModal = function () {
    if (!resumeModal) return;
    resumeModal.classList.remove('active');
    document.body.style.overflow = '';
};

// Close any open modal on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeCertModal();
        window.closeResumeModal();
    }
});

// One-Click Email Copy
const copyEmailBtn = document.getElementById('copyEmailBtn');
if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
        const email = 'thamotharan.ofi@gmail.com';
        try {
            await navigator.clipboard.writeText(email);
            copyEmailBtn.innerHTML = '<i class="fas fa-check"></i> <span>Copied!</span>';
            setTimeout(() => {
                copyEmailBtn.innerHTML = '<i class="far fa-copy"></i> <span>Copy</span>';
            }, 2000);
        } catch {
            window.location.href = 'mailto:' + email;
        }
    });
}

// Contact Form Submission (mailto handoff + confirmation feedback)
const contactForm = document.getElementById('contactForm');
const formFeedback = document.getElementById('formFeedback');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('senderName').value.trim();
        const email = document.getElementById('senderEmail').value.trim();
        const subject = document.getElementById('senderSubject').value.trim();
        const message = document.getElementById('senderMessage').value.trim();

        const mailtoBody = `Hi Thamotharan,\n\nFrom: ${name} (${email})\n\n${message}`;
        const mailtoUrl = `mailto:thamotharan.ofi@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(mailtoBody)}`;

        window.location.href = mailtoUrl;
        if (formFeedback) {
            formFeedback.textContent = 'Opening your email client to send the message.';
        }
        contactForm.reset();
    });
}

// Subtle GSAP Hero Entrance
if (typeof gsap !== 'undefined') {
    gsap.from('.hero-content > *', {
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'all'
    });
}
