import React from 'react';
import styles from './about.module.css';
import Navbar from './Nvabar';

function About() {
  return (
    <>
    <Navbar/>
    <div className={styles.container}>
      <hr />
      <h1>About SneakerStore</h1>

      <section className={styles.content}>
        <h2>Who We Are</h2>
        <p>
          SneakerStore is your go-to destination for premium sneakers and apparel.
          We combine style, comfort, and performance to meet the needs of athletes and sneaker lovers alike.
        </p>
      </section>

      <section className={styles.content}>
        <h2>Our Mission</h2>
        <p>
          Our mission is to provide high-quality products while ensuring exceptional customer service.
          We believe in empowering every step you take.
        </p>
      </section>

      <section className={styles.content}>
        <h2>Join Our Community</h2>
        <p>
          Explore the latest trends, offers, and sneaker releases with us. Connect and grow your passion for sneakers.
        </p>
      </section>

      {/* Footer Section */}
      <footer className={styles.footer}>
        <p>© 2025 SneakerWorld, Inc. All rights reserved</p>
        <ul className={styles.footerLinks}>
          <li><a href="#">Guides</a></li>
          <li><a href="#">Terms of Sale</a></li>
          <li><a href="#">Terms of Use</a></li>
          <li><a href="#">Privacy Policy</a></li>
          <li><a href="#">Privacy Settings</a></li>
        </ul>
      </footer>
    </div>
        </>

  );
}

export default About;
