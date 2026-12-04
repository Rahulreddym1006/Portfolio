// Functions that turn the data from data.js into HTML.
// Every card type has its own function, so a new project or job
// always looks the same as the others.

function icon(name, extraClass) {
  let classes = "icon";
  if (extraClass) {
    classes += " " + extraClass;
  }
  return `<svg class="${classes}" aria-hidden="true" focusable="false"><use href="#i-${name}"></use></svg>`;
}

// links to other websites open in a new tab
function newTab(url) {
  if (url.startsWith("http")) {
    return ' target="_blank" rel="noopener noreferrer"';
  }
  return "";
}

// "Password Generator" -> "PG"
function getInitials(text) {
  const words = text.split(" ").filter(word => word !== "");
  return words.slice(0, 2).map(word => word[0].toUpperCase()).join("");
}

// "Web app" -> "web-app", used for the project filter buttons
function makeSlug(text) {
  return text.toLowerCase().replaceAll(" ", "-");
}

function dateRange(start, end) {
  if (start === end) {
    return start;
  }
  return `${start} &ndash; ${end}`;
}

// on the home page "index.html#about" can just be "#about" so it scrolls instead of reloading
function navHref(href, page) {
  if (page === "home" && href.startsWith("index.html#")) {
    return href.replace("index.html", "");
  }
  return href;
}

function tagList(tags) {
  if (!tags || tags.length === 0) {
    return "";
  }
  const items = tags.map(tag => `<li class="tag">${tag}</li>`).join("");
  return `<ul class="tag-list">${items}</ul>`;
}

function bulletPoints(points) {
  if (!points || points.length === 0) {
    return "";
  }
  const items = points.map(point => `<li>${point}</li>`).join("");
  return `<ul class="timeline-points">${items}</ul>`;
}

// company or school name, as a link if it has a url
function orgName(name, url) {
  if (url) {
    return `<a class="timeline-org" href="${url}"${newTab(url)}>${name}${icon("arrow-up-right")}</a>`;
  }
  return `<span class="timeline-org">${name}</span>`;
}


function navBar(page) {
  const profile = portfolio.profile;

  let links = "";
  for (const link of portfolio.nav) {
    const isActive = link.page === page;
    let classes = "nav-link";
    if (link.cta) classes += " nav-cta";
    if (isActive) classes += " is-active";
    const current = isActive ? ' aria-current="page"' : "";
    links += `<a class="${classes}" href="${navHref(link.href, page)}"${current}>${link.label}</a>`;
  }

  return `
    <div class="container header-inner">
      <a class="brand" href="${page === "home" ? "#top" : "index.html"}" aria-label="${profile.name}, home">
        <span class="brand-mark" aria-hidden="true">${profile.initials}</span>
        <span class="brand-name">${profile.name}</span>
      </a>
      <button id="nav-toggle" class="nav-toggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="site-nav">
        <span class="nav-toggle-bar"></span><span class="nav-toggle-bar"></span>
      </button>
      <nav id="site-nav" class="site-nav" aria-label="Main">${links}</nav>
    </div>`;
}

function socialIcon(social) {
  return `
    <li class="social-item"><a class="social-link" data-network="${social.network}" href="${social.url}"${newTab(social.url)} aria-label="${social.label}" title="${social.label}">${icon(social.network)}</a></li>`;
}

// the tiles at the top of the home page
function heroSection() {
  const profile = portfolio.profile;

  const roles = profile.roles
    .map(role => `<span class="hero-role-item">${role}</span>`)
    .join('<span class="hero-role-sep" aria-hidden="true">&times;</span>');

  // resume button if I've added a resume, otherwise a contact button
  let secondButton = `<a class="btn btn-secondary" href="#contact">Get in touch</a>`;
  if (profile.resume) {
    secondButton = `<a class="btn btn-secondary" href="${profile.resume}" download>${icon("download")}Résumé</a>`;
  }

  let photo = "";
  if (profile.photo) {
    photo = `<img class="avatar-img" src="${profile.photo}" alt="Portrait of ${profile.name}" width="800" height="800" onerror="this.remove()">`;
  }

  return `
    <div class="container hero-inner">
      <div class="hero-content">
        <div class="hero-meta">
          <p class="hero-status"><span class="status-dot" aria-hidden="true"></span>${profile.availability}</p>
          <p class="hero-location">${icon("map-pin")}${profile.location}</p>
        </div>
        <div class="hero-heading">
          <h1 class="hero-title">${profile.name}</h1>
          <p class="hero-role">${roles}</p>
        </div>
        <p class="hero-tagline">${profile.tagline}</p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="projects.html">View projects${icon("arrow-right")}</a>
          ${secondButton}
        </div>
        <ul id="social-links" class="social-links" aria-label="Social links">${portfolio.socials.map(socialIcon).join("")}</ul>
      </div>
      <div class="hero-media">
        <div id="avatar" class="avatar">
          <span class="avatar-initials" aria-hidden="true">${profile.initials}</span>
          ${photo}
        </div>
      </div>
    </div>`;
}

function statCard(stat) {
  return `
    <li class="stat"><span class="stat-value">${stat.value}</span><span class="stat-label">${stat.label}</span></li>`;
}

function expertiseCard(kind, card) {
  let groups = "";
  for (const group of card.groups) {
    groups += `
      <div class="skill-group">
        <h4 class="skill-group-title">${group.title}</h4>
        ${tagList(group.items)}
      </div>`;
  }

  return `
    <article id="expertise-${kind}" class="expertise-card" data-kind="${kind}">
      <div class="expertise-head">
        <span class="expertise-icon">${icon(card.icon)}</span>
        <h3 class="expertise-title">${card.title}</h3>
        <p class="expertise-text">${card.text}</p>
      </div>
      <div id="skills-${kind}" class="skill-groups">${groups}</div>
    </article>`;
}

function jobItem(job) {
  const badge = job.type ? `<span class="timeline-badge">${job.type}</span>` : "";
  const place = job.location ? `<span class="timeline-place">${job.location}</span>` : "";
  const summary = job.summary ? `<p class="timeline-text">${job.summary}</p>` : "";

  return `
    <li class="timeline-item experience-item">
      <div class="timeline-meta">
        <span class="timeline-date">${dateRange(job.start, job.end || "Present")}</span>
        ${badge}
      </div>
      <div class="timeline-body">
        <h3 class="timeline-title">${job.role}</h3>
        <p class="timeline-subtitle">${orgName(job.company, job.companyUrl)}${place}</p>
        ${summary}
        ${bulletPoints(job.highlights)}
        ${tagList(job.tags)}
      </div>
    </li>`;
}

function educationItem(school) {
  const badge = school.grade ? `<span class="timeline-badge">${school.grade}</span>` : "";
  const place = school.location ? `<span class="timeline-place">${school.location}</span>` : "";
  const summary = school.summary ? `<p class="timeline-text">${school.summary}</p>` : "";

  return `
    <li class="timeline-item education-item">
      <div class="timeline-meta">
        <span class="timeline-date">${dateRange(school.start, school.end)}</span>
        ${badge}
      </div>
      <div class="timeline-body">
        <h3 class="timeline-title">${school.degree}</h3>
        <p class="timeline-subtitle">${orgName(school.school, school.schoolUrl)}${place}</p>
        ${summary}
        ${bulletPoints(school.highlights)}
        ${tagList(school.tags)}
      </div>
    </li>`;
}

function certCard(cert) {
  let title = cert.title;
  if (cert.courseUrl) {
    // wrap the last word and the arrow together so the arrow never ends up alone on a new line
    const words = cert.title.split(" ");
    const lastWord = words.pop();
    const firstWords = words.length > 0 ? words.join(" ") + " " : "";
    title = `<a class="cert-title-link" href="${cert.courseUrl}"${newTab(cert.courseUrl)}>${firstWords}<span class="nowrap">${lastWord}${icon("arrow-up-right")}</span></a>`;
  }

  const date = cert.date ? `<span class="cert-date">${cert.date}</span>` : "";
  const summary = cert.summary ? `<p class="cert-text">${cert.summary}</p>` : "";
  const verifyLink = cert.url ? `<a class="cert-link" href="${cert.url}"${newTab(cert.url)}>${icon("badge-check")}Verify credential</a>` : "";

  return `
    <li class="cert-card">
      <span class="cert-icon">${icon("award")}</span>
      <div class="cert-body">
        <p class="cert-meta"><span class="cert-issuer">${cert.issuer}</span>${date}</p>
        <h3 class="cert-title">${title}</h3>
        ${summary}
        ${tagList(cert.skills)}
        ${verifyLink}
      </div>
    </li>`;
}

// index is the card's position in the list, it gives each placeholder a different colour
function projectCard(project, index) {
  const links = project.links || {};
  // picture and title go to the live demo if there is one
  const mainLink = links.live || links.caseStudy || links.code;

  let media = `<span class="project-placeholder" aria-hidden="true"><span class="project-placeholder-text">${getInitials(project.title)}</span></span>`;
  if (project.image) {
    media = `<img class="project-image" src="${project.image}" alt="Screenshot of ${project.title}" loading="lazy">`;
  }

  let mediaBox = `<div class="project-media">${media}</div>`;
  let title = project.title;
  if (mainLink) {
    mediaBox = `<a class="project-media" href="${mainLink}"${newTab(mainLink)} tabindex="-1" aria-hidden="true">${media}</a>`;
    title = `<a href="${mainLink}"${newTab(mainLink)}>${project.title}</a>`;
  }

  let buttons = "";
  if (links.live) {
    buttons += `<a class="project-link" data-kind="live" href="${links.live}"${newTab(links.live)}>${icon("external")}Live demo</a>`;
  }
  if (links.code) {
    buttons += `<a class="project-link" data-kind="code" href="${links.code}"${newTab(links.code)}>${icon("github")}Code</a>`;
  }
  if (links.caseStudy) {
    buttons += `<a class="project-link" data-kind="caseStudy" href="${links.caseStudy}"${newTab(links.caseStudy)}>${icon("file-text")}Case study</a>`;
  }

  let impact = "";
  if (project.impact) {
    impact = `<p class="project-impact">${icon("trending-up")}<span><strong class="project-impact-label">Business impact</strong> ${project.impact}</span></p>`;
  }

  const linksRow = buttons ? `<div class="project-links">${buttons}</div>` : "";
  const hue = (220 + index * 67) % 360;

  return `
    <li class="project-card" data-category="${makeSlug(project.category)}" style="--hue:${hue}">
      ${mediaBox}
      <div class="project-body">
        <p class="project-meta"><span class="project-category">${project.category}</span><span class="project-year">${project.year}</span></p>
        <h3 class="project-title">${title}</h3>
        <p class="project-summary">${project.summary}</p>
        ${impact}
        ${tagList(project.tags)}
        ${linksRow}
      </div>
    </li>`;
}

function filterButton(label, value, count, isActive) {
  return `
    <button class="filter-btn${isActive ? " is-active" : ""}" type="button" data-filter="${value}" aria-pressed="${isActive}">${label}<span class="filter-count">${count}</span></button>`;
}

function contactCard(social) {
  return `
    <li class="contact-item">
      <a class="contact-link" data-network="${social.network}" href="${social.url}"${newTab(social.url)}>
        <span class="contact-icon">${icon(social.network)}</span>
        <span class="contact-meta"><span class="contact-label">${social.label}</span><span class="contact-value">${social.value}</span></span>
        ${icon("arrow-up-right", "contact-arrow")}
      </a>
    </li>`;
}

function footerSection() {
  const year = new Date().getFullYear();
  return `
    <div class="container footer-inner">
      <p class="footer-note">&copy; <span class="footer-year">${year}</span> ${portfolio.profile.name}. Built with HTML, CSS &amp; JavaScript.</p>
      <ul class="social-links footer-social" aria-label="Social links">${portfolio.socials.map(socialIcon).join("")}</ul>
      <a class="back-to-top" href="#top">Back to top${icon("arrow-up")}</a>
    </div>`;
}
