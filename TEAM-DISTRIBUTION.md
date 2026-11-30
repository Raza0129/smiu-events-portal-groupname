# Team Distribution Guide — SMIU Events Portal (4 Members)

This file is a working guide for the group, not part of the graded deliverable itself (though it's fine to keep it in the repo). It splits the already-built project into 4 clear ownership slices so every member has real files to branch, commit, and open a Pull Request for — satisfying the "individual contribution visible on GitHub" requirement.

The website files already exist (built by the team lead as a starting scaffold). Each member's job now is to: create their branch, make real edits/improvements to their assigned files, commit several times with meaningful messages, push, open a PR, and review a teammate's PR.

## 0. One-time setup (Team Lead only)

1. Create a **public or private** GitHub repo named `smiu-events-portal-groupname` (replace `groupname`).
2. Push this existing project folder as the initial commit on `main`:
   ```bash
   cd smiu-events-portal
   git init
   git add .
   git commit -m "Initial project scaffold: all 6 pages, shared CSS/JS, README"
   git branch -M main
   git remote add origin https://github.com/<team-lead-username>/smiu-events-portal-groupname.git
   git push -u origin main
   ```
3. On GitHub → Settings → Collaborators, add:
   - All 3 teammates
   - The instructor: **Hassan-Raza0** (https://github.com/Hassan-Raza0)
4. Share the repo URL with the group.

## 1. Ownership split

| Member | Branch name | Primary files owned | Also touches (shared) |
|---|---|---|---|
| Member 1 (Team Lead) | `feature/homepage` | `index.html` | `css/style.css`, `js/main.js` |
| Member 2 | `feature/events-pages` | `events.html`, `event-details.html`, `js/events.js` | `css/style.css` |
| Member 3 | `feature/societies-register` | `societies.html`, `register.html` | `css/style.css`, `js/forms.js` |
| Member 4 | `feature/contact-docs` | `contact.html`, `README.md` (screenshots/team info) | `css/style.css`, `js/forms.js` |

Each member should pull the latest `main` before branching:
```bash
git checkout main
git pull origin main
git checkout -b feature/<your-branch-name>
```

## 2. What each member should actually change

Don't just re-save the existing files — make real, visible improvements so your commits mean something and you can explain them in the demo:

- **Member 1 (Home):** Replace the hero background image with a real campus photo, fine-tune hero copy, adjust stats numbers to match your group's real event/society counts, tweak carousel styling.
- **Member 2 (Events):** Add/adjust events in `EVENTS_DATA` (js/events.js) with your own details, refine the search/filter UX, improve the event-details layout and accordion content.
- **Member 3 (Societies/Register):** Add real society details and images, adjust the registration form fields/validation messages, improve mobile layout.
- **Member 4 (Contact):** Fill in real team member photos/roll numbers/GitHub usernames in `contact.html`, replace the map location if needed, write the final README sections (screenshots, testing checklist).

## 3. Commit requirements (per member)

Each member must make **at least 5 commits** with meaningful messages on their branch. Example sequence for Member 2:

```bash
git add events.html
git commit -m "Build responsive events grid with Bootstrap columns"

git add js/events.js
git commit -m "Implement category filtering with JavaScript"

git add js/events.js
git commit -m "Implement live search by event title"

git add event-details.html
git commit -m "Add accordion for schedule, speakers, and rules"

git add css/style.css
git commit -m "Add hover effects and shadows for event cards"
```

Avoid messages like `update`, `final`, `changes`.

## 4. Pull Requests

When a member's branch is ready:
```bash
git push -u origin feature/<your-branch-name>
```
Then on GitHub, open a Pull Request into `main` with a short description of what was built.

**Review assignment** (so everyone both opens and reviews a PR):

| Reviewer | Reviews PR from |
|---|---|
| Member 2 | Member 1 |
| Member 3 | Member 2 |
| Member 4 | Member 3 |
| Member 1 | Member 4 |

Reviewers must actually open the changed files, leave at least one substantive comment (e.g. a bug, an accessibility issue, a suggestion), and only approve after the author addresses it.

## 5. The required merge conflict (css/style.css)

To genuinely demonstrate a merge conflict without breaking the site:

1. Two members (e.g. Member 1 and Member 2), **before pulling each other's latest changes**, each edit the **same lines** in `css/style.css` — for example, both change the `:root` color values or both modify `.event-card:hover`.
2. The first one merges into `main` with no conflict.
3. When the second one tries to merge, Git will report a conflict in `css/style.css`.
4. Resolve it by opening the file, looking at both `<<<<<<<` / `=======` / `>>>>>>>` blocks, and manually combining both sets of changes (don't just delete one side).
5. Test the site in the browser, commit the resolved file, and push.
6. Document what happened in `README.md` section 9 (already drafted — update it with your real details).

## 6. Final checklist before submission

- [ ] All 4 members have their own branch with 5+ meaningful commits.
- [ ] All 4 members opened a PR and reviewed a teammate's PR.
- [ ] The css/style.css merge conflict happened and is documented in README.md.
- [ ] Placeholder names/roll numbers/GitHub usernames in `contact.html` and `README.md` are replaced with real info.
- [ ] Placeholder images in `js/events.js`, `societies.html`, and `contact.html` are swapped for local files in `images/` (optional but recommended).
- [ ] Instructor (`Hassan-Raza0`) has collaborator access.
- [ ] Site tested at 360px / 768px / 1200px in Chrome DevTools.
- [ ] Team lead submits the repo URL + all members' names/roll numbers/GitHub usernames on Google Classroom.
