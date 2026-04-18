"use client";
import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [isOffcanvasOpen, setIsOffcanvasOpen] = useState(false);

  return (
    <>
      {/* Header Section Begin */}
      <header className="header-section">
        <div className="header__info">
          <div className="container">
            <div className="row">
              <div className="col-lg-6 col-md-6">
                <div className="header__info-left">
                  <ul>
                    <li>
                      <span className="icon_phone"></span> +1 123-456-7890
                    </li>
                    <li>
                      <span className="fa fa-envelope"></span> Support@gmail.com
                    </li>
                  </ul>
                </div>
              </div>
              <div className="col-lg-6 col-md-6">
                <div className="header__info-right">
                  <ul>
                    <li>
                      <a href="#">
                        <span className="icon_chat_alt"></span> Live chat
                      </a>
                    </li>
                    <li>
                      <a href="#">
                        <span className="fa fa-user"></span> Login / Register
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="container">
          <div className="row">
            <div className="col-lg-3 col-md-3">
              <div className="header__logo">
                <Link href="/">
                  <img src="/images/logo.png" alt="Logo" />
                </Link>
              </div>
            </div>
            <div className="col-lg-9 col-md-9">
              <nav className="header__menu">
                <ul>
                  <li className="active">
                    <Link href="/">Home</Link>
                  </li>
                  <li>
                    <Link href="/about">About</Link>
                  </li>
                  <li>
                    <Link href="/hosting">Hosting</Link>
                  </li>
                  <li>
                    <Link href="#">Pages</Link>
                    <ul className="dropdown">
                      <li>
                        <Link href="/pricing">Pricing</Link>
                      </li>
                      <li>
                        <Link href="/blog-details">Blog Details</Link>
                      </li>
                      <li>
                        <Link href="/404">404</Link>
                      </li>
                    </ul>
                  </li>
                  <li>
                    <Link href="/blog">News</Link>
                  </li>
                  <li>
                    <Link href="/contact">Contact</Link>
                  </li>
                </ul>
              </nav>
            </div>
          </div>
          <div
            className="canvas__open"
            onClick={() => setIsOffcanvasOpen(true)}
          >
            <span className="fa fa-bars"></span>
          </div>
        </div>
      </header>
      {/* Header End */}

      {/* Offcanvas Menu Begin */}
      <div
        className={`offcanvas__menu__overlay ${
          isOffcanvasOpen ? "active" : ""
        }`}
        onClick={() => setIsOffcanvasOpen(false)}
      ></div>
      <div className={`offcanvas__menu__wrapper ${isOffcanvasOpen ? "active" : ""}`}>
        <div className="canvas__close" onClick={() => setIsOffcanvasOpen(false)}>
          <span className="fa fa-times-circle-o"></span>
        </div>
        <div className="offcanvas__logo">
          <Link href="/">
            <img src="/images/logo.png" alt="Logo" />
          </Link>
        </div>
        <nav className="offcanvas__menu mobile-menu">
          <ul>
            <li className="active">
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/about">About</Link>
            </li>
            <li>
              <Link href="/hosting">Hosting</Link>
            </li>
            <li>
              <Link href="#">Pages</Link>
              <ul className="dropdown">
                <li>
                  <Link href="/pricing">Pricing</Link>
                </li>
                <li>
                  <Link href="/blog-details">Blog Details</Link>
                </li>
                <li>
                  <Link href="/404">404</Link>
                </li>
              </ul>
            </li>
            <li>
              <Link href="/blog">News</Link>
            </li>
            <li>
              <Link href="/contact">Contact</Link>
            </li>
          </ul>
        </nav>
        <div id="mobile-menu-wrap"></div>
        <div className="offcanvas__auth">
          <ul>
            <li>
              <a href="#">
                <span className="icon_chat_alt"></span> Live chat
              </a>
            </li>
            <li>
              <a href="#">
                <span className="fa fa-user"></span> Login / Register
              </a>
            </li>
          </ul>
        </div>
        <div className="offcanvas__info">
          <ul>
            <li>
              <span className="icon_phone"></span> +1 123-456-7890
            </li>
            <li>
              <span className="fa fa-envelope"></span> Support@gmail.com
            </li>
          </ul>
        </div>
      </div>
      {/* Offcanvas Menu End */}
    </>
  );
}