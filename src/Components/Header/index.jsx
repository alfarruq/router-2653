import React from 'react';
import './style.css';

const Header = () => {
    return (
        <header className="site-header">
            <div className="container header2">
                {/* Logo qismi */}
                <div className="logo">
                    <div className="logo-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path>
                            <line x1="3" y1="6" x2="21" y2="6"></line>
                            <path d="M16 10a4 4 0 0 1-8 0"></path>
                        </svg>
                    </div>
                    <span className="logo-text">1C-Товары</span>
                </div>

                {/* Navigatsiya */}
                <nav className="nav-menu">
                    <ul>
                        <li><a href="#">Как это работает</a></li>
                        <li><a href="/doda">Инструкции</a></li>
                        <li><a href="/maxsulot">Продукты</a></li>
                        <li><a href="/baza">База знаний</a></li>
                        <li><a href="/biz">О нас</a></li>
                    </ul>
                </nav>

                {/* Kirish tugmasi */}
                <div className="auth-button">
                    <button className="btn-login">Вход</button>
                </div>
            </div>
        </header>
    );
};

export default Header;