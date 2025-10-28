import React from "react";
import PageHeaderContent from "../../components/PageHeaderContent";
import { BsInfoCircleFill } from "react-icons/bs";
import "./styles.scss";

const About = () => {
  return (
    <section className="about">
      <PageHeaderContent
        headerText="About Me"
        icon={<BsInfoCircleFill size={40} />}
      />
      <div className="about__content">
        <div className="about__content-main">
          <div className="about__content-details">
            <div className="about__personal-wrapper">
              <div className="about__personal-details">
                <div className="text-secondary">
                  <p>
                    I'm a passionate Front End Developer with over 2+ years of experience in creating
                    dynamic and responsive web applications. I love turning ideas into reality through code.
                  </p>
                  <p>
                    My expertise includes React, Node.js, Python, and cloud technologies. I'm always eager
                    to learn new technologies and tackle challenging problems.
                  </p>
                  <div className="about__personal-details-info">
                    <div className="row">
                      <div className="col">
                        <strong>Name:</strong>
                        <p>Ashraff Basha Shaik Mohammed</p>
                      </div>
                      <div className="col">
                        <strong>Email:</strong>
                        <p>smdashraff1296@gmail.com</p>
                      </div>
                    </div>
                    <div className="row">
                      <div className="col">
                        <strong>Location:</strong>
                        <p>Hyderabad, India</p>
                      </div>
                      <div className="col">
                        <strong>Phone:</strong>
                        <p>+91 6302968625</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="about__content-services">
            <div className="row">
              <div className="col">
                <div className="about__content-services-wrapper">
                  <div className="about__content-services-wrapper-inner">
                    <div className="individual-service">
                      <span className="service-icon">
                        <i className="fa fa-code"></i>
                      </span>
                      <span className="service-title">Web Development </span>
                      <span className="service-desc">
                        Building responsive and interactive websites using modern technologies.
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col">
                <div className="about__content-services-wrapper">
                  <div className="about__content-services-wrapper-inner">
                    <div className="individual-service">
                      <span className="service-icon">
                        <i className="fa fa-mobile"></i>
                      </span>
                      <span className="service-title">Mobile Apps </span>
                      <span className="service-desc">
                        Developing cross-platform mobile applications with React Native.
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
