const playerData = {
  p1ng: {
    name: "joker",
    role: "FORTNITE DIVISION",
    image: "assets/p1ng.jpg",
    achievements: [
      "PR Asia 157位（2026年10月3日更新）",
      "FNCS Major 2 Grand Final 39位"
    ],
    socials: [
      { label: "X", url: "https://x.com/ag1yei3ahp" }
    ]
  },
  guppa: {
    name: "guppafv",
    role: "FORTNITE DIVISION",
    image: "assets/guppa_new.jpg",
    achievements: [
      "PR Asia 235位（2026年10月3日更新）",
      "ソロ ビクトリーカップ 決勝 6位"
    ],
    socials: [
      { label: "X", url: "https://x.com/BackFxxks" },
      { label: "YouTube", url: "https://www.youtube.com/@guppafv" }
    ]
  },
  makaron: {
    name: "マカロン",
    role: "FORTNITE DIVISION",
    image: "assets/makaron.jpg",
    achievements: [
      "PR Asia 563位（2026年10月3日更新）",
      "FNCS Div2 21位"
    ],
    socials: [
      { label: "X", url: "https://x.com/makaroonv" }
    ]
  }
};

const focusableSelector = "a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])";

const setPageInteraction = (disabled, excludedElement) => {
  document.querySelectorAll("body > header, body > main, body > footer").forEach((element) => {
    if (element === excludedElement) {
      return;
    }
    if (disabled) {
      element.setAttribute("inert", "");
    } else {
      element.removeAttribute("inert");
    }
  });
};

const createFocusTrap = (container, close) => (event) => {
  if (event.key === "Escape") {
    event.preventDefault();
    close();
    return;
  }
  if (event.key !== "Tab") {
    return;
  }
  const focusableElements = [...container.querySelectorAll(focusableSelector)].filter((element) => !element.hidden);
  if (!focusableElements.length) {
    event.preventDefault();
    return;
  }
  const first = focusableElements[0];
  const last = focusableElements[focusableElements.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
};

const initializeMenu = () => {
  const toggle = document.querySelector("[data-menu-toggle]");
  const navigation = document.querySelector("[data-nav]");
  if (!toggle || !navigation) {
    return;
  }

  let trapHandler;

  const closeMenu = (restoreFocus = true) => {
    toggle.classList.remove("is-open");
    navigation.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "メニューを開く");
    document.body.classList.remove("menu-open");
    setPageInteraction(false, navigation);
    if (trapHandler) {
      navigation.removeEventListener("keydown", trapHandler);
    }
    if (restoreFocus) {
      toggle.focus();
    }
  };

  const openMenu = () => {
    toggle.classList.add("is-open");
    navigation.classList.add("is-open");
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "メニューを閉じる");
    document.body.classList.add("menu-open");
    document.querySelectorAll("body > main, body > footer").forEach((element) => element.setAttribute("inert", ""));
    trapHandler = createFocusTrap(navigation, closeMenu);
    navigation.addEventListener("keydown", trapHandler);
    navigation.querySelector("a")?.focus();
  };

  toggle.addEventListener("click", () => {
    if (toggle.getAttribute("aria-expanded") === "true") {
      closeMenu();
    } else {
      openMenu();
    }
  });

  navigation.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => closeMenu(false)));

  window.addEventListener("resize", () => {
    if (window.innerWidth > 860 && toggle.getAttribute("aria-expanded") === "true") {
      closeMenu(false);
    }
  });
};

const initializePlayerModal = () => {
  const modal = document.querySelector("[data-modal]");
  if (!modal) {
    return;
  }

  const panel = modal.querySelector(".modal-panel");
  const closeButton = modal.querySelector("[data-modal-close]");
  const nameElement = modal.querySelector("#modal-name");
  const roleElement = modal.querySelector("[data-modal-role]");
  const photoElement = modal.querySelector("[data-modal-photo]");
  const achievementsElement = modal.querySelector("[data-modal-achievements]");
  const socialsElement = modal.querySelector("[data-modal-socials]");
  let triggerElement;
  let trapHandler;

  const closeModal = () => {
    modal.setAttribute("aria-hidden", "true");
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    setPageInteraction(false, modal);
    if (trapHandler) {
      panel.removeEventListener("keydown", trapHandler);
    }
    triggerElement?.focus();
  };

  const openModal = (playerKey, trigger) => {
    const player = playerData[playerKey];
    if (!player) {
      return;
    }
    triggerElement = trigger;
    nameElement.textContent = player.name;
    roleElement.textContent = player.role;
    photoElement.replaceChildren();
    const image = document.createElement("img");
    image.src = player.image;
    image.alt = `${player.name}選手`;
    image.width = 500;
    image.height = 500;
    photoElement.append(image);
    achievementsElement.replaceChildren(...player.achievements.map((achievement) => {
      const item = document.createElement("li");
      item.textContent = achievement;
      return item;
    }));
    socialsElement.replaceChildren(...player.socials.map((social) => {
      const link = document.createElement("a");
      link.className = "text-link";
      link.href = social.url;
      link.target = "_blank";
      link.rel = "noreferrer";
      link.textContent = social.label;
      return link;
    }));
    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    setPageInteraction(true, modal);
    trapHandler = createFocusTrap(panel, closeModal);
    panel.addEventListener("keydown", trapHandler);
    closeButton.focus();
  };

  document.querySelectorAll("[data-player]").forEach((button) => {
    button.addEventListener("click", () => openModal(button.dataset.player, button));
  });
  closeButton.addEventListener("click", closeModal);
  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });
};

const initializeContactForm = () => {
  const form = document.querySelector("[data-contact-form]");
  if (!form) {
    return;
  }

  const status = form.querySelector("[data-form-status]");
  const submitButton = form.querySelector("button[type='submit']");
  const typeField = form.querySelector("[data-contact-type]");
  const requestedType = new URLSearchParams(window.location.search).get("type");
  if (requestedType === "sponsor") {
    typeField.value = "スポンサー・企業連携";
  }

  const showError = (field, message) => {
    field.setAttribute("aria-invalid", "true");
    const error = form.querySelector(`[data-error-for='${field.id}']`);
    if (error) {
      error.textContent = message;
    }
  };

  const clearError = (field) => {
    field.removeAttribute("aria-invalid");
    const error = form.querySelector(`[data-error-for='${field.id}']`);
    if (error) {
      error.textContent = "";
    }
  };

  const validateField = (field) => {
    clearError(field);
    if (field.required && field.type === "checkbox" && !field.checked) {
      showError(field, "同意が必要です。");
      return false;
    }
    if (field.required && !field.value.trim()) {
      showError(field, "この項目を入力してください。");
      return false;
    }
    if (field.type === "email" && field.value && !field.validity.valid) {
      showError(field, "正しいメールアドレスを入力してください。");
      return false;
    }
    return true;
  };

  const fields = [...form.querySelectorAll("input:not([type='hidden']), select, textarea")];
  fields.forEach((field) => {
    field.addEventListener("blur", () => validateField(field));
    field.addEventListener("input", () => {
      if (field.getAttribute("aria-invalid") === "true") {
        validateField(field);
      }
    });
    field.addEventListener("change", () => {
      if (field.getAttribute("aria-invalid") === "true") {
        validateField(field);
      }
    });
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    status.textContent = "";
    status.className = "form-status";
    const invalidFields = fields.filter((field) => !validateField(field));
    if (invalidFields.length) {
      invalidFields[0].focus();
      status.textContent = "入力内容をご確認ください。";
      status.classList.add("is-error");
      return;
    }

    submitButton.disabled = true;
    submitButton.textContent = "送信中…";
    status.textContent = "送信しています。";

    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" }
      });
      if (!response.ok) {
        throw new Error("送信に失敗しました");
      }
      form.reset();
      status.textContent = "お問い合わせを送信しました。";
      status.className = "form-status is-success";
    } catch (error) {
      status.textContent = "送信できませんでした。時間をおいて、もう一度お試しください。";
      status.className = "form-status is-error";
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = "送信する";
    }
  });
};

initializeMenu();
initializePlayerModal();
initializeContactForm();
