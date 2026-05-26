document.addEventListener("DOMContentLoaded", () => {
  const roles = ["Data Analyst", "software Engineer"];

  const roleElement = document.getElementById("role");

  let roelIndex = 0;
  let letterIndex = 0;
  let typingInterval;

  function typingRole() {
    roleElement.style.opacity = 0;
    setTimeout(() => {
      roleElement.textContent = "";
      letterIndex = 0;

      typingInterval = setInterval(() => {
        if (letterIndex < roles[roelIndex].length) {
          roleElement.textContent += roles[roelIndex].charAt(letterIndex);
          letterIndex++;
        } else {
          clearInterval(typingInterval);
          setTimeout(() => {
            roelIndex = (roelIndex + 1) % roles.length;
            typingRole();
          }, 1000);
        }
      }, 150);

      roleElement.style.opacity = 1;
    }, 500);
  }

  typingRole();
});

document.addEventListener("DOMContentLoaded", () => {
  const filterButtons = document.querySelectorAll(".projects-list li");
  const projects = document.querySelectorAll(".peroject-box");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      const filter = button.getAttribute("data-filter");

      projects.forEach((project) => {
        if (
          filter === "all" ||
          project.getAttribute("data-category") === filter
        ) {
          project.classList.remove("hidden");
        } else {
          project.classList.add("hidden");
        }
      });
    });
  });
});


document.addEventListener("DOMContentLoaded", function () {
  const toggel = document.querySelector(".dark-light-btn");
  const HtmlElement = document.documentElement;

  const currentMode = localStorage.getItem("mode");

  if (currentMode === "light") {
    HtmlElement.classList.add("light-mode");
    toggel.innerHTML = "<i class='fa-regular fa-moon'> </i>";
  }

  toggel.addEventListener("click", () => {
    HtmlElement.classList.toggle("light-mode");

    // update  the button icon
    const islightmode = HtmlElement.classList.contains("light-mode");
    toggel.innerHTML = islightmode
      ? "<i class='fa-regular fa-moon'> </i>"
      : "<i class='fa-solid fa-sun'></i>";

    // save mode in  local storge

    localStorage.setItem("mode", islightmode ? "light" : "dark");
  });

  // nav auto a ctive on  their section

  const section = document.querySelectorAll("section");
  const navlink = document.querySelectorAll("ul li a");

  function setActivelink() {
    let currentsection = "";

    section.forEach((Section) => {
      const sectionTop = Section.offsetTop;
      const sectionheight = Section.offsetHeight;

      if (window.scrollY >= sectionTop - sectionheight / 2) {
        currentsection = Section.getAttribute("id");
      }navlink.forEach((link) => 
      {
        link.classList.remove("active");
        if(link.getAttribute("href") === `#${currentsection}`)
        {
          link.classList.add("active")
        }
      })
    });

  }

  window.addEventListener("scroll" , setActivelink)
});


// Aos JS

AOS.init();
