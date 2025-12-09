import React, { useState } from 'react';
import styles from './Portfolio.module.css';
import StarDivider from "../StarDivider/StarDivider";
import pic1 from '../../assets/poert1.png';
import pic2 from '../../assets/port2.png';
import pic3 from '../../assets/port3.png';

export default function Portfolio() {

    const [selectedImg, setSelectedImg] = useState(null);
    const portfolioImages = [pic1, pic2, pic3, pic1, pic2, pic3];

    const closeModel = (e) => {
        setSelectedImg(null);
    };
    const handleImageClick = (e) => {
        e.stopPropagation();
    }

    return (
        <>
            <section className="py-5 mb-5">
                <div className="container">
                    <div className="text-center mb-5">
                        <h2 className={`text-uppercase ${styles.heading}`}>Portfolio Component</h2>
                        <StarDivider color="dark" />
                    </div>
                    <div className="row g-4">
                        {portfolioImages.map((imgSrc, index) => (
                            <div key={index} className="col-md-6 col-lg-4">
                                <div
                                    className={styles.portfolioItem}
                                    onClick={() => setSelectedImg(imgSrc)}
                                >
                                    <img src={imgSrc} alt={`Portfolio item ${index + 1}`} className={styles.image} />
                                    <div className={styles.overlay}>
                                        <i className={`fa-solid fa-plus ${styles.plusIcon}`}></i>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            {selectedImg && (
                <div className={styles.model} onClick={closeModel}>
                    <img
                        src={selectedImg}
                        alt="Selected Portfolio"
                        onClick={handleImageClick} 
                    />
                </div>
            )}
        </>
    );
}