/* eslint-env browser */

/**
 * Masonry for Grid feeds, progressively enhanced from ordinary CSS Grid.
 * A card spans only the tracks needed for its actual height and one gutter.
 * Observing intrinsic card sizes also covers lazy images, fonts, responsive
 * reflow and the cards appended by infinite-scroll without changing DOM order.
 */
(function () {
    if (!window.ResizeObserver || !window.MutationObserver) return;

    const multiColumn = window.matchMedia('(min-width: 768px)');

    document.querySelectorAll('.post-feed-masonry').forEach(function (feed) {
        let frame = 0;
        const observed = new Set();
        const resizeObserver = new ResizeObserver(schedule);
        const mutationObserver = new MutationObserver(schedule);

        function schedule() {
            if (!frame) frame = window.requestAnimationFrame(layout);
        }

        function layout() {
            frame = 0;
            const cards = Array.from(feed.children).filter(card => card.classList.contains('post-card'));

            // Reconcile observers when infinite scroll appends cards.
            observed.forEach(function (card) {
                if (!cards.includes(card)) {
                    resizeObserver.unobserve(card);
                    observed.delete(card);
                }
            });
            cards.forEach(function (card) {
                if (!observed.has(card)) {
                    observed.add(card);
                    resizeObserver.observe(card);
                }
            });

            if (!multiColumn.matches || !cards.length) {
                feed.classList.remove('is-masonry');
                return;
            }

            feed.classList.add('is-masonry');
            const row = parseFloat(getComputedStyle(feed).gridAutoRows);

            // Batch layout reads before writing spans; individual card heights
            // are intrinsic because align-self is start, not stretch.
            const spans = cards.map(function (card) {
                const gap = parseFloat(getComputedStyle(card).marginBottom);
                return Math.max(1, Math.ceil((card.getBoundingClientRect().height + gap) / row));
            });
            cards.forEach(function (card, index) {
                const span = String(spans[index]);
                if (card.style.getPropertyValue('--masonry-rows') !== span) {
                    card.style.setProperty('--masonry-rows', span);
                }
            });
        }

        mutationObserver.observe(feed, {childList: true});
        multiColumn.addEventListener('change', schedule);
        window.addEventListener('resize', schedule, {passive: true});
        layout();
    });
})();
