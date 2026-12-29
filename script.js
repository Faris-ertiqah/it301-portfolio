"use strict";

class Project {
    constructor(title, category, stack, status, image, summary, caseStudyUrl) {
        this.title = title;
        this.category = category;
        this.stack = stack;
        this.status = status;
        this.image = image;
        this.summary = summary;
        this.caseStudyUrl = caseStudyUrl;
    }
}

const model = {
    theme: "light",
    projects: [
        new Project(
            "LiGo Social Web App",
            "web",
            "React, TypeScript, Node.js, QA",
            "Live Product",
            "assets/ligo-social.webp",
            "SaaS web app for drafting, scheduling, and reviewing LinkedIn posts. I worked on UI flows and release QA.",
            "case-studies.html#ligo-social"
        ),
        new Project(
            "LiGo AI Website",
            "growth",
            "HTML5, CSS3, Technical SEO",
            "Live Production",
            "assets/ligo-site.webp",
            "Public product website where I improved semantic structure, WebP media speed, and search indexing.",
            "case-studies.html#ligo-site"
        ),
        new Project(
            "Contextli Web Platform",
            "web",
            "HTML5, CSS3, JavaScript, QA",
            "Live Product",
            "assets/contextli-site.webp",
            "Web platform where I audited responsive breakpoints, polished layout spacing, and tested interactive flows.",
            "case-studies.html#contextli"
        )
    ]
};

const view = {
    setGreeting: () => {
        const el = document.getElementById("greeting-text");
        if (!el) {
            return;
        }
        const hour = new Date().getHours();
        let text = "Good evening";
        if (hour < 12) {
            text = "Good morning";
        } else if (hour < 18) {
            text = "Good afternoon";
        }
        el.innerHTML = text;
    },

    renderProjects: (items) => {
        const container = document.getElementById("projects-container");
        const countEl = document.getElementById("project-count");
        if (!container || !countEl) {
            return;
        }

        if (items.length === 0) {
            container.innerHTML = `<div class="empty-state"><p><strong>No projects in this category yet.</strong> Planned backend API projects are tracked in my Career Roadmap below.</p><button type="button" class="btn btn-primary" onclick="controller.resetFilter()">Show All Projects</button></div>`;
            countEl.innerHTML = `Showing 0 of ${model.projects.length} projects.`;
            return;
        }

        let html = "";
        for (let i = 0; i < items.length; i++) {
            const item = items[i];
            const tag = item.category === "web" ? "Web App" : "Growth & SEO";
            html += `<article class="entry-box project-card">`;
            html += `<img src="${item.image}" alt="${item.title} screenshot" class="project-thumb">`;
            html += `<span class="project-tag">${tag}: ${item.stack}</span>`;
            html += `<h3>${item.title}</h3>`;
            html += `<p class="project-status">Status: ${item.status}</p>`;
            html += `<p>${item.summary}</p>`;
            html += `<p><a href="${item.caseStudyUrl}" class="btn btn-secondary">Read Case Study &rarr;</a></p>`;
            html += `</article>`;
        }

        container.innerHTML = html;
        countEl.innerHTML = `Showing ${items.length} of ${model.projects.length} projects.`;
    },

    setFieldError: (id, message) => {
        const el = document.getElementById(id);
        if (el) {
            el.innerHTML = message;
        }
    },

    setStatus: (text, statusClass) => {
        const statusEl = document.getElementById("form-status");
        if (statusEl) {
            statusEl.className = `status-message ${statusClass}`;
            statusEl.innerHTML = text;
        }
    }
};

const controller = {
    init: () => {
        view.setGreeting();
        view.renderProjects(model.projects);
        controller.bindNavActive();
    },

    bindNavActive: () => {
        const links = document.getElementsByClassName("nav-link");
        for (let i = 0; i < links.length; i++) {
            links[i].onclick = function () {
                for (let j = 0; j < links.length; j++) {
                    links[j].className = "nav-link";
                }
                this.className = "nav-link active-nav";
                const navLinks = document.getElementById("nav-links");
                const menuBtn = document.getElementById("menu-btn");
                if (navLinks && navLinks.className.indexOf("open-menu") !== -1) {
                    navLinks.className = "nav-links";
                    if (menuBtn) {
                        menuBtn.setAttribute("aria-expanded", "false");
                    }
                }
            };
        }
    },

    toggleMenu: () => {
        const navLinks = document.getElementById("nav-links");
        const menuBtn = document.getElementById("menu-btn");
        if (!navLinks || !menuBtn) {
            return;
        }
        if (navLinks.className.indexOf("open-menu") === -1) {
            navLinks.className = "nav-links open-menu";
            menuBtn.setAttribute("aria-expanded", "true");
        } else {
            navLinks.className = "nav-links";
            menuBtn.setAttribute("aria-expanded", "false");
        }
    },

    toggleTheme: () => {
        const bodyEl = document.getElementsByTagName("body")[0];
        const btnEl = document.getElementById("theme-btn");
        if (!bodyEl || !btnEl) {
            return;
        }

        if (model.theme === "light") {
            bodyEl.className = "dark-theme";
            model.theme = "dark";
            btnEl.innerHTML = "Light mode";
        } else {
            bodyEl.className = "";
            model.theme = "light";
            btnEl.innerHTML = "Dark mode";
        }
    },

    filterProjects: (category, clickedBtn) => {
        const buttons = document.getElementsByClassName("filter-btn");
        for (let i = 0; i < buttons.length; i++) {
            buttons[i].className = "btn filter-btn";
        }
        if (clickedBtn) {
            clickedBtn.className = "btn filter-btn active-filter";
        }

        let filtered = [];
        switch (category) {
            case "web":
            case "growth":
            case "backend":
                for (let i = 0; i < model.projects.length; i++) {
                    if (model.projects[i].category === category) {
                        filtered.push(model.projects[i]);
                    }
                }
                break;
            default:
                filtered = model.projects;
                break;
        }

        view.renderProjects(filtered);
    },

    resetFilter: () => {
        const buttons = document.getElementsByClassName("filter-btn");
        if (buttons.length > 0) {
            controller.filterProjects("all", buttons[0]);
        }
    },

    clearFieldErrors: () => {
        view.setFieldError("err-name", "");
        view.setFieldError("err-email", "");
        view.setFieldError("err-subject", "");
        view.setFieldError("err-message", "");
    },

    handleSubmit: (event) => {
        event.preventDefault();
        controller.clearFieldErrors();

        const name = document.getElementById("sender-name").value.trim();
        const email = document.getElementById("sender-email").value.trim();
        const subject = document.getElementById("sender-subject").value.trim();
        const message = document.getElementById("sender-message").value.trim();
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        let valid = true;

        try {
            if (name === "") {
                view.setFieldError("err-name", "Please enter your full name.");
                valid = false;
            }
            if (!emailPattern.test(email)) {
                view.setFieldError("err-email", "Please enter a valid email address (example: name@domain.com).");
                valid = false;
            }
            if (subject === "") {
                view.setFieldError("err-subject", "Please enter a subject.");
                valid = false;
            }
            if (message.length < 10) {
                view.setFieldError("err-message", "Please enter at least 10 characters.");
                valid = false;
            }

            if (!valid) {
                throw new Error("Please fix the highlighted fields above. Your entered text has been preserved.");
            }

            view.setStatus(
                `Demo validation passed for ${name} ("${subject}"). No email was transmitted because this is a static demonstration form. Please email farisalikhanofficial@gmail.com directly to reach me.`,
                "status-success"
            );
        } catch (error) {
            view.setStatus(error.message, "status-error");
        }

        return false;
    },

    clearStatus: () => {
        controller.clearFieldErrors();
        view.setStatus("", "");
    }
};

controller.init();
