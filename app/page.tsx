"use client";

import { useEffect, useRef, useState } from "react";

const niches = {
  cafe: {
    label: "Кофейня",
    kicker: "Кофейня в центре Бишкека",
    title: "Утро начинается здесь.",
    text: "Спешелти-кофе, свежая выпечка и столик, который можно забронировать за минуту.",
    action: "Забронировать столик",
    accent: "#ff6b35",
    soft: "#ffe1d5",
    images: [
      {
        src: "https://images.pexels.com/photos/19561080/pexels-photo-19561080/free-photo-of-bar-in-a-coffee-shop.jpeg?auto=compress&dpr=1&h=750&w=1260",
        alt: "Кофейный бар с меню и оборудованием",
        credit: "Beyzaa Yurtkuran",
      },
      {
        src: "https://images.pexels.com/photos/30426807/pexels-photo-30426807/free-photo-of-stylish-coffee-shop-interior-with-modern-decor.jpeg?auto=compress&dpr=1&h=750&w=1260",
        alt: "Современный интерьер уютной кофейни",
        credit: "Esra Afşar",
      },
    ],
    cards: [
      ["Флэт уайт", "220 сом"],
      ["Завтрак весь день", "450 сом"],
      ["Чизкейк", "180 сом"],
    ],
  },
  salon: {
    label: "Салон",
    kicker: "Студия красоты",
    title: "Красота без ожидания.",
    text: "Услуги, мастера и свободное время — всё на одном экране.",
    action: "Выбрать мастера",
    accent: "#8b5cf6",
    soft: "#e9defe",
    images: [
      {
        src: "https://images.pexels.com/photos/7750091/pexels-photo-7750091.jpeg?auto=compress&dpr=1&h=750&w=1260",
        alt: "Светлый современный интерьер салона красоты",
        credit: "Max Vakhtbovych",
      },
      {
        src: "https://images.pexels.com/photos/7750114/pexels-photo-7750114.jpeg?auto=compress&dpr=1&h=750&w=1260",
        alt: "Рабочие места с зеркалами в салоне красоты",
        credit: "Max Vakhtbovych",
      },
    ],
    cards: [
      ["Стрижка + укладка", "от 900 сом"],
      ["Маникюр", "от 700 сом"],
      ["Окрашивание", "от 2 500 сом"],
    ],
  },
  auto: {
    label: "Автосервис",
    kicker: "Сервис с честным прайсом",
    title: "Машина снова в форме.",
    text: "Диагностика, ремонт и запись без длинных телефонных разговоров.",
    action: "Записаться на сервис",
    accent: "#1f8a70",
    soft: "#d8f4ec",
    images: [
      {
        src: "https://images.pexels.com/photos/7541344/pexels-photo-7541344.jpeg?cs=srgb&dl=pexels-cottonbro-7541344.jpg&fm=jpg",
        alt: "Механик ремонтирует автомобиль в мастерской",
        credit: "cottonbro studio",
      },
      {
        src: "https://images.pexels.com/photos/20872010/pexels-photo-20872010/free-photo-of-interior-of-auto-repair-workshop.jpeg?auto=compress&dpr=1&h=750&w=1260",
        alt: "Профессиональный автосервис с подъёмником",
        credit: "Shuaizhi Tian",
      },
    ],
    cards: [
      ["Диагностика", "от 800 сом"],
      ["Замена масла", "от 1 200 сом"],
      ["Шиномонтаж", "от 1 600 сом"],
    ],
  },
  flowers: {
    label: "Цветы",
    kicker: "Цветочная мастерская",
    title: "Букет, который всё скажет.",
    text: "Выберите настроение, время доставки — остальное соберём мы.",
    action: "Выбрать букет",
    accent: "#e94679",
    soft: "#ffdce8",
    images: [
      {
        src: "https://images.pexels.com/photos/5894050/pexels-photo-5894050.jpeg?cs=srgb&dl=pexels-shvetsa-5894050.jpg&fm=jpg",
        alt: "Флорист держит яркий букет цветов",
        credit: "Anna Shvets",
      },
      {
        src: "https://images.pexels.com/photos/25489330/pexels-photo-25489330/free-photo-of-bouquets-and-plants-displayed-in-front-of-a-shop.jpeg?auto=compress&dpr=1&h=750&w=1260",
        alt: "Свежие букеты у цветочного магазина",
        credit: "Alexander Mass",
      },
    ],
    cards: [
      ["Нежность", "от 1 800 сом"],
      ["25 роз", "от 2 200 сом"],
      ["Сезонный", "от 1 500 сом"],
    ],
  },
  build: {
    label: "Стройка",
    kicker: "Ремонт и строительство",
    title: "Пространство под вашу жизнь.",
    text: "Портфолио, понятные этапы и предварительный расчёт стоимости.",
    action: "Рассчитать проект",
    accent: "#d29b38",
    soft: "#f7e9c8",
    images: [
      {
        src: "https://images.pexels.com/photos/8961298/pexels-photo-8961298.jpeg?auto=compress&dpr=1&h=750&w=1260",
        alt: "Специалисты обсуждают план строительного проекта",
        credit: "Mikael Blomkvist",
      },
      {
        src: "https://images.pexels.com/photos/5493654/pexels-photo-5493654.jpeg?auto=compress&dpr=1&h=750&w=1260",
        alt: "Мастера выполняют ремонт внутри дома",
        credit: "AI25.Studio Studio",
      },
    ],
    cards: [
      ["Ремонт под ключ", "от 15 000 сом/м²"],
      ["Дизайн-проект", "от 25 000 сом"],
      ["Инженерные работы", "по смете"],
    ],
  },
} as const;

type NicheKey = keyof typeof niches;

export default function Home() {
  const [activeNiche, setActiveNiche] = useState<NicheKey>("cafe");
  const heroStageRef = useRef<HTMLDivElement>(null);
  const niche = niches[activeNiche];

  useEffect(() => {
    const revealItems = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );

    revealItems.forEach((item) => observer.observe(item));

    const header = document.querySelector<HTMLElement>(".site-header");
    const updateScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? window.scrollY / max : 0;
      document.documentElement.style.setProperty(
        "--scroll-progress",
        String(Math.min(1, Math.max(0, progress))),
      );
      header?.classList.toggle("is-scrolled", window.scrollY > 18);
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateScroll);
    };
  }, []);

  function moveHeroStage(event: React.PointerEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    event.currentTarget.style.setProperty("--pointer-x", String(x));
    event.currentTarget.style.setProperty("--pointer-y", String(y));
  }

  function resetHeroStage() {
    heroStageRef.current?.style.setProperty("--pointer-x", "0");
    heroStageRef.current?.style.setProperty("--pointer-y", "0");
  }

  function sendToWhatsApp(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "").trim();
    const business = String(form.get("business") || "").trim();
    const format = String(form.get("format") || "").trim();
    const comment = String(form.get("comment") || "").trim();
    const message = [
      "Здравствуйте! Хочу обсудить сайт с Sali Studios.",
      `Имя: ${name}`,
      `Бизнес: ${business}`,
      `Формат: ${format}`,
      comment ? `Комментарий: ${comment}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    window.open(
      `https://wa.me/996507037657?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
  }

  return (
    <>
      <a className="skip-link" href="#content">
        Перейти к содержанию
      </a>
      <div className="scroll-progress" aria-hidden="true" />

      <header className="site-header">
        <a className="brand" href="#top" aria-label="Sali Studios — наверх">
          <span className="brand-mark">S</span>
          <span>
            SALI <b>STUDIOS</b>
          </span>
        </a>

        <nav className="desktop-nav" aria-label="Основная навигация">
          <a href="#works">Примеры</a>
          <a href="#process">Как работаем</a>
          <a href="#price">Форматы</a>
        </nav>

        <a className="header-action" href="#contact">
          Обсудить проект <span aria-hidden="true">↗</span>
        </a>
      </header>

      <main id="content">
        <section className="hero" id="top">
          <div className="hero-copy">
            <p className="eyebrow">
              <span /> Сайты для бизнеса · Кыргызстан
            </p>
            <h1>
              Сайт, который
              <br />
              <em>приводит клиентов.</em>
            </h1>
            <p className="hero-text">
              Превращаем услуги, каталог и идеи бизнеса в понятный сайт,
              который красиво выглядит и ведёт клиента прямо в WhatsApp.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#contact">
                Получить бесплатный разбор <span aria-hidden="true">→</span>
              </a>
              <a className="text-link" href="#works">
                Смотреть примеры
              </a>
            </div>
            <ul className="hero-facts" aria-label="Преимущества">
              <li>
                <b>5–7 дней</b>
                <span>до первого запуска</span>
              </li>
              <li>
                <b>100%</b>
                <span>удобно с телефона</span>
              </li>
              <li>
                <b>Без потерь</b>
                <span>заявки сразу вам</span>
              </li>
            </ul>
          </div>

          <div
            ref={heroStageRef}
            className="hero-stage hero-stage-enter"
            aria-label="Пример сайта на телефоне"
            onPointerMove={moveHeroStage}
            onPointerLeave={resetHeroStage}
          >
            <div className="stage-orbit orbit-one" />
            <div className="stage-orbit orbit-two" />
            <div className="phone-card">
              <div className="phone-top">
                <span>9:41</span>
                <span className="phone-island" />
                <span>●●●</span>
              </div>
              <div className="phone-site">
                <div className="mini-nav">
                  <span>kiyiz</span>
                  <span>Меню</span>
                </div>
                <p>Кофейня · Бишкек</p>
                <h2>Кофе для ваших лучших разговоров.</h2>
                <button type="button">Забронировать</button>
                <div className="mini-photo">
                  <span className="coffee-cup" />
                  <span className="coffee-shadow" />
                </div>
              </div>
            </div>
            <div className="floating-card floating-top">
              <span className="status-dot" />
              <div>
                <b>Новая заявка</b>
                <small>Столик на 4 гостя</small>
              </div>
            </div>
            <div className="floating-card floating-bottom">
              <span className="round-icon">↗</span>
              <div>
                <b>Прямо в WhatsApp</b>
                <small>без потерянных сообщений</small>
              </div>
            </div>
            <span className="stage-label">DESIGN · MOBILE · RESULTS</span>
          </div>
        </section>

        <div className="ticker" aria-label="Наши услуги">
          <div className="ticker-track">
            <div className="ticker-group">
              <span>Лендинги</span><i>✦</i>
              <span>Бизнес-сайты</span><i>✦</i>
              <span>Каталоги</span><i>✦</i>
              <span>Мобильный дизайн</span><i>✦</i>
              <span>Заявки в WhatsApp</span><i>✦</i>
            </div>
            <div className="ticker-group" aria-hidden="true">
              <span>Лендинги</span><i>✦</i>
              <span>Бизнес-сайты</span><i>✦</i>
              <span>Каталоги</span><i>✦</i>
              <span>Мобильный дизайн</span><i>✦</i>
              <span>Заявки в WhatsApp</span><i>✦</i>
            </div>
          </div>
        </div>

        <section className="showcase reveal-section" id="works" data-reveal>
          <div className="section-heading">
            <p className="eyebrow">
              <span /> Ваш бизнес — ваш стиль
            </p>
            <h2>Выберите сферу.<br />Посмотрите результат.</h2>
            <p>
              Это не готовый шаблон. Так мы показываем, как одна сильная
              структура адаптируется под разные задачи бизнеса.
            </p>
          </div>

          <div className="niche-tabs" role="tablist" aria-label="Примеры сфер бизнеса">
            {(Object.keys(niches) as NicheKey[]).map((key) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={activeNiche === key}
                className={activeNiche === key ? "active" : ""}
                onClick={() => setActiveNiche(key)}
              >
                {niches[key].label}
              </button>
            ))}
          </div>

          <div
            className="demo-browser"
            style={{
              "--demo-accent": niche.accent,
              "--demo-soft": niche.soft,
            } as React.CSSProperties}
          >
            <div className="browser-bar">
              <span className="browser-dots"><i /><i /><i /></span>
              <span className="browser-address">ваш-бизнес.kg</span>
              <span className="browser-lock">●</span>
            </div>
            <div className="demo-body">
              <div className="demo-copy demo-swap" key={`${activeNiche}-copy`}>
                <div className="demo-logo">ВАШЕ МЕСТО</div>
                <p>{niche.kicker}</p>
                <h3>{niche.title}</h3>
                <span>{niche.text}</span>
                <button type="button">{niche.action} ↗</button>
              </div>
              <div className="demo-visual photo-stack" key={`${activeNiche}-visual`}>
                <img
                  className="demo-photo demo-photo-main"
                  src={niche.images[0].src}
                  alt={niche.images[0].alt}
                  loading="lazy"
                  decoding="async"
                  onLoad={(event) => event.currentTarget.classList.add("is-loaded")}
                />
                <div className="demo-photo-small">
                  <img
                    className="demo-photo"
                    src={niche.images[1].src}
                    alt={niche.images[1].alt}
                    loading="lazy"
                    decoding="async"
                    onLoad={(event) => event.currentTarget.classList.add("is-loaded")}
                  />
                </div>
                <span className="photo-category">{niche.label}</span>
                <span className="photo-credit">Pexels · {niche.images[0].credit}</span>
              </div>
              <div className="demo-services demo-swap" key={`${activeNiche}-services`}>
                {niche.cards.map(([name, price], index) => (
                  <article key={name}>
                    <span>0{index + 1}</span>
                    <h4>{name}</h4>
                    <p>{price}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="outcomes reveal-section" aria-labelledby="outcomes-title" data-reveal>
          <div className="outcomes-intro">
            <p className="eyebrow"><span /> Не просто красиво</p>
            <h2 id="outcomes-title">Каждый экран ведёт к действию.</h2>
            <p>
              Сайт отвечает на главные вопросы клиента ещё до звонка и
              помогает ему сделать следующий шаг без лишней переписки.
            </p>
          </div>

          <div className="outcome-grid">
            <article>
              <span className="outcome-number">01</span>
              <div className="outcome-icon icon-focus"><i /><i /></div>
              <h3>Понятно за 5 секунд</h3>
              <p>Кто вы, чем полезны и почему стоит выбрать именно вас.</p>
            </article>
            <article>
              <span className="outcome-number">02</span>
              <div className="outcome-icon icon-phone"><i /><i /><i /></div>
              <h3>Удобно с телефона</h3>
              <p>Большие кнопки, быстрые страницы и аккуратный текст.</p>
            </article>
            <article>
              <span className="outcome-number">03</span>
              <div className="outcome-icon icon-message"><i /><i /></div>
              <h3>Заявка сразу вам</h3>
              <p>Клиент заполняет короткую форму и пишет в ваш WhatsApp.</p>
            </article>
          </div>
        </section>

        <section className="process reveal-section" id="process" aria-labelledby="process-title" data-reveal>
          <div className="process-heading">
            <p className="eyebrow"><span /> Работа без хаоса</p>
            <h2 id="process-title">От идеи до запуска — четыре понятных шага.</h2>
          </div>

          <ol className="process-list">
            <li>
              <span>01</span>
              <div>
                <h3>Разбираемся в бизнесе</h3>
                <p>Коротко обсуждаем услуги, клиентов, задачу и желаемый результат.</p>
              </div>
              <b>1 день</b>
            </li>
            <li>
              <span>02</span>
              <div>
                <h3>Собираем структуру</h3>
                <p>Решаем, какие блоки нужны и куда вести посетителя.</p>
              </div>
              <b>1 день</b>
            </li>
            <li>
              <span>03</span>
              <div>
                <h3>Делаем дизайн и сайт</h3>
                <p>Показываем рабочую версию, вносим согласованные правки.</p>
              </div>
              <b>3–5 дней</b>
            </li>
            <li>
              <span>04</span>
              <div>
                <h3>Запускаем</h3>
                <p>Подключаем домен, проверяем телефон и передаём готовый сайт.</p>
              </div>
              <b>готово</b>
            </li>
          </ol>
        </section>

        <section className="formats reveal-section" id="price" aria-labelledby="formats-title" data-reveal>
          <div className="formats-heading">
            <p className="eyebrow"><span /> Формат под задачу</p>
            <h2 id="formats-title">Берём ровно то, что нужно бизнесу.</h2>
            <p>
              Перед началом фиксируем объём, срок и стоимость. Никаких
              неожиданных доплат в конце.
            </p>
          </div>

          <div className="format-grid">
            <article>
              <div className="format-top">
                <span>01</span>
                <small>Для быстрого старта</small>
              </div>
              <h3>Лендинг</h3>
              <p>Одна сильная страница для услуги, продукта или рекламы.</p>
              <ul>
                <li>структура и тексты</li>
                <li>дизайн для телефона</li>
                <li>форма + WhatsApp</li>
                <li>базовая настройка поиска</li>
              </ul>
              <a href="#contact">Получить расчёт <span>↗</span></a>
            </article>

            <article className="featured-format">
              <div className="format-badge">Чаще выбирают</div>
              <div className="format-top">
                <span>02</span>
                <small>Для работающего бизнеса</small>
              </div>
              <h3>Бизнес-сайт</h3>
              <p>Полная витрина компании: услуги, кейсы, команда и заявки.</p>
              <ul>
                <li>несколько смысловых страниц</li>
                <li>каталог услуг или товаров</li>
                <li>формы для разных задач</li>
                <li>аналитика посещений</li>
              </ul>
              <a href="#contact">Получить расчёт <span>↗</span></a>
            </article>

            <article>
              <div className="format-top">
                <span>03</span>
                <small>Для особой идеи</small>
              </div>
              <h3>Под задачу</h3>
              <p>Каталог, сервис, личный кабинет или нестандартная механика.</p>
              <ul>
                <li>индивидуальная структура</li>
                <li>сложные формы и расчёты</li>
                <li>интеграции и автоматизация</li>
                <li>поэтапная разработка</li>
              </ul>
              <a href="#contact">Обсудить идею <span>↗</span></a>
            </article>
          </div>
        </section>

        <section className="faq reveal-section" aria-labelledby="faq-title" data-reveal>
          <div className="faq-heading">
            <p className="eyebrow"><span /> Коротко о важном</p>
            <h2 id="faq-title">Частые вопросы.</h2>
          </div>

          <div className="faq-list">
            <details>
              <summary>Что нужно от меня для начала?<span>+</span></summary>
              <p>
                Коротко рассказать о бизнесе, показать примеры, которые нравятся,
                и прислать материалы, если они уже есть. С остальным поможем.
              </p>
            </details>
            <details>
              <summary>Сайт будет нормально работать на телефоне?<span>+</span></summary>
              <p>
                Да. Сначала продумываем мобильную версию, потому что большинство
                клиентов открывают сайт именно со смартфона.
              </p>
            </details>
            <details>
              <summary>Можно будет изменить текст и фотографии?<span>+</span></summary>
              <p>
                Да. До запуска вместе проверяем содержимое и вносим согласованные
                правки. Дальнейшее обновление можно обсудить отдельно.
              </p>
            </details>
            <details>
              <summary>Домен и размещение входят в работу?<span>+</span></summary>
              <p>
                Помогаем подобрать домен, подключить его и разместить сайт.
                Возможные ежегодные платежи сервиса заранее согласуем с вами.
              </p>
            </details>
          </div>
        </section>

        <section className="contact reveal-section" id="contact" aria-labelledby="contact-title" data-reveal>
          <div className="contact-copy">
            <p className="eyebrow"><span /> Давайте знакомиться</p>
            <h2 id="contact-title">Расскажите о бизнесе. Предложим первый шаг.</h2>
            <p>
              Заполните четыре поля — сообщение откроется в WhatsApp. Обычно
              отвечаем в течение рабочего дня.
            </p>
            <a
              className="direct-phone"
              href="https://wa.me/996507037657"
              target="_blank"
              rel="noreferrer"
            >
              <span>WhatsApp</span>
              +996 507 037 657 ↗
            </a>
          </div>

          <form className="contact-form" onSubmit={sendToWhatsApp}>
            <label>
              <span>Как вас зовут?</span>
              <input name="name" type="text" placeholder="Ваше имя" autoComplete="name" required />
            </label>
            <label>
              <span>Какой у вас бизнес?</span>
              <input name="business" type="text" placeholder="Например: кофейня" required />
            </label>
            <label>
              <span>Что хотите сделать?</span>
              <select name="format" defaultValue="Лендинг">
                <option>Лендинг</option>
                <option>Бизнес-сайт</option>
                <option>Каталог</option>
                <option>Пока не знаю</option>
              </select>
            </label>
            <label>
              <span>Пара слов о задаче</span>
              <textarea name="comment" rows={3} placeholder="Что должен уметь сайт?" />
            </label>
            <button type="submit">
              Отправить в WhatsApp <span aria-hidden="true">↗</span>
            </button>
            <small>Нажимая кнопку, вы сами отправляете подготовленное сообщение в WhatsApp.</small>
          </form>
        </section>
      </main>

      <footer>
        <div className="footer-inner">
          <a className="brand footer-brand" href="#top" aria-label="Sali Studios — наверх">
            <span className="brand-mark">S</span>
            <span>SALI <b>STUDIOS</b></span>
          </a>
          <p>Сайты для бизнеса в Кыргызстане.</p>
          <div>
            <a href="#works">Примеры</a>
            <a href="#process">Процесс</a>
            <a href="#contact">Связаться</a>
          </div>
          <span>© 2026 Sali Studios</span>
        </div>
      </footer>
    </>
  );
}
