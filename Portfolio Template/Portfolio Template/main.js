/* =========================================================
   PORTFOLIO SKELETON — main.js
   Handles: Typed.js hero animation, project card rendering,
            active nav highlighting, contact form (mailto)
   ========================================================= */

/* ---------------------------------------------------------
   1) TYPED.JS — hero typing animation
   Roles shown in the hero headline
   --------------------------------------------------------- */
var typed = new Typed(".text", {
    strings: ["secure applications.", "reliable APIs.", "modern web experiences.", "DevOps workflows."],
    typeSpeed: 50,
    backSpeed: 40,
    backDelay: 1400,
    loop: true
});

/* ---------------------------------------------------------
   2) PROJECTS DATA
   Each project supports ONE of these link types:
     - demoLink + demoLabel   → live demo (button label custom)
     - colab                  → Google Colab notebook
     - kaggle                 → Kaggle notebook
   Optional:
     - image                  → path to preview image
   CV projects rendered as portfolio entries
   --------------------------------------------------------- */
const projectsData = [
    {
        name: "Deliveroo — Courier Service",
        desc: "Delivery web application with parcel tracking, admin controls, geolocation and secure parcel CRUD operations.",
        tech: "React · Flask · PostgreSQL · Google Maps",
        demoLink: "https://github.com/lio-web",
        demoLabel: "View GitHub"
    },
    {
        name: "Hotel Website",
        desc: "Responsive hotel experience with room booking, customer profiles and dynamic review components.",
        tech: "React · CSS Grid · JavaScript",
        demoLink: "https://github.com/lio-web",
        demoLabel: "View GitHub"
    },
    {
        name: "Restaurant Management CLI",
        desc: "Modular command-line system for managing restaurants, customers and reviews with full CRUD operations.",
        tech: "Python · OOP · SQLite / SQL",
        demoLink: "https://github.com/lio-web",
        demoLabel: "View GitHub"
    }
    // Add more projects here...
];

/* ---------------------------------------------------------
   3) PROJECT LINKS HELPER
   Builds the <a> markup for a single project's link(s).
   --------------------------------------------------------- */
function linkHtml(p) {
    if (p.demoLink) {
        return `<a href="${p.demoLink}" target="_blank" rel="noopener">${p.demoLabel || 'View project'} <i class='bx bx-right-arrow-alt'></i></a>`;
    }
    let out = '';
    if (p.colab) {
        out += `<a href="${p.colab}" target="_blank" rel="noopener">Colab <i class='bx bx-right-arrow-alt'></i></a>`;
    }
    if (p.kaggle) {
        out += `<a href="${p.kaggle}" target="_blank" rel="noopener">Kaggle <i class='bx bx-right-arrow-alt'></i></a>`;
    }
    return out || '<span class="no-link">—</span>';
}

/* ---------------------------------------------------------
   4) RENDER PROJECT ROWS
   Loops through projectsData and injects a .project-row into
   the #projectsGrid container in index.html.
   --------------------------------------------------------- */
const grid = document.getElementById("projectsGrid");
if (grid) {
    projectsData.forEach((p, i) => {
        const row = document.createElement("article");
        row.className = "project-row";

        const num = String(i + 1).padStart(2, "0");
        const img = p.image
            ? `<div class="project-thumb"><img src="${p.image}" alt="${p.name}"></div>`
            : "";

        row.innerHTML = `
            ${img}
            <div class="project-info">
                <span class="project-num">${num}</span>
                <h3>${p.name}</h3>
                <p>${p.desc}</p>
                <span class="project-tech">${p.tech}</span>
            </div>
            <div class="project-links">${linkHtml(p)}</div>
        `;
        grid.appendChild(row);
    });
}

/* ---------------------------------------------------------
   5) ACTIVE NAV HIGHLIGHT
   Adds .active to the nav link matching the section currently
   in view while the user scrolls.
   --------------------------------------------------------- */
const sections = document.querySelectorAll("section, .hero");
const navLinks = document.querySelectorAll(".site-nav a");

window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach(s => {
        if (pageYOffset >= s.offsetTop - 140) current = s.id;
    });
    navLinks.forEach(a => {
        a.classList.toggle("active", a.getAttribute("href") === `#${current}`);
    });
});

/* ---------------------------------------------------------
   6) CONTACT FORM — mailto fallback
   Opens the visitor's email client with the message
   pre-filled. (No backend required for a student project.)
   --------------------------------------------------------- */
const contactForm = document.getElementById("directEmailForm");
if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = document.getElementById("senderName").value.trim();
        const email = document.getElementById("senderEmail").value.trim();
        const message = document.getElementById("messageBody").value.trim();

        const myEmail = "lionardmuhati@gmail.com";

        const subject = encodeURIComponent(`Portfolio contact from ${name}`);
        const body = encodeURIComponent(
            `From: ${name} <${email}>\n\n${message}`
        );

        window.location.href = `mailto:${myEmail}?subject=${subject}&body=${body}`;
    });
}