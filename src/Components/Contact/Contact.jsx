import React from 'react';
import styles from './Contact.module.css';
import StarDivider from "../StarDivider/StarDivider"; 

export default function Contact() {

    const handleSubmit = (e) => e.preventDefault();

    return (
        <section className="py-5 mb-5">
            <div className="container">
                <div className="text-center mb-5">
                    <h2 className={`text-uppercase ${styles.heading}`}>Contact Section</h2>
                    <StarDivider color="dark" />
                </div>
                <div className="row justify-content-center">
                    <div className="col-lg-8">
                        <form onSubmit={handleSubmit}>
                            <div className="position-relative mb-4">
                                <input
                                    type="text"
                                    placeholder=" "
                                    className={`form-control ${styles.inputField}`}
                                    id="userName"
                                />
                                <label htmlFor="userName" className={styles.label}>userName :</label>
                            </div>
                            <div className="position-relative mb-4">
                                <input
                                    type="number"
                                    placeholder=" "
                                    className={`form-control ${styles.inputField}`}
                                    id="userAge"
                                />
                                <label htmlFor="userAge" className={styles.label}>userAge :</label>
                            </div>
                            <div className="position-relative mb-4">
                                <input
                                    type="email"
                                    placeholder=" "
                                    className={`form-control ${styles.inputField}`}
                                    id="userEmail"
                                />
                                <label htmlFor="userEmail" className={styles.label}>userEmail :</label>
                            </div>
                            <div className="position-relative mb-4">
                                <input
                                    type="password"
                                    placeholder=" "
                                    className={`form-control ${styles.inputField}`}
                                    id="userPassword"
                                />
                                <label htmlFor="userPassword" className={styles.label}>userPassword :</label>
                            </div>
                            <button type="submit" className={`btn ${styles.btnSend}`}>
                                send Message
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}