(() => {
    const navigationBars = document.querySelectorAll(".site-nav");

    navigationBars.forEach((navigation, index) => {
        const links = navigation.querySelector(".site-nav-links");

        if (!links) {
            return;
        }

        const menuId = `site-navigation-${index + 1}`;
        const button = document.createElement("button");
        button.type = "button";
        button.className = "nav-toggle";
        button.textContent = "Menu";
        button.setAttribute("aria-controls", menuId);
        button.setAttribute("aria-expanded", "false");
        links.id = menuId;
        navigation.insertBefore(button, links);

        const setMenuOpen = (isOpen, restoreFocus) => {
            button.setAttribute("aria-expanded", String(isOpen));
            links.classList.toggle("is-open", isOpen);

            if (restoreFocus) {
                button.focus();
            }
        };

        button.addEventListener("click", () => {
            const isOpen = button.getAttribute("aria-expanded") === "true";
            setMenuOpen(!isOpen, false);
        });

        navigation.addEventListener("keydown", (event) => {
            if (event.key === "Escape" && button.getAttribute("aria-expanded") === "true") {
                setMenuOpen(false, true);
            }
        });

        links.addEventListener("click", (event) => {
            if (event.target instanceof Element && event.target.closest("a")) {
                setMenuOpen(false, false);
            }
        });

        window.addEventListener("resize", () => {
            if (window.innerWidth > 760) {
                setMenuOpen(false, false);
            }
        });
    });

    document.documentElement.classList.add("has-mobile-nav");
})();
