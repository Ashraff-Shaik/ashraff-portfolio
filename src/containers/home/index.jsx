import React from "react";
import { Link } from "react-router-dom";
import PageHeaderContent from "../../components/PageHeaderContent";
import { BsInfoCircleFill } from "react-icons/bs";
import "./styles.scss";

const Home = () => {
  return (
    <section className="home">
      <PageHeaderContent
        headerText="Hi, Ashraff Basha Shaik Mohammed"
        icon={<BsInfoCircleFill size={40} />}
      />
      <div className="home__content">
        <div className="home__text-wrapper">
          <h2>Front End Developer</h2>
          <p>
            Passionate about creating innovative web applications and solving complex problems.
            I specialize in React, Node.js, and modern web technologies.
          </p>
          <div className="home__buttons">
            <Link to="/about">
              <button className="btn btn-primary">Hire Me</button>
            </Link>
            <Link to="/resume">
              <button className="btn btn-secondary">Get Resume</button>
            </Link>
          </div>
        </div>
        <div className="home__image-wrapper">
          <img src="https://media.licdn.com/dms/image/v2/D5603AQF7lzuSk9BC_w/profile-displayphoto-scale_200_200/B56ZhM6E1nHcAY-/0/1753636950830?e=2147483647&v=beta&t=kKtFNLXqv-rKoHJnQlxe_XcWVzq9x2gcLfM4_RU_oRs" alt="Profile" />
        </div>
      </div>
    </section>
  );
};

export default Home;
