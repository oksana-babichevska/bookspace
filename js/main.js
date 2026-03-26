document.addEventListener("DOMContentLoaded", () => {
  const footerDate = document.querySelector("#footer-date");
  if (footerDate) {
    const today = new Date();
    footerDate.textContent = today.toLocaleDateString("uk-UA");
  }

  const themeBtn = document.querySelector("#theme-toggle");
  if (themeBtn) {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      document.body.classList.add("dark-theme");
    }

    themeBtn.addEventListener("click", () => {
      document.body.classList.toggle("dark-theme");
      const currentTheme = document.body.classList.contains("dark-theme") ? "dark" : "light";
      localStorage.setItem("theme", currentTheme);
    });
  }

  const burgerBtn = document.querySelector("#burger-btn");
  const siteNav = document.querySelector("#site-nav");
  if (burgerBtn && siteNav) {
    burgerBtn.addEventListener("click", () => {
      siteNav.classList.toggle("open");
      const isOpen = siteNav.classList.contains("open");
      burgerBtn.setAttribute("aria-expanded", String(isOpen));
    });
  }

  const moreBtn = document.querySelector("#show-more-btn");
  const hiddenText = document.querySelector("#hidden-text");
  if (moreBtn && hiddenText) {
    moreBtn.addEventListener("click", () => {
      hiddenText.classList.toggle("open");
      moreBtn.textContent = hiddenText.classList.contains("open") ? "Приховати" : "Показати більше";
    });
  }

  const navLinks = document.querySelectorAll("nav a");
  navLinks.forEach((link) => {
    link.addEventListener("mouseenter", () => {
      link.classList.add("nav-hover");
    });

    link.addEventListener("mouseleave", () => {
      link.classList.remove("nav-hover");
    });
  });

  let fontSize = 16;
  document.addEventListener("keydown", (event) => {
    if (event.key === "ArrowUp") {
      fontSize += 1;
      document.body.style.fontSize = `${fontSize}px`;
    }
    if (event.key === "ArrowDown") {
      fontSize = Math.max(12, fontSize - 1);
      document.body.style.fontSize = `${fontSize}px`;
    }
  });

  const form = document.querySelector("#contact-form");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = document.querySelector("#name");
      const email = document.querySelector("#email");
      const message = document.querySelector("#message");
      const result = document.querySelector("#form-result");

      let valid = true;

      document.querySelectorAll(".error-text").forEach((el) => {
        el.textContent = "";
      });
      document.querySelectorAll(".error").forEach((el) => {
        el.classList.remove("error");
      });

      if (name.value.trim().length < 3) {
        valid = false;
        name.classList.add("error");
        document.querySelector("#name-error").textContent = "Ім’я повинно містити мінімум 3 символи.";
      }

      if (!email.value.includes("@") || !email.value.includes(".")) {
        valid = false;
        email.classList.add("error");
        document.querySelector("#email-error").textContent = "Введіть коректний email.";
      }

      if (message.value.trim().length < 10) {
        valid = false;
        message.classList.add("error");
        document.querySelector("#message-error").textContent = "Повідомлення повинно містити мінімум 10 символів.";
      }

      if (valid) {
        console.log({
          name: name.value,
          email: email.value,
          message: message.value
        });

        localStorage.setItem("userName", name.value);
        result.textContent = "Форма успішно надіслана!";
        form.reset();
      } else {
        result.textContent = "";
      }
    });
  }

  const main = document.querySelector("main");
  if (main) {
    const newParagraph = document.createElement("p");
    newParagraph.textContent = "Дякуємо, що відвідали BookSpace!";
    newParagraph.className = "dynamic-note";
    main.append(newParagraph);
  }

  const cards = document.querySelectorAll(".book-card");
  cards.forEach((card) => {
    card.style.border = "2px solid #E67E22";
  });
});
