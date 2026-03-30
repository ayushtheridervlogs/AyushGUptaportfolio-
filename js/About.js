const aboutTabs = document.querySelectorAll(".tab");
const aboutContent = document.querySelectorAll(".tab-content");

document.addEventListener("DOMContentLoaded", () => {
  if (aboutTabs) {
    aboutTabs[0].click();
  }
});

aboutTabs.forEach((tab) => {
  tab.addEventListener("click", (e) => {
    e.preventDefault();

    aboutTabs.forEach((a) => a.classList.remove("active"));
    tab.classList.add("active");

    aboutContent.forEach((c) => c.classList.remove("active"));

    document.getElementById(tab.dataset.section).classList.add("active");

    if (tab.dataset.section === "experience") {
      const experiences = document.querySelector(".experience-list");

      const experienceList = [
         {
          id: 1,
          date: "2023 - 2024",
          position: "Coffee World ",
          details:
            "Built responsive and optimized UIs using HTML, CSS, Java Script and Collaborated with backend using python and  to integrate APIs and improve user experience.",
        }
      ];

      const experienceContent = experienceList
        .map((ele) => {
          return `
            <div class="experience-box" key="${ele?.id}">
              <h4>${ele?.date}</h4>
              <h3>${ele?.position}</h3>

              <div class="company-name">
                <span></span>
                <p>${ele?.company}</p>
              </div>

              <p>${ele?.details}</p>
            </div>
        `;
        })
        .join("");

      if (experiences) {
        experiences.innerHTML = experienceContent;
      }
    } else if (tab.dataset.section === "education") {
      const education = document.querySelector(".education-list");

      const educationList = [
        {
          id: 1,
          date: "2020 - 2023",
          degree: "BSC ( Bachlore of Science) - Statistics",
          institution: "Mumbai University",
          details:
            "Studied core subjects like Statistics, using R-programming and excel and etc  Operating Systems. Built multiple academic projects using R-program,SQL,Excel and work on upgrad skill .",
        },
        {
    id: 2,
          date: "2021 - 2022",
          degree: "Higher Secondary Education (HSC - Electronic Science)",
          institution: "Viva College Junior College, Virar Mumbai",
          details:
            "Focused on Physics, Chemistry, and Mathematics. and Electronic  Developed a strong foundation in logical thinking and problem-solving.",
   },
        {
         id: 3,
          date: "2019 - 2020",
          degree: "Secondary School Certificate (SSC)",
          institution: "Uthkarsha Vidyalay High School, Banglore",
          details:
            "Completed basic schooling with distinction. Actively participated in computer clubs and tech-related events.",
        },

      ];

      const educationContent = educationList
        .map((ele) => {
          return `
            <div class="experience-box" key="${ele?.id}">
              <h4>${ele?.date}</h4>
              <h3>${ele?.degree}</h3>

              <div class="company-name">
                <span></span>
                <p>${ele?.institution}</p>
              </div>

              <p>${ele?.details}</p>
            </div>
        `;
        })
        .join("");

      if (education) {
        education.innerHTML = educationContent;
      }
    } else if (tab.dataset.section === "skills") {
      const skills = document.querySelector(".skill-list");

      const skillList = [
        {
          id: 1,
          name: "HTML - Hyper Text Markup Language",
          icon: "assets/skills/html.png",
        },
        {
          id: 2,
          name: "CSS - Cascading Style Sheet",
          icon: "assets/skills/css.png",
        },
        {
          id: 3,
          name: "JavaScript",
          icon: "assets/skills/js.png",
        },
       
        {
          id: 4,
          name: "Bootstrap",
          icon: "assets/skills/bootstrap.png",
        },
        {
          id: 5,
          name: "Node JS",
          icon: "assets/skills/node.png",
        },
        {
          id: 6,
          name: "React JS",
          icon: "assets/skills/react.png",
        },

        {
          id: 6,
          name: "React JS",
          icon: "assets/skills/database.png",
        },
      ];

      const skillContent = skillList
        .map((ele) => {
          return `
            <div class="skill-box" key=${ele?.id}>
              <img 
              src=${ele?.icon}
              alt="${ele?.name}"
              title="${ele?.name}"
              loading="lazy"/>
            </div>
        `;
        })
        .join("");

      if (skills) {
        skills.innerHTML = skillContent;
      }
    } else if (tab.dataset.section === "about-me") {
      const myInfo = document.querySelector(".my-info");

      const infoList = [
        {
          id: 1,
          key: "Name : ",
          value: "Ayush Gupta",
        },
        {
          id: 2,
          key: "Country : ",
          value: "India",
        },
        {
          id: 3,
          key: "Industry : ",
          value: "Software & IT & Data Analyst",
        },
        {
          id: 4,
          key: "Experience on project : ",
          value: "1+ years",
        },
        {
          id: 5,
          key: "Address : ",
          value: " Dhawalgiri Apartement co-op housing society , near police station  ,Virar(E) Mumbai",
        },
      ];

      const infoContent = infoList
        .map((ele) => {
          return `
            <div class="info-box" key=${ele?.id}>
              <span>${ele?.key}</span>
              <span>${ele?.value}</span>
            </div>
        `;
        })
        .join("");

      if (myInfo) {
        myInfo.innerHTML = infoContent;
      }
    }
  });
});