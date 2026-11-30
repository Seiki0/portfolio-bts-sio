(() => {
    const sequence = [
        "ArrowUp",
        "ArrowUp",
        "ArrowDown",
        "ArrowDown",
        "ArrowLeft",
        "ArrowRight",
        "ArrowLeft",
        "ArrowRight",
        "b",
        "a"
    ];
    const keyLabels = {
        ArrowUp: "↑",
        ArrowDown: "↓",
        ArrowLeft: "←",
        ArrowRight: "→",
        b: "B",
        a: "A"
    };
    const hud = document.createElement("div");
    hud.className = "konami-hud";
    hud.setAttribute("role", "status");
    hud.setAttribute("aria-live", "polite");
    hud.setAttribute("aria-atomic", "true");
    document.body.appendChild(hud);

    let position = 0;
    let resetTimer = null;

    const reset = () => {
        position = 0;
        hud.classList.remove("visible");
        hud.replaceChildren();
        if (resetTimer !== null) {
            window.clearTimeout(resetTimer);
            resetTimer = null;
        }
    };

    const showProgress = () => {
        const label = document.createElement("span");
        label.textContent = "Accès veille";
        const keys = sequence.slice(0, position).map((key) => {
            const keyNode = document.createElement("span");
            keyNode.className = "konami-key";
            keyNode.textContent = keyLabels[key];
            return keyNode;
        });
        hud.replaceChildren(label, ...keys);
        hud.setAttribute("aria-label", `Progression du code Konami : ${position} sur ${sequence.length}`);
        hud.classList.add("visible");

        if (resetTimer !== null) {
            window.clearTimeout(resetTimer);
        }
        resetTimer = window.setTimeout(reset, 2500);
    };

    window.addEventListener("keydown", (event) => {
        if (event.repeat || (event.target instanceof Element && event.target.closest("input, textarea, [contenteditable='true']"))) {
            return;
        }

        const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
        if (key !== sequence[position]) {
            position = key === sequence[0] ? 1 : 0;
            if (position === 0) {
                reset();
            } else {
                showProgress();
            }
            return;
        }

        if (key.startsWith("Arrow")) {
            event.preventDefault();
        }
        position += 1;
        if (position === sequence.length) {
            if (resetTimer !== null) {
                window.clearTimeout(resetTimer);
            }
            window.location.href = "triage.html";
            return;
        }
        showProgress();
    });
})();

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
