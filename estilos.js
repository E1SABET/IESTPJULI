const elementos = document.querySelectorAll('.anim');

const animarScroll = () => {
    const altura = window.innerHeight * 0.85;

    elementos.forEach(el => {
        if (el.getBoundingClientRect().top < altura) {
            el.classList.add('mostrar');
        }
    });
};

window.addEventListener('scroll', animarScroll);
window.addEventListener('load', animarScroll);

