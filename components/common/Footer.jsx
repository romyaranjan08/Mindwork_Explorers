import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer-section">
      <div className="footer__top">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 col-md-6">
              <div className="footer__top-call">
                <h5>Need Help? Call us</h5>
                <h2>+1 175 946 2316 096</h2>
              </div>
            </div>
            <div className="col-lg-6 col-md-6">
              <div className="footer__top-auth">
                <h5>Join Now And Have Free Month Of Deluxe Hosting</h5>
                <Link href="#" className="primary-btn">
                  Log in
                </Link>
                <Link href="#" className="primary-btn sign-up">
                  Sign Up
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="footer__text set-bg" data-setbg="/images/footer-bg.png">
        <div className="container">
          <div className="row">
            <div className="col-lg-4 col-md-6 col-sm-12">
              <div className="footer__text-about">
                <div className="footer__logo">
                  <Link href="/">
                    <img src="/images/logo.png" alt="Logo" />
                  </Link>
                </div>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                  do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                  Quis ipsum suspendisse ultrices gravida viverra maecen lacus
                  vel facilisis.
                </p>
                <div className="footer__social">
                  <a href="#">
                    <i className="fa fa-facebook"></i>
                  </a>
                  <a href="#">
                    <i className="fa fa-twitter"></i>
                  </a>
                  <a href="#">
                    <i className="fa fa-youtube-play"></i>
                  </a>
                  <a href="#">
                    <i className="fa fa-instagram"></i>
                  </a>
                </div>
              </div>
            </div>
            <div className="col-lg-2 col-md-6 col-sm-6">
              <div className="footer__text-widget">
                <h5>Company</h5>
                <ul>
                  <li>
                    <Link href="#">Company</Link>
                  </li>
                  <li>
                    <Link href="/about">About Us</Link>
                  </li>
                  <li>
                    <Link href="#">Press & Media</Link>
                  </li>
                  <li>
                    <Link href="/blog">News / Blogs</Link>
                  </li>
                  <li>
                    <Link href="#">Careers</Link>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-lg-2 col-md-6 col-sm-6">
              <div className="footer__text-widget">
                <h5>Hosting</h5>
                <ul>
                  <li>
                    <Link href="#">Web Hosting</Link>
                  </li>
                  <li>
                    <Link href="#">Reseller Hosting</Link>
                  </li>
                  <li>
                    <Link href="#">VPS Hosting</Link>
                  </li>
                  <li>
                    <Link href="#">Dedicated Servers</Link>
                  </li>
                  <li>
                    <Link href="#">Cloud Hosting</Link>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-12">
              <div className="footer__text-widget">
                <h5>CONTACT US</h5>
                <ul className="footer__widget-info">
                  <li>
                    <span className="fa fa-map-marker"></span> 500 South Main
                    Street Los Angeles,
                    <br /> ZZ-96110 USA
                  </li>
                  <li>
                    <span className="fa fa-mobile"></span> 125-711-811 |
                    125-668-886
                  </li>
                  <li>
                    <span className="fa fa-headphones"></span>{" "}
                    Support.hosting@gmail.com
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="footer__text-copyright">
            <p>
              Copyright &copy;{new Date().getFullYear()} All rights reserved |
              This template is made with{" "}
              <i className="fa fa-heart" aria-hidden="true"></i> by{" "}
              <a href="https://colorlib.com" target="_blank" rel="noreferrer">
                Colorlib
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}