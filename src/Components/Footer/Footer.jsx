import React from "react";
import styles from "./Footer.module.scss";
// import NANTA from '../assets/NANTA.png';
// import NTDC from '../assets/NTDC.png';
import {
  FaSquareXTwitter,
  FaFacebookF,
  FaInstagram,
  FaGoogle,
  FaPinterestP,
  FaYoutube,
} from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.footer_top}>
        <p>
          <a href="#">Company</a>
        </p>
        <p>
          <a href="#">Community</a>
        </p>
        <p>
          <a href="#">Top Cities</a>
        </p>
        <p>
          <a href="#">Top Destination</a>
        </p>
        <p>
          <a href="#">Top Hotels</a>
        </p>
      </div>
      <div className={styles.footer_links}>
        <ul>
          <li>
            <a href="#">Visa</a>
          </li>
          <li>
            <a>Blog</a>
          </li>
          <li>
            <a>About Us</a>
          </li>
          <li>
            <a>Press Page</a>
          </li>
          <li>
            <a href="#">Job Openings</a>
          </li>
          <li>
            <a>Privacy</a>
          </li>
          <li>
            <a href="#">Terms of Services</a>
          </li>
          <li>
            <a href="# ">How it works</a>
          </li>
          <li>
            <a href="# ">HNG Internship</a>
          </li>
        </ul>
        <ul>
          <li>
            <a href="#">Twitter</a>
          </li>
          <li>
            <a>Facebook</a>
          </li>
          <li>
            <a>Instagram</a>
          </li>
          <li>
            <a>Travel Blog</a>
          </li>
          <li>
            <a href="#">Tourist Attractions</a>
          </li>
          <li>
            <a>Travel guide</a>
          </li>
          <li>
            <a href="#">Top Hotels in Nigeria</a>
          </li>
          <li>
            <a href="# ">Top Places in Nigeria</a>
          </li>
          <li>
            <a href="# ">Cars in Nigeria</a>
          </li>
        </ul>
        <ul>
          <li>
            <a href="#">Hotels in Lagos</a>
          </li>
          <li>
            <a>Hotels in Calabar</a>
          </li>
          <li>
            <a>Hotels in Abuja</a>
          </li>
          <li>
            <a>Hotels in Ikoyi</a>
          </li>
          <li>
            <a href="#">Hotels in Port Harcourt</a>
          </li>
          <li>
            <a>Hotels in Owerri</a>
          </li>
          <li>
            <a href="#">Hotels in Maryland</a>
          </li>
          <li>
            <a href="# ">Hotels in Abia</a>
          </li>
          <li>
            <a href="# ">Hotels in Jos</a>
          </li>
        </ul>
        <ul>
          <li>
            <a href="#">Abuja</a>
          </li>
          <li>
            <a>Calabar</a>
          </li>
          <li>
            <a>Lagos</a>
          </li>
          <li>
            <a>Enugu</a>
          </li>
          <li>
            <a href="#">Port Harcourt</a>
          </li>
          <li>
            <a>Benin city</a>
          </li>
          <li>
            <a href="#">Ibadan</a>
          </li>
          <li>
            <a href="# ">Abeokuta</a>
          </li>
        </ul>
        <ul>
          <li>
            <a href="#">Protea</a>
          </li>
          <li>
            <a>Sheraton Hotel Lagos</a>
          </li>
          <li>
            <a>Intercontinental Lagos</a>
          </li>
          <li>
            <a>Hotel Ibis Lagos Ikeja</a>
          </li>
        </ul>
      </div>
      {/* <hr /> */}
      <div className={styles.copyright}>
        <p>Copyright &copy; 2024 BookHotelsNG. All Rights Reserved</p>
        <div className={styles.social_icons}>
          <FaSquareXTwitter />
          <FaFacebookF />
          <FaInstagram />
          <FaGoogle />
          <FaPinterestP />
          <FaYoutube />
        </div>
        <div>
          <p>Designed by BookHotelsNG</p>
          {/* <img src={NANTA} alt="logo" width="400" /> */}
          {/* <img src={NTDC} alt="logo" width="400" /> */}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
