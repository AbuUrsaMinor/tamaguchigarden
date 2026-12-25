# Instructions for Copilot
* Use PowerShell syntax. Run commands on separate lines and keep each program's documented flags.
* When you are choosing or installing libraries (or choosing libraries), always do a web search first to ensure you are using up-to-date libraries and install them correctly.
* Repeatedly build the project while adding new features
* Repeatedly analyse the project structure to find duplicated code and dead code
* When you cannot delete a file, or when you do not see any output, it is likely caused by the environment. Tell the user and ask him to fix it.

# About the project
The project is a web application that uses the following technologies:
* React
* Vite 
* Tailwind CSS v4 using the @tailwindcss/vite plugin in [vite.config.ts](../vite.config.ts)
* Three.js and WebGL 2
* TypeScript
* Node.js
* PWA

Read [the session handoff](../docs/handoff.md) and [the current plan](../docs/plan.md). The Focus-mode requirements are historical. See [the engineering guide](../docs/engineering.md) for testing and save compatibility.

# Deployment
GitHub Pages serves the root of `gh-pages`. Pushing to `main` updates source and documentation only.
