const cards = document.querySelectorAll('.parallax-card');
function saveText() {
    const text = document.getElementById("editor").value;
    document.getElementById("output").innerText = text;
}
cards.forEach(card => {
    card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * 10;
        const rotateY = ((x - centerX) / centerX) * 10;

        card.firstElementChild.style.transform = `rotateX(${-rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
    });

    card.addEventListener('mouseleave', () => {
        card.firstElementChild.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
    });
});
const img = document.getElementById("myImage");

  img.addEventListener("click", function () {
    img.classList.toggle("enlarged");
  });

document.addEventListener('mousemove', function(e) {
    const nav = document.querySelector('nav.glass-nav');
    const navRect = nav.getBoundingClientRect();

    const isNearTop = e.clientY < 100;
    const isNearNav = (
        e.clientY >= navRect.top - 50 &&
        e.clientY <= navRect.bottom + 50 &&
        e.clientX >= navRect.left - 50 &&
        e.clientX <= navRect.right + 50
    );

    if (isNearTop || isNearNav) {
        nav.classList.add('nav-hover-active');
    } else {
        nav.classList.remove('nav-hover-active');
    }
});
// --- Scroll-based subtle parallax for sections ---
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
});