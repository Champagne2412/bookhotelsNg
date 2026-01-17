import React from "react";
import Styles from "./HomeCard1.module.scss";

const HomeCard = ({ image, title, location, price }) => {
  return (
    <div className={Styles.card}>
      <div className={Styles.card_content}>
        <img className={Styles.img} src={image} alt="rooms image" width={300} />
        <h3 className={Styles.title}>{title}</h3>
        <p className={Styles.location}>{location}</p>
        <p className={Styles.price}> <span className={Styles.coloured_text}>₦{price}</span>/night</p>
        <a className={Styles.button} href="/hotels">View Details</a>
      </div>
    </div>
  );
};

export default HomeCard;
