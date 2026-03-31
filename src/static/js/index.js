// Configuração do Fundo Interativo Suave (Efeito de Delay/Inércia)
const bg = document.getElementById('bg-interactive');
let mouseX = 50;
let mouseY = 50;
let currentX = 50;
let currentY = 50;

document.addEventListener('mousemove', (e) => {
    // Transforma a posição do mouse em porcentagem
    mouseX = (e.clientX / window.innerWidth) * 100;
    mouseY = (e.clientY / window.innerHeight) * 100;
});

// Função de animação para suavizar o movimento (Lerp)
function animate() {
    // O valor 0.05 define a suavidade (quanto menor, mais lento o "atraso")
    currentX += (mouseX - currentX) * 0.05;
    currentY += (mouseY - currentY) * 0.05;

    bg.style.background = `radial-gradient(circle at ${currentX}% ${currentY}%, rgba(173, 216, 230, 0.4) 0%, rgba(244, 249, 255, 1) 70%)`;
    
    requestAnimationFrame(animate);
}
animate();

// Lógica do Menu Dropdown
const menuBtn = document.getElementById('menuBtn');
const dropdownMenu = document.getElementById('dropdownMenu');

menuBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    dropdownMenu.classList.toggle('active');
});

// Fecha o menu ao clicar fora
document.addEventListener('click', () => {
    dropdownMenu.classList.remove('active');
});

// Contador de Estatísticas (Mantido e otimizado)
const counters = document.querySelectorAll('.counter');
const startCounters = () => {
    counters.forEach(counter => {
        const updateCount = () => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;
            const inc = target / 100;

            if (count < target) {
                counter.innerText = Math.ceil(count + inc);
                setTimeout(updateCount, 20);
            } else {
                counter.innerText = target;
            }
        };
        updateCount();
    });
};

const observer = new IntersectionObserver((entries) => {
    if(entries[0].isIntersecting){
        startCounters();
        observer.disconnect(); // Roda apenas uma vez
    }
}, { threshold: 0.5 });

observer.observe(document.querySelector('#stats'));