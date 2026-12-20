document.querySelectorAll('.mfg-images, .slideshow').forEach(track => {
    const slides = track.children;
    if (slides.length < 2) return;

    const title = track.closest('.card').querySelector('h2, h4').textContent;
    const gallery = document.createElement('div');
    gallery.className = 'photo-gallery';
    track.before(gallery);
    gallery.append(track);

    const dots = document.createElement('div');
    dots.className = 'photo-dots';
    dots.setAttribute('role', 'img');
    for (const slide of slides) dots.append(document.createElement('span'));
    gallery.append(dots);

    const currentSlide = () => Math.round(track.scrollLeft / track.clientWidth);
    function updateDots() {
        const index = currentSlide();
        Array.from(dots.children).forEach((dot, i) => {
            dot.classList.toggle('is-current', i === index);
        });
        dots.setAttribute('aria-label', `Photo ${index + 1} of ${slides.length}`);
    }
    updateDots();
    track.addEventListener('scroll', updateDots);

    for (const [label, step] of [['Previous', -1], ['Next', 1]]) {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'photo-arrow photo-' + label.toLowerCase();
        button.setAttribute('aria-label', label + ' photo for ' + title);
        button.addEventListener('click', () => {
            const target = (currentSlide() + step + slides.length) % slides.length;
            track.scrollLeft = target * track.clientWidth;
        });
        gallery.append(button);
    }
});
