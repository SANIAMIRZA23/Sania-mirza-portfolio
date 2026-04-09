const projects = [
    {
        title: "Stationary E-Commerce Website",
        description: "A dynamic e-commerce website for stationery products using HTML, CSS, and JavaScript with API fetching, DOM updates, product display, and interactive UI features.",
        link: "https://saniamirza23.github.io/Stationary-Ecommerce-Website/"
    },
    {
        title: "E-Commerce Website API",
        description: "An e-commerce website integrated with API-based data fetching, displaying products dynamically and handling user interaction through JavaScript DOM manipulation.",
        link: "https://saniamirza23.github.io/Ecommerce-Website-API/"
    },
    {
        title: "Quiz App",
        description: "An interactive quiz application with multiple questions, answer validation, scoring system, and dynamic UI updates using JavaScript.",
        link: "https://saniamirza23.github.io/QuizApp/"
    },
    {
        title: "Basic Quiz Game",
        description: "A simple browser-based quiz game built with HTML, CSS, and JavaScript featuring question handling and score calculation.",
        link: "https://saniamirza23.github.io/Basic-QuizGame/"
    },
    {
        title: "JS Keyboard Controlled Game",
        description: "A browser game developed with JavaScript where users control gameplay through keyboard input and interactive movement logic.",
        link: "https://saniamirza23.github.io/Keyboard-Controlled-Game/"
    },
    {
        title: "Nexcent Homepage Clone",
        description: "A responsive clone of the Nexcent homepage focused on layout structure, clean design, responsiveness, and frontend styling.",
        link: "https://saniamirza23.github.io/Nexcent-Homepage-Clone/"
    },
    {
        title: "Down Website Clone",
        description: "A responsive frontend clone project that recreates the layout and styling of the Down website using HTML and CSS.",
        link: "https://saniamirza23.github.io/Down-website-Clone/"
    },
    {
        title: "Real Calculator",
        description: "A functional calculator project built with JavaScript and DOM manipulation for performing real-time arithmetic operations.",
        link: "https://saniamirza23.github.io/Real-Calculator/"
    },
    {
        title: "Music Player",
        description: "A functional music player built using HTML, CSS, and JavaScript with interactive controls and clean UI structure.",
        link: "https://saniamirza23.github.io/CodeAlpha_Music-Player/"
    }
];

const projectsContainer = document.getElementById("projects-container");

projects.forEach((project) => {
    const col = document.createElement("div");
    col.className = "col-md-6 col-lg-4";

    col.innerHTML = `
    <div class="project-card">
      <h5>${project.title}</h5>
      <p>${project.description}</p>
      <a href="${project.link}" target="_blank" class="btn project-btn">View Project</a>
    </div>
  `;

    projectsContainer.appendChild(col);
});

const downloadCvBtn = document.getElementById("downloadCvBtn");

downloadCvBtn.addEventListener("click", () => {
    setTimeout(() => {
        Swal.fire({
            title: "CV Download Started",
            text: "Your CV is being downloaded successfully.",
            icon: "success",
            confirmButtonText: "OK",
            background: "#0f172a",
            color: "#ffffff",
            confirmButtonColor: "#0ea5e9"
        });
    }, 300);
});