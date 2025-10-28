import React from "react";
import PageHeaderContent from "../../components/PageHeaderContent";
import { BsInfoCircleFill } from "react-icons/bs";
import "./styles.scss";

const Contact = () => {
  return (
    <section className="contact">
      <PageHeaderContent
        headerText="Contact Me"
        icon={<BsInfoCircleFill size={40} />}
      />
      <div className="contact__content">
        <div className="contact__content-form">
          <form>
            <div className="contact__content-form-group">
              <label htmlFor="name">Name</label>
              <input type="text" id="name" name="name" required />
            </div>
            <div className="contact__content-form-group">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" name="email" required />
            </div>
            <div className="contact__content-form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows="5" required></textarea>
            </div>
            <button type="submit" className="btn btn-primary">Send Message</button>
          </form>
        </div>
        <div className="contact__content-details">
          <h3>Get in Touch</h3>
          <p>Feel free to reach out for collaborations or just to say hello!</p>
          <div className="contact__content-details-info">
            <div className="info-item">
              <i className="fa fa-envelope"></i>
              <span>smdashraff1296@gmail.com</span>
            </div>
            <div className="info-item">
              <i className="fa fa-phone"></i>
              <span>+91 6302968625</span>
            </div>
            <div className="info-item">
              <i className="fa fa-map-marker"></i>
              <span>Hyderabad, India</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
