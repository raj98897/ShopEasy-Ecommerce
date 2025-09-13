import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import "../OrderStyles/MyOrders.css";
import "../OrderStyles/About.css";
import PageTitle from "./PageTitle";

function About() {
  return (
    <>
    <PageTitle title="About Us"/>
      <Navbar />
      <div className="my-orders-container">
        <h1>About Us</h1>
        <hr />
        <p className="aboutp">
          Welcome to ShopEasy, your one-stop destination for seamless online
          shopping. We bring you a wide range of quality products at the best
          prices, from fashion and electronics to home essentials and lifestyle
          accessories.
        </p>
        <p className="aboutp">
          At ShopEasy, we believe shopping should be simple, secure, and
          enjoyable. Our mission is to provide you with a smooth shopping
          experience backed by:
        </p>
        <p className="aboutp">
          ✅ Trusted Quality – Every product is carefully sourced and verified.
        </p>

        <p className="aboutp">
          🚚 Fast & Reliable Delivery – Get your orders delivered safely to your
          doorstep.
        </p>

        <p className="aboutp">
          🔒 Secure Payments – Shop with confidence with our safe and
          hassle-free checkout.
        </p>

        <p className="aboutp">
          💬 Customer Support – Our dedicated team is always here to help.
        </p>
        <p className="aboutp">
          Whether you’re looking for the latest trends or everyday essentials,
          ShopEasy makes it easier, faster, and more affordable.
        </p>
        <h2>✨ Shop smarter. Live better. With ShopEasy.</h2>
      </div>
      <Footer />
    </>
  );
}

export default About;
