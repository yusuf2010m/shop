import { Link } from "react-router-dom";
import "../App.jsx";

import sale1 from "../../public/sale1.png";
import sale2 from "../../public/sale2.png";
import sale4 from "../../public/sale4.png";
import sale5 from "../../public/sale5.png";
import logo from "../../public/logo.svg";


function Celebrate() {
  const steps = [
    {
      number: "01",
      image: sale1,
      title: "Получаем адрес для покупок в магазинах Великобритании",
      text: "Okeypost поможет притвориться американцем и не переплачивать. Для этого нужно зарегистрироваться в нашем сервисе. После регистрации вам станут доступны два адреса в Англии, которые вы сможете указывать при оформлении заказов в интернет-магазинах.",
    },
    {
      number: "02",
      image: sale2,
      title: "Идём за покупками в онлайн-магазины",
      text: "Выбираем нужные товары в магазинах Англии. Расплачиваемся, как обычно, в качестве адреса доставки указываем координаты одного из складов Okeypost. Оформить покупки можно самостоятельно или с нашей помощью. Вот список того, что покупать нельзя.",
    },
    {
      number: "03",
      image: sale4,
      title: "Следим за перемещением посылки до склада",
      text: "После оформление заказа магазин пришлет трек-номер посылки на ваш e-mail и отправит вещи на наш склад. Через 5-7 дней покупки придут к нам, мы поместим их в специальное хранилище, закрепленное за вашим аккаунтом.",
    },
    {
      number: "04",
      image: sale5,
      title: "Оплачиваем доставку и покупки отправляются домой",
      text: "Мы сообщим, когда ваши покупки поступят на склад. Вы сможете заказать что-то еще в других магазинах и отправить все одной посылкой (так выгоднее). До 30 дней покупки будут храниться бесплатно. Когда все товары поступили на склад, выбирайте способ доставки, мы надежно все упакуем и отправим вам, сообщив трек-номер.",
    },
    {
      number: "05",
      image: sale1,
      title: "Получаем посылку и спешим сделать новый заказ",
      text: "Примерно через 2 недели посылка приедет к вам домой, в пункт выдачи заказов или на почту. Получаем покупки и радуемся :)",
    },
  ];

  return (
    <div className="celebrate-page">

      {/* =========================
          HERO
      ========================= */}

      <section className="celebrate-hero">

        <div className="celebrate-hero-content">

          <h1>
            Научим покупать
            <br />
            в Великобритании!
          </h1>

          <p>
            и экономить до 70%
          </p>

          <Link
            to="/contact"
            className="celebrate-green-btn"
          >
            Получить адрес в UK
          </Link>

        </div>

      </section>


      {/* =========================
          BREADCRUMBS
      ========================= */}

      <div className="celebrate-breadcrumbs">

        <Link to="/">
          Главная
        </Link>

        <span>/</span>

        <span>
          Как покупать
        </span>

      </div>


      {/* =========================
          INTRO
      ========================= */}

      <section className="celebrate-intro">

        <h2>
          Покупать в Великобритании очень просто
        </h2>

        <p>
          Английские магазины не доставляют в Россию, но это не проблема.
          С OkeyPost можно покупать по лучшим ценам и экономить на доставке.
          Мы получим ваши посылки, надежно упакуем и отправим их к вам домой.
        </p>

      </section>


      {/* =========================
          STEPS
      ========================= */}

      <section className="celebrate-steps">

        {steps.map((step) => (
          <div
            className="celebrate-step"
            key={step.number}
          >

            {/* IMAGE */}
            <div className="celebrate-step-image">

              <img
                src={step.image}
                alt=""
              />

            </div>


            {/* NUMBER */}
            <div className="celebrate-number">
              {step.number}
            </div>


            {/* TEXT */}
            <div className="celebrate-step-text">

              <h3>
                {step.title}
              </h3>

              <p>
                {step.text}
              </p>

            </div>

          </div>
        ))}

      </section>


      {/* =========================
          BUTTON
      ========================= */}

      <div className="celebrate-bottom-btn">

        <Link
          to="/contact"
          className="celebrate-green-btn"
        >
          Получить адрес в UK
        </Link>

      </div>


      {/* =========================
          QUESTIONS
      ========================= */}

      <section className="celebrate-question">

        <div className="celebrate-question-content">

          <h2>
            Остались вопросы? Спросите нас в соцсетях!
          </h2>

          <div className="celebrate-socials">

            <button type="button">
              ◉
            </button>

            <button type="button">
              ✈
            </button>

            <button type="button">
              ▢
            </button>

          </div>

        </div>

      </section>


      {/* =========================
          FOOTER
      ========================= */}

      <footer className="celebrate-footer">

        <div className="celebrate-footer-container">


          {/* BRAND */}
          <div className="celebrate-footer-brand">

            <img
              src={logo}
              alt="OkeyPost"
            />

            <div className="celebrate-footer-socials">

              <button type="button">
                ◉
              </button>

              <button type="button">
                ✈
              </button>

              <button type="button">
                ▢
              </button>

            </div>

          </div>


          {/* COMPANY */}
          <div className="celebrate-footer-column">

            <h3>
              О компании
            </h3>

            <Link to="/">
              Услуги
            </Link>

            <Link to="/price">
              Цены
            </Link>

            <Link to="/">
              Отзывы
            </Link>

            <Link to="/contact">
              Контакты
            </Link>

            <Link to="/">
              Вакансии
            </Link>

            <Link to="/">
              Соглашение о персональных данных
            </Link>

            <Link to="/">
              Условия использования
            </Link>

          </div>


          {/* USEFUL */}
          <div className="celebrate-footer-column">

            <h3>
              Полезное
            </h3>

            <Link to="/">
              Как работает наш сервис
            </Link>

            <Link to="/celebrate">
              Как покупать с оператором
            </Link>

            <Link to="/">
              Ответы на частые вопросы
            </Link>

            <Link to="/shop">
              Популярные магазины
            </Link>

            <Link to="/">
              Черный список магазинов
            </Link>

            <Link to="/sale">
              Актуальные распродажи
            </Link>

          </div>


          {/* SPECIAL PROJECTS */}
          <div className="celebrate-footer-column">

            <h3>
              Спецпроекты
            </h3>

            <Link to="/">
              50% на первую доставку
            </Link>

            <Link to="/">
              Скидки для постоянных клиентов
            </Link>

            <Link to="/">
              Реферальная программа
            </Link>

            <Link to="/">
              Кэшбек Mr. Rebates и Rakuten
            </Link>

            <Link to="/">
              Stop Fraud
            </Link>

          </div>

        </div>


        <div className="celebrate-footer-bottom">
          © 2021 Okeypost. Все права защищены.
        </div>

      </footer>

    </div>
  );
}

export default Celebrate;