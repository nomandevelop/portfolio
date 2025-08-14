// Skills dynamically load
const skills = ["HTML", "CSS", "Bootstrap", "JavaScript (DOM)", "Python", "Django", "MySQL"];
const skillsContainer = document.getElementById("skills");
skills.forEach(skill => {
  const badge = document.createElement("span");
  badge.className = "badge bg-primary";
  badge.textContent = skill;
  skillsContainer.appendChild(badge);
});

// Projects dynamically load
const projects = [
  {
    title: "Portfolio Website",
    description: "A responsive personal portfolio website built with HTML, CSS, and Bootstrap.",
    image: "images/project1.png",
    link: "#"
  },
  {
    title: "Coming Soon",
    description: "A blog application built with Django and Bootstrap.",
    image: "images/project2.png",
    link: "#"
  },
  {
    title: "Coming Soon",
    description: "An online store built with Django.",
    image: "images/project3.png",
    link: "#"
  }
];

const projectList = document.getElementById("project-list");
projects.forEach(proj => {
  const col = document.createElement("div");
  col.className = "col-md-4";
  col.innerHTML = `
    <div class="card shadow-sm h-100">
      <img src="${proj.image}" class="card-img-top" alt="${proj.title}">
      <div class="card-body">
        <h5 class="card-title">${proj.title}</h5>
        <p class="card-text">${proj.description}</p>
        <a href="${proj.link}" target="_blank" class="btn btn-primary">View</a>
      </div>
    </div>
  `;
  projectList.appendChild(col);
});
