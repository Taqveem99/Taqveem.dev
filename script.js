/**
 * CUSTOM COLOR-TRAILING CURSOR
 */
const cursorDot = document.querySelector("[data-cursor-dot]");
const cursorOutline = document.querySelector("[data-cursor-outline]");
const trails = [
    document.querySelector(".trail-1"),
    document.querySelector(".trail-2"),
    document.querySelector(".trail-3")
];

// Position tracking
let pos = { x: 0, y: 0 };
let outlinePos = { x: 0, y: 0 };

// Animation frame request ID holder
let animFrameId;

// Update dot immediately and store target for outline
window.addEventListener("mousemove", (e) => {
    pos.x = e.clientX;
    pos.y = e.clientY;
    
    // The small dot follows exactly immediately
    cursorDot.style.left = `${pos.x}px`;
    cursorDot.style.top = `${pos.y}px`;
    
    // Add nice hover effects when over links or buttons
    const target = e.target;
    if (target.tagName.toLowerCase() === 'a' || 
        target.tagName.toLowerCase() === 'button' || 
        target.closest('a') !== null || 
        target.closest('.portfolio-box') !== null) {
        cursorOutline.style.transform = `translate(-50%, -50%) scale(1.5)`;
        cursorOutline.style.backgroundColor = `rgba(0, 255, 204, 0.1)`;
        cursorOutline.style.borderColor = `transparent`;
        cursorDot.style.backgroundColor = `var(--accent-color)`;
    } else {
        cursorOutline.style.transform = `translate(-50%, -50%) scale(1)`;
        cursorOutline.style.backgroundColor = `transparent`;
        cursorOutline.style.borderColor = `var(--text-color)`;
        cursorDot.style.backgroundColor = `var(--text-color)`;
    }
});

// Smooth animate the outline and trails
function animateCursor() {
    // Lerp (Linear Interpolation) for outline
    outlinePos.x += (pos.x - outlinePos.x) * 0.15;
    outlinePos.y += (pos.y - outlinePos.y) * 0.15;
    
    cursorOutline.style.left = `${outlinePos.x}px`;
    cursorOutline.style.top = `${outlinePos.y}px`;

    // Lerp for trails with different delays
    trails.forEach((trail, index) => {
        // We use custom properties attached to DOM elements to keep their individual states without complex arrays
        if (!trail.pos) trail.pos = { x: outlinePos.x, y: outlinePos.y };
        
        // Speed differs based on index (index 0 is fastest, index 2 is slowest)
        const speed = 0.1 - (index * 0.02);
        
        trail.pos.x += (pos.x - trail.pos.x) * speed;
        trail.pos.y += (pos.y - trail.pos.y) * speed;
        
        trail.style.left = `${trail.pos.x}px`;
        trail.style.top = `${trail.pos.y}px`;
    });

    animFrameId = requestAnimationFrame(animateCursor);
}
// Start animation loop
animateCursor();


/**
 * SCROLL ANIMATIONS (Intersection Observer)
 */
const animatedElements = document.querySelectorAll('[data-animation]');

const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // Stop observing if we only want it to animate once
            // observer.unobserve(entry.target);
        }
    });
}, observerOptions);

animatedElements.forEach(el => {
    observer.observe(el);
});


/**
 * ACTIVE NAV LINK HIGHLIGHT & NAVBAR STICKY
 */
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('header nav a');
const header = document.querySelector('header');

window.onscroll = () => {
    // Nav highlight
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');
        
        if(top >= offset && top < offset + height) {
            navLinks.forEach(links => {
                links.classList.remove('active');
                document.querySelector('header nav a[href*=' + id + ']').classList.add('active');
            });
        };
    });

    // Sticky navbar
    header.classList.toggle('sticky', window.scrollY > 50);
};

// Handle form submission with EmailJS
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.innerText;
        submitBtn.innerText = 'Sending...';

        // Replace 'YOUR_SERVICE_ID' and 'YOUR_TEMPLATE_ID' with actual IDs from EmailJS
        emailjs.sendForm('service_gve8xgk', 'template_zcqzb3f', this)
            .then(() => {
                alert("Message sent successfully!");
                this.reset();
            })
            .catch((error) => {
                console.error("EmailJS Error:", error);
                alert("Failed to send message. Please try again later.");
            })
            .finally(() => {
                submitBtn.innerText = originalBtnText;
            });
    });
}
