import React from "react";
import Header from "../../Components/Header/Header";
import Footer from "../../Components/Footer/Footer";
import styles from "./Contact.module.scss";

const Contact = () => {
  return (
    <div>
      <Header />
      <div className={styles.background}>
        <div className={styles.contact}>
          <h2>Support & Complaints</h2>
          <p>
            Have a question or a complaint? Fill out the form below and we'll
            get back to you.
          </p>
          <form className={styles.form} action="Contact">
            <label htmlFor="Subject">Subject</label>
            <input className={styles.subject_input} type="text" />
            <label htmlFor="message">Your Message</label>
            <textarea className={styles.message_input} type="text" />
            <label htmlFor="email">Your Email for Reply</label>
            <input className={styles.email_input} type="email" />
          </form>
          <button className={styles.submit_btn}>Submit Message</button>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Contact;
