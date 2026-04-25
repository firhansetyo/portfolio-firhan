// Reveal animations on scroll
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            // Optional: stop observing once revealed
            // observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.reveal-anim').forEach((el) => {
    observer.observe(el);
});

// Parallax scroll effect
const parallaxBg = document.getElementById('parallax-bg');
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    // Move background slightly based on scroll
    parallaxBg.style.transform = `translateZ(0) translateY(${scrollY * 0.4}px)`;
});

// Bento card mouse glow effect
document.querySelectorAll('.bento-card').forEach(card => {
    card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
    });
});

// Render Skills Chart (Data Analyst aesthetic)
const ctx = document.getElementById('skillsChart');
if (ctx) {
    new Chart(ctx, {
        type: 'radar',
        data: {
            labels: ['SQL', 'Python', 'Tableau/BI', 'Data Mining', 'Stats', 'Excel'],
            datasets: [{
                label: 'Skill Level',
                data: [90, 85, 95, 88, 80, 95],
                backgroundColor: 'rgba(56, 189, 248, 0.2)',
                borderColor: 'rgba(56, 189, 248, 1)',
                pointBackgroundColor: 'rgba(56, 189, 248, 1)',
                pointBorderColor: '#fff',
                pointHoverBackgroundColor: '#fff',
                pointHoverBorderColor: 'rgba(56, 189, 248, 1)'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                r: {
                    angleLines: { color: 'rgba(255, 255, 255, 0.1)' },
                    grid: { color: 'rgba(255, 255, 255, 0.1)' },
                    pointLabels: { color: '#94a3b8', font: { family: 'Inter', size: 10 } },
                    ticks: { display: false, min: 0, max: 100 }
                }
            },
            plugins: {
                legend: { display: false }
            }
        }
    });
}

// Modal Logic for Projects
const modalOverlay = document.getElementById('projectModal');
const modalCloseBtn = document.getElementById('modalClose');
const modalTitle = document.getElementById('modalTitle');
const modalBadge = document.getElementById('modalBadge');
const modalProblem = document.getElementById('modalProblem');
const modalSolution = document.getElementById('modalSolution');
const modalResults = document.getElementById('modalResults');

document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('click', () => {
        // Populate data
        modalTitle.textContent = card.getAttribute('data-title');
        modalBadge.textContent = card.getAttribute('data-badge');
        modalProblem.textContent = card.getAttribute('data-problem');
        modalSolution.textContent = card.getAttribute('data-solution');
        modalResults.innerHTML = card.getAttribute('data-results');
        
        // Show modal
        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent scrolling
    });
});

function closeModal() {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

modalCloseBtn.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
        closeModal();
    }
});
