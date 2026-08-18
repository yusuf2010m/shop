import { BrowserRouter, Routes, Route, NavLink, Link } from "react-router-dom";
import "./App.css";

import logo from "../public/logo.svg";

import Home from "./pages/Home";
import Celebrate from "./pages/Celebrate";
import Comments from "./pages/Comments";
import Discount from "./pages/Discount";
import Price from "./pages/Price";
import Sale from "./pages/Sale";
import Shop from "./pages/Shop";
import Vlog from "./pages/Vlog";



function Header() {
  const menuItems = [
    {
      path: "/celebrate",
      label: "Как покупать",
    },
    {
      path: "/sale",
      label: "Распродажи",
    },
    {
      path: "/price",
      label: "Цены",
    },
    {
      path: "/comments",
      label: "Помощь",
    },
    {
      path: "/discount",
      label: "Бонусы",
    },
    {
      path: "/vlog",
      label: "Блог",
    },
    {
      path: "/shop",
      label: "Магазины",
    },
  ];

  return (
    <header className="header">

      {/* LOGO */}
      <Link
        to="/"
        className="logo-box"
      >
        <div className="logo-icon">
          <img
            src={logo}
            alt="OkeyPost"
          />
        </div>
      </Link>


      {/* MENU */}
      <nav className="nav-menu">

        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `nav-btn ${isActive ? "active" : ""}`
            }
          >
            {item.label}
          </NavLink>
        ))}

      </nav>


      {/* RIGHT SIDE */}
      <div className="right-actions">

        <NavLink
          to="/login"
          className="login-btn"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle
              cx="12"
              cy="7"
              r="4"
            />
          </svg>

          Вход
        </NavLink>


        <NavLink
          to="/contact"
          className="btn"
        >
          Связаться с нами
        </NavLink>

      </div>

    </header>
  );
}


/* =========================
   LOGIN PAGE
========================= */

function Login() {
  return (
    <div className="simple-page">

      <h1>Вход</h1>

      <p>
        Страница входа
      </p>

      <Link
        to="/"
        className="btn"
      >
        Вернуться на главную
      </Link>

    </div>
  );
}




function Contact() {
  return (
    <div className="simple-page">

      <h1>Связаться с нами</h1>

      <p>
        Страница контактов
      </p>

      <Link
        to="/"
        className="btn"
      >
        Вернуться на главную
      </Link>

    </div>
  );
}



function NotFound() {
  return (
    <div className="simple-page">

      <h1>404</h1>

      <p>
        Страница не найдена
      </p>

      <Link
        to="/"
        className="btn"
      >
        На главную
      </Link>

    </div>
  );
}




function App() {
  return (
    <BrowserRouter>

      <Header />

      <main className="main-content">

        <Routes>


          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/celebrate"
            element={<Celebrate />}
          />

          <Route
            path="/sale"
            element={<Sale />}
          />

          <Route
            path="/price"
            element={<Price />}
          />

          <Route
            path="/comments"
            element={<Comments />}
          />

          <Route
            path="/discount"
            element={<Discount />}
          />

          <Route
            path="/vlog"
            element={<Vlog />}
          />

          <Route
            path="/shop"
            element={<Shop />}
          />


          <Route
            path="/login"
            element={<Login />}
          />

          <Route
            path="/contact"
            element={<Contact />}
          />


          <Route
            path="*"
            element={<NotFound />}
          />

        </Routes>

      </main>

    </BrowserRouter>
  );
}

export default App;