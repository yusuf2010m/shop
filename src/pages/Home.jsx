import "../App.jsx";

import logo from "../../public/logo.svg";
import hero from "../../public/hero.png";
import rasm from "../../public/rasm.png";
import russia from "../../public/russia.png";
import shirt from "../../public/futbolka.png";
import jeans from "../../public/jins.png";
import uk from "../../public/kingdom.png";

import icon from "../../public/icon.png";
import icon2 from "../../public/icon2.png";
import icon3 from "../../public/icon3.png";
import icon4 from "../../public/icon4.png";

import hero2 from "../../public/hero2.png";
import form from "../../public/form.png";

import box1 from "../../public/box1.png";
import box2 from "../../public/box2.png";
import box3 from "../../public/box3.png";

import sale1 from "../../public/sale1.png";
import sale2 from "../../public/sale2.png";
import sale4 from "../../public/sale4.png";
import sale5 from "../../public/sale5.png";

import banner from "../../public/banner.png";

import man1 from "../../public/man1.png";
import man2 from "../../public/man2.png";
import man3 from "../../public/man3.png";
import man4 from "../../public/man4.png";

function Home() {
  return (
    <div className="home-page">
      <div className="hero">
        <div className="left">
          <h1>Доставка товаров из Великобритании в Россию</h1>

          <p>
            Начните экономить до 80% на шопинге. Регистрируйтесь в OkeyPost,
            чтобы покупать со скидками в UK одежду, обувь, гаджеты известных
            брендов и безопасно отправлять вещи в Россию.
          </p>

          <button>Получить адрес в UK</button>
        </div>

        <div className="right">
          <img src={hero} alt="Delivery" />
        </div>
      </div>

      <div className="benefit-section">
        <h2 className="benefit-title">Насколько выгодно покупать?</h2>

        <div className="comparison-container">
          <button className="side-product-btn">
            <div className="side-img-placeholder">
              <img src={jeans} alt="" />
            </div>

            <span>←</span>
          </button>

          <div className="product-info-col">
            <h3 className="product-title">
              Columbia Barlow Pass 550 Turbodown Jacket
            </h3>

            <div className="price-card">
              <div className="flag-placeholder">
                <img src={russia} alt="" />
              </div>

              <div>
                <div className="price-label">Цена в России</div>

                <div className="price-value">7891,46₽</div>
              </div>
            </div>
          </div>

          <div className="main-product-center">
            <div className="main-img-circle">
              <img src={rasm} alt="" />

              <div className="main-img-placeholder"></div>
            </div>

            <div className="delivery-time">Срок доставки примерно 10 дней</div>

            <div className="saving-text">
              Вы экономите до <span className="saving-amount">$119.56</span>
            </div>
          </div>

          <div className="product-info-col">
            <h3 className="product-title">
              Доставка одежды из Великобритании от{" "}
              <span
                style={{
                  color: "#00d68f",
                }}
              >
                $7.79
              </span>
            </h3>

            <div className="price-card">
              <div className="flag-placeholder">
                <img src={uk} alt="" />
              </div>

              <div>
                <div className="price-label">Цена в UK</div>

                <div className="price-value uk">£80.62</div>
              </div>
            </div>
          </div>

          <button className="side-product-btn">
            <span>→</span>

            <div className="side-img-placeholder">
              <img src={shirt} alt="" />
            </div>
          </button>
        </div>

        <div className="features-bar">
          <div className="feature-item">
            <div className="feature-icon-placeholder">
              <img src={icon} alt="" />
            </div>

            <div className="feature-text">Экономия до 70%</div>
          </div>

          <div className="feature-item">
            <div className="feature-icon-placeholder">
              <img src={icon2} alt="" />
            </div>

            <div className="feature-text">Только подлинная продукция</div>
          </div>

          <div className="feature-item">
            <div className="feature-icon-placeholder">
              <img src={icon3} alt="" />
            </div>

            <div className="feature-text">Оперативная доставка</div>
          </div>

          <div className="feature-item">
            <div className="feature-icon-placeholder">
              <img src={icon4} alt="" />
            </div>

            <div className="feature-text">Огромный выбор товаров</div>
          </div>
        </div>
      </div>

      <section className="shopping-section">
        <img src={hero2} alt="" />

        <div className="texts">
          <h1>
            Поручите нашим мастерам шопинга оформить заказы в английских
            магазинах и освободите время для более важных дел.
          </h1>

          <p>
            Такой способ покупки также подойдёт, если магазин принимает только
            английские карты.
          </p>

          <button>Попробовать</button>
        </div>
      </section>

      <div className="delivery-info">
        <h1>OkeyPost удобная и быстрая доставка посылок из Великобритании</h1>
        <p>
          Рассчитайте стоимость доставки из Англии к вам домой. Мы получим ваши
          посылки на складе, при необходимости объединим несколько доставок в
          одну и отправим их к вам надежно упакованными.
        </p>
      </div>

      <div className="from">
        <img src={form} alt="" />
      </div>



      <div className="boxes">
        <h1>Варианты доставки:</h1>

        <div className="box">
          <div className="flex">
            <img src={box1} alt="" />

            <h2>Почта России</h2>
          </div>

          <div className="box-text">
            <h1>10-14 дней</h1>

            <h1>от £27.00</h1>

            <h1>£41.99</h1>

            <span>^</span>
          </div>
        </div>

        <div className="box">
          <div className="flex">
            <img src={box2} alt="" />

            <h2>Почта России</h2>
          </div>

          <div className="box-text">
            <h1>10-14 дней</h1>

            <h1>от £27.00</h1>

            <h1>£41.99</h1>

            <span>^</span>
          </div>
        </div>

        <div className="box">
          <div className="flex">
            <img src={box3} alt="" />

            <h2>Почта России</h2>
          </div>

          <div className="box-text">
            <h1>10-14 дней</h1>

            <h1>от £27.00</h1>

            <h1>£41.99</h1>

            <span>^</span>
          </div>
        </div>
      </div>

      

      <div className="sale">
        <h2>4 простых шага для ваших покупок в Великобритании</h2>

        <div className="wrapper">
          <div className="wraps">
            <img src={sale1} alt="" />

            <h3>ВЫ ВЫБИРАЕТЕ ТОВАР</h3>

            <p>
              в английском магазине, оплачиваете и указываете{" "}
              <span>адрес склада</span> OkeyPost
            </p>
          </div>

          <div className="wraps">
            <img src={sale2} alt="" />

            <h3>ПОКУПКИ ПРИХОДЯТ НА СКЛАД</h3>

            <p>
              в английском магазине, оплачиваете и указываете{" "}
              <span>адрес склада</span> OkeyPost
            </p>
          </div>

          <div className="wraps">
            <img src={sale4} alt="" />

            <h3>ОТПРАВЛЯЕМ ИХ К ВАМ ДОМОЙ</h3>

            <p>
              в английском магазине, оплачиваете и указываете{" "}
              <span>адрес склада</span> OkeyPost
            </p>
          </div>

          <div className="wraps">
            <img src={sale5} alt="" />

            <h3>ЗАБИРАЕТЕ СВОЮ ПОСЫЛКУ</h3>

            <p>
              в английском магазине, оплачиваете и указываете{" "}
              <span>адрес склада</span> OkeyPost
            </p>
          </div>
        </div>

        <h1>
          Не хотите разбираться самостоятельно, наши мастера шопинга с радостью
          купят все товары за вас.
        </h1>

        <button>Быстрая покупка</button>
      </div>



      <div className="banner">
        <img src={banner} alt="" />

        <div className="right-content">
          <h2>Виртуальный тур по нашему складу в реальном времени</h2>

          <p>Вы можете всегда посмотреть на нашу слаженую работу на складе</p>

          <button>Попробовать</button>
        </div>
      </div>



      <div className="vibor">
        <div className="vibor-title">
          <h1>120 000 довольных клиентов в России уже сделали свой выбор</h1>

          <p>
            За последний год десятки тысяч наших клиентов заказали товары из
            Англии и оставили 19 633 отзыва
          </p>
        </div>

        <div className="review-benefits">
          <div className="benefit-card">
            <img src={icon} alt="" />

            <h3>Больше не значит дороже</h3>

            <p>
              С ростом веса посылки цена за каждые 0.5 кг уменьшается в
              прогрессии.
            </p>
          </div>

          <div className="benefit-card">
            <img src={icon2} alt="" />

            <h3>Быстрая обработка посылок</h3>

            <p>
              Посылка обрабатывается не дольше 48 часов после поступления на
              склад.
            </p>
          </div>

          <div className="benefit-card">
            <img src={icon3} alt="" />

            <h3>SMS-уведомления</h3>

            <p>Отслеживайте весь процесс с помощью sms-уведомлений.</p>
          </div>
        </div>

        <div className="reviews-section">
          <h2>Отзывы и цитаты блогеров:</h2>

          <div className="reviews-grid">


            <div className="review-card">
              <img src={man1} alt="" />

              <div className="review-content">
                <h3>NIKOLAY S</h3>

                <div className="stars">★★★★★</div>

                <p>Ваша доставка самая быстрая и дешёвая!!!</p>

                <div className="review-info">
                  <span>
                    <b>Дата:</b>
                    16 Ноября 2021
                  </span>

                  <span>
                    <b>Город:</b>
                    Санкт-Петербург
                  </span>
                </div>
              </div>
            </div>



            <div className="review-card">
              <img src={man2} alt="" />

              <div className="review-content">
                <h3>DMITRY D</h3>

                <div className="stars">★★★★★</div>

                <p>Пуховик Levi's с eBay. Всё пришло быстро и целым.</p>

                <div className="review-info">
                  <span>
                    <b>Дата:</b>
                    16 Ноября 2021
                  </span>

                  <span>
                    <b>Город:</b>
                    Москва
                  </span>
                </div>
              </div>
            </div>



            <div className="review-card">
              <img src={man3} alt="" />

              <div className="review-content">
                <h3>VLADIMIR E</h3>

                <div className="stars">★★★★★</div>

                <p>
                  Очень хорошо, качественно! Отдельное спасибо за дополнительную
                  упаковку.
                </p>

                <div className="review-info">
                  <span>
                    <b>Дата:</b>
                    16 Ноября 2021
                  </span>

                  <span>
                    <b>Город:</b>
                    Санкт-Петербург
                  </span>
                </div>
              </div>
            </div>



            <div className="review-card">
              <img src={man4} alt="" />

              <div className="review-content">
                <h3>Оксана</h3>

                <div className="stars">★★★★★</div>

                <p>
                  Очень быстро, надежно! Как всегда большое спасибо за работу!
                </p>

                <div className="review-info">
                  <span>
                    <b>Дата:</b>
                    16 Ноября 2021
                  </span>

                  <span>
                    <b>Город:</b>
                    Odintsovo
                  </span>
                </div>
              </div>
            </div>
          </div>

          <button className="all-reviews-btn">Все отзывы</button>
        </div>
      </div>


      <section className="about-info-section">
        <h1>Ваш личный адрес в Великобритании для покупок</h1>

        <p>
          С нами вы получаете целых два адреса в UK! У нас есть два склада для
          приема посылок — в Лондоне и Манчестере. Указывайте в магазине тот из
          них, отправка на который обойдется дешевле (или покупка будет без
          налогов). Чаще всего в Лондоне наши клиенты заказывают одежду и обувь,
          а в Манчестер идут гаджеты и всё остальное. С OkeyPost вы всегда
          получаете максимальную выгоду!
        </p>

        <p>
          При доставке из UK в Россию все ваши товары обязательно страхуются.
          Прием посылок на наш склад, их обработка, удаление лишних коробок,
          хранение сроком до 70 дней — у нас полностью бесплатно. Мы также
          бесплатно проводим объединение посылок из разных магазинов в одну. Это
          необходимо для снижения стоимости доставки посылок из UK в Россию.
        </p>

        <p>
          У нас самая выгодная доставка! От $11.99 за посылку! А если у вас есть
          какие-то особенные требования, вроде проверки техники или
          дополнительной пленки для самых хрупких товаров, — операторы нашего
          склада с радостью выполнят их по спецзаказу.
        </p>

        <p>
          Okeypost.com — это надежно, быстро и выгодно. А в наших соцсетях вы
          всегда найдете информацию о лучших скидках, актуальных акциях и
          выгодных предложениях. Не обязательно заходить в Черную пятницу или
          Prime Day, крутые акции проходят каждый день!
        </p>
      </section>


      <section className="newsletter-section">
        <div className="newsletter-content">
          <div className="newsletter-title">
            <h2>
              Подпишитесь и будьте в курсе
              <br />
              всех скидок и акций магазинов
              <br />
              Великобритании!
            </h2>
          </div>

          <div className="newsletter-form">
            <div className="email-input">
              <span>✉</span>

              <input type="email" placeholder="Введите ваш email" />
            </div>

            <button>Подписаться</button>
          </div>
        </div>
      </section>



      <footer className="footer">
        <div className="footer-container">


          <div className="footer-brand">
            <div className="footer-logo">
              <img src={logo} alt="OkeyPost" />
            </div>

            <div className="social-icons">
              <button className="social whatsapp">◉</button>

              <button className="social telegram">✈</button>

              <button className="social messenger">▢</button>
            </div>
          </div>



          <div className="footer-column">
            <h3>О компании</h3>

            <a href="#">Услуги</a>

            <a href="#">Цены</a>

            <a href="#">Отзывы</a>

            <a href="#">Контакты</a>

            <a href="#">Вакансии</a>

            <a href="#">Соглашение о персональных данных</a>

            <a href="#">Условия использования</a>
          </div>



          <div className="footer-column">
            <h3>Полезное</h3>

            <a href="#">Как работает наш сервис</a>

            <a href="#">Как покупать с оператором</a>

            <a href="#">Ответы на частые вопросы</a>

            <a href="#">Популярные магазины</a>

            <a href="#">Черный список магазинов</a>

            <a href="#">Актуальные распродажи</a>
          </div>



          <div className="footer-column">
            <h3>Спецпроекты</h3>

            <a href="#">50% на первую доставку</a>

            <a href="#">Скидки для постоянных клиентов</a>

            <a href="#">Партнерская программа</a>

            <a href="#">Кэшбек Mr. Rebates и Rakuten</a>

            <a href="#">Stop Fraud</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;
