import React from "react";
import PageHeaderContent from "../../components/PageHeaderContent";
import { BsInfoCircleFill } from "react-icons/bs";
import "./styles.scss";

const Resume = () => {
  return (
    <section className="resume">
      <PageHeaderContent
        headerText="My Resume"
        icon={<BsInfoCircleFill size={40} />}
      />
      <div className="resume__content">
        <div className="resume__content-education">
          <h3 className="resume__content-education-title">Education</h3>
          <div className="resume__content-education-item">
            <h4>Bachelors in Mechanical Engineering</h4>
            <p>G Pulla Reddy Engineering College, 2018 - 2022</p>
           <h4>Credit-Based Program in Data Science and Machine Learning </h4>
           <p></p>
           <p></p>
           <p>Indian Institute of Technology (IIT) Guwahati, Jan 2025- Present </p>
          </div>
        </div>
        <div className="resume__content-experience">
          <h3 className="resume__content-experience-title">Experience</h3>
          <div className="resume__content-experience-item">
            <h4>TEST ANALYST</h4>
            <p>Wipro Technologies, Jan 2024-Present</p>
            <ul>
              <li>Conducted manual and smoke testing on the STIBO MDM platform of Estee Lauder Companies to improve product data accuracy and system reliability by 8%.</li>
              <li>Validated data imports, exports, and hierarchy structures using Web UI and STEP Trail to ensure consistent product data flow across multiple environments.</li>
              <li>Executed BDD test scenarios using Cucumber integrated with Selenium to automate regression testing, improving data accuracy and UI reliability by 25% and reducing post-release defects across global environments. </li>
              <li>Collaborated with developers and QA team members using Jira to track, prioritize, and resolve defects efficiently, ensuring stable UI performance and smooth post-deployment functionality across all environments</li>
            </ul>
          </div>
          <div className="resume__content-experience-item">
            <h4> SOFTWARE DEVELOPER </h4>
            <p>Synergy Universal, Jan 2024-Oct 2024</p>
            <ul>
              <li>Contributed to the development of a responsive and interactive application using React.js and Bootstrap to ensure cross-platform usability, enhancing application reliability and user experience through effective form validation, input handling, and feedback mechanisms</li>
              <li>Implemented key features such as product listing, cart management, and real-time updates, improving page responsiveness by 30%.</li>
              <li>Collaborated in integrating RESTful API calls for product data retrieval and checkout processes while developing reusable React components with optimized state management using React Hooks and Context API, improving performance and reducing data fetch latency by 25%</li>
              <li>Collaborated in agile sprints using Git and GitHub for version control, contributing to iterative development and efficient code reviews that improved team productivity and code quality</li>
            </ul>
          </div>
          <div className="resume__content-experience-item">
            <h4>JUNIOR FRONTEND DEVELOPER</h4>
            <p> AIILA INNOVATIONS, Jan 2023-Dec 2023 </p>
            <ul>
                <li>Implemented an interactive dashboard of the FireSpot application using React.js and TypeScript, improving UI responsiveness by 30%.</li>
                <li>Developed responsive layouts using Tailwind CSS and Bootstrap to achieve 100% mobile responsiveness, and implemented advanced filter and search functionalities (time range, fire size, severity) that enabled real-time data analysis and improved user interaction.</li>
                <li>Implemented filtering features (time range, fire size, severity) that enhanced user data analysis efficiency by 40%.</li>
                <li>Collaborated in agile sprints and code reviews to enhance UI/UX design and application performance, delivering a real-time analytics platform that improved accessibility, reduced load times, and enabled monitoring of over 2,000 fire incidents daily    </li>
            </ul>

          </div>
        </div>
        <div className="resume__content-certifications">
          <h3 className="resume__content-certifications-title">Certifications</h3>
          <ul>
            <li>Google Data Analytics</li>
            <li>GitHub Copilot</li>
            
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Resume;
