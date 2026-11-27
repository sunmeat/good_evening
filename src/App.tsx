import { useState } from 'react';
import DolphinParty from './DolphinParty';

const interests = [
  { icon: '♫', title: 'Укулеле', text: 'Кілька акордів, улюблена мелодія та гарний настрій.' },
  { icon: '♪', title: 'Сопілка', text: 'Живий звук, українська музична традиція та простір для імпровізації.' },
  { icon: '✦', title: 'Веброзробка з ШІ', text: 'Перетворюю цікаві ідеї на сайти за допомогою штучного інтелекту.' },
  { icon: '☀', title: 'Час для себе', text: 'Люблю добре проводити час, відкривати нове та насолоджуватися моментом.' },
];

const ideas = ['Зіграти улюблену мелодію на укулеле.', 'Вигадати нову мелодію для сопілки.', 'Створити незвичайний сайт разом із ШІ.', 'Влаштувати вечір музики та відпочинку.'];

export default function App() {
  const [idea, setIdea] = useState(-1);
  return (
    <main className="shell">
      <header className="top"><a href="#home" className="brand">О<span>.</span></a><nav aria-label="Навігація"><a href="#about">Про мене</a><a href="#interests">Захоплення</a><a href="#dolphins">Дельфіни</a></nav></header>
      <section className="hero" id="home">
        <div><p className="eyebrow">МУЗИКА / ТЕХНОЛОГІЇ / ЖИТТЯ</p><h1>Привіт, я<br/><em>Олександр.</em></h1><p className="intro">Мені 37 років. Люблю музику, гарні вечори та створення сайтів разом зі штучним інтелектом.</p><a className="primary" href="#interests">Познайомимося ближче ↓</a></div>
        <div className="art" aria-hidden="true"><div className="orbit orbit1"/><div className="orbit orbit2"/><div className="disc"><span>♫</span></div><span className="spark">✦</span><span className="art-caption">ANALOG SOUL / DIGITAL MIND</span></div>
      </section>
      <section className="about" id="about"><p className="eyebrow">01 / ПРО МЕНЕ</p><h2>Між мелодією та кодом.</h2><p>Мені подобається поєднувати творчість і технології. Сьогодні це може бути музика, завтра — новий вебпроєкт. Головне, щоб процес приносив задоволення.</p></section>
      <section id="interests"><p className="eyebrow">02 / МОЇ ЗАХОПЛЕННЯ</p><h2>Що мене надихає</h2><div className="cards">{interests.map(item => <article key={item.title}><span className="symbol" aria-hidden="true">{item.icon}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div></section>
      <section className="evening"><div><p className="eyebrow">03 / МАЛЕНЬКИЙ ЕКСПЕРИМЕНТ</p><h2>Ідея для гарного вечора</h2><p aria-live="polite">{idea < 0 ? 'Натисни кнопку та обери щось приємне на сьогодні.' : ideas[idea]}</p></div><button onClick={() => setIdea(i => (i + 1) % ideas.length)}>Підкинь ідею ✦</button></section>
      <DolphinParty />
      <footer><span>Олександр · 2026</span><a href="https://github.com/sunmeat" target="_blank" rel="noreferrer">GitHub ↗</a></footer>
    </main>
  );
}
