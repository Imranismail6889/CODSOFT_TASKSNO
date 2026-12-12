# Sprout — Online Quiz Maker

Sprout is a responsive, dark-themed quiz maker built with plain HTML, CSS, and JavaScript. It runs without a build step or external service.

## Run locally

From this folder, run:

```sh
node serve.mjs
```

Then open <http://localhost:4173>.

## Features

- Browse six starter quizzes, search by topic, and filter by category.
- Create quizzes with multiple-choice questions and marked correct answers.
- Choose a relaxed round or a 15 or 30 second question timer.
- Get instant answer feedback, a final score, and a question-by-question review.
- Save favorites and keep a score history with a local demo account.
- Share a quiz link that includes the quiz data, so others can take it on their devices.
- Responsive layout, keyboard shortcut `Ctrl/⌘ + K`, reduced-motion support, and animated details.

Quiz drafts, saved quizzes, and demo profiles stay in the browser's local storage. Accounts are local demo accounts; they do not sync between devices. Share links carry the quiz content itself.

## Deploy

The repository's GitHub Pages workflow copies this folder to `/quiz%20maker/` on every push to `main`. The public page is <https://imranismail6889.github.io/CODSOFT_TASKSNO/quiz%20maker/>.
