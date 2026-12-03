# Srushti Katkar | Portfolio

A responsive personal portfolio showcasing my projects, skills, and background as an aspiring Software Engineer, built with React.js and Tailwind-style custom CSS.

**Live site:** [https://portfolio-6i2t.vercel.app/]



## About

I'm a Computer Engineering student (B.Tech, 2023-2027) who builds full-stack applications with Java, Spring Boot, React.js, and MySQL. This portfolio brings together my projects, skills, and contact details in one place.

## Features

- Responsive layout that works on mobile, tablet, and desktop
- Animated sections and transitions using Framer Motion
- Project showcase with category filters (Full Stack, Java, React.js, Machine Learning, HTML & CSS)
- Featured project card with live demo and source code links
- Skills section grouped by backend, frontend, database, and tools
- Contact section for recruiters and collaborators


## Tech Stack

- **Frontend:** React.js, JavaScript, CSS3
- **Animation and icons:** Framer Motion, Lucide React
- **Deployment:** Vercel 
- **Tools:** Git, GitHub, VS Code

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm

### Run locally

```bash
# Clone the repository
git clone https://github.com/Srushti2225/Portfolio.git
cd Portfolio

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open the local URL printed in the terminal (usually `http://localhost:5173`).

### Build for production

```bash
npm run build
npm run preview
```

## Project Structure

```text
src/
  components/
    Hero.jsx
    About.jsx
    Skills.jsx
    Projects.jsx
    Contact.jsx
  App.jsx
  main.jsx
public/
  projects/        # project screenshots
```


## Adding a New Project

Add an object to `projectsData` in `src/components/Projects.jsx`:

```javascript
{
  id: 7,
  title: "Project Name",
  categories: ["Full Stack"],
  description: "One or two lines on what it does.",
  image: "/projects/project-name.png",
  tags: ["Java", "Spring Boot"],
  demoLink: "https://...",   // optional
  codeLink: "https://...",   // optional
}
```

## Contact

- Email: srushtikatkar69@gmail.com
- LinkedIn: https://www.linkedin.com/in/srushti-katkar-032936293/
- GitHub: [srushti2225](https://github.com/srushti2225)

## License

This project is open source under the [MIT License](LICENSE). Feel free to take inspiration, but please don't copy the content or personal details as your own.