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

const formatNewsDate = (dateValue) => {
  const [year, month, day] = dateValue.split("-");
  return `${Number(year)}年${Number(month)}月${Number(day)}日`;
};

const loadNews = async () => {
  const response = await fetch("data/news.json", { cache: "no-cache" });
  if (!response.ok) {
    throw new Error("お知らせを取得できませんでした");
  }
  const news = await response.json();
  return news
    .filter((article) => article.published === true)
    .sort((first, second) => second.date.localeCompare(first.date));
};

const createNewsCard = (article) => {
  const link = document.createElement("a");
  link.className = "news-card";
  link.href = `article.html?id=${encodeURIComponent(article.id)}`;
  link.setAttribute("aria-label", `${article.title}の記事を読む`);

  const imageWrapper = document.createElement("span");
  imageWrapper.className = "news-card-image";
  const image = document.createElement("img");
  image.src = getSafeUrl(article.thumbnail)?.href || "assets/weiser-logo.png";
  image.alt = "";
  image.width = 1720;
  image.height = 1080;
  image.loading = "lazy";
  imageWrapper.append(image);

  const body = document.createElement("span");
  body.className = "news-card-body";
  const meta = document.createElement("span");
  meta.className = "news-card-meta";
  const time = document.createElement("time");
  time.dateTime = article.date;
  time.textContent = formatNewsDate(article.date);
  const category = document.createElement("span");
  category.className = "news-category";
  category.textContent = article.category;
  meta.append(time, category);
  const title = document.createElement("span");
  title.className = "news-card-title";
  title.textContent = article.title;
  body.append(meta, title);
  link.append(imageWrapper, body);
  return link;
};

const initializeNewsLists = async () => {
  const lists = [...document.querySelectorAll("[data-news-list]")];
  if (!lists.length) {
    return;
  }

  let articles;
  try {
    articles = await loadNews();
  } catch (error) {
    lists.forEach((list) => {
      list.replaceChildren();
      const message = document.createElement("p");
      message.className = "news-empty";
      message.textContent = "お知らせを読み込めませんでした。時間をおいて再度お試しください。";
      list.append(message);
    });
    return;
  }

  const renderList = (list, category = "すべて") => {
    const filtered = category === "すべて"
      ? articles
      : articles.filter((article) => article.category === category);
    const limit = Number(list.dataset.newsLimit || 0);
    const visible = limit > 0 ? filtered.slice(0, limit) : filtered;
    list.replaceChildren();
    if (!visible.length) {
      const message = document.createElement("p");
      message.className = "news-empty";
      message.textContent = category === "すべて"
        ? "現在掲載中のお知らせはありません。"
        : "このカテゴリーのお知らせはありません。";
      list.append(message);
      return;
    }
    list.append(...visible.map(createNewsCard));
  };

  lists.forEach((list) => renderList(list));
  const filters = document.querySelector("[data-news-filters]");
  const fullList = lists.find((list) => !list.dataset.newsLimit);
  if (filters && fullList) {
    filters.querySelectorAll("[data-category]").forEach((button) => {
      button.addEventListener("click", () => {
        filters.querySelectorAll("[data-category]").forEach((item) => {
          item.setAttribute("aria-pressed", String(item === button));
        });
        renderList(fullList, button.dataset.category);
      });
    });
  }
};

const getSafeUrl = (value) => {
  try {
    const url = new URL(value.trim(), window.location.href);
    if (url.protocol !== "http:" && url.protocol !== "https:") {
      return null;
    }
    return url;
  } catch (error) {
    return null;
  }
};

const appendMarkdownInline = (container, text) => {
  const pattern = /(!?\[[^\]]*\]\([^)]+\)|\*\*[^*]+\*\*)/g;
  let lastIndex = 0;
  for (const match of text.matchAll(pattern)) {
    if (match.index > lastIndex) {
      container.append(document.createTextNode(text.slice(lastIndex, match.index)));
    }
    const token = match[0];
    const imageMatch = token.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    const linkMatch = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    const boldMatch = token.match(/^\*\*([^*]+)\*\*$/);
    if (imageMatch) {
      const safeUrl = getSafeUrl(imageMatch[2]);
      if (safeUrl) {
        const image = document.createElement("img");
        image.className = "markdown-image";
        image.src = safeUrl.href;
        image.alt = imageMatch[1];
        image.loading = "lazy";
        container.append(image);
      } else {
        container.append(document.createTextNode(token));
      }
    } else if (linkMatch) {
      const safeUrl = getSafeUrl(linkMatch[2]);
      if (safeUrl) {
        const link = document.createElement("a");
        link.className = "text-link";
        link.href = safeUrl.href;
        link.textContent = linkMatch[1];
        if (safeUrl.origin !== window.location.origin) {
          link.target = "_blank";
          link.rel = "noreferrer";
        }
        container.append(link);
      } else {
        container.append(document.createTextNode(token));
      }
    } else if (boldMatch) {
      const strong = document.createElement("strong");
      strong.textContent = boldMatch[1];
      container.append(strong);
    }
    lastIndex = match.index + token.length;
  }
  if (lastIndex < text.length) {
    container.append(document.createTextNode(text.slice(lastIndex)));
  }
};

const splitMarkdownTableRow = (line) => {
  let value = line.trim();
  if (value.startsWith("|")) {
    value = value.slice(1);
  }
  if (value.endsWith("|")) {
    value = value.slice(0, -1);
  }
  return value.split("|").map((cell) => cell.trim());
};

const isMarkdownTableSeparator = (line) => {
  const cells = splitMarkdownTableRow(line);
  return cells.length > 0 && cells.every((cell) => /^:?-{3,}:?$/.test(cell));
};

const renderMarkdown = (markdown) => {
  const fragment = document.createDocumentFragment();
  const lines = markdown.replace(/\r\n?/g, "\n").split("\n");
  let index = 0;

  while (index < lines.length) {
    const line = lines[index];
    if (!line.trim()) {
      index += 1;
      continue;
    }

    const headingMatch = line.match(/^(#{1,6})\s+(.+)$/);
    if (headingMatch) {
      const heading = document.createElement(`h${headingMatch[1].length}`);
      appendMarkdownInline(heading, headingMatch[2]);
      fragment.append(heading);
      index += 1;
      continue;
    }

    if (line.includes("|") && index + 1 < lines.length && isMarkdownTableSeparator(lines[index + 1])) {
      const wrapper = document.createElement("div");
      wrapper.className = "article-table-wrap";
      const table = document.createElement("table");
      const head = document.createElement("thead");
      const headRow = document.createElement("tr");
      splitMarkdownTableRow(line).forEach((value) => {
        const cell = document.createElement("th");
        appendMarkdownInline(cell, value);
        headRow.append(cell);
      });
      head.append(headRow);
      table.append(head);
      const body = document.createElement("tbody");
      index += 2;
      while (index < lines.length && lines[index].includes("|") && lines[index].trim()) {
        const row = document.createElement("tr");
        splitMarkdownTableRow(lines[index]).forEach((value) => {
          const cell = document.createElement("td");
          appendMarkdownInline(cell, value);
          row.append(cell);
        });
        body.append(row);
        index += 1;
      }
      table.append(body);
      wrapper.append(table);
      fragment.append(wrapper);
      continue;
    }

    const unorderedMatch = line.match(/^\s*[-*]\s+(.+)$/);
    const orderedMatch = line.match(/^\s*\d+\.\s+(.+)$/);
    if (unorderedMatch || orderedMatch) {
      const ordered = Boolean(orderedMatch);
      const list = document.createElement(ordered ? "ol" : "ul");
      const listPattern = ordered ? /^\s*\d+\.\s+(.+)$/ : /^\s*[-*]\s+(.+)$/;
      while (index < lines.length) {
        const itemMatch = lines[index].match(listPattern);
        if (!itemMatch) {
          break;
        }
        const item = document.createElement("li");
        appendMarkdownInline(item, itemMatch[1]);
        list.append(item);
        index += 1;
      }
      fragment.append(list);
      continue;
    }

    const paragraphLines = [line.trim()];
    index += 1;
    while (index < lines.length && lines[index].trim()) {
      const next = lines[index];
      const nextIsBlock = /^(#{1,6})\s+/.test(next)
        || /^\s*[-*]\s+/.test(next)
        || /^\s*\d+\.\s+/.test(next)
        || (next.includes("|") && index + 1 < lines.length && isMarkdownTableSeparator(lines[index + 1]));
      if (nextIsBlock) {
        break;
      }
      paragraphLines.push(next.trim());
      index += 1;
    }
    const paragraph = document.createElement("p");
    appendMarkdownInline(paragraph, paragraphLines.join(" "));
    fragment.append(paragraph);
  }

  return fragment;
};

const loadMarkdown = async (path) => {
  const safeUrl = getSafeUrl(path);
  if (!safeUrl || safeUrl.origin !== window.location.origin) {
    throw new Error("本文ファイルのパスが不正です");
  }
  const response = await fetch(safeUrl.href, { cache: "no-cache" });
  if (!response.ok) {
    throw new Error("本文を取得できませんでした");
  }
  return response.text();
};

const createMarkdownExcerpt = (markdown) => markdown
  .replace(/!\[[^\]]*\]\([^)]+\)/g, "")
  .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
  .replace(/[#*_>|-]/g, " ")
  .replace(/\s+/g, " ")
  .trim()
  .slice(0, 160);

const initializeNewsArticle = async () => {
  const articleElement = document.querySelector("[data-news-article]");
  if (!articleElement) {
    return;
  }
  const container = articleElement.querySelector(".article-container");
  const articleId = new URLSearchParams(window.location.search).get("id");
  let articles = [];
  try {
    articles = await loadNews();
  } catch (error) {
    container.innerHTML = '<p class="news-empty">記事を読み込めませんでした。時間をおいて再度お試しください。</p><a class="text-link article-back" href="news.html">お知らせ一覧に戻る</a>';
    return;
  }
  const article = articles.find((item) => item.id === articleId);
  if (!article) {
    document.title = "記事が見つかりません | Weiser Osaka";
    container.innerHTML = '<h1 class="article-title">記事が見つかりません</h1><p>指定された記事は公開されていないか、削除された可能性があります。</p><a class="text-link article-back" href="news.html">お知らせ一覧に戻る</a>';
    return;
  }

  let markdown;
  try {
    markdown = await loadMarkdown(article.bodyPath);
  } catch (error) {
    container.innerHTML = '<p class="news-empty">記事本文を読み込めませんでした。時間をおいて再度お試しください。</p><a class="text-link article-back" href="news.html">お知らせ一覧に戻る</a>';
    return;
  }

  document.title = `${article.title} | Weiser Osaka`;
  const description = createMarkdownExcerpt(markdown) || article.title;
  document.querySelector('meta[name="description"]')?.setAttribute("content", description);
  document.querySelector('meta[property="og:title"]')?.setAttribute("content", article.title);
  document.querySelector('meta[property="og:description"]')?.setAttribute("content", description);
  document.querySelector('meta[property="og:image"]')?.setAttribute("content", new URL(article.thumbnail, window.location.href).href);
  document.querySelector('meta[property="og:url"]')?.setAttribute("content", window.location.href);
  document.querySelector('link[rel="canonical"]')?.setAttribute("href", window.location.href);

  container.replaceChildren();
  const meta = document.createElement("div");
  meta.className = "article-meta";
  const time = document.createElement("time");
  time.dateTime = article.date;
  time.textContent = formatNewsDate(article.date);
  const category = document.createElement("span");
  category.className = "news-category";
  category.textContent = article.category;
  meta.append(time, category);
  const title = document.createElement("h1");
  title.className = "article-title";
  title.textContent = article.title;
  const image = document.createElement("img");
  image.className = "article-image";
  image.src = getSafeUrl(article.thumbnail)?.href || "assets/weiser-logo.png";
  image.alt = article.title;
  image.width = 1720;
  image.height = 1080;
  const body = document.createElement("div");
  body.className = "article-body";
  body.append(renderMarkdown(markdown));
  const backLink = document.createElement("a");
  backLink.className = "text-link article-back";
  backLink.href = "news.html";
  backLink.textContent = "お知らせ一覧に戻る";
  container.append(meta, title, image, body, backLink);
};

initializeMenu();
initializePlayerModal();
initializeContactForm();
initializeNewsLists();
initializeNewsArticle();
