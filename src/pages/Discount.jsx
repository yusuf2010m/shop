import '../App.jsx';
import hero from "../../public/hero.png"

export default function Bonuses() {
  const features = [
    {
      icon: '🎁',
      title: 'Дарим скидку 10% вашим друзьям и подписчикам',
      desc: 'На их первую отправленную посылку. Вам есть чем мотивировать зарегистрироваться именно по вашему реферальному коду или ссылке.',
    },
    {
      icon: '💸',
      title: 'Платим по £3 за отправленную посылку',
      desc: 'Когда клиент, привлеченный по вашей ссылке, отправляет посылку – на ваш счет поступает $3. Вы можете оплачивать этими деньгами ваши посылки или выводить их себе на счет.',
    },
    {
      icon: '📊',
      title: 'Промо на любой вкус',
      desc: 'Автоматические или персональные реферальные коды для отправки друзьям или подписчикам в мессенджеры или социальные сети, а также реферальные ссылки и баннеры для ваших сайтов.',
    },
    {
      icon: '💳',
      title: 'Выплаты по запросу',
      desc: 'Платим по первому вашему требованию без задержек и других сложностей. Если на счету менее $50 – вы можете тратить их на оплату товаров или доставки. Если больше – выводить на свой счет.',
    },
    {
      icon: '💰',
      title: 'Начисляем кэшбэк £1 на 1 посылку',
      desc: 'За каждую отправленную посылку, возможность оплатить после бонусного счета в 10 фунтов.',
    },
  ];

  return (
    <div className="bonuses-page">
      {/* 1. Hero Section */}
      <section className="bonuses-hero">
        <img src={hero} alt="" />
        <div className="bonuses-breadcrumbs">
          Главная / Бонусы и партнёрская программа
        
        <h1 className="bonuses-hero-title">Бонусы и партнёрская программа</h1>
        <p className="bonuses-hero-subtitle">
          Платим $3 с каждой отправленной посылки
        </p>
        <button className="btn-start">Начать зарабатывать</button>
        </div>
      </section>

      {/* 2. Features Grid Section */}
      <section className="bonuses-section">
        <h2 className="section-title">Зарабатывать с нами — проще простого:</h2>
        <div className="features-grid">
          {features.map((item, index) => (
            <div className="feature-card" key={index}>
              <div className="feature-icon">{item.icon}</div>
              <h3 className="feature-card-title">{item.title}</h3>
              <p className="feature-card-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Join Banner */}
      <section className="join-banner">
        <div className="join-content">
          <h2 className="join-title">
            Готовы начать зарабатывать вместе с нами?
          </h2>
          <p className="join-desc">
            Присоединяйтесь к партнерской программе Okeypost.com уже сегодня!
          </p>
          <button className="btn-join">Присоединиться</button>
        </div>
      </section>

      {/* 4. Footer */}
      <footer className="footer">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-logo">
              <span>📍</span> OkeyPost
            </div>
            <div className="footer-socials">
              <button className="footer-social-btn">💬</button>
              <button className="footer-social-btn">📞</button>
              <button className="footer-social-btn">✉️</button>
            </div>
          </div>

          <div className="footer-column">
            <h4 className="footer-column-title">О компании</h4>
            <ul className="footer-links">
              <li><a href="#">Услуги</a></li>
              <li><a href="#">Цены</a></li>
              <li><a href="#">Отзывы</a></li>
              <li><a href="#">Контакты</a></li>
              <li><a href="#">Вакансии</a></li>
              <li><a href="#">Соглашение о персональных данных</a></li>
              <li><a href="#">Условия использования</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4 className="footer-column-title">Полезное</h4>
            <ul className="footer-links">
              <li><a href="#">Как работает наш сервис</a></li>
              <li><a href="#">Как покупать с оператором</a></li>
              <li><a href="#">Ответы на частые вопросы</a></li>
              <li><a href="#">Популярные магазины</a></li>
              <li><a href="#">Черный список магазинов</a></li>
              <li><a href="#">Актуальные распродажи</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4 className="footer-column-title">Спецпроекты</h4>
            <ul className="footer-links">
              <li><a href="#">50% на первую доставку</a></li>
              <li><a href="#">Скидки для постоянных клиентов</a></li>
              <li><a href="#">Реферальная программа</a></li>
              <li><a href="#">Кэшбек Mr. Rebates и Rakuten</a></li>
              <li><a href="#">Stop Fraud</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          © 2021 Okeypost . Все права защищены.
        </div>
      </footer>
    </div>
  );
}