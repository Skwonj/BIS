"use client";

import { useMemo, useState } from "react";
import eventData from "@/data/events.json";
import {
  ArrowRight, Bell, CalendarDays, Check, ChevronDown, Compass, Heart, Bookmark,
  MapPin, Menu, Plus, Search, ShieldCheck, SlidersHorizontal, Sparkles,
  Ticket, Users, X, MessageCircle, UsersRound, Map as MapIcon, Newspaper, UserRound, Settings
} from "lucide-react";

type Category = "Все" | "Музыка" | "Спорт" | "Фестивали" | "Город";
type EventItem = {
  id: number; title: string; category: Exclude<Category, "Все">; date: string;
  time: string; place: string; city: string; attendees: number; capacity: number;
  price: string; image: string; accent: string; description: string;
  tags: string[];
  sourceUrl?: string;
  sourceName?: string;
};

const events: EventItem[] = eventData as EventItem[];

const categories: Category[] = ["Все", "Музыка", "Спорт", "Фестивали", "Город"];


const mapCenters: Record<string, {lat:number; lon:number; bbox:string}> = {
  "Москва": {lat:55.751244, lon:37.618423, bbox:"37.35,55.55,37.85,55.9"},
  "Санкт-Петербург": {lat:59.9386, lon:30.3141, bbox:"30.05,59.8,30.55,60.05"},
  "Казань": {lat:55.7961, lon:49.1064, bbox:"48.9,55.68,49.3,55.9"},
  "Екатеринбург": {lat:56.8389, lon:60.6057, bbox:"60.4,56.75,60.8,56.95"}
};

const interestOptions = ["Хип-хоп", "Концерт", "Фестивали", "Альтернатива", "Инди", "Электроника", "Оркестр", "Спорт"];
const matchProfiles = [
  {id:"alex", name:"Алекс", initial:"А", age:"16–17", interests:["Хип-хоп","Концерт","Фестивали"], about:"Любит живые выступления и большие музыкальные события."},
  {id:"mira", name:"Мира", initial:"М", age:"16–17", interests:["Альтернатива","Фестивали","Инди"], about:"Ищет новые группы и небольшие фестивали."},
  {id:"nikita", name:"Никита", initial:"Н", age:"16–17", interests:["Электроника","Концерт","Хип-хоп"], about:"Интересуется электронной музыкой и концертами."},
  {id:"lena", name:"Лена", initial:"Л", age:"16–17", interests:["Инди","Оркестр","Концерт"], about:"Ходит на инди-концерты и оркестровые программы."}
];

export default function Home() {
  const [category, setCategory] = useState<Category>("Все");
  const [query, setQuery] = useState("");
  const [mapCity, setMapCity] = useState("Москва");
  const [mapEventId, setMapEventId] = useState<number | null>(null);
  const [myInterests, setMyInterests] = useState<string[]>(["Хип-хоп", "Концерт"]);
  const [joined, setJoined] = useState<number[]>([]);
  const [selected, setSelected] = useState<EventItem | null>(null);
  const [showCreate, setShowCreate] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [likedNews, setLikedNews] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState("feed");
  const [notice, setNotice] = useState("");
  const [spaceEvent, setSpaceEvent] = useState<EventItem | null>(null);
  const [requests, setRequests] = useState<string[]>([]);
  const [passed, setPassed] = useState<string[]>([]);
  const [messageDraft, setMessageDraft] = useState("");
  const [messageTarget, setMessageTarget] = useState<string | null>(null);
  const [spacePhase, setSpacePhase] = useState<"До" | "Во время" | "После">("До");
  const [hallType, setHallType] = useState<"Концерт" | "Театр" | "Спорт">("Концерт");
  const [hallZone, setHallZone] = useState("Партер");
  const [savedEvents, setSavedEvents] = useState<number[]>([]);
  const [joinedGroups, setJoinedGroups] = useState<string[]>([]);
  const [activeChat, setActiveChat] = useState("event");
  const [chatDraft, setChatDraft] = useState("");
  const [chatMessages, setChatMessages] = useState<Record<string, {from:string;text:string;time:string}[]>>({
    event:[{from:"Алекс",text:"Всем привет! Кто уже определился со временем встречи?",time:"14:20"},{from:"Ты",text:"Предлагаю встретиться у главного входа за 20 минут до начала.",time:"14:24"}],
    mira:[{from:"Мира",text:"Привет! Видела, что тебе тоже интересна альтернатива. Какие концерты планируешь?",time:"Вчера"}],
    group:[{from:"Никита",text:"Скинул список событий на выходные в описание группы.",time:"Вчера"}]
  });
  const [showGroupCreate, setShowGroupCreate] = useState(false);
  const [groupName, setGroupName] = useState("");
  const [groupPlan, setGroupPlan] = useState("");
  const [groupCity, setGroupCity] = useState("Москва");
  const newsPosts = [
    {id:"weekend", label:"АФИША НЕДЕЛИ", date:"Сегодня", title:"Что происходит в городе на этих выходных", body:"Собрали музыкальные события, фестивали и встречи сообщества BIS. Выбирай событие и находи компанию.", emoji:"🎟️", tone:"violet"},
    {id:"community", label:"СООБЩЕСТВО", date:"Вчера", title:"Идти вместе — проще начать разговор", body:"В BIS можно присоединиться к открытой компании, заранее обсудить план и договориться о встрече в публичном месте.", emoji:"🫶", tone:"blue"},
    {id:"update", label:"ОБНОВЛЕНИЕ BIS", date:"2 дня назад", title:"Карта и подбор интересов уже в демо", body:"Проверяй события по городам, отмечай интересы и сохраняй понравившиеся события. Данные пока демонстрационные.", emoji:"🗺️", tone:"orange"}
  ];
  const demoGroups = [
    {id:"rap",name:"На рэп без пафоса",event:"Friendly Thug 52 Ngg",city:"Москва",members:8,tag:"Хип-хоп",description:"Ищем компанию, чтобы вместе прийти и обсудить выступление после концерта."},
    {id:"indie",name:"Открываем новое",event:"Музыкальные события декабря",city:"Санкт-Петербург",members:5,tag:"Инди",description:"Ходим на небольшие концерты, фестивали и делимся находками."},
    {id:"sport",name:"Смотрим вместе",event:"Спортивные матчи",city:"Казань",members:12,tag:"Спорт",description:"Собираемся небольшими группами на матчи и поддерживаем команды."}
  ];

  const mapCenter = mapCenters[mapCity] ?? mapCenters["Москва"];
  const cityEvents = events.filter((event) => event.city === mapCity);
  const activeMapEvent = cityEvents.find((event) => event.id === mapEventId) ?? null;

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
          <button className={activeTab==="feed"?"nav-link active":"nav-link"} onClick={()=>setActiveTab("feed")}><Newspaper size={17}/> Лента</button>
          <button className={activeTab==="events"?"nav-link active":"nav-link"} onClick={()=>setActiveTab("events")}><Compass size={17}/> События</button>
          <button className={activeTab==="groups"?"nav-link active":"nav-link"} onClick={()=>setActiveTab("groups")}><Users size={17}/> Компании</button>
          <button className={activeTab==="map"?"nav-link active":"nav-link"} onClick={()=>setActiveTab("map")}><MapIcon size={17}/> Карта</button>
          <button className={activeTab==="match"?"nav-link active":"nav-link"} onClick={()=>setActiveTab("match")}><Heart size={17}/> Подбор</button>
          <button className={activeTab==="messages"?"nav-link active":"nav-link"} onClick={()=>setActiveTab("messages")}><MessageCircle size={17}/> Сообщения</button>
          <button className={activeTab==="profile"?"nav-link active":"nav-link"} onClick={()=>setActiveTab("profile")}><UserRound size={17}/> Профиль</button>
          <button className="nav-link" onClick={()=>setActiveTab("profile")}><ShieldCheck size={17}/> Безопасность</button>
        </nav>
        <div className="top-actions">
          <button className="icon-btn notification-btn" aria-label="Уведомления" onClick={() => setNotice("Уведомления появятся после подключения аккаунта")}><Bell size={19}/></button>
          <button className="login-btn" onClick={() => setNotice("Авторизация будет подключена на следующем этапе")}>Войти <ArrowRight size={16}/></button>
          <button className="icon-btn menu-btn" aria-label="Открыть меню" onClick={() => setMobileMenu(!mobileMenu)}>{mobileMenu ? <X/> : <Menu/>}</button>
        </div>
      </header>

      <section className="hero" hidden={activeTab!=="feed"}>
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse"/> BIS 0.3 · ПРОСТРАНСТВО СОБЫТИЙ</div>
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

      <section className="feed-section" id="feed" hidden={activeTab!=="feed"}>
        <div className="section-heading"><div><div className="eyebrow">BIS COMMUNITY</div><h2>Лента<span>.</span></h2><p>Новости проекта, подборки событий и жизнь сообщества.</p></div><span className="messages-demo-label">ДЕМО-ЛЕНТА</span></div>
        <div className="news-feed">{newsPosts.map(post=><article className="news-card" key={post.id}><div className={"news-art " + post.tone}>{post.emoji}</div><div className="news-copy"><div className="news-meta"><span>{post.label}</span><time>{post.date}</time></div><h3>{post.title}</h3><p>{post.body}</p><div className="news-actions"><button className={likedNews.includes(post.id)?"news-like liked":"news-like"} onClick={()=>setLikedNews(v=>v.includes(post.id)?v.filter(x=>x!==post.id):[...v,post.id])}><Heart size={15} fill={likedNews.includes(post.id)?"currentColor":"none"}/>{likedNews.includes(post.id)?"Нравится":"Нравится"}</button><a href={post.id==="weekend"?"#events":post.id==="community"?"#groups":"#map"}>{post.id==="weekend"?"К событиям":post.id==="community"?"К компаниям":"Открыть карту"} <ArrowRight size={14}/></a></div></div></article>)}</div>
        <p className="demo-caption"><ShieldCheck size={14}/> Публикации в этой версии подготовлены для демонстрации. Настоящие новости и публикации пользователей подключим позже.</p>
      </section>

      <section className="stats-strip" hidden={activeTab!=="feed"}>
        <div><strong>01</strong><span>Выбирай событие</span></div><div><strong>02</strong><span>Находи компанию</span></div><div><strong>03</strong><span>Будь там вместе</span></div>
      </section>

      <section className="events-section" id="events" hidden={activeTab!=="events"}>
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
        <div className="results-line"><span>{filtered.length} событий · 4 города</span><button onClick={() => {setCategory("Все"); setQuery("");}}>Сбросить фильтры <X size={13}/></button></div>
        {filtered.length ? <div className="event-grid">{filtered.map((event) => (
          <article className="event-card" key={event.id}>
            <button className={"event-visual " + event.accent} onClick={() => setSpaceEvent(event)} aria-label={"Подробнее: " + event.title}>
              <span className="visual-category">{event.category}</span><span className="visual-emoji">{event.image}</span><span className="visual-date">{event.date}</span><span className="visual-orbit orbit-a"/><span className="visual-orbit orbit-b"/>
            </button>
            <div className="event-content">
              <div className="event-meta"><span><CalendarDays size={14}/>{event.time}</span><span><MapPin size={14}/>{event.city}</span></div>
              <button className="event-title" onClick={() => setSpaceEvent(event)}>{event.title}</button>\n              <button className={savedEvents.includes(event.id) ? "save-event saved" : "save-event"} onClick={() => setSavedEvents(v=>v.includes(event.id)?v.filter(x=>x!==event.id):[...v,event.id])}><Bookmark size={14} fill={savedEvents.includes(event.id) ? "currentColor" : "none"}/>{savedEvents.includes(event.id)?"Сохранено":"В избранное"}</button>
              <p className="event-place">{event.place}</p>
              {event.sourceUrl && <a className="source-link" href={event.sourceUrl} target="_blank" rel="noreferrer">Источник: Яндекс Афиша ↗</a>}
              <div className="event-bottom"><span className="attendees"><Users size={15}/>{event.attendees + (joined.includes(event.id) ? 1 : 0)} идут</span><span className="event-price">{event.price}</span></div>
              <button className={joined.includes(event.id) ? "join-btn joined" : "join-btn"} onClick={() => { if (!joined.includes(event.id)) setJoined((current) => [...current, event.id]); setSpaceEvent(event); }}>{joined.includes(event.id) ? <><Users size={16}/> Открыть пространство</> : <>Найти компанию <ArrowRight size={15}/></>}</button>
            </div>
          </article>
        ))}</div> : <div className="empty-state"><Search size={25}/><h3>Ничего не нашлось</h3><p>Попробуй изменить запрос или выбрать другую категорию.</p></div>}
      </section>


      <section className="map-section" id="map" hidden={activeTab!=="map"}>
        <div className="section-heading">
          <div><div className="eyebrow">ГОРОД В ДВИЖЕНИИ</div><h2>BIS Map<span>.</span></h2><p>Посмотри, какие события проходят в выбранном городе.</p></div>
          <label className="city-select"><MapIcon size={16}/><select value={mapCity} onChange={e=>{setMapCity(e.target.value);setMapEventId(null);}}>{Object.keys(mapCenters).map(city=><option key={city}>{city}</option>)}</select></label>
        </div>
        <div className="map-layout">
          <div className="map-frame">
            <iframe title={"Карта событий — " + mapCity} src={"https://www.openstreetmap.org/export/embed.html?bbox=" + mapCenter.bbox + "&layer=mapnik&marker=" + mapCenter.lat + "%2C" + mapCenter.lon} loading="lazy" />
            <a className="map-open-link" href={"https://www.openstreetmap.org/?mlat=" + mapCenter.lat + "&mlon=" + mapCenter.lon + "#map=12/" + mapCenter.lat + "/" + mapCenter.lon} target="_blank" rel="noreferrer">Открыть большую карту ↗</a>
          </div>
          <div className="map-event-list">
            <div className="map-list-heading"><strong>События в городе</strong><span>{cityEvents.length}</span></div>
            {cityEvents.map(event=><button key={event.id} className={activeMapEvent?.id===event.id?"map-event-row active":"map-event-row"} onClick={()=>setMapEventId(event.id)}>
              <span className={"map-event-emoji " + event.accent}>{event.image}</span><span className="map-event-copy"><strong>{event.title}</strong><small>{event.date} · {event.place}</small></span><ArrowRight size={15}/>
            </button>)}
            {activeMapEvent && <div className="map-selected"><span>Выбрано событие</span><strong>{activeMapEvent.title}</strong><small>{activeMapEvent.place}, {activeMapEvent.city}</small>{activeMapEvent.sourceUrl && <a href={activeMapEvent.sourceUrl} target="_blank" rel="noreferrer">Проверить афишу ↗</a>}</div>}
            <p className="map-disclaimer">Карта показывает центр города. Точные координаты площадок появятся после проверки адресов событий.</p>
          </div>
        </div>
      </section>

      <section className="match-section" id="match" hidden={activeTab!=="match"}>
        <div className="section-heading">
          <div><div className="eyebrow">ОБЩИЕ ИНТЕРЕСЫ — ХОРОШЕЕ НАЧАЛО</div><h2>BIS Match<span>.</span></h2><p>Выбери интересы — покажем демо-профили с пересечениями.</p></div>
        </div>
        <div className="match-interests"><strong>Мне интересно:</strong>{interestOptions.map(tag=><button key={tag} className={myInterests.includes(tag)?"interest-chip active":"interest-chip"} onClick={()=>setMyInterests(v=>v.includes(tag)?v.filter(x=>x!==tag):[...v,tag])}>{myInterests.includes(tag)?"✓ ":"+"}{tag}</button>)}</div>
        <div className="match-grid">{matchProfiles.map(person=>{
          const common=person.interests.filter(tag=>myInterests.includes(tag));
          return <article className="match-card" key={person.id}>
            <div className="match-person"><span className="match-avatar">{person.initial}</span><div><strong>{person.name}</strong><small>{person.age} · демо-профиль</small></div><span className="match-score">{common.length} совпад.</span></div>
            <p>{person.about}</p>
            <div className="match-tags">{person.interests.map(tag=><span className={common.includes(tag)?"common":""} key={tag}>{tag}</span>)}</div>
            <div className="match-common">{common.length ? "Общие интересы: " + common.join(", ") : "Пока нет общих интересов — попробуй другие фильтры"}</div>
            <button className="join-btn" onClick={()=>setNotice("В демо можно посмотреть совпадения. Личные сообщения подключим после авторизации и настроек приватности.")} disabled={!common.length}>Посмотреть совпадение <ArrowRight size={15}/></button>
          </article>;
        })}</div>
        <p className="match-privacy"><ShieldCheck size={15}/> Подбор работает только по выбранным интересам. Это демонстрационные профили; контакты и точная геолокация не показываются.</p>
      </section>

      <section className="groups-section" id="groups" hidden={activeTab!=="groups"}>
        <div className="section-heading">
          <div><div className="eyebrow">НЕ ОБЯЗАТЕЛЬНО ИДТИ ОДНОМУ</div><h2>Готовые компании<span>.</span></h2><p>Присоединяйся к общему плану или создай свой.</p></div>
          <button className="outline-btn create-btn" onClick={() => setShowGroupCreate(true)}><Plus size={17}/> Создать компанию</button>
        </div>
        <div className="groups-grid">
          {demoGroups.map(group => <article className="group-card" key={group.id}>
            <div className="group-card-top"><span className="group-icon"><UsersRound size={21}/></span><span className="group-tag">{group.tag}</span></div>
            <h3>{group.name}</h3><p className="group-event"><CalendarDays size={14}/>{group.event}</p>
            <p className="group-description">{group.description}</p>
            <div className="group-meta"><span><MapPin size={14}/>{group.city}</span><span><Users size={14}/>{group.members + (joinedGroups.includes(group.id) ? 1 : 0)} участников</span></div>
            <button className={joinedGroups.includes(group.id) ? "join-btn joined" : "join-btn"} onClick={() => {setJoinedGroups(v=>v.includes(group.id)?v.filter(x=>x!==group.id):[...v,group.id]);setNotice(joinedGroups.includes(group.id)?"Ты вышел из компании":"Заявка на вступление отправлена (демо)");}}>{joinedGroups.includes(group.id)?"Вы в компании":"Присоединиться"} <ArrowRight size={15}/></button>
          </article>)}
        </div>
        <p className="demo-caption"><ShieldCheck size={14}/> Это демонстрационные компании. Заявки пока сохраняются только в текущем сеансе.</p>
      </section>

      <section className="messages-section" id="messages" hidden={activeTab!=="messages"}>
        <div className="section-heading">
          <div><div className="eyebrow">ОБЩАЙСЯ ДО ВСТРЕЧИ И ПОСЛЕ</div><h2>BIS Messages<span>.</span></h2><p>Обсуждай планы в личных и групповых чатах.</p></div>
          <span className="messages-demo-label">ИНТЕРАКТИВНОЕ ДЕМО</span>
        </div>
        <div className="messenger-shell">
          <aside className="messenger-sidebar">
            <div className="messenger-sidebar-head"><strong>Чаты</strong><span>3</span></div>
            <button className={activeChat==="event"?"chat-preview active":"chat-preview"} onClick={()=>setActiveChat("event")}><span className="chat-avatar purple"><UsersRound size={17}/></span><span className="chat-preview-copy"><strong>Концерт · общая компания</strong><small>Алекс: Встречаемся у входа?</small></span><small className="chat-time">14:24</small></button>
            <button className={activeChat==="mira"?"chat-preview active":"chat-preview"} onClick={()=>setActiveChat("mira")}><span className="chat-avatar blue">М</span><span className="chat-preview-copy"><strong>Мира</strong><small>Какие концерты планируешь?</small></span><small className="chat-time">Вчера</small></button>
            <button className={activeChat==="group"?"chat-preview active":"chat-preview"} onClick={()=>setActiveChat("group")}><span className="chat-avatar orange"><Users size={17}/></span><span className="chat-preview-copy"><strong>Открываем новое</strong><small>Список событий на выходные</small></span><small className="chat-time">Вчера</small></button>
            <div className="messenger-safety"><ShieldCheck size={16}/><span>Личные чаты доступны только после взаимного согласия. В демо все собеседники вымышленные.</span></div>
          </aside>
          <div className="messenger-conversation">
            <div className="conversation-head"><span className="chat-avatar purple">{activeChat==="event"||activeChat==="group"?<UsersRound size={17}/>:"М"}</span><div><strong>{activeChat==="event"?"Концерт · общая компания":activeChat==="mira"?"Мира":"Открываем новое"}</strong><small>{activeChat==="mira"?"Личный чат · демо": "Групповой чат · демо"}</small></div><button className="conversation-menu" onClick={()=>setNotice("В полной версии здесь будут настройки чата, блокировка и жалоба.")}>•••</button></div>
            <div className="conversation-messages">
              <div className="chat-date">СЕГОДНЯ</div>
              {(chatMessages[activeChat]||[]).map((message,index)=><div key={index} className={message.from==="Ты"?"chat-message own":"chat-message"}><small>{message.from}</small><p>{message.text}</p><time>{message.time}</time></div>)}
            </div>
            <form className="message-composer" onSubmit={e=>{e.preventDefault();if(!chatDraft.trim())return;setChatMessages(v=>({...v,[activeChat]:[...(v[activeChat]||[]),{from:"Ты",text:chatDraft.trim(),time:"Сейчас"}]}));setChatDraft("");}}>
              <input value={chatDraft} onChange={e=>setChatDraft(e.target.value)} placeholder="Напиши сообщение..." aria-label="Текст сообщения"/>
              <button type="submit" disabled={!chatDraft.trim()} aria-label="Отправить сообщение"><ArrowRight size={17}/></button>
            </form>
            <p className="messenger-demo-note">Сообщения сохраняются только в состоянии этой страницы. Это не настоящая доставка сообщений.</p>
          </div>
        </div>
        <p className="match-privacy"><ShieldCheck size={15}/> В реальной версии добавим согласие на переписку, блокировку, жалобы, модерацию и защищённое хранение. Не отправляй в демо личные данные.</p>
      </section>

      <section className="how-section" id="how" hidden={activeTab!=="profile"}>
        <div className="how-intro"><div className="eyebrow">ПРОСТО НАЧАТЬ</div><h2>Три шага.<br/><span>Один общий вечер.</span></h2><p>BIS помогает перейти от «хочу сходить» к «пойдём вместе».</p></div>
        <div className="steps"><div className="step"><span>01</span><div><Ticket/><h3>Выбери событие</h3><p>Концерт, матч, фестиваль или что-то новое в городе.</p></div></div><div className="step"><span>02</span><div><Users/><h3>Найди компанию</h3><p>Посмотри, кто собирается, и присоединись к открытому плану.</p></div></div><div className="step"><span>03</span><div><Sparkles/><h3>Будь там</h3><p>Встречайтесь в публичном месте и наслаждайтесь событием.</p></div></div></div>
      </section>

      <section className="safety-banner" id="safety" hidden={activeTab!=="profile"}><div className="safety-icon"><ShieldCheck size={25}/></div><div><span className="eyebrow">СНАЧАЛА — БЕЗОПАСНОСТЬ</span><h2>Знакомься с уважением.<br/>Встречайся в безопасных местах.</h2><p>Публичные площадки, уважение к границам и возможность сообщить о проблеме — основа сообщества BIS.</p></div><a href="#safety">Принципы сообщества <ArrowRight size={16}/></a></section>

      <section className="profile-section" hidden={activeTab!=="profile"}>
        <div className="section-heading"><div><div className="eyebrow">ЛИЧНОЕ ПРОСТРАНСТВО</div><h2>Профиль<span>.</span></h2><p>Управление аккаунтом, подпиской и безопасностью.</p></div><span className="messages-demo-label">ДЕМО-АККАУНТ</span></div>
        <div className="profile-grid">
          <article className="profile-card"><div className="profile-card-head"><span className="profile-symbol"><UserRound size={23}/></span><div><h3>Мой профиль</h3><p>Аккаунт пока не подключён</p></div></div><p>После запуска авторизации здесь появятся фото, имя, интересы и настройки видимости.</p><button className="outline-btn" onClick={()=>setNotice("Регистрация и вход появятся после подключения защищённой авторизации")}>Создать аккаунт <ArrowRight size={15}/></button></article>
          <article className="profile-card premium-card"><div className="profile-card-head"><span className="profile-symbol"><Sparkles size={23}/></span><div><h3>BIS+ <span className="premium-tag">PREMIUM</span></h3><p>Больше возможностей для поиска событий</p></div></div><div className="premium-price">299 ₽ <small>/ месяц · ориентировочная цена</small></div><ul><li>Расширенные фильтры событий</li><li>Персональные рекомендации</li><li>Статистика интересов и активности</li></ul><button className="primary-btn" onClick={()=>setNotice("Оплата пока отключена. Подключим платёжного провайдера и безопасный checkout после юридической проверки.")}>Подключить BIS+ <ArrowRight size={15}/></button><small className="profile-disclaimer">Демонстрационный тариф. Деньги сейчас не списываются; данные карты не вводить.</small></article>
          <article className="profile-card"><div className="profile-card-head"><span className="profile-symbol"><ShieldCheck size={23}/></span><div><h3>Верификация</h3><p><span className="status-pending">Не подключена</span></p></div></div><p>В реальной версии проверку личности будет проводить отдельный проверенный сервис. BIS не будет получать или хранить сканы паспортов.</p><div className="verification-steps"><span><Check size={14}/> Проверка через внешнего провайдера</span><span><Check size={14}/> Согласие и понятные правила обработки</span><span><Check size={14}/> Минимум данных в BIS</span></div><button className="outline-btn" onClick={()=>setNotice("Верификация появится после выбора сертифицированного провайдера и проверки требований закона. Не загружай паспорт в демо.")}>О статусе проверки <ArrowRight size={15}/></button></article>
          <article className="profile-card"><div className="profile-card-head"><span className="profile-symbol"><Settings size={23}/></span><div><h3>Настройки</h3><p>Приватность и уведомления</p></div></div><div className="settings-row"><div><strong>Уведомления</strong><small>События, компании и сообщения</small></div><span>›</span></div><div className="settings-row"><div><strong>Приватность</strong><small>Видимость профиля и контроль контактов</small></div><span>›</span></div><button className="outline-btn" onClick={()=>setShowSettings(true)}>Открыть настройки <ArrowRight size={15}/></button></article>
        </div>
      </section>

      <nav className="bottom-nav" aria-label="Основная навигация">
        <button className={activeTab==="feed"?"active":""} onClick={()=>setActiveTab("feed")}><Newspaper size={20}/><span>Лента</span></button>
        <button className={activeTab==="events"?"active":""} onClick={()=>setActiveTab("events")}><Compass size={20}/><span>События</span></button>
        <button className={activeTab==="map"?"active":""} onClick={()=>setActiveTab("map")}><MapIcon size={20}/><span>Карта</span></button>
        <button className={activeTab==="groups"?"active":""} onClick={()=>setActiveTab("groups")}><UsersRound size={20}/><span>Компании</span></button>
        <button className={activeTab==="match"?"active":""} onClick={()=>setActiveTab("match")}><Heart size={20}/><span>Подбор</span></button>
        <button className={activeTab==="messages"?"active":""} onClick={()=>setActiveTab("messages")}><MessageCircle size={20}/><span>Чаты</span></button>
        <button className={activeTab==="profile"?"active":""} onClick={()=>setActiveTab("profile")}><UserRound size={20}/><span>Профиль</span></button>
      </nav>

      <footer className="footer"><a className="brand" href="#"><span className="brand-mark">B</span><span>BIS<span className="brand-dot">.</span></span></a><span>Be there. Meet your people.</span><span>© 2026 BIS · Сделано для встреч в реальном мире</span></footer>

      {showSettings && <div className="modal-backdrop" onClick={()=>setShowSettings(false)}><section className="modal settings-modal" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setShowSettings(false)} aria-label="Закрыть"><X/></button><div className="eyebrow">ТВОЙ BIS</div><h2>Профиль и настройки</h2><p>В демо аккаунт ещё не подключён. Здесь будет управление профилем и предпочтениями.</p><div className="settings-row"><span className="settings-icon"><UserRound size={18}/></span><div><strong>Профиль</strong><small>Имя, фото и интересы</small></div><span>›</span></div><div className="settings-row"><span className="settings-icon"><Bell size={18}/></span><div><strong>Уведомления</strong><small>События, компании и сообщения</small></div><span>›</span></div><div className="settings-row"><span className="settings-icon"><ShieldCheck size={18}/></span><div><strong>Приватность и безопасность</strong><small>Видимость профиля и контроль контактов</small></div><span>›</span></div><button className="primary-btn full-btn" onClick={()=>{setShowSettings(false);setNotice("Настройки аккаунта появятся после подключения авторизации")}}>Понятно <Check size={16}/></button></section></div>}
      {notice && <div className="toast" role="status"><Check size={17}/>{notice}<button onClick={() => setNotice("")} aria-label="Закрыть"><X size={15}/></button></div>}

      {spaceEvent && <div className="modal-backdrop space-backdrop" onClick={() => {setSpaceEvent(null);setMessageTarget(null);}}><section className="space-modal" onClick={(e) => e.stopPropagation()}><header className="space-header"><button className="back-link" onClick={() => {setSpaceEvent(null);setMessageTarget(null);}}>← К событиям</button><button className="modal-close" onClick={() => {setSpaceEvent(null);setMessageTarget(null);}} aria-label="Закрыть"><X/></button><div className={"space-cover " + spaceEvent.accent}><span>{spaceEvent.image}</span><div><small>{spaceEvent.category} · {spaceEvent.date} · {spaceEvent.time}</small><h2>{spaceEvent.title}</h2><p><MapPin size={14}/>{spaceEvent.place}, {spaceEvent.city}</p></div></div><div className="space-summary"><div><strong>Пространство события</strong><span>Здесь люди собираются, чтобы найти компанию</span></div><span className="space-count"><Users size={15}/> 4 участника</span></div></header><div className="space-content"><section style={{background:"#15111f",border:"1px solid #342747",borderRadius:18,padding:18,marginBottom:20}}><div className="eyebrow">BIS VENUE</div><h3 style={{fontSize:22,margin:"6px 0"}}>Схема площадки</h3><p style={{color:"#aaa",fontSize:13,margin:"0 0 14px"}}>Демонстрационная схема. Реальную геометрию и сектора добавим по данным площадки.</p><div style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:14}}>{(["Концерт","Театр","Спорт"] as const).map(type=><button key={type} onClick={()=>{setHallType(type);setHallZone(type==="Театр"?"Партер":type==="Спорт"?"Центр":"Партер");}} style={{border:hallType===type?"1px solid #b78cff":"1px solid #51445f",background:hallType===type?"#58358a":"#211b2b",color:"white",borderRadius:20,padding:"8px 13px"}}>{type}</button>)}</div><div style={{background:"#0d0a13",borderRadius:14,padding:14}}><div style={{textAlign:"center",fontSize:11,letterSpacing:2,color:"#d8b4fe",padding:9,border:"1px solid #74519b",borderRadius:8,marginBottom:12}}>{hallType==="Спорт"?"ИГРОВОЕ ПОЛЕ":hallType==="Театр"?"СЦЕНА":"СЦЕНА"}</div><div style={{display:"grid",gridTemplateColumns:"repeat(3,minmax(0,1fr))",gap:8}}>{(hallType==="Спорт"?["Север","Центр","Юг","Запад","Восток","VIP"]:hallType==="Театр"?["Партер","Амфитеатр","Балкон","Ложа","VIP","Оркестровая яма"]:["Фан-зона","Партер","Танцпол","Трибуны","Балкон","VIP"]).map((zone,i)=><button key={zone} onClick={()=>setHallZone(zone)} style={{minHeight:58,border:hallZone===zone?"2px solid #c4a0ff":"1px solid #49385d",background:hallZone===zone?"#68439a":["#2a2037","#30243e","#241d30"][i%3],color:"white",borderRadius:10,fontWeight:700,fontSize:12}}>{zone}</button>)}</div></div><div style={{display:"flex",justifyContent:"space-between",gap:12,alignItems:"center",marginTop:13,flexWrap:"wrap"}}><div><small style={{color:"#a99ab9"}}>Выбранная зона</small><div style={{fontWeight:700}}>{hallZone}</div></div><span style={{fontSize:12,color:"#a99ab9"}}>Цены и свободные места не подключены</span></div></section><div className="phase-tabs" role="tablist" aria-label="Этапы события">{(["До","Во время","После"] as const).map(phase=><button key={phase} role="tab" aria-selected={spacePhase===phase} className={spacePhase===phase ? "phase-tab active" : "phase-tab"} onClick={()=>setSpacePhase(phase)}>{phase}</button>)}</div><div className="phase-panel"><div className="phase-panel-icon">{spacePhase==="До" ? <CalendarDays size={18}/> : spacePhase==="Во время" ? <Ticket size={18}/> : <Sparkles size={18}/>}</div><div><strong>{spacePhase==="До" ? "Знакомимся и договариваемся" : spacePhase==="Во время" ? "На связи в день события" : "Делимся впечатлениями"}</strong><p>{spacePhase==="До" ? "Обсудите планы, предложите компанию и договоритесь встретиться в публичной точке площадки." : spacePhase==="Во время" ? "Уточняйте организационные детали, находите свою компанию и оставайтесь на связи без публикации личных контактов." : "Обсудите выступление, поделитесь впечатлениями и решите, на какие события сходить вместе дальше."}</p></div></div><div className="space-intro"><h3>{spacePhase==="До" ? "Кто собирается" : spacePhase==="Во время" ? "Участники на событии" : "Продолжить общение"}</h3><p>{spacePhase==="До" ? "Профили демо-участников. Возраст показан диапазоном, пол — только если человек сам его указал." : spacePhase==="Во время" ? "В реальной версии здесь появится добровольная отметка «я на месте» и чат компании." : "В реальной версии здесь будут общие фото и впечатления только от тех, кто разрешил ими делиться."}</p></div><div className="people-grid">{[{id:"alex",name:"Алекс",age:"16–17",gender:"Мужчина",emoji:"А",tags:["Хип-хоп","Живые концерты"],summary:"Чаще выбирает рэп-концерты и большие площадки. Любит заранее договориться о встрече и вместе послушать выступление.",history:"4 музыкальных события"},{id:"mira",name:"Мира",age:"16–17",gender:"Женщина",emoji:"М",tags:["Альтернатива","Фестивали"],summary:"В её истории много альтернативной музыки и фестивалей. Обычно ищет компанию, чтобы разделить впечатления и открыть новых артистов.",history:"6 музыкальных событий"},{id:"nik",name:"Никита",age:"16–17",gender:"Не указано",emoji:"Н",tags:["Электроника","Клубные лайвы"],summary:"Интересуется электронной сценой и лайв-сетами. Предпочитает спокойное общение и заранее согласованный план.",history:"3 музыкальных события"},{id:"lena",name:"Лена",age:"16–17",gender:"Женщина",emoji:"Л",tags:["Инди","Оркестровая музыка"],summary:"Посещает инди-концерты и музыкальные программы. Любит обсуждать музыку после выступления и ходить небольшой компанией.",history:"5 музыкальных событий"}].map(person => <article className="person-card" key={person.id}><div className="person-top"><span className="person-avatar">{person.emoji}</span><div><h4>{person.name}</h4><span>{person.age} · {person.gender}</span></div><span className="ai-mark"><Sparkles size={13}/> AI</span></div><div className="person-tags">{person.tags.map(tag=><span key={tag}>{tag}</span>)}</div><div className="ai-summary"><strong><Sparkles size={13}/> Кратко об интересах</strong><p>{person.summary}</p><small>Основано на {person.history}; демо-данные</small></div><div className="person-actions"><button className={requests.includes(person.id) ? "invite-btn sent" : "invite-btn"} disabled={requests.includes(person.id) || passed.includes(person.id)} onClick={() => {setRequests(v=>[...v,person.id]);setNotice("Предложение компании отправлено (демо)");}}>{requests.includes(person.id) ? "Предложение отправлено" : "Предложить компанию"}</button><button className="message-btn" disabled={passed.includes(person.id)} onClick={() => setMessageTarget(messageTarget===person.id ? null : person.id)}>Написать</button><button className="pass-btn" disabled={requests.includes(person.id) || passed.includes(person.id)} onClick={() => {setPassed(v=>[...v,person.id]);setNotice("Профиль скрыт из этой подборки");}}>Не хочу вместе</button></div>{messageTarget===person.id && <div className="message-box"><input value={messageDraft} onChange={e=>setMessageDraft(e.target.value)} placeholder="Напиши предложение..." /><button onClick={()=>{setMessageTarget(null);setMessageDraft("");setNotice("В демо переписка не отправляется");}}>Отправить</button></div>}</article>)}</div><p className="space-privacy"><ShieldCheck size={16}/> В реальной версии профили будут видны по настройкам приватности. Никаких точных адресов, контактов или скрытых выводов ИИ.</p></div></section></div>}

      {showGroupCreate && <div className="modal-backdrop" onClick={() => setShowGroupCreate(false)}><section className="modal create-modal" onClick={e => e.stopPropagation()}><button className="modal-close" onClick={() => setShowGroupCreate(false)} aria-label="Закрыть"><X/></button><div className="eyebrow">НОВАЯ КОМПАНИЯ</div><h2>Собери своих</h2><p>Опиши общий план. В настоящей версии публикация будет доступна после входа и проверки настроек приватности.</p><label className="form-label">Название компании<input value={groupName} onChange={e=>setGroupName(e.target.value)} placeholder="Например, на концерт вместе"/></label><label className="form-label">Событие или план<input value={groupPlan} onChange={e=>setGroupPlan(e.target.value)} placeholder="Куда собираетесь?"/></label><label className="form-label">Город<input value={groupCity} onChange={e=>setGroupCity(e.target.value)} placeholder="Город"/></label><button className="primary-btn full-btn" disabled={!groupName.trim() || !groupPlan.trim() || !groupCity.trim()} onClick={()=>{setShowGroupCreate(false);setNotice("Черновик компании создан в демо. Для публикации подключим аккаунты и сервер.");setGroupName("");setGroupPlan("");}}>Создать черновик <Check size={16}/></button></section></div>}
      {showCreate && <div className="modal-backdrop" onClick={() => setShowCreate(false)}><section className="modal create-modal" onClick={(e) => e.stopPropagation()}><button className="modal-close" onClick={() => setShowCreate(false)} aria-label="Закрыть"><X/></button><div className="eyebrow">СООБЩЕСТВО BIS</div><h2>Предложить событие</h2><p>Форма создания событий появится после подключения аккаунтов и модерации. Пока можешь выбрать событие из каталога.</p><button className="primary-btn full-btn" onClick={() => setShowCreate(false)}>Понятно <Check size={16}/></button></section></div>}
    </main>
  );
}