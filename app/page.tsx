"use client";

import { useMemo, useState } from "react";
import {
  ArrowRight, Bell, CalendarDays, Check, ChevronDown, Compass, Heart,
  MapPin, Menu, Plus, Search, ShieldCheck, SlidersHorizontal, Sparkles,
  Ticket, Users, X
} from "lucide-react";

type Category = "Все" | "Музыка" | "Спорт" | "Фестивали" | "Город";
type EventItem = {
  id: number; title: string; category: Exclude<Category, "Все">; date: string;
  time: string; place: string; city: string; attendees: number; capacity: number;
  price: string; image: string; accent: string; description: string;
  tags: string[];
};

const events: EventItem[] = [
  { id: 1, title: "Ночной лайв: новые имена", category: "Музыка", date: "СБ, 14 ДЕК", time: "19:00", place: "Завод «Станция»", city: "Москва", attendees: 128, capacity: 250, price: "от 1 200 ₽", image: "🎸", accent: "violet", description: "Вечер независимой музыки, свежих артистов и людей, которым близок один звук. Приходи послушать и найти компанию на концерт.", tags: ["Инди", "Живая музыка", "18+"] },
  { id: 2, title: "Большая игра: дерби", category: "Спорт", date: "ВС, 15 ДЕК", time: "16:30", place: "Арена «Север»", city: "Москва", attendees: 86, capacity: 180, price: "от 900 ₽", image: "🏟️", accent: "blue", description: "Смотрим главное дерби сезона вместе. Можно присоединиться к небольшой компании болельщиков и обсудить матч после финального свистка.", tags: ["Футбол", "Болельщики", "Матч"] },
  { id: 3, title: "Winter City Fest", category: "Фестивали", date: "СБ, 21 ДЕК", time: "13:00", place: "Парк «Хлебный»", city: "Москва", attendees: 214, capacity: 400, price: "Бесплатно", image: "❄️", accent: "cyan", description: "Зимний городской фестиваль: музыка, локальные бренды, еда и активности на свежем воздухе.", tags: ["Open air", "Маркет", "Зима"] },
  { id: 4, title: "Фото-прогулка по центру", category: "Город", date: "ВС, 22 ДЕК", time: "12:00", place: "Манежная площадь", city: "Москва", attendees: 32, capacity: 60, price: "Бесплатно", image: "📷", accent: "orange", description: "Неспешная прогулка по красивым улицам города. Берём камеры или телефоны, делимся идеями и фотографируем.", tags: ["Прогулка", "Фото", "Днём"] },
  { id: 5, title: "Bass & Lights", category: "Музыка", date: "ПТ, 27 ДЕК", time: "20:00", place: "Клуб «Порт»", city: "Москва", attendees: 173, capacity: 300, price: "от 1 500 ₽", image: "🔊", accent: "pink", description: "Электронная музыка, визуальное шоу и открытая площадка для знакомства с единомышленниками.", tags: ["Электроника", "DJ set", "Ночь"] },
  { id: 6, title: "Скейт-сессия в крытом парке", category: "Спорт", date: "СБ, 28 ДЕК", time: "15:00", place: "Скейт-парк «Волна»", city: "Москва", attendees: 47, capacity: 90, price: "от 500 ₽", image: "🛹", accent: "lime", description: "Открытая сессия для райдеров и зрителей. Поддерживаем друг друга, знакомимся и делимся опытом.", tags: ["Скейт", "Комьюнити", "Indoor"] }
];

const categories: Category[] = ["Все", "Музыка", "Спорт", "Фестивали", "Город"];

export default function Home() {
  const [category, setCategory] = useState<Category>("Все");
  const [query, setQuery] = useState("");
  const [joined, setJoined] = useState<number[]>([]);
  const [selected, setSelected] = useState<EventItem | null>(null);
  const [showCreate, setShowCreate] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [notice, setNotice] = useState("");

  const filtered = useMemo(() => events.filter((event) => {
    const matchesCategory = category === "Все" || event.category === category;
    const haystack = [event.title, event.place, event.city, event.category, ...event.tags].join(" ").toLowerCase();
    return matchesCategory && haystack.includes(query.toLowerCase().trim());
  }), [category, query]);

  function toggleJoin(id: number) {
    setJoined((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
    setNotice(joined.includes(id) ? "Вы вышли из компании" : "Вы добавлены в компанию — отличного события!");
    window.setTimeout(() => setNotice(""), 2600);
  }

  return (
    <main className="shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="BIS главная"><span className="brand-mark">B</span><span>BIS<span className="brand-dot">.</span></span></a>
        <nav className={mobileMenu ? "nav nav-open" : "nav"}>
          <a className="nav-link active" href="#events"><Compass size={17}/> События</a>
          <a className="nav-link" href="#how"><Users size={17}/> Как это работает</a>
          <a className="nav-link" href="#safety"><ShieldCheck size={17}/> Безопасность</a>
        </nav>
        <div className="top-actions">
          <button className="icon-btn notification-btn" aria-label="Уведомления" onClick={() => setNotice("Уведомления появятся после подключения аккаунта")}><Bell size={19}/></button>
          <button className="login-btn" onClick={() => setNotice("Авторизация будет подключена на следующем этапе")}>Войти <ArrowRight size={16}/></button>
          <button className="icon-btn menu-btn" aria-label="Открыть меню" onClick={() => setMobileMenu(!mobileMenu)}>{mobileMenu ? <X/> : <Menu/>}</button>
        </div>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse"/> НЕ ПРОПУСКАЙ СВОИХ ЛЮДЕЙ</div>
          <h1>События лучше,<br/><span>когда вы вместе.</span></h1>
          <p>Находи компанию на концерты, матчи и фестивали. Общие интересы — отличный повод встретиться в реальном мире.</p>
          <div className="hero-actions">
            <a className="primary-btn" href="#events">Найти событие <ArrowRight size={17}/></a>
            <a className="text-btn" href="#how">Как это работает <span>↗</span></a>
          </div>
          <div className="hero-proof"><div className="avatar-stack"><i>А</i><i>М</i><i>К</i><i>+</i></div><span>Открывай события. Собирай компанию.</span></div>
        </div>
        <div className="hero-art" aria-label="Иллюстрация концерта">
          <div className="art-glow"/>
          <div className="art-card art-card-back"><span>LIVE</span><b>MAKE<br/>MEMORIES</b><small>GOOD PEOPLE · GOOD MUSIC</small></div>
          <div className="art-card art-card-front"><div className="sound-bars"><i/><i/><i/><i/><i/><i/><i/></div><span className="art-kicker">TONIGHT IS YOURS</span><strong>BE<br/>THERE<span>.</span></strong><div className="art-bottom"><span>14 DEC · MOSCOW</span><span>↗</span></div></div>
          <div className="floating-note note-one"><Sparkles size={15}/> Твои люди рядом</div>
          <div className="floating-note note-two"><Users size={15}/> 128 идут</div>
        </div>
      </section>

      <section className="stats-strip">
        <div><strong>01</strong><span>Выбирай событие</span></div><div><strong>02</strong><span>Находи компанию</span></div><div><strong>03</strong><span>Будь там вместе</span></div>
      </section>

      <section className="events-section" id="events">
        <div className="section-heading">
          <div><div className="eyebrow">ТВОЙ СЛЕДУЮЩИЙ ВЫХОД</div><h2>События рядом<span>.</span></h2><p>Выбирай, куда пойти, и смотри, кто тоже собирается.</p></div>
          <button className="outline-btn create-btn" onClick={() => setShowCreate(true)}><Plus size={17}/> Предложить событие</button>
        </div>
        <div className="filters">
          <div className="category-tabs" role="tablist" aria-label="Категории событий">
            {categories.map((item) => <button key={item} role="tab" aria-selected={category === item} className={category === item ? "category-tab selected" : "category-tab"} onClick={() => setCategory(item)}>{item}</button>)}
          </div>
          <label className="search-box"><Search size={18}/><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Событие, место или интерес..."/><SlidersHorizontal size={17} className="search-filter"/></label>
        </div>
        <div className="results-line"><span>{filtered.length} событий</span><button onClick={() => {setCategory("Все"); setQuery("");}}>Сбросить фильтры <X size={13}/></button></div>
        {filtered.length ? <div className="event-grid">{filtered.map((event) => (
          <article className="event-card" key={event.id}>
            <button className={"event-visual " + event.accent} onClick={() => setSelected(event)} aria-label={"Подробнее: " + event.title}>
              <span className="visual-category">{event.category}</span><span className="visual-emoji">{event.image}</span><span className="visual-date">{event.date}</span><span className="visual-orbit orbit-a"/><span className="visual-orbit orbit-b"/>
            </button>
            <div className="event-content">
              <div className="event-meta"><span><CalendarDays size={14}/>{event.time}</span><span><MapPin size={14}/>{event.city}</span></div>
              <button className="event-title" onClick={() => setSelected(event)}>{event.title}</button>
              <p className="event-place">{event.place}</p>
              <div className="event-bottom"><span className="attendees"><Users size={15}/>{event.attendees + (joined.includes(event.id) ? 1 : 0)} идут</span><span className="event-price">{event.price}</span></div>
              <button className={joined.includes(event.id) ? "join-btn joined" : "join-btn"} onClick={() => toggleJoin(event.id)}>{joined.includes(event.id) ? <><Check size={16}/> Вы с нами</> : <>Найти компанию <ArrowRight size={15}/></>}</button>
            </div>
          </article>
        ))}</div> : <div className="empty-state"><Search size={25}/><h3>Ничего не нашлось</h3><p>Попробуй изменить запрос или выбрать другую категорию.</p></div>}
      </section>

      <section className="how-section" id="how">
        <div className="how-intro"><div className="eyebrow">ПРОСТО НАЧАТЬ</div><h2>Три шага.<br/><span>Один общий вечер.</span></h2><p>BIS помогает перейти от «хочу сходить» к «пойдём вместе».</p></div>
        <div className="steps"><div className="step"><span>01</span><div><Ticket/><h3>Выбери событие</h3><p>Концерт, матч, фестиваль или что-то новое в городе.</p></div></div><div className="step"><span>02</span><div><Users/><h3>Найди компанию</h3><p>Посмотри, кто собирается, и присоединись к открытому плану.</p></div></div><div className="step"><span>03</span><div><Sparkles/><h3>Будь там</h3><p>Встречайтесь в публичном месте и наслаждайтесь событием.</p></div></div></div>
      </section>

      <section className="safety-banner" id="safety"><div className="safety-icon"><ShieldCheck size={25}/></div><div><span className="eyebrow">СНАЧАЛА — БЕЗОПАСНОСТЬ</span><h2>Знакомься с уважением.<br/>Встречайся в безопасных местах.</h2><p>Публичные площадки, уважение к границам и возможность сообщить о проблеме — основа сообщества BIS.</p></div><a href="#safety">Принципы сообщества <ArrowRight size={16}/></a></section>

      <footer className="footer"><a className="brand" href="#"><span className="brand-mark">B</span><span>BIS<span className="brand-dot">.</span></span></a><span>Be there. Meet your people.</span><span>© 2026 BIS · Сделано для встреч в реальном мире</span></footer>

      {notice && <div className="toast" role="status"><Check size={17}/>{notice}<button onClick={() => setNotice("")} aria-label="Закрыть"><X size={15}/></button></div>}

      {selected && <div className="modal-backdrop" onClick={() => setSelected(null)}><section className="modal" onClick={(e) => e.stopPropagation()}><button className="modal-close" onClick={() => setSelected(null)} aria-label="Закрыть"><X/></button><div className={"modal-art " + selected.accent}>{selected.image}</div><div className="modal-body"><span className="eyebrow">{selected.category} · {selected.date} · {selected.time}</span><h2>{selected.title}</h2><p className="modal-place"><MapPin size={16}/>{selected.place}, {selected.city}</p><p>{selected.description}</p><div className="tag-row">{selected.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><div className="modal-attendees"><Users size={17}/>{selected.attendees} участников планируют пойти</div><button className="primary-btn full-btn" onClick={() => toggleJoin(selected.id)}>{joined.includes(selected.id) ? "Вы уже в компании" : "Присоединиться"} <ArrowRight size={16}/></button><small className="modal-note">Демо-режим: отметка сохраняется только в текущем сеансе.</small></div></section></div>}

      {showCreate && <div className="modal-backdrop" onClick={() => setShowCreate(false)}><section className="modal create-modal" onClick={(e) => e.stopPropagation()}><button className="modal-close" onClick={() => setShowCreate(false)} aria-label="Закрыть"><X/></button><div className="eyebrow">СООБЩЕСТВО BIS</div><h2>Предложить событие</h2><p>Форма создания событий появится после подключения аккаунтов и модерации. Пока можешь выбрать событие из каталога.</p><button className="primary-btn full-btn" onClick={() => setShowCreate(false)}>Понятно <Check size={16}/></button></section></div>}
    </main>
  );
}