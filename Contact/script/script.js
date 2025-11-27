
  const hamburger = document.querySelector(".hamburger");
  const navBar = document.querySelector(".navigation-bar");

  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("open");
    navBar.classList.toggle("active");
  });

  /* Submenu */
  document.querySelectorAll(".has-sub").forEach(item => {
    item.addEventListener("click", () => {
      item.classList.toggle("open");
    });
  });

