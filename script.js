/* ===== Date & Time ===== */
function updateDateTime() {
    const el = document.getElementById('datetime');
    const now = new Date();

    const date = now.toLocaleDateString('en-GB', {
        weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
    });
    const time = now.toLocaleTimeString('en-GB', {
        hour: '2-digit', minute: '2-digit', second: '2-digit'
    });

    if (el) el.innerHTML = '<strong>' + time + '</strong>' + date.toUpperCase();

    // Greeting (index page only)
    const greeting = document.getElementById('greeting');
    if (greeting) {
        const h = now.getHours();
        greeting.textContent =
            h < 12 ? 'GOOD MORNING' :
            h < 18 ? 'GOOD AFTERNOON' : 'GOOD EVENING';
    }

    // Footer year
    const year = document.getElementById('year');
    if (year) year.textContent = now.getFullYear();
}
updateDateTime();
setInterval(updateDateTime, 1000);

/* ===== Reveal on scroll ===== */
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('show');
    });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
