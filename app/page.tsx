import React from "react";
import Button from '@mui/material/Button';

const Home: React.FC = () => {
  return (
    <div className="homepage">

      {/* HEADER / NAVBAR */}
      <header className="navbar">
        <div className="navbar__logo">
          <a href="/">FITNESS</a>
        </div>

        <nav className="navbar__menu">
          <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#">Programmi</a></li>
            <li><a href="#">Allenamenti</a></li>
            <li><a href="#">Chi Siamo</a></li>
            <li><a href="#">Contatti</a></li>
          </ul>
        </nav>
      </header>

      {/* HERO SECTION */}
      <main>
        <section
          className="hero"
          style={{
            backgroundImage: "url('/assets/hero-fitness.jpg')"
          }}
        >
          <div className="hero__overlay">
            <div className="hero__content">
              <h1>Trasforma il tuo corpo</h1>
              <p>Allenamenti professionali, risultati reali.</p>
              <Button variant="text">Text</Button>
            </div>
          </div>
        </section>
      </main>

    </div>
  );
};

export default Home;
