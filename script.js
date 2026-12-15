/*================ GOOGLE ANALYTICS =================++++++++++++++++*/

function loadAnalytics() {
  if (window.gaLoaded) return;

  window.gaLoaded = true;

  const script = document.createElement("script");
  script.async = true;
  script.src = "https://www.googletagmanager.com/gtag/js?id=G-P2K17Z6B4E";
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];

  function gtag() {
    dataLayer.push(arguments);
  }

  window.gtag = gtag;

  gtag("js", new Date());

  gtag("config", "G-P2K17Z6B4E", {
    anonymize_ip: true,
  });
}

// ================= SCROLL LOCK FIX =================

window.addEventListener("load", () => {
  requestAnimationFrame(() => {
    window.scrollTo(0, 0);

    // Убираем фокус с элементов
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  });
});

document.addEventListener("DOMContentLoaded", () => {
  /* =========================
          HAMBURGER MENU
  ========================== */

  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("nav-menu");
  const closeBtn = document.getElementById("menu-close");

  if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => {
      navMenu.classList.add("active");
      document.body.classList.add("menu-open");
    });

    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("active");
        document.body.classList.remove("menu-open");
      });
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      navMenu?.classList.remove("active");
      document.body.classList.remove("menu-open");
    });
  }

  /* =========================
          LANGUAGE SWITCH
  ========================== */

  function switchLang(lang) {
    const path = window.location.pathname;

    if (lang === "ru") {
      window.location.href = path.replace("/ro/", "/ru/");
    } else {
      window.location.href = path.replace("/ru/", "/ro/");
    }
  }

  const langToggle = document.querySelector(".lang-toggle");
  if (langToggle) {
    langToggle.addEventListener("click", () => {
      const next = langToggle.dataset.lang === "ro" ? "ru" : "ro";
      switchLang(next);
    });
  }

  const mobileToggle = document.querySelector(".mobile-lang-toggle");

  if (mobileToggle) {
    mobileToggle.addEventListener("click", () => {
      const next = mobileToggle.dataset.lang === "ro" ? "ru" : "ro";
      switchLang(next);
    });

    const isRU = window.location.pathname.includes("/ru/");
    mobileToggle.dataset.lang = isRU ? "ru" : "ro";

    const ro = mobileToggle.querySelector(".ro");
    const ru = mobileToggle.querySelector(".ru");

    if (ro && ru) {
      ro.classList.toggle("active", !isRU);
      ru.classList.toggle("active", isRU);
    }
  }

  /* =========================
          STARS RATING
  ========================== */

  document.querySelectorAll(".stars span").forEach((star) => {
    star.addEventListener("click", function () {
      const value = this.getAttribute("data-value");
      const stars = this.parentElement;

      stars.setAttribute("data-rating", value);

      stars.querySelectorAll("span").forEach((s) => {
        s.classList.toggle("active", s.getAttribute("data-value") <= value);
      });
    });
  });

 

/* =========================
   SEND REVIEW <<IMPARTESTE EXPIRIENTA TA>> FORMA 1
========================== */

window.sendReview = async function () {
  const isRomanian = window.location.pathname.includes("/ro/");

  const skinType = document.getElementById("skinType").value;
  const effect = document.getElementById("effect").value;
  const reaction = document.getElementById("reaction").value;
  const time = document.getElementById("time").value;
  const extra = document.getElementById("extra").value.trim();

  const rating =
    document.querySelector(".stars").getAttribute("data-rating") || "0";

  const page = window.location.href;

  const review = `
Страница: ${page}

Тип кожи: ${skinType || "Не указано"}

Эффект: ${effect || "Не указано"}

Реакция: ${reaction || "Не указано"}

Когда появился результат: ${time || "Не указано"}

Оценка: ${rating}/5

Комментарий:
${extra || "Нет комментария"}
`;

  try {
    const response = await fetch("https://formspree.io/f/mlgqkgwd", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        _subject: "Новый отзыв об ингредиенте",
        message: review,
      }),
    });

    const data = await response.json();

    console.log("Status:", response.status);
    console.log("Response:", data);

    if (response.ok) {
      alert(
        isRomanian
          ? "Mulțumim! 💙\n\nRecenzia a fost trimisă."
          : "Спасибо! 💙\n\nВаш отзыв отправлен."
      );

      document.getElementById("reviewForm").reset();

      document.querySelector(".stars").setAttribute("data-rating", "0");

      document.querySelectorAll(".stars span").forEach((star) => {
        star.classList.remove("active");
      });
    } else {
      alert(JSON.stringify(data));
    }
  } catch (error) {
    console.error(error);

    alert(
      isRomanian
        ? "A apărut o eroare. Încearcă din nou."
        : "Произошла ошибка. Попробуйте еще раз."
    );
  }
};

  
  /* =========================
      SEND REVIEW <<ABONEAZA TE LA ARTICOLELE NOSTRE>> FORMA 2
========================== */

document.querySelectorAll(".newsletter-form").forEach((form) => {
  form.addEventListener("submit", async function (e) {
    e.preventDefault();

    const isRomanian = window.location.pathname.includes("/ro/");

    const formData = new FormData(form);

    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        alert(
          isRomanian
            ? "Mulțumim! 💙\n\nTe-ai abonat cu succes."
            : "Спасибо! 💙\n\nВы успешно подписались."
        );

        form.reset();
      } else {
        throw new Error();
      }
    } catch (error) {
      alert(
        isRomanian
          ? "A apărut o eroare. Încearcă din nou."
          : "Произошла ошибка. Попробуйте еще раз."
      );
    }
  });
});



 /* =========================
   SUBSCRIBE MODAL FORMA 3
========================= */

const modal = document.getElementById("subscribe-modal");

if (modal) {

  const openBtns = document.querySelectorAll("[data-open-subscribe]");
  const closeBtns = modal.querySelectorAll("[data-close-subscribe]");
  const form = modal.querySelector(".subscribe-form");


  const openModal = (e) => {
    e.preventDefault();

    modal.classList.add("active");
    document.body.style.overflow = "hidden";
  };


  const closeModal = () => {
    modal.classList.remove("active");
    document.body.style.overflow = "";
  };


  openBtns.forEach((btn) => {
    btn.addEventListener("click", openModal);
  });


  closeBtns.forEach((btn) => {
    btn.addEventListener("click", closeModal);
  });



  if (form) {

    form.addEventListener("submit", async (e) => {

      e.preventDefault();


      const name = form.querySelector('[name="name"]').value;
      const email = form.querySelector('[name="email"]').value;


      try {

        const response = await fetch(
          "https://estetica-newsletter.chalayaolga22.workers.dev",
          {
            method: "POST",

            headers: {
              "Content-Type": "application/json"
            },

            body: JSON.stringify({
              name: name,
              email: email
            })
          }
        );


        if (!response.ok) {
          throw new Error("Worker error");
        }



        const isRomanian =
          window.location.pathname.includes("/ro/");



        if (isRomanian) {

          form.innerHTML = `
            <div class="subscribe-success">
              <h3>Mulțumim! 💙</h3>
              <p>Te-ai abonat cu succes.</p>
            </div>
          `;

        } else {

          form.innerHTML = `
            <div class="subscribe-success">
              <h3>Спасибо! 💙</h3>
              <p>Вы успешно подписались.</p>
            </div>
          `;

        }
        


        setTimeout(() => {
          closeModal();
        }, 2500);



      } catch (error) {

        console.error(error);


        form.innerHTML = `
          <div class="subscribe-error">
            <h3>Ошибка</h3>
            <p>Попробуйте ещё раз.</p>
          </div>
        `;

      }

    });

  }

}

 
});

/* =========================
          COLABORARE FORMA 4
  ========================== */
document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector(".collaboration-form");

  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const company = form.querySelector('[name="company"]').value;
    const email = form.querySelector('[name="email"]').value;
    const category = form.querySelector('[name="category"]').value;
    const collaboration = form.querySelector('[name="collaboration"]').value;
    const message = form.querySelector('[name="message"]').value;
    const website = form.querySelector('[name="website"]').value;

    const isRussian = window.location.pathname.includes("/ru/");

    try {
      const response = await fetch(
        "https://estetica-collaboration.chalayaolga22.workers.dev",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            company,
            email,
            category,
            collaboration,
            message,
            website,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Worker error");
      }

      if (isRussian) {
        form.innerHTML = `
          <div class="subscribe-success">
            <h3>Спасибо! 💙</h3>
            <p>Ваша заявка успешно отправлена.</p>
          </div>
        `;
      } else {
        form.innerHTML = `
          <div class="subscribe-success">
            <h3>Mulțumim! 💙</h3>
            <p>Solicitarea dvs. a fost trimisă cu succes.</p>
          </div>
        `;
      }

    } catch (error) {
      console.error(error);

      if (isRussian) {
        form.innerHTML = `
          <div class="subscribe-error">
            <h3>Ошибка</h3>
            <p>Попробуйте ещё раз.</p>
          </div>
        `;
      } else {
        form.innerHTML = `
          <div class="subscribe-error">
            <h3>Eroare</h3>
            <p>Vă rugăm să încercați din nou.</p>
          </div>
        `;
      }
    }
  });
});


/* =========================
   ПОЯВЛЕНИЕ ТЕКСТА НА КАРТИНКЕ
========================= */

document.addEventListener("DOMContentLoaded", () => {
  const accentTexts = document.querySelectorAll(".image-accent-text");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.4,
    }
  );

  accentTexts.forEach((text) => observer.observe(text));
});

/* <===================button Полезные гайды ========================*/

document.addEventListener("DOMContentLoaded", () => {
  const trigger = document.querySelector(".guides-trigger");
  const panel = document.querySelector(".guides-panel");

  if (!trigger || !panel) return;

  const closePanel = () => {
    panel.classList.remove("is-open");
  };

  const togglePanel = (e) => {
    e.preventDefault();
    e.stopPropagation();
    panel.classList.toggle("is-open");
  };

  trigger.addEventListener("click", togglePanel);

  panel.addEventListener("click", (e) => {
    e.stopPropagation();
  });

  document.addEventListener("click", closePanel);

  // закрытие по Escape (очень полезно для UX)
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closePanel();
  });
});

/* <===================// ЛОГИКА ФИЛЬТРОВ В ОБЗОРЫ КОСМЕТИКИ ========================*/
document.addEventListener("DOMContentLoaded", () => {
  /* =========================
     ФИЛЬТРЫ ОБЗОРОВ КОСМЕТИКИ
  ========================== */

  const filterLinks = document.querySelectorAll(".filter-link");
  const cards = document.querySelectorAll(".review-card:not(.placeholder)");

  if (filterLinks.length && cards.length) {
    filterLinks.forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();

        filterLinks.forEach((l) => l.classList.remove("active"));
        link.classList.add("active");

        const filter = link.getAttribute("data-filter");

        cards.forEach((card) => {
          const categories = card.getAttribute("data-category") || "";

          if (filter === "all" || categories.includes(filter)) {
            card.style.display = "flex";
          } else {
            card.style.display = "none";
          }
        });
      });
    });
  }

  /* =========================
        CARE COLLAPSIBLE
  ========================== */

  const careToggle = document.getElementById("care-toggle");
  const careCollapsible = document.getElementById("care-collapsible");
  const careContent = document.getElementById("care-content");

  if (careToggle && careCollapsible && careContent) {
    careToggle.addEventListener("click", function () {
      const isOpen = careCollapsible.classList.toggle("open");

      careToggle.setAttribute("aria-expanded", isOpen);

      if (isOpen) {
        careContent.style.maxHeight = careContent.scrollHeight + "px";
      } else {
        careContent.style.maxHeight = null;
      }
    });
  }

  /* =========================
       MAKEUP COLLAPSIBLE
  ========================== */

  const makeupToggle = document.getElementById("makeup-toggle");
  const makeupCollapsible = document.getElementById("makeup-collapsible");
  const makeupContent = document.getElementById("makeup-content");

  if (makeupToggle && makeupCollapsible && makeupContent) {
    makeupToggle.addEventListener("click", function () {
      const isOpen = makeupCollapsible.classList.toggle("open");

      makeupToggle.setAttribute("aria-expanded", isOpen);

      if (isOpen) {
        makeupContent.style.maxHeight = makeupContent.scrollHeight + "px";
      } else {
        makeupContent.style.maxHeight = null;
      }
    });
  }
});
//____________________ Карточки обзора (раскрытие на той же странице)_______________
function toggleDetails(button) {
  if (!button) return;

  const card = button.closest(".review-card-modal");
  if (!card) return;

  const details = card.querySelector(".review-card-modal-details");
  if (!details) return;

  details.classList.toggle("show");

  const isOpen = details.classList.contains("show");

  const lang = document.documentElement.lang;

  let openText = "Открыть обзор";
  let closeText = "Скрыть";

  if (lang.startsWith("ro")) {
    openText = "Citește recenzia";
    closeText = "Ascunde";
  }

  button.textContent = isOpen ? closeText : openText;
}

// _____ <!-- SHARE BAR -->__________________________________________________
document.addEventListener("DOMContentLoaded", () => {
  /* =========================
        LANGUAGE TEXTS
  ========================== */

  const lang = document.documentElement.lang || "ru";

  const text = {
    ru: {
      copied: "Ссылка скопирована!",
      subject: "Рекомендую статью",
      shareText: "Смотри статью: ",
    },
    ro: {
      copied: "Link copiat!",
      subject: "Îți recomand acest articol",
      shareText: "Vezi acest articol: ",
    },
  };

  const t = text[lang] || text.ru;

  /* =========================
          SHARE LINKS
  ========================== */

  const url = encodeURIComponent(window.location.href);
  const fullText = encodeURIComponent(t.shareText + window.location.href);

  document.querySelectorAll(".fb").forEach((el) => {
    el.href = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
  });

  document.querySelectorAll(".tg").forEach((el) => {
    el.href = `https://t.me/share/url?url=${url}&text=${encodeURIComponent(t.shareText)}`;
  });

  document.querySelectorAll(".wa").forEach((el) => {
    el.href = `https://api.whatsapp.com/send?text=${fullText}`;
  });

  document.querySelectorAll(".vb").forEach((el) => {
    el.href = `viber://forward?text=${fullText}`;
  });

  document.querySelectorAll(".mail").forEach((el) => {
    el.href = `mailto:?subject=${encodeURIComponent(t.subject)}&body=${encodeURIComponent(t.shareText + window.location.href)}`;
  });

  /* =========================
        COPY LINK BUTTON
  ========================== */

  window.copyLink = function () {
    if (!navigator.clipboard) {
      alert("Скопируйте ссылку вручную: " + window.location.href);
      return;
    }

    navigator.clipboard.writeText(window.location.href).then(() => {
      alert(t.copied);
    });
  };

  /* =========================
        SHARE BAR SCROLL
  ========================== */

  const shareBar = document.getElementById("shareBar");
  let lastScroll = 0;

  if (shareBar) {
    window.addEventListener("scroll", () => {
      const currentScroll = window.pageYOffset;

      if (currentScroll > lastScroll && currentScroll > 100) {
        shareBar.classList.add("hide");
      } else {
        shareBar.classList.remove("hide");
      }

      lastScroll = currentScroll;
    });
  }

  /* =========================
        SCROLL TO TOP BUTTON
  ========================== */

  const btn = document.getElementById("scrollTopBtn");

  if (btn) {
    window.addEventListener("scroll", () => {
      btn.classList.toggle("show", window.scrollY > 300);
    });

    btn.onclick = () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
  }
});
//==================================zoom
// ========================= ZOOM =========================
document.querySelectorAll(".zoom-container").forEach((container) => {
  const img = container.querySelector(".zoom-image");
  const lens = container.querySelector(".zoom-lens");
  const result = container.querySelector(".zoom-result");

  if (!img || !lens || !result) return;

  const zoom = 1;

  container.addEventListener("mousemove", (e) => {
    lens.style.display = "block";
    result.style.display = "block";

    const rect = img.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const lensWidth = lens.offsetWidth;
    const lensHeight = lens.offsetHeight;

    let lensX = Math.max(
      0,
      Math.min(x - lensWidth / 2, rect.width - lensWidth),
    );
    let lensY = Math.max(
      0,
      Math.min(y - lensHeight / 2, rect.height - lensHeight),
    );

    lens.style.left = lensX + "px";
    lens.style.top = lensY + "px";

    const rx = (lensX / rect.width) * img.naturalWidth;
    const ry = (lensY / rect.height) * img.naturalHeight;

    result.style.backgroundImage = `url(${img.src})`;
    result.style.backgroundSize = `${img.naturalWidth * zoom}px ${img.naturalHeight * zoom}px`;
    result.style.backgroundPosition = `-${rx * zoom}px -${ry * zoom}px`;
  });

  container.addEventListener("mouseleave", () => {
    lens.style.display = "none";
    result.style.display = "none";
  });
});

// ========================= ZOOM V2 =========================
document.querySelectorAll(".zoom-v2").forEach((container) => {
  const img = container.querySelector(".zoom-image");
  const lens = container.querySelector(".zoom-lens");
  const result = container.querySelector(".zoom-result");

  if (!img || !lens || !result) return;

  const zoom = 2;

  container.addEventListener("mousemove", (e) => {
    lens.style.display = "block";
    result.style.display = "block";

    const rect = container.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const lensWidth = lens.offsetWidth;
    const lensHeight = lens.offsetHeight;

    let lensX = Math.max(
      0,
      Math.min(x - lensWidth / 2, rect.width - lensWidth),
    );
    let lensY = Math.max(
      0,
      Math.min(y - lensHeight / 2, rect.height - lensHeight),
    );

    lens.style.left = lensX + "px";
    lens.style.top = lensY + "px";

    const rx = (lensX / rect.width) * img.naturalWidth;
    const ry = (lensY / rect.height) * img.naturalHeight;

    result.style.backgroundImage = `url(${img.src})`;
    result.style.backgroundSize = `${img.naturalWidth * zoom}px ${img.naturalHeight * zoom}px`;
    result.style.backgroundPosition = `-${rx * zoom}px -${ry * zoom}px`;
  });

  container.addEventListener("mouseleave", () => {
    lens.style.display = "none";
    result.style.display = "none";
  });
});
// ========================== КАРУСЕЛЬ
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".carousel-wrapper").forEach((wrapper) => {
    const track = wrapper.querySelector(".carousel-track");

    if (!track) return;

    // ===== MORE INFO carousel =====
    const cards = wrapper.querySelectorAll(".review-carousel-card");

    // Определяем язык страницы
    const isRomanian = document.documentElement.lang === "ro";

    const openText = isRomanian ? "Mai multe detalii" : "Подробнее";

    const closeText = isRomanian ? "Ascunde" : "Скрыть";

    cards.forEach((card) => {
      const btn = card.querySelector(".more-info-btn");
      if (!btn) return;

      btn.addEventListener("click", () => {
        const isOpen = card.classList.contains("is-open");

        cards.forEach((c) => {
          c.classList.remove("is-open");

          const b = c.querySelector(".more-info-btn");
          if (b) {
            b.textContent = openText;
          }
        });

        if (!isOpen) {
          card.classList.add("is-open");
          btn.textContent = closeText;
        }
      });
    });
  });
});

/* --------- для видео с Instagram  на услугу Записаться  */

document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("videoModal");
  const trigger = document.getElementById("videoTrigger");
  const closeBtn = document.getElementById("closeVideo");
  const video = document.getElementById("videoPlayer");

  // если блока нет — ничего не делаем
  if (!modal || !trigger || !closeBtn || !video) return;

  function openVideo() {
    modal.style.display = "flex";
    document.body.classList.add("modal-open");

    video.currentTime = 0;

    setTimeout(() => {
      video.play().catch(() => {});
    }, 120);
  }

  function closeVideo() {
    modal.style.display = "none";
    document.body.classList.remove("modal-open");

    video.pause();
    video.currentTime = 0;
  }

  trigger.addEventListener("click", openVideo);
  closeBtn.addEventListener("click", closeVideo);

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeVideo();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeVideo();
  });
});
// Переход по якорям на другие страницы

function scrollToHash() {
  const hash = window.location.hash;
  if (!hash) return;

  const el = document.querySelector(hash);
  if (!el) return;

  el.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
}

window.addEventListener("load", () => {
  setTimeout(scrollToHash, 100);
});

window.addEventListener("hashchange", scrollToHash);
// копирование номера

function handlePhone(btn) {
  const phone = btn.getAttribute("data-phone");

  // проверяем: мобилка или нет
  const isMobile = /Android|iPhone|iPad|iPod|IEMobile|Opera Mini/i.test(
    navigator.userAgent,
  );

  if (isMobile) {
    // 📱 сразу звонок
    window.location.href = "tel:" + phone;
  } else {
    // 💻 ПК → показываем номер для копирования
    copyToClipboard(phone);
    alert("Номер скопирован: " + phone);
  }
}

function copyToClipboard(text) {
  navigator.clipboard.writeText(text);
}

/*================ COOKIE =================*/

document.addEventListener("DOMContentLoaded", () => {
  const banner = document.getElementById("cookieBanner");

  if (!banner) return;

  const button = document.getElementById("acceptCookies");

  const isRussian = window.location.pathname.startsWith("/ru/");

  // Переключение языка
  banner.querySelectorAll(".cookie-ro").forEach((el) => {
    el.style.display = isRussian ? "none" : "inline";
  });

  banner.querySelectorAll(".cookie-ru").forEach((el) => {
    el.style.display = isRussian ? "inline" : "none";
  });

  // Проверяем согласие
  const consent = localStorage.getItem("cookieConsent");

  if (consent === "accepted") {
    loadAnalytics();
  } else {
    banner.classList.add("show");
  }

  // Нажатие кнопки "Принять"
  button.addEventListener("click", () => {
    localStorage.setItem("cookieConsent", "accepted");

    // Загружаем Google Analytics
    loadAnalytics();

    // Красиво скрываем баннер
    banner.classList.add("hide");

    setTimeout(() => {
      banner.classList.remove("show");
      banner.classList.remove("hide");
    }, 350);
  });
});

// anna maria card
document.addEventListener("DOMContentLoaded", function () {
    const hero = document.querySelector(".page-hero-img-ana");
    const image = hero?.querySelector(".hero-ana-image");

    if (!hero || !image) return;

    function startHeroAnimation() {
      hero.classList.add("is-loaded");
    }

    if (image.complete && image.naturalWidth > 0) {
      startHeroAnimation();
    } else {
      image.addEventListener("load", startHeroAnimation, { once: true });
    }
  });