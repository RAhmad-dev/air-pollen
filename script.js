// ===== MOBILE MENU TOGGLE =====
document.querySelector('.mobile-menu-toggle')?.addEventListener('click', function() {
    document.querySelector('.nav-menu').classList.toggle('active');
});

// ===== CLOSE ALERT BANNER =====
function closeAlert() {
    document.getElementById('alertBanner').style.display = 'none';
}

// ===== ANIMATED COUNTER =====
function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target.toLocaleString();
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current).toLocaleString();
        }
    }, 16);
}

// Start counters when page loads
window.addEventListener('load', () => {
    document.querySelectorAll('.stat-value').forEach(animateCounter);
});

// ===== CHARTS INITIALIZATION =====
window.addEventListener('load', function() {
    // Yearly Chart
    const yearlyCtx = document.getElementById('yearlyChart');
    if (yearlyCtx) {
        new Chart(yearlyCtx, {
            type: 'bar',
            data: {
                labels: ['2020', '2021', '2022', '2023', '2024', '2025'],
                datasets: [{
                    label: 'Reported Cases',
                    data: [1245, 1567, 1892, 2134, 2456, 2847],
                    backgroundColor: 'rgba(45, 106, 79, 0.8)',
                    borderColor: 'rgba(45, 106, 79, 1)',
                    borderWidth: 2,
                    borderRadius: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        backgroundColor: 'rgba(45, 106, 79, 0.9)',
                        padding: 12,
                        titleFont: {
                            size: 14,
                            weight: 'bold'
                        },
                        bodyFont: {
                            size: 13
                        },
                        borderColor: 'rgba(45, 106, 79, 1)',
                        borderWidth: 1
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: 'rgba(0, 0, 0, 0.05)'
                        },
                        ticks: {
                            font: {
                                size: 12
                            }
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        },
                        ticks: {
                            font: {
                                size: 12
                            }
                        }
                    }
                }
            }
        });
    }

    // Monthly Chart
    const monthlyCtx = document.getElementById('monthlyChart');
    if (monthlyCtx) {
        new Chart(monthlyCtx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                datasets: [{
                    label: 'Pollen Count',
                    data: [45, 234, 567, 489, 123, 34, 12, 23, 45, 67, 89, 112],
                    borderColor: 'rgba(244, 162, 97, 1)',
                    backgroundColor: 'rgba(244, 162, 97, 0.1)',
                    borderWidth: 3,
                    tension: 0.4,
                    fill: true,
                    pointRadius: 6,
                    pointHoverRadius: 8,
                    pointBackgroundColor: 'rgba(244, 162, 97, 1)',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        backgroundColor: 'rgba(244, 162, 97, 0.9)',
                        padding: 12
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: 'rgba(0, 0, 0, 0.05)'
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });
    }

    // Sector Chart
    const sectorCtx = document.getElementById('sectorChart');
    if (sectorCtx) {
        new Chart(sectorCtx, {
            type: 'doughnut',
            data: {
                labels: ['F-7', 'G-6', 'I-10', 'G-9', 'F-8', 'Others'],
                datasets: [{
                    data: [89, 67, 54, 48, 42, 138],
                    backgroundColor: [
                        'rgba(230, 57, 70, 0.8)',
                        'rgba(244, 162, 97, 0.8)',
                        'rgba(255, 183, 3, 0.8)',
                        'rgba(82, 183, 136, 0.8)',
                        'rgba(45, 106, 79, 0.8)',
                        'rgba(141, 153, 174, 0.8)'
                    ],
                    borderWidth: 3,
                    borderColor: '#fff'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 15,
                            font: {
                                size: 12
                            }
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(45, 106, 79, 0.9)',
                        padding: 12
                    }
                }
            }
        });
    }

    // Age Group Chart
    const ageCtx = document.getElementById('ageChart');
    if (ageCtx) {
        new Chart(ageCtx, {
            type: 'bar',
            data: {
                labels: ['0-10', '11-20', '21-30', '31-40', '41-50', '51-60', '60+'],
                datasets: [{
                    label: 'Cases',
                    data: [234, 456, 678, 543, 432, 321, 183],
                    backgroundColor: [
                        'rgba(149, 213, 178, 0.8)',
                        'rgba(82, 183, 136, 0.8)',
                        'rgba(45, 106, 79, 0.8)',
                        'rgba(244, 162, 97, 0.8)',
                        'rgba(255, 183, 3, 0.8)',
                        'rgba(230, 126, 34, 0.8)',
                        'rgba(230, 57, 70, 0.8)'
                    ],
                    borderRadius: 8,
                    borderWidth: 2,
                    borderColor: '#fff'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        backgroundColor: 'rgba(45, 106, 79, 0.9)',
                        padding: 12
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: 'rgba(0, 0, 0, 0.05)'
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });
    }
});

// ===== FILTER STATS =====
function filterStats(type) {
    // Remove active class from all buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Add active class to clicked button
    event.target.classList.add('active');
    
    // In a real application, this would filter the displayed data
    console.log('Filtering by:', type);
}

// ===== REPORT FORM HANDLING =====
const reportForm = document.getElementById('reportForm');
if (reportForm) {
    reportForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Generate random report ID
        const reportId = 'RPT-' + Date.now().toString().slice(-8);
        document.getElementById('reportId').textContent = reportId;
        
        // Hide form and show success message
        reportForm.style.display = 'none';
        document.getElementById('formSuccess').style.display = 'block';
        
        // Scroll to success message
        document.getElementById('formSuccess').scrollIntoView({ behavior: 'smooth' });
    });
}

// ===== GET LOCATION =====
function getLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            function(position) {
                const lat = position.coords.latitude;
                const lon = position.coords.longitude;
                document.getElementById('location').value = `Lat: ${lat.toFixed(6)}, Lon: ${lon.toFixed(6)}`;
                alert('Location detected successfully!');
            },
            function(error) {
                alert('Unable to get location. Please enter manually.');
            }
        );
    } else {
        alert('Geolocation is not supported by your browser.');
    }
}

// ===== IMAGE PREVIEW =====
function previewImage(event) {
    const preview = document.getElementById('imagePreview');
    const file = event.target.files[0];
    
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            preview.innerHTML = `<img src="${e.target.result}" alt="Plant preview">`;
        };
        reader.readAsDataURL(file);
    }
}

// ===== RESET FORM =====
function resetForm() {
    document.getElementById('reportForm').reset();
    document.getElementById('imagePreview').innerHTML = '';
    document.getElementById('reportForm').style.display = 'flex';
    document.getElementById('formSuccess').style.display = 'none';
}

// ===== MAP FILTER =====
function filterMap(type) {
    // Remove active class from all buttons
    document.querySelectorAll('.map-filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Add active class to clicked button
    event.target.classList.add('active');
    
    const sectors = document.querySelectorAll('.sector');
    const markers = document.querySelectorAll('.marker');
    
    switch(type) {
        case 'all':
            sectors.forEach(s => s.style.display = 'block');
            markers.forEach(m => m.style.display = 'block');
            break;
        case 'risk':
            sectors.forEach(s => s.style.display = 'block');
            markers.forEach(m => m.style.display = 'none');
            break;
        case 'reports':
            sectors.forEach(s => s.style.display = 'block');
            markers.forEach(m => {
                if (m.classList.contains('reported')) {
                    m.style.display = 'block';
                } else {
                    m.style.display = 'none';
                }
            });
            break;
        case 'removed':
            sectors.forEach(s => s.style.display = 'block');
            markers.forEach(m => {
                if (m.classList.contains('removed')) {
                    m.style.display = 'block';
                } else {
                    m.style.display = 'none';
                }
            });
            break;
    }
}

// ===== FAQ TOGGLE =====
function toggleFAQ(button) {
    const faqItem = button.parentElement;
    const isActive = faqItem.classList.contains('active');
    
    // Close all FAQ items
    document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // If the clicked item wasn't active, open it
    if (!isActive) {
        faqItem.classList.add('active');
    }
}

// ===== SUBSCRIBE ALERT =====
function subscribeAlert() {
    const email = prompt('Enter your email to receive pollen alerts:');
    if (email && email.includes('@')) {
        alert('Thank you! You will now receive daily pollen alerts at ' + email);
    } else if (email) {
        alert('Please enter a valid email address.');
    }
}

// ===== NEWSLETTER SUBSCRIPTION =====
function subscribeNewsletter(event) {
    event.preventDefault();
    const email = event.target.querySelector('input[type="email"]').value;
    alert('Thank you for subscribing! You will receive updates at ' + email);
    event.target.reset();
}

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            
            // Close mobile menu if open
            document.querySelector('.nav-menu')?.classList.remove('active');
        }
    });
});

// ===== SCROLL ANIMATIONS =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animated');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements for scroll animation
window.addEventListener('load', () => {
    document.querySelectorAll('.info-card, .symptom-item, .cause-card, .chart-card, .cda-card, .faq-item').forEach(el => {
        el.classList.add('animate-on-scroll');
        observer.observe(el);
    });
});

// ===== NAVBAR SCROLL EFFECT =====
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.12)';
    } else {
        navbar.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.08)';
    }
    
    lastScroll = currentScroll;
});

// ===== SECTOR HOVER INFO =====
document.querySelectorAll('.sector').forEach(sector => {
    sector.addEventListener('mouseenter', function() {
        const sectorName = this.getAttribute('data-sector');
        console.log('Hovering over sector:', sectorName);
        // In a real application, show a tooltip with sector info
    });
});

// ===== MARKER CLICK INFO =====
document.querySelectorAll('.marker').forEach(marker => {
    marker.addEventListener('click', function() {
        const title = this.getAttribute('title');
        alert('Marker Info: ' + title + '\nClick OK to view details.');
    });
});

// ===== UPDATE CURRENT POLLEN LEVEL =====
function updatePollenLevel() {
    const levels = ['Low', 'Moderate', 'High', 'Very High'];
    const colors = ['#95e1d3', '#ffd93d', '#ff6b6b', '#c92a2a'];
    
    // Simulate random level (in real app, this would come from API)
    const randomIndex = Math.floor(Math.random() * levels.length);
    const level = levels[randomIndex];
    
    document.getElementById('currentLevel').textContent = level;
    
    // Update level indicator
    const levelIndicator = document.querySelector('.level-indicator');
    if (levelIndicator) {
        const circle = levelIndicator.querySelector('.level-circle');
        const text = levelIndicator.querySelector('.level-text');
        
        if (circle && text) {
            circle.style.background = colors[randomIndex];
            text.style.color = colors[randomIndex];
            text.textContent = level;
        }
    }
}

// Update pollen level on page load
window.addEventListener('load', updatePollenLevel);

// ===== FORM VALIDATION =====
const inputs = document.querySelectorAll('input[required], select[required], textarea[required]');
inputs.forEach(input => {
    input.addEventListener('invalid', function(e) {
        e.preventDefault();
        this.classList.add('error');
    });
    
    input.addEventListener('input', function() {
        this.classList.remove('error');
    });
});

// ===== LOADING ANIMATION FOR CHARTS =====
window.addEventListener('load', function() {
    document.querySelectorAll('.chart-card').forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.6s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 150);
    });
});

// ===== PRINT PAGE FUNCTIONALITY =====
function printPage() {
    window.print();
}

// ===== DOWNLOAD DATA =====
function downloadData(type) {
    alert('Downloading ' + type + ' data... (This is a demo feature)');
}

// ===== SHARE FUNCTIONALITY =====
function shareWebsite() {
    if (navigator.share) {
        navigator.share({
            title: 'Air Pollen - Islamabad',
            text: 'Check out this pollen awareness initiative for Islamabad',
            url: window.location.href
        }).catch(err => console.log('Error sharing:', err));
    } else {
        alert('Share this link: ' + window.location.href);
    }
}

// ===== CONSOLE WELCOME MESSAGE =====
console.log('%c🌿 Air Pollen Islamabad', 'color: #2d6a4f; font-size: 24px; font-weight: bold;');
console.log('%cA collaborative initiative with CDA to create a healthier Islamabad', 'color: #52b788; font-size: 14px;');
console.log('%cWebsite loaded successfully!', 'color: #95d5b2; font-size: 12px;');

// ===== PERFORMANCE MONITORING =====
window.addEventListener('load', () => {
    const loadTime = window.performance.timing.domContentLoadedEventEnd - window.performance.timing.navigationStart;
    console.log(`Page loaded in ${loadTime}ms`);
});

// ===== ACCESSIBILITY: SKIP TO CONTENT =====
document.addEventListener('keydown', function(e) {
    // Alt + 1 = Skip to main content
    if (e.altKey && e.key === '1') {
        document.querySelector('main')?.focus();
    }
});

// ===== AUTO-UPDATE STATS (DEMO) =====
setInterval(() => {
    // In a real application, this would fetch live data from an API
    const statValues = document.querySelectorAll('.stat-value');
    statValues.forEach(stat => {
        const currentValue = parseInt(stat.textContent.replace(/,/g, ''));
        const newValue = currentValue + Math.floor(Math.random() * 3);
        stat.textContent = newValue.toLocaleString();
    });
}, 30000); // Update every 30 seconds

// ===== DARK MODE TOGGLE (Future Feature) =====
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
}

// Check for saved dark mode preference
if (localStorage.getItem('darkMode') === 'true') {
    document.body.classList.add('dark-mode');
}

// ===== SERVICE WORKER REGISTRATION (Future PWA Feature) =====
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // navigator.registerServiceWorker('/sw.js'); // Uncomment when implementing PWA
    });
}

// ===== ANALYTICS TRACKING (Demo) =====
function trackEvent(category, action, label) {
    console.log('Event tracked:', category, action, label);
    // In production, send to analytics service
}

// Track button clicks
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function() {
        trackEvent('Button', 'Click', this.textContent);
    });
});

// ===== ERROR HANDLING =====
window.addEventListener('error', function(e) {
    console.error('Error occurred:', e.message);
    // In production, send to error tracking service
});

// ===== INITIALIZATION MESSAGE =====
console.log('%c✓ All systems operational', 'color: #52b788; font-weight: bold;');
