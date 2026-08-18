import '../App.jsx';

export default function Stores() {
  const stores = [
    { name: 'Primark (Форма заказа)', logo: 'https://logo.clearbit.com/primark.com' },
    { name: 'H&M', logo: 'https://logo.clearbit.com/hm.com' },
    { name: 'Mangooutlet', logo: 'https://logo.clearbit.com/mangooutlet.com' },
    { name: 'Next', logo: 'https://logo.clearbit.com/next.co.uk' },
    { name: 'Sportsdirect', logo: 'https://logo.clearbit.com/sportsdirect.com' },
    { name: 'Clothing at Tesco', logo: 'https://logo.clearbit.com/tesco.com' },
    { name: 'George at ASDA', logo: 'https://logo.clearbit.com/asda.com' },
    { name: 'Accessorize', logo: 'https://logo.clearbit.com/accessorize.com' },
    { name: 'Adidas UK', logo: 'https://logo.clearbit.com/adidas.co.uk' },
    { name: 'Amazon', logo: 'https://logo.clearbit.com/amazon.co.uk' },
    { name: 'ASOS', logo: 'https://logo.clearbit.com/asos.com' },
    { name: 'Boohoo', logo: 'https://logo.clearbit.com/boohoo.com' },
    { name: 'Crocs', logo: 'https://logo.clearbit.com/crocs.co.uk' },
    { name: 'Ebay', logo: 'https://logo.clearbit.com/ebay.co.uk' },
    { name: 'Matalan', logo: 'https://logo.clearbit.com/matalan.co.uk' },
    { name: 'Mothercare', logo: 'https://logo.clearbit.com/mothercare.com' },
    { name: 'New Look', logo: 'https://logo.clearbit.com/newlook.com' },
    { name: 'Puma', logo: 'https://logo.clearbit.com/puma.com' },
    { name: 'Timberland', logo: 'https://logo.clearbit.com/timberland.co.uk' },
    { name: 'Showroomprive', logo: 'https://logo.clearbit.com/showroomprive.com' },
    { name: 'Brand Alley', logo: 'https://logo.clearbit.com/brandalley.co.uk' },
    { name: 'M&S', logo: 'https://logo.clearbit.com/marksandspencer.com' },
    { name: 'Clarks', logo: 'https://logo.clearbit.com/clarks.co.uk' },
    { name: 'Zara', logo: 'https://logo.clearbit.com/zara.com' },
    { name: 'Mango', logo: 'https://logo.clearbit.com/mango.com' },
    { name: 'Zulily', logo: 'https://logo.clearbit.com/zulily.com' },
    { name: 'Panachekids', logo: 'https://logo.clearbit.com/panachekids.co.uk' },
    { name: 'Betterware', logo: 'https://logo.clearbit.com/betterware.co.uk' },
    { name: 'Tucci Store', logo: 'https://logo.clearbit.com/tucci-store.co.uk' },
    { name: 'Mini Mode', logo: 'https://logo.clearbit.com/minimode.co.uk' },
  ];

  return (
    <div className="stores-page">
      {/* 1. Hero Section */}
      <section className="stores-hero">
        <div className="stores-breadcrumbs">Главная / Популярные магазины</div>
        <h1 className="stores-hero-title">Популярные магазины</h1>
      </section>

      {/* 2. Stores Grid */}
      <div className="stores-grid">
        {stores.map((item, index) => (
          <a href="#" className="store-card" key={index}>
            <div className="store-logo-wrapper">
              <img
                src={item.logo}
                alt={item.name}
                className="store-logo"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
            </div>
            <span className="store-name">{item.name}</span>
          </a>
        ))}
      </div>

      {/* 3. Pagination */}
      <div className="pagination">
        <button className="page-btn">‹</button>
        <button className="page-btn active">1</button>
        <button className="page-btn">2</button>
        <span className="page-dots">...</span>
        <button className="page-btn">23</button>
        <button className="page-btn">24</button>
        <button className="page-btn">›</button>
      </div>

      {/* 4. Questions Banner */}
      <div className="questions-banner">
        <h2 className="questions-title">Остались вопросы? Спросите нас в соцсетях!</h2>
        <div className="social-icons">
          <button className="social-circle-btn">💬</button>
          <button className="social-circle-btn">📞</button>
          <button className="social-circle-btn">✉️</button>
        </div>
      </div>

      {/* 5. Footer */}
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