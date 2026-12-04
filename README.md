# My portfolio

My personal portfolio site, built with plain HTML, CSS and JavaScript.

All the text (jobs, projects, education, links) lives in `js/data.js`. The pages are mostly empty and `js/main.js` fills them in when the page loads, so to add something new I only have to edit `data.js`.

## Running it locally

Because the pages load their content with JavaScript, open them through a local server instead of double clicking the file:

```bash
python -m http.server 5180
```

Then go to http://localhost:5180/

## Files

```
index.html        home page
projects.html     all projects, with filter buttons
work.html         full work history, certifications and education

css/style.css     all the styles

js/data.js        all my content
js/components.js  one function per card (project card, job, contact card...)
js/main.js        puts everything on the page, plus the menu, filters, form and scroll fade-in
js/icons.js       the svg icons

assets/           photo, favicon, and project screenshots go in assets/projects/
```

## Adding things

Copy an existing item in `js/data.js` and change it. For example a project:

```js
{
  title: "My New App",
  category: "Full-stack",
  year: "2026",
  summary: "What it does in one line.",
  impact: "What it changed or what I learned.",
  tags: ["React", "Node.js"],
  image: "assets/projects/my-new-app.jpg",
  links: { live: "https://...", code: "https://github.com/..." },
  featured: true
}
```

- `category` also becomes a filter button on projects.html
- `featured: true` shows it on the home page (up to 3)
- `image` is optional, without it the card gets a coloured box with the initials
- set `profile.resume` to `"assets/resume.pdf"` to get a resume button

The page titles and the `og:` tags at the top of each html file are not in `data.js`, so update those by hand.

## Publishing

1. Make a new repo on GitHub and push this folder to it.
2. On vercel.com, import the repo and click Deploy (no build settings needed).
3. Every push to `main` updates the live site.

## Next

- Rebuild it in React, with an Express backend.
- Make the contact form post to an Express route (`contactForm.endpoint` in `data.js`), instead of opening the email app.
- Connect my domain once I buy it.
