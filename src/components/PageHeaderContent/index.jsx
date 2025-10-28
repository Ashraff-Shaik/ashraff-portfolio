import React from 'react';
import './styles.scss';

const PageHeaderContent = ({ headerText, icon }) => {
  return (
    <section className="page-header-content">
      <div className="page-header-content__container">
        <div className="page-header-content__icon">{icon}</div>
        <h1 className="page-header-content__title">{headerText}</h1>
      </div>
    </section>
  );
};

export default PageHeaderContent;
