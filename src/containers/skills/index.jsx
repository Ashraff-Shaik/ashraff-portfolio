import React from "react";
import PageHeaderContent from "../../components/PageHeaderContent";
import { BsInfoCircleFill } from "react-icons/bs";
import "./styles.scss";

const Skills = () => {
  const skillsData = [
    {
      label: "JavaScript",
      percentage: "90%"
    },
    {
      label: "ReactJS",
      percentage: "85%"
    },
    {
      label: "Node.js",
      percentage: "80%"
    },
    {
      label: "Python",
      percentage: "75%"
    },
    {
      label: "HTML/CSS",
      percentage: "95%"
    },
    {
      label: "MySQL",
      percentage: "70%"
    }
  ];

  return (
    <section className="skills">
      <PageHeaderContent
        headerText="My Skills"
        icon={<BsInfoCircleFill size={40} />}
      />
      <div className="skills__content">
        <div className="skills__content-wrapper">
          {skillsData.map((item, index) => (
            <div key={index} className="skills__content-wrapper-item">
              <div className="skills__content-wrapper-item-label">
                <p>{item.label}</p>
                <p>{item.percentage}</p>
              </div>
              <div className="skills__content-wrapper-item-progress">
                <div
                  className="skills__content-wrapper-item-progress-bar"
                  style={{ width: item.percentage }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
