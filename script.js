// Navigation logic for Single Page Application
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('.section');
const loader = document.getElementById('loader');
const mainContent = document.querySelector('.main-content');
const navbar = document.querySelector('.navbar');
const menuBtn = document.querySelector('.menu-btn');

function showSection(targetId) {
    // Show loading overlay
    loader.style.display = 'flex';
    
    setTimeout(() => {
        // Reset scroll position of main content container
        mainContent.scrollTop = 0;

        // Hide all sections and remove active classes
        sections.forEach(section => {
            section.classList.remove('active');
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
        });

        // Show target section and add active class to nav
        const targetSection = document.getElementById(targetId);
        if (targetSection) {
            targetSection.classList.add('active');
        }

        // Add active to nav links that match
        navLinks.forEach(link => {
            if (link.getAttribute('data-target') === targetId) {
                link.classList.add('active');
            }
        });

        // Hide loader
        loader.style.display = 'none';

        // Close mobile menu if open
        if (navbar.classList.contains('active')) {
            navbar.classList.remove('active');
            menuBtn.innerHTML = '<i class="fas fa-bars"></i>';
        }

    }, 300); // 300ms loading effect
}

// Event Listeners for Navigation
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const target = link.getAttribute('data-target');
        showSection(target);
    });
});

// Mobile menu toggle
menuBtn.addEventListener('click', () => {
    navbar.classList.toggle('active');
    if (navbar.classList.contains('active')) {
        menuBtn.innerHTML = '<i class="fas fa-times"></i>';
    } else {
        menuBtn.innerHTML = '<i class="fas fa-bars"></i>';
    }
});

// Particles JS setup
particlesJS('particles-js', {
    "particles": {
        "number": {
            "value": 50,
            "density": {
                "enable": true,
                "value_area": 800
            }
        },
        "color": {
            "value": ["#00f0ff", "#b026ff"]
        },
        "shape": {
            "type": "circle"
        },
        "opacity": {
            "value": 0.5,
            "random": true,
            "anim": {
                "enable": true,
                "speed": 1,
                "opacity_min": 0.1,
                "sync": false
            }
        },
        "size": {
            "value": 3,
            "random": true,
            "anim": {
                "enable": false
            }
        },
        "line_linked": {
            "enable": true,
            "distance": 150,
            "color": "#00f0ff",
            "opacity": 0.2,
            "width": 1
        },
        "move": {
            "enable": true,
            "speed": 2,
            "direction": "none",
            "random": true,
            "straight": false,
            "out_mode": "out",
            "bounce": false,
            "attract": {
                "enable": true,
                "rotateX": 600,
                "rotateY": 1200
            }
        }
    },
    "interactivity": {
        "detect_on": "canvas",
        "events": {
            "onhover": {
                "enable": true,
                "mode": "grab"
            },
            "onclick": {
                "enable": true,
                "mode": "push"
            },
            "resize": true
        },
        "modes": {
            "grab": {
                "distance": 140,
                "line_linked": {
                    "opacity": 1
                }
            },
            "push": {
                "particles_nb": 4
            }
        }
    },
    "retina_detect": true
});

// Typed JS setup
const typed = new Typed('.typing', {
    strings: ['AI & Data Science Student', 'Problem Solver', 'Tech Enthusiast'],
    typeSpeed: 100,
    backSpeed: 60,
    loop: true
});
