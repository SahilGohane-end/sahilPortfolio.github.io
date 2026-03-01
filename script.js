// ============================
// NAVIGATION MENU TOGGLE
// ============================
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const navItems = document.querySelectorAll('.nav-links li');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('active');
});

navItems.forEach(item => {
    item.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
        navLinks.classList.remove('active');
        hamburger.classList.remove('active');
    }
});

// ============================
// SMOOTH SCROLLING
// ============================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({ top: target.offsetTop - 70, behavior: 'smooth' });
        }
    });
});

// ============================
// NAVBAR — ALWAYS BLACK
// ============================
const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    // Keep navbar always black regardless of scroll position
    navbar.style.background = '#000000';
    navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.8)';

    // Hide/show navbar on scroll direction
    if (currentScroll > lastScroll && currentScroll > 500) {
        navbar.style.transform = 'translateY(-100%)';
    } else {
        navbar.style.transform = 'translateY(0)';
    }

    lastScroll = currentScroll;
});

// ============================
// INTERSECTION OBSERVER ANIMATIONS
// ============================
const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -100px 0px'
};

const titleObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
    });
}, observerOptions);

document.querySelectorAll('.section-title').forEach(title => titleObserver.observe(title));

const aboutObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => entry.target.classList.add('visible'), index * 200);
        }
    });
}, observerOptions);

document.querySelectorAll('.about-text p').forEach(p => aboutObserver.observe(p));

const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('visible');
                const progress = entry.target.querySelector('.skill-progress');
                if (progress) {
                    const progressValue = progress.getAttribute('data-progress');
                    progress.style.setProperty('--progress-width', progressValue + '%');
                    progress.style.width = progressValue + '%';
                }
            }, index * 150);
        }
    });
}, observerOptions);

document.querySelectorAll('.skill-card').forEach(card => skillObserver.observe(card));

const projectObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => entry.target.classList.add('visible'), index * 200);
        }
    });
}, observerOptions);

document.querySelectorAll('.project-card').forEach(card => projectObserver.observe(card));

// ============================
// FORM SUBMISSION
// ============================
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = contactForm.querySelector('input[type="text"]').value;
        const email = contactForm.querySelector('input[type="email"]').value;
        const message = contactForm.querySelector('textarea').value;
        if (name && email && message) {
            alert(`Thank you, ${name}! Your message has been sent successfully.`);
            contactForm.reset();
        } else {
            alert('Please fill in all fields.');
        }
    });
}

// ============================
// ROTATING TYPING ANIMATION (hero-description)
// ============================
const sentences = [
    "I play with data and data play with me 🎲",
    "Transforming raw data into meaningful insights 📊",
    "Building sleek, responsive user interfaces 🎨",
    "Crafting ML models that learn and predict 🤖",
    "Turning ideas into interactive web experiences 🚀",
    "Exploring the intersection of AI and design ✨",
    "Passionate about data science & the web 🌐"
];

const descEl = document.querySelector('.hero-description');

if (descEl) {
    // Clear the existing text and build the rotating structure
    descEl.innerHTML = '';

    const wrapper = document.createElement('span');
    wrapper.className = 'rotating-text';

    // Create a visible static span (holds current text in flow)
    const staticSpan = document.createElement('span');
    staticSpan.className = 'active';
    staticSpan.style.position = 'relative';
    staticSpan.style.display = 'inline-block';
    wrapper.appendChild(staticSpan);

    // Cursor
    const cursor = document.createElement('span');
    cursor.className = 'typing-cursor';

    descEl.appendChild(wrapper);
    descEl.appendChild(cursor);
    descEl.style.opacity = '1';
    descEl.style.minHeight = '1.8em';

    let sentenceIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 55;
    let pauseAfterType = 2000;
    let pauseAfterDelete = 400;

    function type() {
        const currentSentence = sentences[sentenceIndex];

        if (!isDeleting) {
            // Typing forward
            charIndex++;
            staticSpan.textContent = currentSentence.substring(0, charIndex);

            if (charIndex === currentSentence.length) {
                // Done typing — pause then start deleting
                setTimeout(() => {
                    isDeleting = true;
                    type();
                }, pauseAfterType);
                return;
            }
            setTimeout(type, typingSpeed);
        } else {
            // Deleting
            charIndex--;
            staticSpan.textContent = currentSentence.substring(0, charIndex);

            if (charIndex === 0) {
                // Done deleting — move to next sentence
                isDeleting = false;
                sentenceIndex = (sentenceIndex + 1) % sentences.length;
                setTimeout(type, pauseAfterDelete);
                return;
            }
            setTimeout(type, typingSpeed / 2);
        }
    }

    // Kick off after a short delay so the page has loaded
    setTimeout(type, 1800);
}

// ============================
// PARALLAX EFFECT
// ============================
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    document.querySelectorAll('.floating-shapes .shape').forEach((element, index) => {
        const speed = (index + 1) * 0.1;
        element.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// ============================
// CURSOR TRAIL EFFECT
// ============================
document.addEventListener('mousemove', (e) => {
    const trail = document.createElement('div');
    trail.className = 'cursor-trail';
    trail.style.left = e.pageX + 'px';
    trail.style.top = e.pageY + 'px';
    document.body.appendChild(trail);
    setTimeout(() => trail.remove(), 1000);
});

const style = document.createElement('style');
style.textContent = `
    .cursor-trail {
        position: absolute;
        width: 5px;
        height: 5px;
        background: rgba(229, 9, 20, 0.5);
        border-radius: 50%;
        pointer-events: none;
        animation: fadeOut 1s forwards;
        z-index: 9999;
    }
    @keyframes fadeOut {
        to { opacity: 0; transform: scale(2); }
    }
`;
document.head.appendChild(style);

// ============================
// BUTTON RIPPLE EFFECT
// ============================
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        this.appendChild(ripple);
        setTimeout(() => ripple.remove(), 600);
    });
});

// ============================
// RESPONSIVE IMAGE HANDLING
// ============================
function handleResponsiveImages() {
    const imageContainer = document.querySelector('.image-container');
    if (imageContainer && window.innerWidth < 768) {
        imageContainer.style.width = '250px';
        imageContainer.style.height = '250px';
    } else if (imageContainer && window.innerWidth < 480) {
        imageContainer.style.width = '220px';
        imageContainer.style.height = '220px';
    }
}

handleResponsiveImages();
window.addEventListener('resize', handleResponsiveImages);

// ============================
// LOADING
// ============================
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    const loader = document.querySelector('.loader');
    if (loader) {
        loader.style.opacity = '0';
        setTimeout(() => loader.style.display = 'none', 500);
    }
});

console.log('🎨 Portfolio loaded successfully!');

// Resume Buttons Observer
const resumeButtonsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
    });
}, observerOptions);

const resumeButtons = document.querySelector('.resume-buttons');
if (resumeButtons) resumeButtonsObserver.observe(resumeButtons);

// ============================
// MOBILE ENHANCEMENTS
// ============================
document.addEventListener('touchstart', function() {}, {passive: true});

function setVH() {
    let vh = window.innerHeight * 0.01;
    document.documentElement.style.setProperty('--vh', `${vh}px`);
}
setVH();
window.addEventListener('resize', setVH);
window.addEventListener('orientationchange', setVH);

hamburger.addEventListener('click', () => {
    document.body.style.overflow = navLinks.classList.contains('active') ? '' : 'hidden';
});

navItems.forEach(item => {
    item.addEventListener('click', () => { document.body.style.overflow = ''; });
});

function isTouchDevice() {
    return (('ontouchstart' in window) || (navigator.maxTouchPoints > 0) || (navigator.msMaxTouchPoints > 0));
}

if (isTouchDevice()) {
    document.body.classList.add('touch-device');
    document.querySelectorAll('.skill-card, .project-card').forEach(card => {
        card.addEventListener('touchstart', function() { this.style.transform = 'translateY(-5px)'; });
        card.addEventListener('touchend', function() {
            setTimeout(() => { this.style.transform = ''; }, 200);
        });
    });
}

let previousOrientation = window.orientation;
window.addEventListener('orientationchange', function() {
    const currentOrientation = window.orientation;
    if (previousOrientation !== currentOrientation) {
        navLinks.classList.remove('active');
        hamburger.classList.remove('active');
        document.body.style.overflow = '';
        handleResponsiveImages();
        previousOrientation = currentOrientation;
    }
});

let lastScrollY = window.scrollY;
let ticking = false;
window.addEventListener('scroll', function() {
    lastScrollY = window.scrollY;
    if (!ticking) {
        window.requestAnimationFrame(function() {
            if (window.innerWidth <= 768) setVH();
            ticking = false;
        });
        ticking = true;
    }
});

let lastTouchEnd = 0;
document.addEventListener('touchend', function(event) {
    const now = Date.now();
    if (now - lastTouchEnd <= 300) event.preventDefault();
    lastTouchEnd = now;
}, false);

if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            }
        });
    });
    document.querySelectorAll('img[data-src]').forEach(img => imageObserver.observe(img));
}

if (window.innerWidth <= 768) {
    document.querySelectorAll('.shape').forEach(shape => { shape.style.animationDuration = '25s'; });
}

function updateViewport() {
    let viewport = document.querySelector('meta[name=viewport]');
    if (window.innerWidth < 768) {
        viewport.setAttribute('content', 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no');
    } else {
        viewport.setAttribute('content', 'width=device-width, initial-scale=1.0');
    }
}
updateViewport();
window.addEventListener('resize', updateViewport);

console.log('📱 Mobile optimizations loaded!');

// ============================
// GALLERY INTERACTION
// ============================
const galleryItems = document.querySelectorAll('.gallery-item');
const thumbnails = document.querySelectorAll('.thumbnail');

thumbnails.forEach(thumbnail => {
    thumbnail.addEventListener('click', () => {
        const index = thumbnail.getAttribute('data-index');
        galleryItems.forEach(item => item.classList.remove('active'));
        thumbnails.forEach(thumb => thumb.classList.remove('active'));
        galleryItems[index].classList.add('active');
        thumbnail.classList.add('active');
    });
});

let currentGalleryIndex = 0;
setInterval(() => {
    currentGalleryIndex = (currentGalleryIndex + 1) % galleryItems.length;
    galleryItems.forEach((item, i) => item.classList.toggle('active', i === currentGalleryIndex));
    thumbnails.forEach((thumb, i) => thumb.classList.toggle('active', i === currentGalleryIndex));
}, 5000);






// ============================
// HOME PROFILE IMAGE CHANGER
// ============================
// Add this script to your index.html AFTER script.js:
// <script src="profile_upload.js"></script>
//
// Also add this HTML somewhere visible (e.g. below your hero buttons):
//
// <div id="profile-upload-panel" style="margin-top:1rem;">
//   <input type="file" id="profile-file-input" accept="image/*" style="display:none">
//   <button class="btn btn-secondary" onclick="document.getElementById('profile-file-input').click()">
//     📷 Change Profile Photo
//   </button>
//   <span id="upload-status" style="margin-left:1rem; font-size:0.9rem;"></span>
// </div>

const PROFILE_API = 'http://localhost:5000'; // ← Change to your server URL in production

// On page load: try to load profile image from backend
document.addEventListener('DOMContentLoaded', () => {
    loadProfileImage();

    const input = document.getElementById('profile-file-input');
    if (input) {
        input.addEventListener('change', handleProfileUpload);
    }
});


/**
 * Try to load the profile image from the backend.
 * If available, replaces the <img class="profile-image"> src.
 */
async function loadProfileImage() {
    try {
        const res = await fetch(`${PROFILE_API}/`);
        const data = await res.json();

        if (data.profile_image_set && data.profile_url) {
            const img = document.querySelector('.profile-image');
            if (img) {
                // Add cache-busting so browser doesn't show the old image
                img.src = `${PROFILE_API}${data.profile_url}?t=${Date.now()}`;
            }
        }
    } catch (err) {
        // Backend not running — silently use the static sahil.webp
        console.log('Profile backend not reachable, using local image.');
    }
}


/**
 * Handle file input change: upload the selected image.
 */
async function handleProfileUpload(e) {
    const file = e.target.files[0];
    if (!file) return;

    const status = document.getElementById('upload-status');
    if (status) status.textContent = '⏳ Uploading...';

    // Preview locally before upload finishes
    const reader = new FileReader();
    reader.onload = (ev) => {
        const img = document.querySelector('.profile-image');
        if (img) img.src = ev.target.result;
    };
    reader.readAsDataURL(file);

    // Upload to backend
    const formData = new FormData();
    formData.append('file', file);

    try {
        const res = await fetch(`${PROFILE_API}/upload-profile`, {
            method: 'POST',
            body: formData
        });
        const data = await res.json();

        if (!res.ok) throw new Error(data.error);

        // Set final server URL with cache-busting
        const img = document.querySelector('.profile-image');
        if (img) img.src = `${PROFILE_API}${data.url}?t=${Date.now()}`;

        if (status) {
            status.textContent = '✅ Photo updated!';
            setTimeout(() => status.textContent = '', 3000);
        }
    } catch (err) {
        if (status) status.textContent = `❌ ${err.message}`;
    }

    // Reset input so same file can be re-selected
    e.target.value = '';
}