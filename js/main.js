// Puts everything from data.js on the page.
// The same file runs on index.html, projects.html and work.html.

const page = document.body.dataset.page;

// the fade in animation in style.css only runs when this class is there
document.documentElement.classList.add("js");

// sets the html of an element, but only if that element is on this page
function fill(id, html) {
  const element = document.getElementById(id);
  if (element) {
    element.innerHTML = html;
  }
}

// same but for lists. data-limit="2" on the list means only show the first 2
function fillList(id, items, makeItem) {
  const list = document.getElementById(id);
  if (!list) return;

  const limit = Number(list.dataset.limit) || items.length;
  list.innerHTML = items.slice(0, limit).map(makeItem).join("");
}

fill("site-header", navBar(page));
fill("hero", heroSection());
fill("site-footer", footerSection());

fill("about-text", portfolio.profile.about.map(text => `<p>${text}</p>`).join(""));
fill("stats", portfolio.stats.map(statCard).join(""));
fill("contact-list", portfolio.socials.map(contactCard).join(""));

let expertiseHtml = "";
for (const kind in portfolio.expertise) {
  expertiseHtml += expertiseCard(kind, portfolio.expertise[kind]);
}
fill("expertise-grid", expertiseHtml);

fillList("experience-list", portfolio.experience, jobItem);
fillList("certification-list", portfolio.certifications, certCard);
fillList("education-list", portfolio.education, educationItem);


// Projects
const projectList = document.getElementById("project-list");

if (projectList) {
  let projects = portfolio.projects;

  // the home page only wants featured projects (if none are featured it just uses all of them)
  if (projectList.dataset.featured === "true") {
    const featured = projects.filter(project => project.featured);
    if (featured.length > 0) {
      projects = featured;
    }
  }

  const limit = Number(projectList.dataset.limit) || projects.length;
  projects = projects.slice(0, limit);
  projectList.innerHTML = projects.map(projectCard).join("");

  // filter buttons, only on projects.html
  const filterBox = document.getElementById("project-filters");

  if (filterBox) {
    const categories = [];
    for (const project of projects) {
      if (project.category && !categories.includes(project.category)) {
        categories.push(project.category);
      }
    }

    let buttons = filterButton("All", "all", projects.length, true);
    for (const category of categories) {
      const count = projects.filter(project => project.category === category).length;
      buttons += filterButton(category, makeSlug(category), count, false);
    }
    filterBox.innerHTML = buttons;

    filterBox.addEventListener("click", event => {
      const clicked = event.target.closest(".filter-btn");
      if (!clicked) return;

      const filter = clicked.dataset.filter;

      filterBox.querySelectorAll(".filter-btn").forEach(button => {
        const isActive = button === clicked;
        button.classList.toggle("is-active", isActive);
        button.setAttribute("aria-pressed", isActive);
      });

      projectList.querySelectorAll(".project-card").forEach(card => {
        card.hidden = filter !== "all" && card.dataset.category !== filter;
        if (!card.hidden) {
          card.classList.add("is-visible");
        }
      });
    });
  }
}


// Mobile menu
const header = document.getElementById("site-header");
const menuButton = document.getElementById("nav-toggle");

function setMenu(open) {
  header.classList.toggle("is-open", open);
  menuButton.setAttribute("aria-expanded", open);
  menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

menuButton.addEventListener("click", () => {
  setMenu(!header.classList.contains("is-open"));
});

// close it after clicking a link or pressing Escape
document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => setMenu(false));
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    setMenu(false);
  }
});


// Fade things in as you scroll down (skipped if the visitor has reduced motion turned on)
const fadeItems = document.querySelectorAll(".section-head, .about-text, .stat, .expertise-card, .timeline-item, .cert-card, .project-card, .contact-item, .contact-form");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reduceMotion) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: "0px 0px -6% 0px", threshold: 0.06 });

  fadeItems.forEach(item => {
    item.classList.add("reveal");

    // cards next to each other come in one after the other
    const position = [...item.parentElement.children].indexOf(item);
    item.style.transitionDelay = Math.min(position, 5) * 60 + "ms";

    observer.observe(item);
  });
}


// Contact form
const form = document.getElementById("contact-form");

if (form) {
  form.addEventListener("submit", async event => {
    event.preventDefault();

    const statusText = form.querySelector(".form-status");
    const formData = new FormData(form);
    const name = formData.get("name");
    const email = formData.get("email");
    const message = formData.get("message");
    const endpoint = portfolio.contactForm.endpoint;

    // once I have a backend this sends the message there
    if (endpoint) {
      statusText.textContent = "Sending…";
      try {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, message })
        });
        if (!response.ok) {
          throw new Error(response.statusText);
        }
        form.reset();
        statusText.textContent = "Thanks! I'll get back to you soon.";
      } catch (error) {
        statusText.textContent = "That didn't send. Please email me directly instead.";
      }
      return;
    }

    // no backend yet, so open the visitor's email app with the message filled in
    const gmail = portfolio.socials.find(social => social.network === "gmail");
    const to = gmail ? gmail.value : "";
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n${name} (${email})`);
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
    statusText.textContent = "Opening your email app…";
  });
}
