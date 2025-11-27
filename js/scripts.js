$(function () {
  // animation hero
  $("h1")
    .css({
      opacity: 0,
    })
    .animate({ opacity: 1 }, 2000);

  $(".hero_descr")
    .css({
      opacity: 0,
    })
    .animate({ opacity: 1 }, 4000);

  // mobail menu
  $(".cross").hide();
  $(".menu").hide();
  $(".hamburger").on("click", function () {
    $(".nav_list_mobail li").on("click", function () {
      $(".cross").hide();
      $(".menu").hide();
      $(".hamburger").show();
      $("body").removeClass("no-scroll");
    });
    $(".menu").slideToggle("slow", function () {
      $(".hamburger").hide();
      $(".cross").show();
      $("body").addClass("no-scroll");
    });
  });

  $(".cross").on("click", function () {
    $(".menu").slideToggle("slow", function () {
      $(".cross").hide();
      $(".hamburger").show();
      $("body").removeClass("no-scroll");
    });
  });
});



// ========numbers==========
const counters = document.querySelectorAll(".count-up");

const animateCount = (el) => {
  const target = +el.dataset.target;
  const duration = 1500;
  const startTime = performance.now();

  const update = (currentTime) => {
    const progress = Math.min((currentTime - startTime) / duration, 1);
    el.textContent = Math.floor(progress * target);

    if (progress < 1) {
      requestAnimationFrame(update);
    }
  };

  requestAnimationFrame(update);
};

const observer = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.3,
  }
);

counters.forEach((counter) => observer.observe(counter));

// animation card
const cards = document.querySelectorAll(".tariff_card");

const observerCard = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.2,
  }
);

cards.forEach((card) => observerCard.observe(card));

//animation companies
const companiesForm = document.querySelectorAll(".companies_left");

const observerForm = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 1,
  }
);

companiesForm.forEach((card) => observerForm.observe(card));
