import React from 'react';
import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={`text-center ${styles.footerSection} py-4`}>
            <div className="container py-4">
                <div className="row py-5">
                    <div className="col-lg-4 mb-5 mb-lg-0">
                        <h4 className="text-uppercase mb-4">Location</h4>
                        <p className="lead mb-0">
                            2215 John Daniel Drive
                            <br />
                            Clark, MO 65243
                        </p>
                    </div>
                    <div className="col-lg-4 mb-5 mb-lg-0">
                        <h4 className="text-uppercase mb-4">Around the Web</h4>
                        <div className="d-flex justify-content-center">
                            <a className={styles.socialIcon} href="#!"><i className="fab fa-facebook-f"></i></a>
                            <a className={styles.socialIcon} href="#!"><i className="fab fa-twitter"></i></a>
                            <a className={styles.socialIcon} href="#!"><i className="fab fa-linkedin-in"></i></a>
                            <a className={styles.socialIcon} href="#!"><i className="fas fa-globe"></i></a>
                        </div>
                    </div>
                    <div className="col-lg-4">
                        <h4 className="text-uppercase mb-4">About Freelancer</h4>
                        <p className="lead mb-0">
                            Freelance is a free to use, licensed Bootstrap theme created by Route
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}