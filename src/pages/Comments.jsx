import { useState } from 'react';
import '../App.jsx';

export default function Faq() {
  const [searchTerm, setSearchTerm] = useState('');

  const faqCategories = [
    {
      title: 'Виртуальный адрес в Великобритании',
      questions: [
        'Что делать, если Вы забыли внести трек номер на сайт, а заказ уже пришел?',
        'Как я узнаю что заказ пришел на склад?',
        'Покупки на Eбeй / Ebay',
        'Что делать после того, как я выкупил заказ самостоятельно на ваш адресс?',
        'Как купить на виртуальный адрес?',
        'Сколько стоит виртуальный адрес?',
        'Как купить на виртуальный адрес?',
      ],
    },
    {
      title: 'Покупки в магазинах Англии, скидки и промкода',
      questions: [
        'Анонс скидочных купонов и промкодов',
        'Как узнать пришел ли заказ полностью?',
        'Как узнать что заказ пришел на склад?',
        'Что такое выкуп в компашке?',
        'Как понять, что заказ куплен?',
        'Можно ли купить с частичной предоплатой?',
        'Что такое обычный заказ?',
      ],
    },
    {
      title: 'Доставка из Англии',
      questions: [
        'Как часто вы отправляете посылки в россию?',
        'Возможно ли доставка в страны, не указанные на сайте?',
        'Сколько стоит доставка в Казахстан и другие страны Азии, какие сроки?',
        'Как дешевле всего отправить маленькую посылку в Россию?',
        'Как дешевле всего отправить посылку в Россию?',
        'Какая стоимость и сроки доставки из Англии в Россию?',
        'Что такое обычный заказ?',
      ],
    },
    {
      title: 'Оплата',
      questions: [
        'Где найти реквизиты для оплаты? и как оплатить?',
        'Как оплатить через пайпал?',
        'Какие способы оплаты вы принимаете из России?',
      ],
    },
    {
      title: 'Общие вопросы',
      questions: [
        'Какой ваш Емайл? Как с вами Связаться ? Какой график работы?',
        'Я хочу разделить заказ на несколько получателей, как это сделать и сколько стоит?',
        'Купил на Ebay, продавец не отправляет заказ, нужен самовывоз. Сколько стоит и как оформить?',
        'Сколько стоит удаления вешалок и коробок?',
        'Какой срок бесплатного хранения?',
        'Сколько стоит консолидация?',
        'Как рассчитать стоимость услуг и доставки?',
      ],
    },
    {
      title: 'Посылки',
      questions: [
        'Как отследить посылку, отправленную почтой России?',
        'Где найти трек номер на отправленную вами посылку?',
        'Что такое адресная книга? Зачем ее заполнять, если адрес есть в моем профайле?',
        'Как заполнить декларацию, зачем ее заполнять, если лимит не превышен?',
        'Как отправить посылку? Как сделать запрос? Сколько это стоит?',
        'Как отправить несколько заказов в одной посылке? Сколько это стоит?',
      ],
    },
  ];

  return (
    <div className="faq-page">
      {/* 1. Hero Header */}
      <section className="faq-hero">
        <div className="faq-breadcrumbs">Главная / Часто задаваемые вопросы</div>
        <h1 className="faq-hero-title">Отвечаем на вопросы доставки</h1>
      </section>

      {/* 2. Search Section */}
      <div className="faq-search-card">
        <label className="faq-search-label">Поиск в вопросах и ответах:</label>
        <div className="faq-search-input-wrapper">
          <input
            type="text"
            className="faq-search-input"
            placeholder="Введите свой вопрос..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <span className="faq-search-icon">🔍</span>
        </div>
      </div>

      {/* 3. FAQ Lists */}
      {faqCategories.map((category, catIdx) => {
        const filteredQuestions = category.questions.filter((q) =>
          q.toLowerCase().includes(searchTerm.toLowerCase())
        );

        if (filteredQuestions.length === 0) return null;

        return (
          <section className="faq-section" key={catIdx}>
            <h2 className="faq-category-title">{category.title}</h2>
            <div className="faq-list">
              {filteredQuestions.map((question, qIdx) => (
                <div className="faq-item" key={qIdx}>
                  <span>{question}</span>
                  <span className="faq-arrow">∨</span>
                </div>
              ))}
            </div>
          </section>
        );
      })}

      {/* 4. Questions Social Banner */}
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