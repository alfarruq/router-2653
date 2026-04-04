import React from 'react';
import './style.css';
import rasm1 from '../../assets/gul.png'
import rasm2 from '../../assets/rasm.png'
import rasm3 from '../../assets/gul.png'
import rasm4 from '../../assets/suv.png'

const Muhammad = () => {
  const categories = [
    "С чего начать", "Заявки", "Автоматизация магазина", 
    "Управление ассортиментом", "Прогноз продаж", 
    "Аналитика магазина", "EDI: обмен документами"
  ];

  const articles = [
    { id: 1, title: "Методы и формулы расчета торговой наценки", img: rasm1 },
    { id: 2, title: "Что такое сезонность продаж", img: rasm2 },
    { id: 3, title: "Методы и формулы расчета торговой наценки", img: rasm3},
    { id: 4, title: "Что такое сезонность продаж", img: rasm4  },
  ];

  const faqs = [
    "С чего начать работу с 1С-Товары?",
    "Как подключить 1С-Ритейл Чекер и 1С-Товары?",
    "Средний чек, о чем нам может рассказать?",
    "Сценарии автозаказа сервиса 1С-Товары",
    "Как подключить 1С-Ритейл Чекер и 1С-Товары?",
    "Методы и формулы расчета торговой наценки"
  ];

  return (
    <div className="container">
      <header className="header">
        <p className="breadcrumb">Главная - База знаний</p>
        <h1>База знаний</h1>
      </header>

      <div className="main-content">

        <aside className="sidebar">
          <ul>
            {categories.map((item, index) => (
              <li key={index} className={index === 0 ? 'active' : ''}>{item}</li>
            ))}
          </ul>
        </aside>

        <div className="content-area">
          <div className="grid">
            {articles.map((art) => (
              <div key={art.id} className="card">
                <img src={art.img} alt="article" />
                <div className="card-body">
                  <h3>{art.title}</h3>
                  <p>Описание или начало статьи, которое описывает его содержание. Описание</p>
                  <a href="#">Читать статью</a>
                </div>
              </div>
            ))}
          </div>


          <div className="pagination">
            <span className="active">1</span>
            <span>2</span>
            <span>3</span>
            <span>...</span>
            <span>10</span>
            <button className="next-btn">Следующая &rarr;</button>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <section className="faq-section">
        <h2>Ответы на вопросы</h2>
        <div className="faq-list">
          {faqs.map((q, i) => (
            <div key={i} className="faq-item">
              <span>{q}</span>
              <span className="arrow">∨</span>
            </div>
          ))}
        </div>
      </section>

     
      <div className="footer-banner">
        <span>Переходи в раздел "Как это работает", чтобы получить больше полезной информации</span>
        <button className="banner-btn">Как это работает</button>
      </div>
    </div>
  );
};

export default Muhammad;