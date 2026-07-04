"use client";
import ChatWidget from "../components/ChatWidget";
import AuthNav from "../components/AuthNav";
import { useState } from "react";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";

export default function Home() {
  const [navOpen, setNavOpen] = useState(false);
  return (
    <>
      <header className={`header ${navOpen ? "nav-open" : ""}`}>
  <a href="#">
    <img
      className="logo"
      alt="Omnifood logo"
      src="/img/omnifood-logo.png"
    />
  </a>

  <nav className="main-nav">
    <ul className="main-nav-list">
      <li>
        <a
          className="main-nav-link"
          href="#how"
          onClick={() => setNavOpen(false)}
        >
          How it works
        </a>
      </li>

      <li>
        <a
          className="main-nav-link"
          href="#meals"
          onClick={() => setNavOpen(false)}
        >
          Meals
        </a>
      </li>

      <li>
        <a
          className="main-nav-link"
          href="#testimonials"
          onClick={() => setNavOpen(false)}
        >
          Testimonials
        </a>
      </li>

      <li>
        <a
          className="main-nav-link"
          href="#pricing"
          onClick={() => setNavOpen(false)}
        >
          Pricing
        </a>
      </li>

      <li className="auth-nav-item">
        <AuthNav />
      </li>
    </ul>
  </nav>

  <button
    className="btn-mobile-nav"
    onClick={() => setNavOpen((open) => !open)}
  >
    {navOpen ? (
      <HiOutlineX className="icon-mobile-nav" />
    ) : (
      <HiOutlineMenu className="icon-mobile-nav" />
    )}
  </button>
</header>

      <main>
        <section className="section-hero">
          <div className="hero">
            <div className="hero-text-box">
              <h1 className="heading-primary">
                A healthy meal delivered to your door, every single day
              </h1>

              <p className="hero-description">
                The smart 365-days-per-year food subscription that will make you
                eat healthy again. Tailored to your personal tastes and
                nutritional needs.
              </p>

              <a href="#cta" className="btn btn--full margin-right-sm">
                Start eating well
              </a>

              <a href="#how" className="btn btn--outline">
                Learn more &darr;
              </a>

              <div className="delivered-meals">
                <div className="delivered-imgs">
                  <img src="/img/customers/customer-1.jpg" alt="Customer" />
                  <img src="/img/customers/customer-2.jpg" alt="Customer" />
                  <img src="/img/customers/customer-3.jpg" alt="Customer" />
                  <img src="/img/customers/customer-4.jpg" alt="Customer" />
                  <img src="/img/customers/customer-5.jpg" alt="Customer" />
                  <img src="/img/customers/customer-6.jpg" alt="Customer" />
                </div>

                <p className="delivered-text">
                  <span>250,000+</span> meals delivered last year!
                </p>
              </div>
            </div>

            <div className="hero-img-box">
              <img
                src="/img/hero-min.png"
                className="hero-img"
                alt="Woman enjoying food and food bowls"
              />
            </div>
          </div>
        </section>
      </main>
      <section className="section-featured">
  <div className="container">
    <h2 className="heading-featured-in">As featured in</h2>

    <div className="logos">
      <img src="/img/logos/techcrunch.png" alt="Techcrunch logo" />
      <img src="/img/logos/business-insider.png" alt="Business Insider logo" />
      <img src="/img/logos/the-new-york-times.png" alt="The New York Times logo" />
      <img src="/img/logos/forbes.png" alt="Forbes logo" />
      <img src="/img/logos/usa-today.png" alt="USA Today logo" />
    </div>
  </div>
</section>
<section className="section-how" id="how">
  <div className="container">
    <span className="subheading">How it works</span>
    <h2 className="heading-secondary">
      Your daily dose of health in 3 simple steps
    </h2>
  </div>

  <div className="container grid grid--2-cols grid--center-v">
    <div className="step-text-box">
      <p className="step-number">01</p>
      <h3 className="heading-tertiary">
        Tell us what you like and what not
      </h3>
      <p className="step-description">
        Never again waste time thinking about what to eat. Omnifood AI creates
        a personalized weekly meal plan based on your tastes and nutritional
        needs.
      </p>
    </div>

    <div className="step-img-box">
      <img
        src="/img/app/app-screen-1.png"
        className="step-img"
        alt="App preferences screen"
      />
    </div>

    <div className="step-img-box">
      <img
        src="/img/app/app-screen-2.png"
        className="step-img"
        alt="App meal approval screen"
      />
    </div>

    <div className="step-text-box">
      <p className="step-number">02</p>
      <h3 className="heading-tertiary">Approve your weekly meal plan</h3>
      <p className="step-description">
        Once per week, approve your generated meal plan. You can change
        ingredients, swap meals, or add your own recipes.
      </p>
    </div>

    <div className="step-text-box">
      <p className="step-number">03</p>
      <h3 className="heading-tertiary">Receive meals at a convenient time</h3>
      <p className="step-description">
        Our chefs cook your selected meals every day and deliver them whenever
        works best for your schedule.
      </p>
    </div>

    <div className="step-img-box">
      <img
        src="/img/app/app-screen-3.png"
        className="step-img"
        alt="App delivery screen"
      />
    </div>
  </div>
</section>
<section className="section-meals" id="meals">
  <div className="container center-text">
    <span className="subheading">Meals</span>

    <h2 className="heading-secondary">
      Omnifood AI chooses from over 5,000 recipes
    </h2>
  </div>

  <div className="container grid grid--3-cols margin-bottom-md">
    <div className="meal">
      <img
        src="/img/meals/meal-1.jpg"
        className="meal-img"
        alt="Japanese Gyozas"
      />

      <div className="meal-content">
        <div className="meal-tags">
          <span className="tag tag--vegetarian">Vegetarian</span>
        </div>

        <p className="meal-title">Japanese Gyozas</p>

        <ul className="meal-attributes">
          <li className="meal-attribute">
            <span>🍽</span>
            <span><strong>650</strong> calories</span>
          </li>

          <li className="meal-attribute">
            <span>🥜</span>
            <span>NutriScore ® <strong>74</strong></span>
          </li>

          <li className="meal-attribute">
            <span>⭐</span>
            <span><strong>4.9</strong> rating</span>
          </li>
        </ul>
      </div>
    </div>

    <div className="meal">
      <img
        src="/img/meals/meal-2.jpg"
        className="meal-img"
        alt="Avocado Salad"
      />

      <div className="meal-content">
        <div className="meal-tags">
          <span className="tag tag--vegan">Vegan</span>
          <span className="tag tag--paleo">Paleo</span>
        </div>

        <p className="meal-title">Avocado Salad</p>

        <ul className="meal-attributes">
          <li className="meal-attribute">
            <span>🍽</span>
            <span><strong>400</strong> calories</span>
          </li>

          <li className="meal-attribute">
            <span>🥜</span>
            <span>NutriScore ® <strong>92</strong></span>
          </li>

          <li className="meal-attribute">
            <span>⭐</span>
            <span><strong>4.8</strong> rating</span>
          </li>
        </ul>
      </div>
    </div>

    <div className="diets">
      <h3 className="heading-tertiary">Works with any diet:</h3>

      <ul className="list">
        <li className="list-item">✔ Vegetarian</li>
        <li className="list-item">✔ Vegan</li>
        <li className="list-item">✔ Pescatarian</li>
        <li className="list-item">✔ Gluten-free</li>
        <li className="list-item">✔ Lactose-free</li>
        <li className="list-item">✔ Keto</li>
        <li className="list-item">✔ Paleo</li>
        <li className="list-item">✔ Low FODMAP</li>
        <li className="list-item">✔ Kid-friendly</li>
      </ul>
    </div>
  </div>

  <div className="container all-recipes">
    <a href="#" className="link">
      See all recipes &rarr;
    </a>
  </div>
</section>
<section className="section-meals" id="meals">
  <div className="container center-text">
    <span className="subheading">AI Assistant</span>

    <h2 className="heading-secondary">
      Built for private knowledge bases
    </h2>
  </div>

  <div className="container grid grid--3-cols margin-bottom-md">
    <div className="meal">
      <div className="meal-content">
        <div className="meal-tags">
          <span className="tag tag--vegetarian">RAG</span>
        </div>

        <p className="meal-title">Semantic Search</p>

        <ul className="meal-attributes">
          <li className="meal-attribute">🔎 Understands user questions</li>
          <li className="meal-attribute">📚 Retrieves relevant context</li>
          <li className="meal-attribute">⚡ Fast vector search</li>
        </ul>
      </div>
    </div>

    <div className="meal">
      <div className="meal-content">
        <div className="meal-tags">
          <span className="tag tag--vegan">AI</span>
          <span className="tag tag--paleo">Local</span>
        </div>

        <p className="meal-title">Local LLM Answers</p>

        <ul className="meal-attributes">
          <li className="meal-attribute">🧠 Powered by Ollama</li>
          <li className="meal-attribute">💬 Streaming responses</li>
          <li className="meal-attribute">🧾 Source-aware answers</li>
        </ul>
      </div>
    </div>

    <div className="diets">
      <h3 className="heading-tertiary">Core features:</h3>

      <ul className="list">
        <li className="list-item">✔ Admin dashboard</li>
        <li className="list-item">✔ Document upload</li>
        <li className="list-item">✔ Vector embeddings</li>
        <li className="list-item">✔ ChromaDB storage</li>
        <li className="list-item">✔ Conversation memory</li>
        <li className="list-item">✔ Streaming chat</li>
        <li className="list-item">✔ Delete documents</li>
        <li className="list-item">✔ JWT-protected upload</li>
      </ul>
    </div>
  </div>

  <div className="container all-recipes">
    <a href="/admin" className="link">
      Manage knowledge base &rarr;
    </a>
  </div>
</section>
<section className="rag-features-section" id="testimonials">
  <div className="container center-text">
    <span className="subheading">Features</span>
    <h2 className="heading-secondary">
      Everything needed for a modern RAG assistant
    </h2>
  </div>

  <div className="container rag-feature-grid">
    <div className="rag-feature-card">
      <div className="rag-feature-icon">🧠</div>
      <h3>Semantic Search</h3>
      <p>Finds the most relevant chunks from uploaded knowledge sources.</p>
    </div>

    <div className="rag-feature-card">
      <div className="rag-feature-icon">⚡</div>
      <h3>Streaming Chat</h3>
      <p>Streams responses live for a faster, smoother chat experience.</p>
    </div>

    <div className="rag-feature-card">
      <div className="rag-feature-icon">📄</div>
      <h3>Document Management</h3>
      <p>Upload, index, view, and delete documents from the admin dashboard.</p>
    </div>

    <div className="rag-feature-card">
      <div className="rag-feature-icon">🗄️</div>
      <h3>Vector Database</h3>
      <p>Stores embeddings in ChromaDB for fast semantic retrieval.</p>
    </div>

    <div className="rag-feature-card">
      <div className="rag-feature-icon">🤖</div>
      <h3>Local LLM</h3>
      <p>Uses Ollama for local generation without relying on cloud APIs.</p>
    </div>

    <div className="rag-feature-card">
      <div className="rag-feature-icon">🔒</div>
      <h3>Admin Access</h3>
      <p>Protects knowledge-base updates with login and admin permissions.</p>
    </div>
  </div>
</section>
<section className="section-cta" id="cta">
  <div className="container">
    <div className="cta">
      <div className="cta-text-box">
        <h2 className="heading-secondary">Get your first meal for free!</h2>

        <p className="cta-text">
          Healthy, tasty and hassle-free meals are waiting for you. Start
          eating well today. You can cancel or pause anytime. And the first meal
          is on us!
        </p>

        <form className="cta-form">
          <div>
            <label htmlFor="full-name">Full Name</label>
            <input
              id="full-name"
              type="text"
              placeholder="John Smith"
              name="full-name"
              required
            />
          </div>

          <div>
            <label htmlFor="email">Email address</label>
            <input
              id="email"
              type="email"
              placeholder="me@example.com"
              name="email"
              required
            />
          </div>

          <div>
            <label htmlFor="select-where">Where did you hear from us?</label>
            <select id="select-where" name="select-where" required>
              <option value="">Please choose one option:</option>
              <option value="friends">Friends and family</option>
              <option value="youtube">YouTube video</option>
              <option value="podcast">Podcast</option>
              <option value="ad">Facebook ad</option>
              <option value="others">Others</option>
            </select>
          </div>

          <button className="btn btn--form">Sign up now</button>
        </form>
      </div>

      <div
        className="cta-img-box"
        role="img"
        aria-label="Woman enjoying food"
      ></div>
    </div>
  </div>
</section>
<footer className="footer">
  <div className="container grid grid--footer">
    <div className="logo-col">
      <a href="#" className="footer-logo">
        <img
          className="logo"
          alt="Omnifood logo"
          src="/img/omnifood-logo.png"
        />
      </a>

      <ul className="social-links">
        <li>
          <a className="footer-link" href="#">
            Instagram
          </a>
        </li>

        <li>
          <a className="footer-link" href="#">
            Facebook
          </a>
        </li>

        <li>
          <a className="footer-link" href="#">
            Twitter
          </a>
        </li>
      </ul>

      <p className="copyright">
        Copyright &copy; {new Date().getFullYear()} by Omnifood, Inc.
        All rights reserved.
      </p>
    </div>

    <div className="address-col">
      <p className="footer-heading">Contact us</p>

      <address className="contacts">
        <p className="address">
          Primore 11., 2nd Floor, losone, Switzerland
        </p>

        <p>
          <a className="footer-link" href="tel:415-201-6370">
            415-201-6370
          </a>
          <br />
          <a className="footer-link" href="mailto:hello@omnifood.com">
            hello@omnifood.com
          </a>
        </p>
      </address>
    </div>

    <nav className="nav-col">
      <p className="footer-heading">Account</p>

      <ul className="footer-nav">
        <li>
          <a className="footer-link" href="/signup">
            Create account
          </a>
        </li>

        <li>
          <a className="footer-link" href="/login">
            Sign in
          </a>
        </li>

        <li>
          <a className="footer-link" href="/admin">
            Admin Dashboard
          </a>
        </li>
      </ul>
    </nav>

    <nav className="nav-col">
      <p className="footer-heading">Resources</p>

      <ul className="footer-nav">
        <li>
          <a className="footer-link" href="#how">
            How it works
          </a>
        </li>

        <li>
          <a className="footer-link" href="#meals">
            Features
          </a>
        </li>

        <li>
          <a className="footer-link" href="#pricing">
            Architecture
          </a>
        </li>
      </ul>
    </nav>

    <nav className="nav-col">
      <p className="footer-heading">Technology</p>

      <ul className="footer-nav">
        <li>
          <a className="footer-link" href="#">
            Next.js
          </a>
        </li>

        <li>
          <a className="footer-link" href="#">
            FastAPI
          </a>
        </li>

        <li>
          <a className="footer-link" href="#">
            ChromaDB
          </a>
        </li>

        <li>
          <a className="footer-link" href="#">
            Ollama
          </a>
        </li>

        <li>
          <a className="footer-link" href="#">
            JWT Auth
          </a>
        </li>
      </ul>
    </nav>
  </div>
</footer>
      <ChatWidget />
    </>
  );
}