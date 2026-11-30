(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const articleList = document.getElementById("articles-list");
    const revealSelector = ".bento-card, .skill-card, .project-card, .info-card, .project-structure, .contact-box, .card-item, [data-reveal]";

    if (motionPreference.matches || !("IntersectionObserver" in window)) {
        return;
    }

    const observer = new IntersectionObserver((entries, currentObserver) => {
        const entering = entries.filter((entry) => entry.isIntersecting);

        entering.forEach((entry, index) => {
            const element = entry.target;
            const clearTransitionDelay = (event) => {
                if (event.target !== element || event.propertyName !== "transform") {
                    return;
                }

                element.style.transitionDelay = "0ms";
                element.removeEventListener("transitionend", clearTransitionDelay);
                element.removeEventListener("transitioncancel", clearTransitionDelay);
            };

            element.style.transitionDelay = `${Math.min(index * 80, 320)}ms`;
            element.addEventListener("transitionend", clearTransitionDelay);
            element.addEventListener("transitioncancel", clearTransitionDelay);
            element.classList.add("is-visible");
            currentObserver.unobserve(element);
        });
    }, {
        rootMargin: "0px 0px -60px 0px",
        threshold: 0.15
    });

    const initialTargets = Array.from(document.querySelectorAll(revealSelector));
    const isInViewport = (element) => {
        const bounds = element.getBoundingClientRect();
        return bounds.top < window.innerHeight && bounds.bottom > 0;
    };

    initialTargets.forEach((element) => {
        element.classList.add("reveal-ready");
    });

    initialTargets.forEach((element) => {
        if (isInViewport(element)) {
            element.classList.add("is-visible");
        }
    });

    document.documentElement.classList.add("motion-ready");
    initialTargets.forEach((element) => {
        if (!element.classList.contains("is-visible")) {
            observer.observe(element);
        }
    });

    const getTargets = (node) => {
        const targets = [];
        if (node.matches(revealSelector)) {
            targets.push(node);
        }
        targets.push(...node.querySelectorAll(revealSelector));
        return targets;
    };

    const observeAddedTargets = (nodes) => {
        nodes.forEach((node) => {
            if (!(node instanceof Element)) {
                return;
            }

            getTargets(node).forEach((element) => {
                element.classList.add("reveal-ready");
                if (!element.classList.contains("is-visible")) {
                    observer.observe(element);
                }
            });
        });
    };

    const listObserver = articleList && "MutationObserver" in window
        ? new MutationObserver((records) => {
            records.forEach((record) => {
                record.removedNodes.forEach((node) => {
                    if (node instanceof Element) {
                        getTargets(node).forEach((element) => observer.unobserve(element));
                    }
                });
                observeAddedTargets(Array.from(record.addedNodes));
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
        document.querySelectorAll(revealSelector).forEach((element) => {
            element.classList.add("reveal-ready", "is-visible");
            element.style.transitionDelay = "0ms";
        });
    };

    if (typeof motionPreference.addEventListener === "function") {
        motionPreference.addEventListener("change", showAll);
    } else if (typeof motionPreference.addListener === "function") {
        motionPreference.addListener(showAll);
    }
})();
