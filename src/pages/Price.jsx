import '../App.jsx';
import price1 from "../../public/price1.png";
import icon19 from "../../public/icon10.png";
import hero from "../../public/hero.png"

export default function Prices() {
  const services = [
    {
      title: 'Ваш личный адрес для покупок',
      desc: 'на нашем современном автоматизированном складе в безналоговом Делавэре',
      badge: 'Бесплатно',
    },
    {
      title: 'Объединение нескольких посылок в одну',
      desc: 'ведь часто отправлять несколько посылок в одной коробке гораздо выгоднее, чем по одной',
      badge: 'от £10.00',
    },
    {
      title: 'Усиленная упаковка по запросу',
      desc: 'Мы дополнительно упакуем вашу посылку в пленку, коробку с двойными стенками.',
      badge: 'от £0.25',
    },
    {
      title: 'Хранение входящих посылок 30 дней',
      desc: 'чем больше срок хранения посылок на складе – тем больше вы сможете собрать',
      badge: 'Бесплатно',
    },
  ];

  const deliveryOptions = [
    {
      name: 'ПОЧТА РОССИИ',
      time: '10–14 дней',
      price: 'от £27.00',
      total: '£41.99',
    },
    {
      name: 'EMS ПОЧТА РОССИИ',
      time: '9–12 дней',
      price: 'от £40.00',
      total: '£54.55',
    },
    {
      name: 'ПОЧТА РОССИИ МЕЛКИЕ ПАКЕТЫ',
      time: '10–14 дней',
      price: 'от £13.00',
      total: '£90.50',
    },
  ];

  const warehouseShortServices = [
    { name: 'Консолидация', price: '£1.00 / 1 трек' },
    { name: 'Заполнение декларации', price: '£1.00' },
    { name: 'Дополнительная упаковка', price: '£5.00' },
    { name: 'Упаковка хрупких предметов', price: '£10.00' },
    { name: 'Заполнение декларации', price: '£1.00' },
    { name: 'Разделение заказа', price: '£2.00' },
  ];

  const warehouseFullServices = [
    {
      name: 'Сборка исходящей посылки вне очереди или экспресс сборка',
      desc: 'Чтобы сэкономить время',
      price: '£5.00',
    },
    {
      name: 'Фото содержимого входящей посылки',
      desc: '3 фото за $5 или 10 фото за $8, а ещё можно попросить сфотографировать бирку или подарочный сертификат',
      price: '£1.00 за 1 фото',
    },
    {
      name: 'Возврат вещей в магазин',
      desc: 'В случае, если вещи нельзя отправить в страну назначения, возврат в магазин для услуги "Виртуальный адрес"',
      price: '£10 + почтовые расходы',
    },
    {
      name: 'Проверка техники на работоспособность',
      desc: 'Проверка электроники на включение/выключение (запрос через тикеты).',
      price: '£10',
    },
    {
      name: 'Удаление инвойса',
      desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit',
      price: 'Бесплатно',
    },
    {
      name: 'Дополнительная упаковка',
      desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit',
      price: 'По договоренности',
    },
  ];

  const operatorServices = [
    {
      name: 'Быстрое оформление покупок в интернет-магазинах',
      desc: 'Вы присылаете ссылки, а оформлением заказов занимаются операторы Почтой.ком. Они сделают покупки за вас, проконтролируют доставку на склад и сообщат, когда всё будет готово.',
      price: '5% от стоимости товаров\nминимум £7 для каждого магазина\nНо не менее £7 для каждого лота eBay',
    },
    {
      name: 'Фото товара по услуге "Покупка с операторами"',
      desc: 'Три фото выбранного вами товара, приобретенного по услуге "Полное сопровождение"',
      price: '£2',
    },
  ];

  const insuranceServices = [
    { name: 'Дополнительное страхование', price: '5% от суммы на которую хотите застраховать' },
    { name: 'Почта России и ЕМС', price: 'Застраховано по умолчанию на £50.00' },
    { name: 'Мелкие пакеты', price: 'Застраховано на £20.00' },
  ];

  const packagingServices = [
    { name: 'Многослойная пленка', desc: 'Дополнительная защита покупок', price: '£3.99' },
    { name: 'Упаковка в пакет', desc: 'Надежно защищает от влаги', price: '£1.99' },
    { name: 'Упаковка в коробку с двойными стенками', desc: 'Надежно защищает от влаги', price: '£4.99' },
    { name: 'Наклейка "Обращаться с осторожностью"', desc: 'Дополнительная защита покупок', price: '£0.25' },
    { name: 'Наклейка "Хрупкий груз"', desc: 'Дополнительная защита покупок', price: '£0.25' },
  ];

  return (
    <div className="prices-page">
      {/* 1. Hero Banner */}
      <section className="prices-hero">
        <div className="hero-breadcrumbs">Главная / Цены</div>
        <h1 className="hero-title">Услуги доставки из Великобритании</h1>
      </section>

      {/* 2. Top Services Grid */}
      <section className="services-grid">
        {services.map((item, index) => (
          <div className="service-card" key={index}>
            <div className="service-img-placeholder">
              <img src={price1} alt="" />
            </div>
            <h3 className="service-title">{item.title}</h3>
            <p className="service-desc">{item.desc}</p>
            <span className="service-badge">{item.badge}</span>
          </div>
        ))}
      </section>

      {/* 3. Online Calculator */}
      <section className="calc-section">
        <h2 className="calc-title">Онлайн-калькулятор стоимости доставки товара</h2>
        <p className="calc-subtitle">
          Задайте необходимые параметры посылки, и калькулятор рассчитает приблизительную стоимость доставки вашей посылки из Англии.
        </p>

        <div className="calc-card">
          <div className="calc-inputs-grid">
            <div className="calc-field">
              <label className="calc-label">Страна:</label>
              <select className="calc-select" defaultValue="Россия">
                <option value="Россия">Россия</option>
                <option value="Узбекистан">Узбекистан</option>
              </select>
            </div>

            <div className="calc-field">
              <label className="calc-label">Город:</label>
              <input type="text" className="calc-input" defaultValue="Москва" />
            </div>

            <div className="calc-field">
              <label className="calc-label">Индекс:</label>
              <input type="text" className="calc-input" placeholder="Введите индекс" />
            </div>

            <div className="calc-field">
              <label className="calc-label">Вес посылки:</label>
              <input type="text" className="calc-input" defaultValue="0,5" />
            </div>

            <div className="calc-field">
              <label className="calc-label">Дополнительные услуги:</label>
              <select className="calc-select" defaultValue="">
                <option value="" disabled>Выберите услуги</option>
                <option value="pack">Усиленная упаковка</option>
              </select>
            </div>
          </div>

          <button className="calc-btn">Рассчитать</button>
        </div>
      </section>

      {/* 4. Delivery Variants */}
      <section className="delivery-section">
        <h2 className="delivery-title">Варианты доставки:</h2>
        <div className="delivery-list">
          {deliveryOptions.map((item, index) => (
            <div className="delivery-card" key={index}>
              <div className="delivery-company">
                <div className="delivery-logo-placeholder">
                  <img src={icon19} alt="" />
                </div>
                <span className="delivery-name">{item.name}</span>
              </div>

              <div className="delivery-info-group">
                <div className="info-item">
                  <span className="info-label">Сроки:</span>
                  <span className="info-value">{item.time}</span>
                </div>

                <div className="info-item">
                  <span className="info-label">Стоимость доставки:</span>
                  <span className="info-value">{item.price}</span>
                </div>

                <div className="info-item">
                  <span className="info-label">Итого:</span>
                  <span className="info-value">{item.total}</span>
                </div>

                <div className="arrow-icon">∨</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Услуги склада */}
      <section className="warehouse-section">
        <h2 className="warehouse-title">Услуги склада</h2>
        
        <div className="services-table">
          <div className="table-row-2col">
            {warehouseShortServices.map((item, index) => (
              <div className="service-item-card" key={index}>
                <span className="service-item-name">{item.name}</span>
                <span className="service-item-price">{item.price}</span>
              </div>
            ))}
          </div>

          {warehouseFullServices.map((item, index) => (
            <div className="service-item-card full-width" key={index}>
              <div className="service-item-info">
                <span className="service-item-name">{item.name}</span>
                <span className="service-item-desc">{item.desc}</span>
              </div>
              <span className="service-item-price">{item.price}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Покупки с операторами Okeypost.com */}
      <section className="operator-section">
        <h2 className="warehouse-title">Покупки с операторами Okeypost.com</h2>
        
        <div className="services-table" style={{ marginBottom: '50px' }}>
          {operatorServices.map((item, index) => (
            <div className="service-item-card full-width" key={index}>
              <div className="service-item-info">
                <span className="service-item-name">{item.name}</span>
                <span className="service-item-desc">{item.desc}</span>
              </div>
              <span className="service-item-price">{item.price}</span>
            </div>
          ))}
        </div>

        {/* Quick Order Banner */}
        <div className="operator-banner">
          <img src={hero} alt="" />
          <div className="banner-content">
            <h3 className="banner-title">
              Попробуйте заказывать с оператором прямо сейчас. Пришлите ссылку на товар, его купят и доставят на наш склад в кратчайшие сроки.
            </h3>
            
            <div className="banner-input-group">
              <div className="input-wrapper">
                <span className="input-icon">🔗</span>
                <input 
                  type="text" 
                  className="banner-input" 
                  placeholder="Введите ссылку на товар" 
                />
              </div>

              <div className="submit-btn-row">
                <button className="banner-submit-btn">Отправить</button>
                <span className="banner-terms">
                  Нажимая на кнопку вы подтверждаете согласие с правилами предоставления услуги и политикой конфиденциальности
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Страхование */}
      <section className="section-margin">
        <h2 className="section-title">Страхование</h2>
        <div className="services-table">
          {insuranceServices.map((item, index) => (
            <div className="service-item-card full-width" key={index}>
              <span className="service-item-name">{item.name}</span>
              <span className="service-item-price">{item.price}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 8. Дополнительная упаковка */}
      <section className="section-margin">
        <h2 className="section-title">Дополнительная упаковка</h2>
        <div className="services-table">
          <div className="table-row-2col">
            <div className="service-item-card">
              <div className="service-item-info">
                <span className="service-item-name">{packagingServices[0].name}</span>
                <span className="service-item-desc">{packagingServices[0].desc}</span>
              </div>
              <span className="service-item-price">{packagingServices[0].price}</span>
            </div>
            <div className="service-item-card">
              <div className="service-item-info">
                <span className="service-item-name">{packagingServices[1].name}</span>
                <span className="service-item-desc">{packagingServices[1].desc}</span>
              </div>
              <span className="service-item-price">{packagingServices[1].price}</span>
            </div>
          </div>

          <div className="table-row-2col">
            <div className="service-item-card">
              <div className="service-item-info">
                <span className="service-item-name">{packagingServices[2].name}</span>
                <span className="service-item-desc">{packagingServices[2].desc}</span>
              </div>
              <span className="service-item-price">{packagingServices[2].price}</span>
            </div>
            <div className="service-item-card">
              <div className="service-item-info">
                <span className="service-item-name">{packagingServices[3].name}</span>
                <span className="service-item-desc">{packagingServices[3].desc}</span>
              </div>
              <span className="service-item-price">{packagingServices[3].price}</span>
            </div>
          </div>

          <div className="table-row-2col">
            <div className="service-item-card" style={{ gridColumn: 'span 1' }}>
              <div className="service-item-info">
                <span className="service-item-name">{packagingServices[4].name}</span>
                <span className="service-item-desc">{packagingServices[4].desc}</span>
              </div>
              <span className="service-item-price">{packagingServices[4].price}</span>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Questions Social Banner */}
      <div className="questions-banner">
        <h2 className="questions-title">Остались вопросы? Спросите нас в соцсетях!</h2>
        <div className="social-icons">
          <button className="social-circle-btn">💬</button>
          <button className="social-circle-btn">📞</button>
          <button className="social-circle-btn">✉️</button>
        </div>
      </div>

      {/* 10. Footer */}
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