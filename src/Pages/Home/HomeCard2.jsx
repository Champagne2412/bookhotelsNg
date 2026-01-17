import React from "react";
import HomeCard1 from "./HomeCard1";
import img from "../../assets/Book-Hotels-Image2.png";
import style from "./HomeCard2.module.scss";

const CardDetails = [
  {
    image: img,
    title: "Grand View Hotel",
    location: "Lagos",
    price: "150,000",
  },
  {
    image: img,
    title: "Coast Haven Resort",
    location: "Port Harcourt",
    price: "150,000",
  },
  {
    image: img,
    title: "City Central Suites",
    location: "Abuja",
    price: "150,000",
  },
  {
    image: img,
    title: "Ocean Breeze Hotel",
    location: "Port Harcourt",
    price: "150,000",
  },
  {
    image: img,
    title: "Mountain View Inn",
    location: "Jos",
    price: "150,000",
  },
  {
    image: img,
    title: "Sunset Paradise Resort",
    location: "Calabar",
    price: "150,000",
  },
  {
    image: img,
    title: "Lakeside Retreat",
    location: "Kano",
    price: "150,000",
  },
  {
    image: img,
    title: "Urban Elegance Hotel",
    location: "Lagos",
    price: "150,000",
  },
  {
    image: img,
    title: "Heritage Grand Hotel",
    location: "Abuja",
    price: "150,000",
  },
];

const HomeCard2 = () => {
  return (
    <div className={style.container}>
      <h2 className={style.heading}>Featured Hotels</h2>
      <div className={style.card_container}>
        {CardDetails.map((card, index) => (
          <HomeCard1 key={index} {...card} />
        ))}
      </div>
    </div>
  );
};

export default HomeCard2;
