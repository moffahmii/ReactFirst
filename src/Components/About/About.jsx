import React from 'react';
import styles from './About.module.css';
import StarDivider from '../StarDivider/StarDivider';

export default function About() {
    return (
        <section className={styles.aboutSection}>
            <div className="container min-vh-100 d-flex flex-column align-items-center justify-content-center ">
                <h2 className={`mb-3 ${styles.heading}`}>About Component</h2>
                    <StarDivider/>
                <div className="row px-5">
                    <div className="col-md-6 ps-md-5">
                        <p className="lead fs-6">
                            Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.
                        </p>
                    </div>
                    <div className="col-md-6 pe-md-5">
                        <p className="lead fs-6">
                            Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}