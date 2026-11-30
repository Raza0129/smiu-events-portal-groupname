# SMIU Events Portal

A responsive, multi-page front-end website built for the SMIU Student Affairs Office, allowing students to discover upcoming university events, explore student societies, view event details, register for activities, and contact the Student Affairs Office.

> Group Project — Advanced Front-End Web Development & GitHub Collaboration

## 1. Project Description

The SMIU Events Portal is a 6-page front-end website (no backend/database) that lets students:

- Browse upcoming events on the homepage and a dedicated Events page.
- Search events by title and filter them by category using JavaScript.
- View full event details, schedules, speakers, and participation rules.
- Explore and request to join student societies.
- Register for events through a validated multi-field form.
- Contact the Student Affairs Office and view the team behind the project.

## 2. Technologies Used

- HTML5 (semantic markup)
- CSS3 (custom properties, transitions, shadows, responsive layout)
- Bootstrap 5.3.3 (via CDN)
- Bootstrap Icons 1.11.3 (via CDN)
- Vanilla JavaScript (search, filtering, form validation, DOM rendering)
- Git & GitHub (branching, pull requests, code review)

## 3. Group Members

| Name | Roll Number | GitHub Username | Responsibility |
|------|--------------|------------------|-----------------|
| Member One Name | 2023-CS-01 | member-one-username | Team Lead, repo setup, `index.html` (Home), stats & carousel |
| Member Two Name | 2023-CS-02 | member-two-username | `events.html` + `event-details.html`, `js/events.js` |
| Member Three Name | 2023-CS-03 | member-three-username | `societies.html` + `register.html` |
| Member Four Name | 2023-CS-04 | member-four-username | `contact.html`, `js/forms.js` polish, README & screenshots |

> Replace the placeholder names, roll numbers, and GitHub usernames above with your actual group details before submission. See `TEAM-DISTRIBUTION.md` for the full workflow, branch names, and git commands assigned to each member.

## 4. Website Features

- Responsive Bootstrap navbar with active-page highlighting (shared across all 6 pages).
- Hero section with background image, heading, description, and call-to-action buttons.
- Bootstrap carousel featuring 3 highlighted events.
- Upcoming Events section with 4 event cards, pulled from a shared JS data source.
- "Why Join Our Events" section with 3 feature highlights and Bootstrap Icons.
- Animated statistics counters (total events, active societies, student participants).
- Events page with 12 event cards, responsive grid (1 / 2 / 4 columns), live search by title, category filter, and a striped/hoverable schedule table — all powered by vanilla JavaScript.
- Event Details page with a large banner, accordion (Schedule / Speakers / Rules), and a modal registration form with validation.
- Societies page with 8 society cards, membership alert banner, and a "Join Society" modal form.
- Registration page with a full Bootstrap form: text inputs, dropdowns, radio buttons, checkboxes, textarea, and terms checkbox, laid out 2 columns on desktop / 1 column on mobile, with client-side validation and a success message.
- Contact page with a validated contact form, office address/phone/email, an embedded map, and a "Meet the Team" section with 4 member cards.
- Consistent navbar and footer across all pages.
- Fully responsive from 360px (mobile) to 1200px+ (desktop), tested with Chrome DevTools device toolbar.

## 5. Project Folder Structure

```
smiu-events-portal/
│
├── index.html
├── events.html
├── event-details.html
├── societies.html
├── register.html
├── contact.html
│
├── css/
│   └── style.css
│
├── js/
│   ├── main.js        (navbar highlighting, stats counters, back-to-top)
│   ├── events.js       (event data, grid rendering, search, filter, event details)
│   └── forms.js        (registration, society join, and contact form validation)
│
├── images/
│   ├── events/
│   ├── societies/
│   └── team/
│
├── README.md
└── TEAM-DISTRIBUTION.md
```

> Event, society, and team images currently load from placeholder/Unsplash URLs so the site works immediately. Replace them with local files in `images/events/`, `images/societies/`, and `images/team/` and update the `src` attributes (events are centralized in `js/events.js`).

## 6. How to Run the Website

1. Clone the repository:
   ```
   git clone https://github.com/<your-username>/smiu-events-portal-groupname.git
   ```
2. Open the project folder.
3. Open `index.html` directly in a browser, **or** serve it locally (recommended, e.g. with the VS Code "Live Server" extension or XAMPP) so relative paths and the map embed behave consistently.
4. Navigate the site using the navbar: Home → Events → Societies → Register → Contact.

No build step, package installation, or backend server is required — all dependencies (Bootstrap, Bootstrap Icons, Google Fonts) load from CDNs.

## 7. Screenshots

> Add screenshots here before submission.

- Homepage — Desktop: `screenshots/home-desktop.png`
- Homepage — Mobile: `screenshots/home-mobile.png`
- Events page: `screenshots/events.png`
- Event Details page: `screenshots/event-details.png`
- Societies page: `screenshots/societies.png`
- Registration page: `screenshots/register.png`
- Contact page: `screenshots/contact.png`

## 8. GitHub Teamwork Process

- One repository, `smiu-events-portal-groupname`, created by the team lead with all group members and the instructor (`Hassan-Raza0`) added as collaborators.
- No one worked directly on `main`. Each member worked on their own feature branch (see `TEAM-DISTRIBUTION.md` for exact branch names and command sequences).
- Each member made multiple, descriptively-named commits (e.g. "Add responsive homepage navbar", "Implement category filtering with JavaScript").
- Every member opened at least one Pull Request and reviewed at least one teammate's Pull Request with meaningful comments before merging into `main`.
- Issues raised during review were fixed by the PR author before merge.

## 9. Merge Conflict — What Happened

**What caused the conflict:** Two members edited the shared `css/style.css` file at the same time on different branches — one adjusting the `.event-card` hover styles, the other adjusting `:root` color variables in the same section of the file.

**Files affected:** `css/style.css`

**How it was resolved:** When the second branch was merged into `main`, Git flagged a conflict in `css/style.css` because both branches changed overlapping lines. The team opened the conflicted file, reviewed both sets of changes side by side, manually combined them (keeping both the updated color variables and the updated hover effect), removed the conflict markers (`<<<<<<<`, `=======`, `>>>>>>>`), tested the page in the browser to confirm both changes worked together, then committed the resolved file and pushed.

**What the team learned:** Coordinating who touches shared files (especially `css/style.css`) and pulling the latest `main` before starting new work reduces conflicts. When conflicts do happen, resolving them carefully — rather than picking one side and discarding the other — preserves everyone's work and keeps the team's git history honest.

## 10. Testing Checklist

- [ ] All six pages open correctly and link to each other.
- [ ] Navbar and footer are identical and functional on every page.
- [ ] Images load with descriptive `alt` text.
- [ ] Search and category filtering work on the Events page.
- [ ] Registration, society join, and contact forms validate required fields and show success messages.
- [ ] Bootstrap modals, accordion, and carousel function correctly.
- [ ] Site is responsive at 360px, 768px, and 1200px+ with no horizontal scrolling.
- [ ] No broken links or missing files.
- [ ] No JavaScript errors in the browser console.
- [ ] Every member's commits and PRs are visible in the GitHub contribution history.
