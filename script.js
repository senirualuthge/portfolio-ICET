const GITHUB_USER = "senirualuthge";
const THEME_STORAGE_KEY = "portfolio-theme";

const FALLBACK_PROJECTS = [
    {
        name: "FiFA-Score-Widget",
        description: "Interactive football match score widget built with clean HTML, CSS, and JavaScript.",
        language: "JavaScript",
        tags: ["JavaScript", "HTML", "API"],
        stars: 0,
        html_url: "https://github.com/senirualuthge/FiFA-Score-Widget"
    },
    {
        name: "Mini POS System",
        description: "Offline retail point-of-sale web app with stock tracking, product photos, discounts, and printable receipts.",
        language: "JavaScript",
        tags: ["JavaScript", "HTML"],
        stars: 0,
        html_url: "https://github.com/senirualuthge"
    },
    {
        name: "Customer Management System",
        description: "Lead and enrolment tracker with search, status filters, inline delete confirmation, and light/dark themes.",
        language: "JavaScript",
        tags: ["JavaScript", "HTML"],
        stars: 0,
        html_url: "https://github.com/senirualuthge"
    },
    {
        name: "News & Weather API Apps",
        description: "Responsive front-end apps integrating live REST APIs with async/await and keyboard shortcuts.",
        language: "JavaScript",
        tags: ["JavaScript", "API", "HTML"],
        stars: 0,
        html_url: "https://github.com/senirualuthge"
    }
];

let loadedProjects = [];
let activeFilter = "all";

const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");

function isDarkActive() {
    const explicit = document.documentElement.getAttribute("data-theme");
    if (explicit) return explicit === "dark";
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function applyTheme(theme) {
    if (theme) {
        document.documentElement.setAttribute("data-theme", theme);
    }
    const dark = isDarkActive();
    themeIcon.textContent = dark ? "☀️" : "🌙";
    themeToggle.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
}

try {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    if (savedTheme === "light" || savedTheme === "dark") {
        applyTheme(savedTheme);
    } else {
        applyTheme(null);
    }
} catch (err) {
    applyTheme(null);
}

themeToggle.addEventListener("click", function () {
    const next = isDarkActive() ? "light" : "dark";
    applyTheme(next);
    try {
        localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch (err) {
        // Ignore storage restrictions
    }
});



const menuToggle = document.getElementById("menuToggle");
const primaryNav = document.getElementById("primaryNav");
const navLinks = Array.from(document.querySelectorAll(".nav-link"));

function closeMobileMenu() {
    primaryNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
}

menuToggle.addEventListener("click", function () {
    const isOpen = primaryNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.forEach(function (link) {
    link.addEventListener("click", closeMobileMenu);
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        closeMobileMenu();
    }
});

if ("IntersectionObserver" in window) {
    const sections = Array.from(document.querySelectorAll("main section[id]"));
    const navObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            const id = entry.target.getAttribute("id");
            navLinks.forEach(function (link) {
                link.classList.toggle("active", link.getAttribute("href") === "#" + id);
            });
        });
    }, { rootMargin: "-35% 0px -55% 0px" });

    sections.forEach(function (sec) {
        navObserver.observe(sec);
    });
}

const revealNodes = Array.from(document.querySelectorAll(".reveal"));

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealNodes.forEach(function (node) {
        revealObserver.observe(node);
    });
} else {
    revealNodes.forEach(function (node) {
        node.classList.add("visible");
    });
}



const githubStatus = document.getElementById("githubStatus");
const projectsGrid = document.getElementById("projectsGrid");
const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));

function inferTags(repo) {
    const tags = new Set();
    const lang = (repo.language || "").toLowerCase();
    const text = ((repo.name || "") + " " + (repo.description || "")).toLowerCase();

    if (lang.includes("javascript") || text.includes("js")) tags.add("JavaScript");
    if (lang.includes("html") || lang.includes("css") || text.includes("html") || text.includes("css")) {
        tags.add("HTML");
    }
    if (text.includes("api") || text.includes("widget") || text.includes("fetch") || text.includes("weather")) {
        tags.add("API");
    }
    if (tags.size === 0 && repo.language) tags.add(repo.language);
    return Array.from(tags);
}

function createProjectCard(project) {
    const card = document.createElement("article");
    card.className = "card project-card";

    const top = document.createElement("div");

    const meta = document.createElement("div");
    meta.className = "project-meta";

    const badge = document.createElement("span");
    badge.className = "tech-badge";
    badge.textContent = project.language || "Web";

    const stats = document.createElement("span");
    stats.className = "project-stats";
    stats.textContent = project.stars > 0 ? "★ " + project.stars : "GitHub Repo";

    meta.append(badge, stats);

    const title = document.createElement("h3");
    title.style.marginTop = "10px";
    title.textContent = project.name;

    const desc = document.createElement("p");
    desc.textContent = project.description || "Coursework and web development project.";

    top.append(meta, title, desc);

    const link = document.createElement("a");
    link.className = "project-link";
    link.href = project.html_url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "View Repository →";

    card.append(top, link);
    return card;
}

function renderProjects() {
    projectsGrid.innerHTML = "";

    const filtered = loadedProjects.filter(function (project) {
        if (activeFilter === "all") return true;
        return project.tags.includes(activeFilter) ||
            (project.language && project.language.toLowerCase().includes(activeFilter.toLowerCase()));
    });

    if (filtered.length === 0) {
        const empty = document.createElement("p");
        empty.className = "muted";
        empty.textContent = "No projects match that filter yet.";
        projectsGrid.appendChild(empty);
        return;
    }

    filtered.forEach(function (project) {
        projectsGrid.appendChild(createProjectCard(project));
    });
}

filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
        activeFilter = btn.getAttribute("data-filter") || "all";
        filterButtons.forEach(function (b) {
            b.classList.toggle("active", b === btn);
        });
        renderProjects();
    });
});

async function loadProjects() {
    try {
        const response = await fetch(
            "https://api.github.com/users/" + encodeURIComponent(GITHUB_USER) + "/repos?sort=updated&per_page=6"
        );
        if (!response.ok) {
            throw new Error("GitHub returned " + response.status);
        }
        const repos = await response.json();
        const ownRepos = Array.isArray(repos) ? repos.filter(r => !r.fork) : [];

        if (ownRepos.length === 0) {
            throw new Error("No public repositories returned");
        }

        loadedProjects = ownRepos.map(function (repo) {
            return {
                name: repo.name,
                description: repo.description,
                language: repo.language || "HTML / CSS",
                tags: inferTags(repo),
                stars: repo.stargazers_count || 0,
                html_url: repo.html_url
            };
        });
        githubStatus.textContent = "";
    } catch (err) {
        loadedProjects = FALLBACK_PROJECTS;
        githubStatus.textContent = "Showing selected project highlights (live GitHub feed unavailable offline).";
    }

    renderProjects();
}



const copyEmailBtn = document.getElementById("copyEmailBtn");
const emailText = document.getElementById("emailText");
const contactForm = document.getElementById("contactForm");
const contactFeedback = document.getElementById("contactFeedback");

copyEmailBtn.addEventListener("click", async function () {
    const email = emailText.textContent.trim();
    try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(email);
        }
        copyEmailBtn.textContent = "Copied!";
        setTimeout(function () {
            copyEmailBtn.textContent = "Copy";
        }, 1800);
    } catch (err) {
        copyEmailBtn.textContent = email;
    }
});

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("cName").value.trim();
    const email = document.getElementById("cEmail").value.trim();
    const message = document.getElementById("cMessage").value.trim();

    if (name === "") {
        contactFeedback.className = "form-feedback";
        contactFeedback.textContent = "Please enter your name.";
        document.getElementById("cName").focus();
        return;
    }

    if (!/^\S+@\S+\.\S+$/.test(email)) {
        contactFeedback.className = "form-feedback";
        contactFeedback.textContent = "Please enter a valid email address.";
        document.getElementById("cEmail").focus();
        return;
    }

    if (message.length < 5) {
        contactFeedback.className = "form-feedback";
        contactFeedback.textContent = "Please write a short message (at least 5 characters).";
        document.getElementById("cMessage").focus();
        return;
    }

    contactFeedback.className = "form-feedback ok";
    contactFeedback.textContent = "Thanks, " + name + "! Your message has been prepared for Seniru.";
    contactForm.reset();
});



loadProjects();
