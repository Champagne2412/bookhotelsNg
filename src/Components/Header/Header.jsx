import { React, useState, useEffect } from "react";
import styles from "./Header.module.scss";
import { LuMenu } from "react-icons/lu";
import logo from "../../assets/bookhotelng-logo1.png";
import { IoClose } from "react-icons/io5";
import { Link } from "react-router-dom";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen((prev) => !prev);
  };
  // const closeMenu = () => {
  //   setIsOpen(false)
  // }
  useEffect(() => {
    document.body.classList.add("show", isOpen);
  }, [isOpen]);
  return (
    <header>
      <div className={styles.header}>
        <Link to="/">
          <img className={styles.hotel_logo} src={logo} alt="logo" width={70} />
        </Link>
        <nav className={styles.nav_links}>
          <ul>
            <li>
              <Link to= "/">Home</Link>
            </li>
            <li>
              <Link to="/Contact">Contact</Link>
            </li>
          </ul>
          <div className={styles.btn_container}>
            <a className={styles.login} href="#">
              Log In
            </a>
            <a className={styles.signup} href="#">
              Sign Up
            </a>
          </div>
        </nav>
        <LuMenu onClick={toggleMenu} className={styles.menu} />
      </div>
      <div className={`${styles.nav_modal} ${styles.show} ${isOpen ? " " : styles.hidden}`}>
        <IoClose size={40} onClick={toggleMenu} className={styles.close_menu} />
        <nav className={styles.nav_links}>
          <Link className={styles.home_nav} to="/">
            Home
          </Link>
          <a className={styles.about_nav} href="#">
            About
          </a>
          <a className={styles.login_nav} href="#">
            Login
          </a>
          <a className={styles.nav_signup} href="#">
            Sign Up
          </a>
        </nav>
        <div className={styles.contact}>
          <p>Need help?</p>
          <Link to="/Contact">Contact Support</Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
