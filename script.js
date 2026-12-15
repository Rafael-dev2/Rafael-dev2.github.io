function smoothScroll(target, duration) {
    var el = document.querySelector(target);
    if (!el) return;
    var targetPosition = el.getBoundingClientRect().top + window.scrollY;
    var startPosition = window.scrollY;
    var distance = targetPosition - startPosition;
    var startTime = null;

    function animation(currentTime) {
        if (startTime === null) startTime = currentTime;
        var timeElapsed = currentTime - startTime;
        var run = easing(timeElapsed, startPosition, distance, duration);
        window.scrollTo(0, run);
        if (timeElapsed < duration) requestAnimationFrame(animation);
    }

    function easing(t, b, c, d) {
        t /= d / 2;
        if (t < 1) return (c / 2) * t * t + b;
        t--;
        return -c / 2 * (t * (t - 2) - 1) + b;
    }

    requestAnimationFrame(animation);
}

var navLinks = [
    { id: '#indiceSobre', target: '#sobre' },
    { id: '#indiceExp', target: '#experiencias' },
    { id: '#indiceProj', target: '#projetos' },
    { id: '#indiceSkills', target: '#habilidades' },
    { id: '#indiceCert', target: '#certificacoes' }
];

navLinks.forEach(function (link) {
    var el = document.querySelector(link.id);
    if (el) {
        el.addEventListener('click', function (e) {
            e.preventDefault();
            smoothScroll(link.target, 1000);
        });
    }
});

document.addEventListener('DOMContentLoaded', function () {
    var cursorAura = document.createElement('div');
    cursorAura.classList.add('cursor-aura');
    document.body.appendChild(cursorAura);

    document.addEventListener('mousemove', function (e) {
        cursorAura.style.left = e.pageX + 'px';
        cursorAura.style.top = e.pageY + 'px';
    });
});
