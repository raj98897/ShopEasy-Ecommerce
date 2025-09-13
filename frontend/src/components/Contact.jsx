import React from "react";
import PageTitle from "./PageTitle";
import Navbar from "./Navbar";
import Footer from "./Footer";
import "../OrderStyles/MyOrders.css";
import '../OrderStyles/Contact.css';
import { toast } from "react-toastify";

function Contact() {
    const messageSend =()=>{
        toast.success("Message sent successfully!",{position:"top-center", autoClose: 3000,});
    };
  return (
    <>
      <PageTitle title="Contact Us" />
      <Navbar />
      <div className="my-orders-container">
        <h1>Contact Us</h1>
        <form className="contact-form">
          <input type="text" id="name" placeholder="Your Name" required />
          <input type="email" id="email" placeholder="Your Email" required />
          <textarea id="message" placeholder="Your Message" required></textarea>
          <button type="submit" onClick={messageSend}>Send Message</button>
        </form>
      </div>

      <Footer />
    </>
  );
}

export default Contact;
