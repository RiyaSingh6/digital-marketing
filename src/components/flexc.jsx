import React from "react";
import styles from './flexc.module.css';

const FlexComponent = () => {
  return (
    <div className={styles.flexContainer}>
      <div className={styles.flexBox}>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Dicta corporis autem aut. </p>
        <div>
          <img
            src="https://www.ultree.com/wp-content/uploads/2022/11/6.png"
            alt="min"
            className={styles.hero}
          />
        </div>
      </div>

      <div className={styles.flexBox}>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ut enim tempora ,</p>
        <div>
          <img
            src="https://badimongroup.com/wp-content/uploads/2023/06/social-media-and-digital-marketing-3d-illustration-png.png"
            alt="min"
            className={styles.hero}
          />
        </div>
      </div>

      <div className={styles.flexBox}>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aperiam quidem nos,</p>
        <div>
          <img
            src="https://www.ultree.com/wp-content/uploads/2022/11/6.png"
            alt="min"
            className={styles.hero}
          />
        </div>
      </div>
    </div>
  );
};

export default FlexComponent;
