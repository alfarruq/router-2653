import React from 'react';
import './style.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-top">
          {/* Logo va Aloqa */}
          <div className="footer-brand">
            <div className="logo-white">
              <div className="logo-icon-green">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path>
                  <line x1="3" y1="6" x2="21" y2="6"></line>
                  <path d="M16 10a4 4 0 0 1-8 0"></path>
                </svg>
              </div>
              <span className="logo-text">1C-Товары</span>
            </div>

            <div className="contact-grid">
              <div className="contact-item">
                <span className="label">Линия консультации</span>
                <a href="tel:+74951110010" className="value">+7(495)-111-00-10</a>
              </div>
              <div className="contact-item">
                <span className="label">Наш e-mail</span>
                <a href="mailto:info@rozn.info" className="value">info@rozn.info</a>
              </div>
              <button className="btn-call">Заказать звонок</button>
            </div>

            <div className="footer-info-text">
              <p>Для активации перейдите на <a href="#">portal.1c.ru</a> или обратитесь к Вашему партнеру 1С.</p>
              <a href="#" className="instruction-link">Инструкция по установке сервиса</a>
            </div>
          </div>

          {/* Ma'lumot bo'limi */}
          <div className="footer-links">
            <h3>Информация</h3>
            <ul>
              <li><a href="#">Как это работает</a></li>
              <li><a href="#">Инструкции</a></li>
              <li><a href="#">Блог</a></li>
              <li><a href="#">О нас</a></li>
            </ul>
          </div>

          {/* Mahsulotlar bo'limi */}
          <div className="footer-links">
            <h3>Продукты</h3>
            <ul>
              <li><a href="#">1С-Ритейл Чекер Демо</a></li>
              <li><a href="#">1С-Товары.Тестовый для магазина на 1 месяц</a></li>
              <li><a href="#">1С-Ритейл Чекер</a></li>
              <li><a href="#">1С-Товары 300</a></li>
              <li><a href="#">1С-Товары 30000</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>1С-Товары © 2023</p>
          <p>Сайт создан – <a href="#" className="studio-link">wtstudio.ru</a></p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;