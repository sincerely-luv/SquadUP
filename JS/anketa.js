(function () {
  const modal = document.querySelector("[data-contact-modal]");
  if (!modal) return;

  const openButton = document.querySelector("[data-contact-open]");
  const form = modal.querySelector("[data-contact-form]");
  const input = modal.querySelector("[data-contact-input]");
  const closeButtons = modal.querySelectorAll("[data-contact-close]");
  const panels = {
    form: modal.querySelector('[data-contact-panel="form"]'),
    error: modal.querySelector('[data-contact-panel="error"]'),
    success: modal.querySelector('[data-contact-panel="success"]')
  };

  if (!openButton || !form || !input || !panels.form || !panels.error || !panels.success) {
    return;
  }

  let previousFocus = null;
  let timer = 0;

  function setPanel(name) {
    Object.keys(panels).forEach(function (key) {
      panels[key].hidden = key !== name;
    });
  }

  function focusPanel(name) {
    if (name === "form") {
      input.focus();
      return;
    }

    panels[name].focus();
  }

  function openModal() {
    previousFocus = document.activeElement;
    setPanel("form");
    modal.hidden = false;
    document.body.classList.add("is-modal-open");
    input.focus();
  }

  function closeModal() {
    window.clearTimeout(timer);
    modal.hidden = true;
    document.body.classList.remove("is-modal-open");
    form.reset();
    setPanel("form");

    if (previousFocus && typeof previousFocus.focus === "function") {
      previousFocus.focus();
    }
  }

  function showError() {
    setPanel("error");
    focusPanel("error");
    window.clearTimeout(timer);
    timer = window.setTimeout(function () {
      setPanel("form");
      input.focus();
    }, 2500);
  }

  function showSuccess() {
    setPanel("success");
    focusPanel("success");
    window.clearTimeout(timer);
    timer = window.setTimeout(closeModal, 4000);
  }

  function getFocusable(panel) {
    return Array.from(
      panel.querySelectorAll(
        'button:not([disabled]), input:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
      )
    ).filter(function (element) {
      return element.offsetParent !== null;
    });
  }

  openButton.addEventListener("click", openModal);
  closeButtons.forEach(function (button) {
      button.addEventListener("click", closeModal);
  });

  modal.addEventListener("click", function (event) {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (modal.hidden) return;

    if (event.key === "Escape") {
      closeModal();
      return;
    }

    if (event.key !== "Tab") return;

    const activePanelName = Object.keys(panels).find(function (key) {
      return !panels[key].hidden;
    });

    if (!activePanelName) return;

    const focusable = getFocusable(panels[activePanelName]);

    if (!focusable.length) {
      event.preventDefault();
      focusPanel(activePanelName);
      return;
    }

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!input.value.trim()) {
      showError();
      return;
    }

    showSuccess();
  });
})();
