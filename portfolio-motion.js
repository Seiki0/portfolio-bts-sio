(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const articleList = document.getElementById("articles-list");

    if (motionPreference.matches || !("IntersectionObserver" in window)) {
        return;
    }

    const observer = new IntersectionObserver((entries, currentObserver) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) {
                return;
            }

            entry.target.classList.add("is-visible");
            currentObserver.unobserve(entry.target);
        });
    }, {
        rootMargin: "0px 0px -60px 0px",
        threshold: 0.15
    });

    const initialTargets = Array.from(document.querySelectorAll("[data-reveal], .card-item"));
    const isInViewport = (element) => {
        const bounds = element.getBoundingClientRect();
        return bounds.top < window.innerHeight && bounds.bottom > 0;
    };

    initialTargets.forEach((element) => {
        if (isInViewport(element)) {
            element.classList.add("is-visible");
        }
    });

    document.documentElement.classList.add("motion-ready");
    initialTargets.forEach((element) => {
        if (!element.classList.contains("is-visible")) {
            if (element.matches(".card-item")) {
                element.classList.add("motion-reveal");
            }
            observer.observe(element);
        }
    });

    const observeAddedCards = (nodes) => {
        nodes.forEach((node) => {
            if (!(node instanceof Element)) {
                return;
            }

            const cards = [];
            if (node.matches(".card-item")) {
                cards.push(node);
            }
            cards.push(...node.querySelectorAll(".card-item"));

            cards.forEach((card) => {
                card.classList.add("motion-reveal");
                observer.observe(card);
            });
        });
    };

    const listObserver = articleList && "MutationObserver" in window
        ? new MutationObserver((records) => {
            records.forEach((record) => {
                record.removedNodes.forEach((node) => {
                    if (node instanceof Element && node.matches(".card-item")) {
                        observer.unobserve(node);
                    }
                });
                observeAddedCards(Array.from(record.addedNodes));
            });
        })
        : null;

    if (listObserver) {
        listObserver.observe(articleList, { childList: true, subtree: true });
    }

    const showAll = (event) => {
        if (!event.matches) {
            return;
        }

        document.documentElement.classList.remove("motion-ready");
        observer.disconnect();
        if (listObserver) {
            listObserver.disconnect();
        }
        document.querySelectorAll("[data-reveal], .card-item").forEach((element) => {
            element.classList.add("is-visible");
            element.classList.remove("motion-reveal");
        });
    };

    if (typeof motionPreference.addEventListener === "function") {
        motionPreference.addEventListener("change", showAll);
    } else if (typeof motionPreference.addListener === "function") {
        motionPreference.addListener(showAll);
    }
})();
