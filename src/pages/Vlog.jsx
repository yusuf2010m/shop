import '../App.jsx';

export default function Blog() {
  const articles = [
    {
      id: 1,
      title: 'Интернет-магазин Urban Outfitters в UK: обзор',
      date: '22.10.2021',
      readTime: 'Читать: 5 минут',
      image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 2,
      title: 'Overstock. Брендовые товары по доступным ценам',
      date: '22.10.2021',
      readTime: 'Читать: 5 минут',
      image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 3,
      title: 'Skechers с Amazon. Удобная обувь для всей семьи',
      date: '22.10.2021',
      readTime: 'Читать: 5 минут',
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 4,
      title: '16 лучших подарков с Амазона в 2021 году',
      date: '22.10.2021',
      readTime: 'Читать: 8 минут',
      image: 'https://images.unsplash.com/photo-1513885535751-8b9238bd345a?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 5,
      title: 'Target — семейный супермаркет с ценами от 300 рублей!',
      date: '22.10.2021',
      readTime: 'Читать: 5 минут',
      image: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 6,
      title: 'Английский магазин RIPNDIP. Покупаем самовыражение',
      date: '22.10.2021',
      readTime: 'Читать: 5 минут',
      image: 'https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 7,
      title: 'Nautica. Элитные товары из Англии по низким ценам',
      date: '22.10.2021',
      readTime: 'Читать: 5 минут',
      image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 8,
      title: 'Forever 21 — покупаем джинсы за 1500 рублей',
      date: '22.10.2021',
      readTime: 'Читать: 5 минут',
      image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 9,
      title: 'Как купить кроссовки Balenciaga на 30 000 рублей дешевле?',
      date: '22.10.2021',
      readTime: 'Читать: 5 минут',
      image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 10,
      title: 'Топ-7 самых дорогих сумок Louis Vuitton',
      date: '22.10.2021',
      readTime: 'Читать: 6 минут',
      image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 11,
      title: 'BH Cosmetics Galaxy: Галактика красоты и ухода',
      date: '22.10.2021',
      readTime: 'Читать: 5 минут',
      image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 12,
      title: '"Вансы". Крутые кеды, которые не выйдут из моды никогда!',
      date: '22.10.2021',
      readTime: 'Читать: 6 минут',
      image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=600&q=80',
    },
  ];

  return (
    <div className="blog-page">
      {/* 1. Hero Section */}
      <section className="blog-hero">
        <div className="blog-breadcrumbs">Главная / Блог</div>
        <h1 className="blog-hero-title">Блог</h1>
      </section>

      {/* 2. Articles Grid */}
      <div className="articles-grid">
        {articles.map((item) => (
          <div className="article-card" key={item.id}>
            <img className="article-image" src={item.image} alt={item.title} />
            <div className="article-content">
              <h3 className="article-title">{item.title}</h3>
              <div className="article-meta">
                <span>{item.date}</span>
                <span className="article-read-time">🕒 {item.readTime}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 3. Pagination */}
      <div className="pagination">
        <button className="page-btn">‹</button>
        <button className="page-btn active">1</button>
        <button className="page-btn">2</button>
        <span className="page-dots">...</span>
        <button className="page-btn">25</button>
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