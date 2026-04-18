"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function Home() {
  const [activePlan, setActivePlan] = useState("monthly");

  useEffect(() => {
    // Set background images for elements with data-setbg attribute
    const setBgElements = document.querySelectorAll("[data-setbg]");
    setBgElements.forEach((element) => {
      const bg = element.getAttribute("data-setbg");
      if (bg) {
        element.style.backgroundImage = `url(${bg})`;
        element.style.backgroundSize = "cover";
        element.style.backgroundPosition = "center";
        element.style.backgroundRepeat = "no-repeat";
      }
    });
  }, []);

  return (
    <>
      {/* Hero Section Begin */}
      <section className="hero-section">
        <div className="hero__slider">
          <div className="hero__item set-bg" data-setbg="/images/hero/hero-1.jpg">
            <div className="container">
              <div className="row">
                <div className="col-lg-6">
                  <div className="hero__text">
                    <h5>Starting At Only $ 2.8/month</h5>
                    <h2>
                      Welcome to the best
                      <br /> hosting company
                    </h2>
                    <Link href="#" className="primary-btn">
                      Get started now
                    </Link>
                  </div>
                </div>
                <div className="col-lg-6">
                  <div className="hero__img">
                    <img src="/images/hero/hero-right.png" alt="Hero" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Hero Section End */}

      {/* Register Domain Section Begin */}
      <section className="register-domain spad">
        <div className="container">
          <div className="row d-flex justify-content-center">
            <div className="col-lg-8">
              <div className="register__text">
                <div className="section-title">
                  <h3>Register Your Domain Now!</h3>
                </div>
                <div className="register__form">
                  <form action="#">
                    <input type="text" placeholder="ex: cloudhost" />
                    <div className="change__extension">
                      .com
                      <ul>
                        <li>.net</li>
                        <li>.org</li>
                        <li>.me</li>
                      </ul>
                    </div>
                    <button type="submit" className="site-btn">
                      Search
                    </button>
                  </form>
                </div>
                <div className="register__result">
                  <ul>
                    <li>
                      .com <span>$1.95</span>
                    </li>
                    <li>
                      .net <span>$1.95</span>
                    </li>
                    <li>
                      .org <span>$1.95</span>
                    </li>
                    <li>
                      .us <span>$1.95</span>
                    </li>
                    <li>
                      .in <span>$1.95</span>
                    </li>
                  </ul>
                </div>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                  do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                  Quis ipsum suspendisse ultrices gravida.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Register Domain Section End */}

      {/* Services Section Begin */}
      <section className="services-section spad">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="section-title">
                <h3>Choose the right hosting solution</h3>
              </div>
            </div>
          </div>
          <div className="row">
            {[
              "Shared Hosting",
              "Wordpress Hosting",
              "Dedicated Hosting",
              "SSL certificate",
              "Web Hosting",
              "Cloud server",
            ].map((service, index) => (
              <div key={index} className="col-lg-4 col-md-4 col-sm-6">
                <div className="services__item">
                  <h5>{service}</h5>
                  <span>Starts At $1.84</span>
                  <p>
                    Sed do eiusmod tempor incididunt ut labore et dolore magna
                    aliqua.
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Services Section End */}

      {/* Pricing Section Begin */}
      <section className="pricing-section spad">
        <div className="container">
          <div className="row">
            <div className="col-lg-7 col-md-7">
              <div className="section-title normal-title">
                <h3>Choose your plan</h3>
              </div>
            </div>
            <div className="col-lg-5 col-md-5">
              <div className="pricing__swipe-btn">
                <label
                  className={activePlan === "monthly" ? "active" : ""}
                >
                  Monthly
                  <input
                    type="radio"
                    name="plan"
                    checked={activePlan === "monthly"}
                    onChange={() => setActivePlan("monthly")}
                  />
                </label>
                <label
                  className={activePlan === "yearly" ? "active" : ""}
                >
                  Yearly
                  <input
                    type="radio"
                    name="plan"
                    checked={activePlan === "yearly"}
                    onChange={() => setActivePlan("yearly")}
                  />
                </label>
              </div>
            </div>
          </div>
          
          <div className="row" style={{ display: activePlan === "monthly" ? "flex" : "none" }}>
            {[
              { name: "Started", price: "$15.90", space: "2,5 GB" },
              { name: "Business", price: "$25.90", space: "90 GB" },
              { name: "Premium", price: "$35.90", space: "150 GB" },
              { name: "Dedicated", price: "$45.90", space: "Unlimited" },
            ].map((plan, index) => (
              <div key={index} className="col-lg-3 col-md-6 col-sm-6">
                <div className="pricing__item">
                  <h4>{plan.name}</h4>
                  <h3>
                    {plan.price} <span>/ month</span>
                  </h3>
                  <ul>
                    <li>{plan.space} web space</li>
                    <li>Free site building tools</li>
                    <li>Free domain registrar</li>
                    <li>24/7 Support</li>
                    <li>Free marketing tool</li>
                    <li>99.9% Services uptime</li>
                    <li>30 day money back</li>
                  </ul>
                  <Link href="#" className="primary-btn">
                    Choose plan
                  </Link>
                </div>
              </div>
            ))}
          </div>
          
          <div className="row" style={{ display: activePlan === "yearly" ? "flex" : "none" }}>
            {[
              { name: "Started", price: "$150", space: "2,5 GB" },
              { name: "Business", price: "$250", space: "90 GB" },
              { name: "Premium", price: "$350", space: "150 GB" },
              { name: "Dedicated", price: "$450", space: "Unlimited" },
            ].map((plan, index) => (
              <div key={index} className="col-lg-3 col-md-6 col-sm-6">
                <div className="pricing__item">
                  <h4>{plan.name}</h4>
                  <h3>
                    {plan.price} <span>/ month</span>
                  </h3>
                  <ul>
                    <li>{plan.space} web space</li>
                    <li>Free site building tools</li>
                    <li>Free domain registrar</li>
                    <li>24/7 Support</li>
                    <li>Free marketing tool</li>
                    <li>99.9% Services uptime</li>
                    <li>30 day money back</li>
                  </ul>
                  <Link href="#" className="primary-btn">
                    Choose plan
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Pricing Section End */}

      {/* Achievement Section Begin */}
      <section
        className="achievement-section set-bg spad"
        data-setbg="/images/achievement-bg.jpg"
      >
        <div className="container">
          <div className="row">
            {[
              { icon: "fa fa-user-o", count: "2468", label: "Clients" },
              { icon: "fa fa-edit", count: "2468", label: "Domains" },
              { icon: "fa fa-clone", count: "2468", label: "Server" },
              { icon: "fa fa-cog", count: "2468", label: "Installs" },
            ].map((item, index) => (
              <div key={index} className="col-lg-3 col-md-3 col-sm-6">
                <div className="achievement__item">
                  <span className={item.icon}></span>
                  <h2>{item.count}</h2>
                  <p>{item.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Achievement Section End */}

      {/* Work Section Begin */}
      <section className="work-section spad">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="section-title">
                <h3>HOW TO BUILD YOUR WEBSITE ONLINE TODAY?</h3>
              </div>
              <div className="work__text">
                <div className="row">
                  <div className="col-lg-6">
                    <div className="work__item">
                      <i className="fa fa-desktop"></i>
                      <span>CREATE YOUR OWN WEBSITE WITH OUR</span>
                      <h3>WEB SITE BUILDER</h3>
                      <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                        sed do eiusmod tempor incididunt ut labore et dolore
                        magna aliqua. Quis ipsum suspendisse ultrices gravida
                        facilisis.
                      </p>
                      <Link href="#" className="primary-btn">
                        Read More
                      </Link>
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="work__item">
                      <i className="fa fa-shopping-bag"></i>
                      <span>EASY CREATE, MANAGE & SELL</span>
                      <h3>ONLINE STORE</h3>
                      <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                        sed do eiusmod tempor incididunt ut labore et dolore
                        magna aliqua. Quis ipsum suspendisse ultrices gravida
                        facilisis.
                      </p>
                      <Link href="#" className="primary-btn">
                        Read More
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Work Section End */}

      {/* Choose Plan Section Begin */}
      <section className="choose-plan-section spad">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 col-md-6">
              <img src="/images/choose-plan.png" alt="Choose Plan" />
            </div>
            <div className="col-lg-6 col-md-6">
              <div className="plan__text">
                <h3>
                  up to 70% discount with free domain name registration
                  included!
                </h3>
                <ul>
                  <li>
                    <span className="fa fa-check"></span> FREE Domain Name
                  </li>
                  <li>
                    <span className="fa fa-check"></span> FREE Email Address
                  </li>
                  <li>
                    <span className="fa fa-check"></span> Plently of disk space
                  </li>
                  <li>
                    <span className="fa fa-check"></span> FREE Website Builder
                  </li>
                  <li>
                    <span className="fa fa-check"></span> FREE Marketing Tools
                  </li>
                  <li>
                    <span className="fa fa-check"></span> 1-Click WordPress
                    Install
                  </li>
                </ul>
                <Link href="#" className="primary-btn">
                  Get start now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Choose Plan Section End */}
    </>
  );
}