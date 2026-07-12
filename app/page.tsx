"use client";

import { FormEvent, MouseEvent, useEffect, useRef, useState } from "react";

const projects = [
  {
    no: "01",
    title: "Дом тишины",
    place: "Ладога · 2025",
    type: "Частная резиденция",
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=2200&q=88",
  },
  {
    no: "02",
    title: "Павильон Aera",
    place: "Аль-Ула · 2024",
    type: "Культурная архитектура",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=2200&q=88",
  },
  {
    no: "03",
    title: "Приливный монолит",
    place: "Лиссабон · 2026",
    type: "Гостиничная архитектура",
    image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=2200&q=88",
  },
];

const gallery = [
  "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1600&q=85",
  "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1600&q=85",
  "https://images.unsplash.com/photo-1531835551805-16d864c8d311?auto=format&fit=crop&w=1600&q=85",
  "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=85",
  "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1600&q=85",
];

const services = [
  ["01", "Архитектура", "Частные резиденции, культурные и гостиничные пространства, сформированные местом, светом и образом жизни человека."],
  ["02", "Интерьеры", "Тактильные, спокойные интерьеры, где материал, пропорции и авторские детали создают единую атмосферу."],
  ["03", "Объекты", "Мебель и архитектурные объекты, задуманные как точное продолжение пространств, в которых они находятся."],
];

function TiltCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    e.currentTarget.style.setProperty("--rx", `${-y * 5}deg`);
    e.currentTarget.style.setProperty("--ry", `${x * 7}deg`);
    e.currentTarget.style.setProperty("--mx", `${(x + 0.5) * 100}%`);
    e.currentTarget.style.setProperty("--my", `${(y + 0.5) * 100}%`);
  };
  return <div ref={ref} className={`tilt ${className}`} onMouseMove={move} onMouseLeave={(e) => { e.currentTarget.style.setProperty("--rx", "0deg"); e.currentTarget.style.setProperty("--ry", "0deg"); }}>{children}</div>;
}

export default function Home() {
  const [dark, setDark] = useState(true);
  const [menu, setMenu] = useState(false);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [sent, setSent] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  }, [dark]);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      setProgress(max > 0 ? scrollY / max : 0);
      document.documentElement.style.setProperty("--scroll", `${scrollY}px`);
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
        if (el.getBoundingClientRect().top < innerHeight * 0.88) el.dataset.visible = "true";
      });
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setMenu(false); setLightbox(null); } };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);

  const submit = (e: FormEvent) => { e.preventDefault(); setSent(true); };

  return (
    <main>
      <div className="progress" style={{ transform: `scaleX(${progress})` }} />
      <header className="nav">
        <a href="#top" className="logo" aria-label="На главную Nadir"><span>N</span><b>NADIR</b></a>
        <div className="nav-center">Архитектура / Объекты / Атмосфера</div>
        <div className="nav-actions">
          <button className="theme" onClick={() => setDark(!dark)} aria-label={`Включить ${dark ? "светлую" : "тёмную"} тему`}><i />{dark ? "Светлая" : "Тёмная"}</button>
          <button className="menu-button" onClick={() => setMenu(!menu)} aria-expanded={menu}><span>{menu ? "Закрыть" : "Меню"}</span><i /><i /></button>
        </div>
      </header>

      <div className={`menu-panel ${menu ? "open" : ""}`} aria-hidden={!menu}>
        <nav>{[["projects", "Проекты"], ["studio", "Бюро"], ["process", "Процесс"], ["contact", "Контакты"]].map(([id, label], i) => <a key={id} href={`#${id}`} onClick={() => setMenu(false)}><em>0{i + 1}</em>{label}</a>)}</nav>
        <div className="menu-meta">Москва · Копенгаген<br/>Работаем по всему миру</div>
      </div>

      <section className="hero" id="top">
        <div className="hero-image" />
        <div className="hero-shade" />
        <div className="grid-lines" />
        <div className="orb orb-a" /><div className="orb orb-b" />
        <div className="hero-kicker">Независимое архитектурное бюро · Основано в 2008</div>
        <h1><span>Форма следует</span><span><i>чувству.</i></span></h1>
        <div className="hero-bottom">
          <p>Мы создаём вневременные пространства на пересечении ландшафта, материала и света.</p>
          <a href="#projects" className="round-link" aria-label="Смотреть избранные проекты"><span>Смотреть</span><b>↘</b></a>
        </div>
        <div className="scroll-mark"><span>Листайте вниз</span><i /></div>
      </section>

      <section className="manifesto section-pad" id="studio">
        <div className="eyebrow" data-reveal><span>01</span> Наш взгляд</div>
        <div className="manifesto-grid">
          <p className="side-note" data-reveal>Архитектура начинается там, где смолкает шум.</p>
          <h2 data-reveal>Мы создаём <em>тишину</em>.<br/>Пространства, хранящие время,<br/>погоду и память.</h2>
        </div>
        <div className="metrics" data-reveal>
          <div><strong>18</strong><span>Лет практики</span></div>
          <div><strong>42</strong><span>Реализованных проекта</span></div>
          <div><strong>11</strong><span>Стран</span></div>
          <div><strong>27</strong><span>Международных наград</span></div>
        </div>
      </section>

      <section id="projects" className="projects">
        <div className="section-pad project-heading"><div className="eyebrow" data-reveal><span>02</span> Избранные проекты</div><p data-reveal>Три исследования постоянства<br/>2024—2026</p></div>
        {projects.map((project) => <article className="project" key={project.title}>
          <TiltCard className="project-media"><img src={project.image} alt={`Архитектурный проект «${project.title}»`} loading="lazy"/><div className="project-glass" /></TiltCard>
          <div className="project-info" data-reveal>
            <span>{project.no}</span><h3>{project.title}</h3><div><p>{project.place}</p><p>{project.type}</p></div><button aria-label={`Смотреть проект «${project.title}»`}>Смотреть проект <b>↗</b></button>
          </div>
        </article>)}
      </section>

      <section className="about section-pad">
        <div className="about-portrait" data-reveal><img src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1400&q=85" alt="Архитектор изучает макет в студии" loading="lazy"/><span>Партнёр-основатель<br/>Анна Воронова</span></div>
        <div className="about-copy"><div className="eyebrow" data-reveal><span>03</span> Бюро</div><h2 data-reveal>Не почерк.<br/>А <em>диалог</em>.</h2><p data-reveal>Nadir — архитектурное и дизайн-бюро, в основе работы которого лежат глубокие исследования и внимательное наблюдение. Наша международная команда работает в разных масштабах — от бронзовой ручки ручной работы до дома, высеченного в скале.</p><a href="#contact" className="text-link" data-reveal>Познакомиться с бюро <span>↗</span></a></div>
        <div className="awards" data-reveal><span>Избранные награды</span><ul><li><b>2026</b>Dezeen Awards · Лонг-лист</li><li><b>2025</b>ArchDaily Building of the Year</li><li><b>2024</b>FRAME Awards · Победитель</li><li><b>2023</b>Domus Emerging Studio</li></ul></div>
      </section>

      <section className="services section-pad">
        <div className="eyebrow" data-reveal><span>04</span> Направления работы</div>
        <div className="service-list">{services.map((s) => <TiltCard className="service" key={s[1]}><span>{s[0]}</span><h3>{s[1]}</h3><p>{s[2]}</p><b>↗</b></TiltCard>)}</div>
      </section>

      <section className="process" id="process">
        <div className="section-pad"><div className="eyebrow" data-reveal><span>05</span> Как мы работаем</div><h2 data-reveal>От первой линии<br/>до обжитого <em>пространства.</em></h2></div>
        <div className="process-track">
          {[['01','Слушаем','Каждый проект начинается с места и людей, которым предстоит в нём жить.'],['02','Осмысляем','Мы сводим сложность к ясной архитектурной идее.'],['03','Прорабатываем','Материалы, свет и детали проверяем в натуральную величину.'],['04','Реализуем','Мы остаёмся рядом от начала строительства до вручения первого ключа.']].map((p) => <div className="process-step" key={p[0]}><span>{p[0]}</span><i/><h3>{p[1]}</h3><p>{p[2]}</p></div>)}
        </div>
      </section>

      <section className="gallery section-pad">
        <div className="eyebrow" data-reveal><span>06</span> Фрагменты</div><div className="gallery-grid">{gallery.map((src, i) => <button key={src} className={`gallery-item item-${i + 1}`} onClick={() => setLightbox(i)} aria-label={`Открыть фрагмент ${i + 1}`} data-reveal><img src={src} alt={`Архитектурная деталь ${i + 1}`} loading="lazy"/><span>0{i + 1} / Эскиз</span></button>)}</div>
      </section>

      {lightbox !== null && <div className="lightbox" role="dialog" aria-modal="true" aria-label="Просмотр изображений"><button onClick={() => setLightbox(null)} aria-label="Закрыть просмотр">Закрыть ×</button><img src={gallery[lightbox]} alt={`Архитектурная деталь ${lightbox + 1}`}/><div><button onClick={() => setLightbox((lightbox - 1 + gallery.length) % gallery.length)}>← Назад</button><span>{String(lightbox + 1).padStart(2, '0')} / {String(gallery.length).padStart(2, '0')}</span><button onClick={() => setLightbox((lightbox + 1) % gallery.length)}>Вперёд →</button></div></div>}

      <section className="contact" id="contact">
        <div className="contact-image" />
        <div className="section-pad contact-inner"><div className="eyebrow"><span>07</span> Начнём разговор</div><h2>Есть место<br/>для <em>проекта?</em></h2>
          {sent ? <div className="sent"><span>Сообщение получено.</span><p>Спасибо. Мы свяжемся с вами в ближайшее время.</p><button onClick={() => setSent(false)}>Отправить ещё одно ↗</button></div> : <form onSubmit={submit}><label>Ваше имя<input required name="name" autoComplete="name" placeholder="Имя / Компания"/></label><label>Электронная почта<input required type="email" name="email" autoComplete="email" placeholder="you@company.com"/></label><label>Расскажите нам о проекте<textarea required name="message" placeholder="Тип проекта, место, ваши идеи…"/></label><button className="submit" type="submit"><span>Отправить заявку</span><b>↗</b></button></form>}
          <div className="contact-meta"><div><span>Новые проекты</span><a href="mailto:studio@nadir.archi">studio@nadir.archi</a></div><div><span>Бюро</span><p>Москва · Копенгаген<br/>+7 495 260 18 08</p></div><div><span>Соцсети</span><a href="#top">Instagram ↗</a><a href="#top">LinkedIn ↗</a></div></div>
        </div>
      </section>

      <footer><div className="footer-mark">NADIR<span>®</span></div><div className="footer-line"><span>Архитектура / Объекты / Атмосфера</span><span>© 2026 Бюро Nadir</span><a href="#top">Наверх ↑</a></div></footer>
    </main>
  );
}
