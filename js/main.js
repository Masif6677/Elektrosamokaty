import { scootersData, scooterSvgs } from "./data.js";

const savedTheme = localStorage.getItem("site-theme");
if (savedTheme === "dark") {
  document.documentElement.setAttribute("data-theme", "dark");
}

function initThemeToggle() {
  const toggleBtn = document.getElementById("theme-toggle");
  if (!toggleBtn) return;

  const updateButtonLabel = () => {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    toggleBtn.textContent = isDark ? "☀️ Светлая тема" : "🌙 Тёмная тема";
  };

  updateButtonLabel();

  toggleBtn.addEventListener("click", () => {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    if (isDark) {
      document.documentElement.removeAttribute("data-theme");
      localStorage.setItem("site-theme", "light");
    } else {
      document.documentElement.setAttribute("data-theme", "dark");
      localStorage.setItem("site-theme", "dark");
    }
    updateButtonLabel();
  });
}

function openScooterModal(scooterId) {
  const scooter = scootersData.find((item) => item.id === Number(scooterId));
  const modal = document.getElementById("scooter-modal");
  if (!scooter || !modal) return;

  document.getElementById("modal-badge").textContent = scooter.categoryLabel;
  document.getElementById("modal-title").textContent = scooter.name;
  document.getElementById("modal-visual").innerHTML = scooterSvgs[scooter.category] || scooterSvgs.city;
  document.getElementById("modal-overview").textContent = scooter.fullOverview;
  document.getElementById("modal-pros").textContent = scooter.pros;
  document.getElementById("modal-cons").textContent = scooter.cons;

  document.getElementById("modal-specs").innerHTML = `
    <div class="modal__spec-box"><span class="modal__spec-label">Макс. скорость</span><span class="modal__spec-value">до ${scooter.speed} км/ч</span></div>
    <div class="modal__spec-box"><span class="modal__spec-label">Запас хода</span><span class="modal__spec-value">до ${scooter.range} км</span></div>
    <div class="modal__spec-box"><span class="modal__spec-label">Мощность / Масса</span><span class="modal__spec-value">${scooter.power} Вт / ${scooter.weight} кг</span></div>
    <div class="modal__spec-box"><span class="modal__spec-label">Колёса</span><span class="modal__spec-value">${scooter.wheels}</span></div>
    <div class="modal__spec-box"><span class="modal__spec-label">Подвеска</span><span class="modal__spec-value">${scooter.suspension}</span></div>
    <div class="modal__spec-box"><span class="modal__spec-label">Тормоза и защита</span><span class="modal__spec-value">${scooter.brakes} · ${scooter.waterproof}</span></div>
  `;

  modal.classList.add("modal--open");
  document.body.style.overflow = "hidden";
}

function initModal() {
  const modal = document.getElementById("scooter-modal");
  const closeBtn = document.getElementById("modal-close");
  if (!modal || !closeBtn) return;

  const closeModal = () => {
    modal.classList.remove("modal--open");
    document.body.style.overflow = "";
  };

  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("modal--open")) {
      closeModal();
    }
  });
}

function initCatalog() {
  const catalogContainer = document.getElementById("scooters-catalog");
  const categorySelect = document.getElementById("filter-category");
  const searchInput = document.getElementById("filter-search");
  if (!catalogContainer) return;

  function renderCards(items) {
    if (items.length === 0) {
      catalogContainer.innerHTML = '<p style="text-align:center; grid-column: 1/-1; color: var(--text-muted);">По вашему запросу модели не найдены.</p>';
      return;
    }

    catalogContainer.innerHTML = items.map((item) => `
      <article class="card card--interactive" data-scooter-id="${item.id}" tabindex="0" role="button" aria-label="Подробнее о ${item.name}">
        <div class="card__visual">${scooterSvgs[item.category] || scooterSvgs.city}</div>
        <div class="card__body">
          <div>
            <span class="card__badge">${item.categoryLabel}</span>
            <h3 class="card__title">${item.name}</h3>
            <p class="card__desc">${item.description}</p>
          </div>
          <div>
            <ul class="card__specs">
              <li>Скорость: до ${item.speed} км/ч · Запас хода: ${item.range} км</li>
              <li>Мощность: ${item.power} Вт · Масса: ${item.weight} кг</li>
            </ul>
            <div class="card__more-hint"><span>Подробнее о модели</span><span>→</span></div>
          </div>
        </div>
      </article>
    `).join("");
  }

  catalogContainer.addEventListener("click", (e) => {
    const card = e.target.closest("[data-scooter-id]");
    if (card) openScooterModal(card.getAttribute("data-scooter-id"));
  });

  catalogContainer.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      const card = e.target.closest("[data-scooter-id]");
      if (card) {
        e.preventDefault();
        openScooterModal(card.getAttribute("data-scooter-id"));
      }
    }
  });

  function applyFilters() {
    const category = categorySelect ? categorySelect.value : "all";
    const query = searchInput ? searchInput.value.trim().toLowerCase() : "";

    const filtered = scootersData.filter((scooter) => {
      const matchesCategory = category === "all" || scooter.category === category;
      const matchesQuery =
        scooter.name.toLowerCase().includes(query) ||
        scooter.description.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });

    renderCards(filtered);
  }

  if (categorySelect) categorySelect.addEventListener("change", applyFilters);
  if (searchInput) searchInput.addEventListener("input", applyFilters);

  renderCards(scootersData);
}

function initScooterPicker() {
  const pickerForm = document.getElementById("scooter-picker-form");
  const resultBox = document.getElementById("picker-result");
  const resultTitle = document.getElementById("picker-result-title");
  const resultText = document.getElementById("picker-result-text");
  const resultModel = document.getElementById("picker-result-model");
  if (!pickerForm || !resultBox) return;

  pickerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const distance = document.getElementById("picker-distance").value;
    const road = document.getElementById("picker-road").value;
    const carry = document.getElementById("picker-carry").value;

    let recommendedId = 1;
    let classTitle = "";
    let advice = "";

    if (carry === "often" && road !== "rough") {
      recommendedId = distance === "short" ? 2 : 4;
      classTitle = "Рекомендуемый класс: Лёгкий компактный самокат (13–16 кг)";
      advice = "Поскольку самокат придётся часто переносить в транспорте или по лестнице, главным критерием выступает малый вес и компактный складной механизм.";
    } else if (road === "rough" || (distance === "long" && carry === "never")) {
      recommendedId = distance === "long" ? 5 : 3;
      classTitle = "Рекомендуемый класс: Внедорожный самокат с энергоёмкой подвеской";
      advice = "Для неровных покрытий, брусчатки и затяжных подъёмов необходимы колёса от 9 дюймов с развитым протектором, пружинная или эластомерная подвеска и повышенный крутящий момент.";
    } else {
      recommendedId = road === "smooth" ? 6 : 1;
      classTitle = "Рекомендуемый класс: Дальнобойный городской круизер (10″ колёса)";
      advice = "Оптимальный баланс комфорта и автономности для города: бескамерные 10-дюймовые шины, двойная амортизация и батарея с запасом хода от 60 км.";
    }

    const model = scootersData.find((item) => item.id === recommendedId) || scootersData[0];

    resultTitle.textContent = classTitle;
    resultText.textContent = advice;
    resultModel.innerHTML = `
      <div>
        <div style="font-size: 0.78rem; color: var(--accent-primary); font-weight: 700; text-transform: uppercase;">Подходящая модель</div>
        <div style="font-weight: 700; font-size: 1.05rem;">${model.name}</div>
        <div style="font-size: 0.85rem; color: var(--text-muted);">Запас хода: до ${model.range} км · Мощность: ${model.power} Вт · Вес: ${model.weight} кг</div>
      </div>
      <button type="button" class="btn btn--outline" id="picker-open-modal">Подробный обзор</button>
    `;

    resultBox.style.display = "block";

    const openModalBtn = document.getElementById("picker-open-modal");
    if (openModalBtn) {
      openModalBtn.addEventListener("click", () => openScooterModal(model.id));
    }
  });
}

function initFeedbackForm() {
  const feedbackForm = document.getElementById("feedback-form");
  const feedbackResult = document.getElementById("feedback-result");
  if (!feedbackForm || !feedbackResult) return;

  feedbackForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const userName = document.getElementById("user-name").value.trim();
    const topic = document.getElementById("user-topic").value;

    feedbackResult.style.display = "block";
    feedbackResult.innerHTML = `Спасибо, <strong>${userName}</strong>! Ваше обращение по теме «${topic}» зарегистрировано в клиентской сессии.`;
    feedbackForm.reset();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initModal();
  initCatalog();
  initScooterPicker();
  initFeedbackForm();
});
