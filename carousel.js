// Add to script.js (or inline before </body>)
(function () {
    const carousels = Array.from(document.querySelectorAll('.carousel'));
    if (!carousels.length) return;

    carousels.forEach((carousel) => {
        const slidesEl = carousel.querySelector('.slides');
        const slides = Array.from(carousel.querySelectorAll('.slide'));
        const prevBtn = carousel.querySelector('.nav.prev');
        const nextBtn = carousel.querySelector('.nav.next');
        const dotsWrap = carousel.querySelector('.dots');

    let index = 0;
    let autoplayInterval = 4000;
    let timer = null;
    let isPaused = false;
    let startX = 0;
    let deltaX = 0;

        // create dots
        slides.forEach((_, i) => {
            const btn = document.createElement('button');
            btn.dataset.index = i;
            if (i === 0) btn.classList.add('active');
            btn.addEventListener('click', () => goTo(i));
            dotsWrap.appendChild(btn);
        });

    function update() {
        slidesEl.style.transform = `translateX(-${index * 100}%)`;
        Array.from(dotsWrap.children).forEach((b, i) => b.classList.toggle('active', i === index));
    }

    function next() { index = (index + 1) % slides.length; update(); }
    function prev() { index = (index - 1 + slides.length) % slides.length; update(); }
    function goTo(i) { index = (i + slides.length) % slides.length; update(); resetTimer(); }

    function startTimer() {
        stopTimer();
        timer = setInterval(() => { if (!isPaused) next(); }, autoplayInterval);
    }
    function stopTimer() { if (timer) { clearInterval(timer); timer = null; } }
    function resetTimer() { stopTimer(); startTimer(); }

        // controls
        nextBtn && nextBtn.addEventListener('click', () => { next(); resetTimer(); });
        prevBtn && prevBtn.addEventListener('click', () => { prev(); resetTimer(); });

        // pause on hover/focus
        carousel.addEventListener('mouseenter', () => isPaused = true);
        carousel.addEventListener('mouseleave', () => isPaused = false);
        carousel.addEventListener('focusin', () => isPaused = true);
        carousel.addEventListener('focusout', () => isPaused = false);

        // touch/swipe support
        carousel.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            deltaX = 0;
            isPaused = true;
        }, { passive: true });
        carousel.addEventListener('touchmove', (e) => {
            deltaX = e.touches[0].clientX - startX;
        }, { passive: true });
        carousel.addEventListener('touchend', () => {
            isPaused = false;
            if (Math.abs(deltaX) > 40) {
                if (deltaX < 0) next(); else prev();
            }
            deltaX = 0;
            resetTimer();
        });

        // keyboard support
        carousel.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') { prev(); resetTimer(); }
            if (e.key === 'ArrowRight') { next(); resetTimer(); }
        });

        // init
        update();
        startTimer();
    });
})();
