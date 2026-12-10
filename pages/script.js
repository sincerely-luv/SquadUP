(function () {
  const reviews = document.querySelector("[data-reviews]");
  if (!reviews) return;

  const pages = Array.from(reviews.querySelectorAll("[data-reviews-page]"));
  const previousButton = reviews.querySelector("[data-reviews-prev]");
  const nextButton = reviews.querySelector("[data-reviews-next]");
  const status = reviews.querySelector("[data-reviews-status]");

  if (!pages.length || !previousButton || !nextButton) return;

  let currentPage = 0;

  function showPage(index) {
    currentPage = (index + pages.length) % pages.length;

    pages.forEach(function (page, pageIndex) {
      const isCurrent = pageIndex === currentPage;
      page.hidden = !isCurrent;
      page.classList.toggle("is-current", isCurrent);
      page.setAttribute("aria-label", "Страница " + (pageIndex + 1) + " из " + pages.length);
    });

    if (status) {
      status.textContent = "Страница " + (currentPage + 1) + " из " + pages.length;
    }
  }

  previousButton.addEventListener("click", function () {
    showPage(currentPage - 1);
  });

  nextButton.addEventListener("click", function () {
    showPage(currentPage + 1);
  });

  showPage(0);
})();
