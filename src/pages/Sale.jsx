import '../App.jsx';
import product1 from "../../public/product1.png"
import product2 from "../../public/product2.png"
import product3 from "../../public/product3.png"
import product4 from "../../public/product4.png"
import product5 from "../../public/product5.png"
import product6 from "../../public/product6.png"
import product7 from "../../public/product7.png"
import product8 from "../../public/product8.png"

export default function Sale() {
  const deals = [
    {
      title: 'Abercrombie & Fitch',
      desc: 'Цены от £7.99 (3365₽) в разделе: мужские вещи: CLEARANCE, женские вещи: CLEARANCE. Качественные детские вещи на Abercrombie kids.',
      actionText: 'Только выкуп с оператором →',
    },
    {
      title: 'Timberland',
      desc: 'NEW! Коллаб Tommy Hilfiger x Timberland! Ботинки от £7.99 (3365₽). Зимние шапки за £7.99 (3365₽).',
      actionText: 'Только выкуп с оператором →',
    },
    {
      title: 'Polo Ralph Lauren',
      desc: 'Рубашка за £7.99 (3365₽). Худи за £7.99 (3365₽). Свитшот с лого за £7.99 (3365₽). До -40% в разделе SALE.',
      actionText: 'Только выкуп с оператором →',
    },
    {
      title: 'Hollister Co.',
      desc: 'Цены от £7.99 (3365₽) в разделе: мужские вещи: CLEARANCE, женские вещи: CLEARANCE.',
      actionText: 'Только выкуп с оператором →',
    },
    {
      title: 'Michael Kors',
      desc: 'Новая коллекция! Michael Kors x 007 (James Bond). HOLIDAY HEAD START: -60% на сумки, обувь и одежду.',
      actionText: 'В магазин →',
    },
    {
      title: 'Аутлет Saks OFF 5TH',
      desc: 'Black Friday Early Access. Брендовые шапки, шарфы и перчатки - 60% OFF. Shop Pajar, Sorel, UGG, Calvin Klein Jeans, Tommy Hilfiger.',
      actionText: 'Только выкуп с оператором →',
    },
    {
      title: "Victoria's Secret",
      desc: 'Лосьоны и мисты за £7.99 (3365₽). 7 трусиков за £7.99. Потрать £7.99 - получи купон на $25.',
      actionText: 'В магазин →',
    },
    {
      title: 'levi.com',
      desc: 'Джинсы от £7.99 (3365₽). Скидка 30% на заказы от $100 с кодом TREAT30.',
      actionText: 'В магазин →',
    },
    {
      title: 'UGG® - вход с VPN',
      desc: 'Угги за £7.99 (3365₽). Ботинки UGG от £7.99 в разделе SALE. Мужские угги va слипперы за £7.99.',
      actionText: 'Только выкуп с оператором →',
    },
    {
      title: 'New Balance',
      desc: 'Вход с VPN. -30% на некоторые модели. Бесплатная доставка $50+.',
      actionText: 'Только выкуп с оператором →',
    },
  ];

  return (
    <div className="sale-page">
      {/* 1. Hero Banner */}
      <section className="sale-hero">
        <div className="hero-breadcrumbs">Главная / Распродажи</div>
        <h1 className="hero-title">Распродажи</h1>
        <p className="hero-subtitle">ранний доступ к распродажам в магазинах</p>
        <button className="hero-btn">Получить адрес в UK</button>
      </section>

      {/* 2. Main Deals Grid */}
      <section>
        <h2 className="section-main-title">
          Black Friday Early Access <br />
          ранний доступ к распродажам в магазинах Великобритании!
        </h2>

        <div className="deals-grid">
          {deals.map((item, index) => (
            <div className="deal-card" key={index}>
              
              <div className="deal-img-placeholder">
                <img src={product1} alt="" />
               
              </div>

              <div className="deal-info">
                <div>
                  <h3 className="deal-card-title">{item.title}</h3>
                  <p className="deal-desc">{item.desc}</p>
                </div>
                <span className="deal-action-link">{item.actionText}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Pagination */}
      <div className="pagination">
        <button className="page-btn">←</button>
        <button className="page-btn active">1</button>
        <button className="page-btn">2</button>
        <span className="page-dots">...</span>
        <button className="page-btn">23</button>
        <button className="page-btn">24</button>
        <button className="page-btn">→</button>
      </div>

      {/* 4. Social Contact Banner */}
      <section className="social-banner">
        <h3 className="social-title">Остались вопросы? Спросите нас в соцсетях!</h3>
        <div className="social-icons">
          <button className="social-icon-btn">💬</button>
          <button className="social-icon-btn">✈️</button>
          <button className="social-icon-btn">📞</button>
        </div>
      </section>

      {/* 5. Footer */}
      <footer className="site-footer">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-logo">OkeyPost</div>
            <div className="social-icons">
              <button className="social-icon-btn" style={{ background: '#e2e8f0', color: '#111' }}>💬</button>
              <button className="social-icon-btn" style={{ background: '#e2e8f0', color: '#111' }}>✈️</button>
            </div>
          </div>

          <div>
            <h4 className="footer-col-title">О компании</h4>
            <ul className="footer-links">
              <li><a href="#">Услуги</a></li>
              <li><a href="#">Цены</a></li>
              <li><a href="#">Отзывы</a></li>
              <li><a href="#">Контакты</a></li>
              <li><a href="#">Вакансии</a></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-col-title">Полезное</h4>
            <ul className="footer-links">
              <li><a href="#">Как работает наш сервис</a></li>
              <li><a href="#">Как покупать с оператором</a></li>
              <li><a href="#">Ответы на частые вопросы</a></li>
              <li><a href="#">Популярные магазины</a></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-col-title">Спецпроекты</h4>
            <ul className="footer-links">
              <li><a href="#">50% на первую доставку</a></li>
              <li><a href="#">Скидки для постоянных клиентов</a></li>
              <li><a href="#">Реферальная программа</a></li>
              <li><a href="#">Кэшбек Mr. Rebates</a></li>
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