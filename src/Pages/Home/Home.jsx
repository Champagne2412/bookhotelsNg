import React from "react";
import styles from "./Home.module.scss";
import Header from "../../Components/Header/Header";
import Footer from "../../Components/Footer/Footer";
import HomeCard from "./HomeCard2";
import {Link} from "react-router-dom"


const Home = () => {
  return (
    <>
      <Header />
      <div className={styles.hero_section}>
        <h1 className={styles.hero_text}>
          Your Next Adventure{" "}
          <span className={styles.coloured_text}>Begins Here.</span>
        </h1>
        <p className={styles.sub_text}>
          Explore thousands of hotels and find the perfect fit for your journey
          across Nigeria.
        </p>
        <div className={styles.search_bar}>
          <input
            className={styles.input}
            type="text"
            placeholder="Where are you dreaming of staying"
          />
          <button className={styles.search_btn}>Search Hotels</button>
        </div>
      </div>
      <HomeCard />
      <div className={styles.cta_section}>
        <h2>Ready to find your next stay?</h2>
        <p>BookHotelsng offers a seamless experience to find and book hotels across Nigeria.</p>
        <Link to="/Contact">Start Your Journey</Link>
      </div>
      <Footer />
    </>
  );
};

export default Home;
