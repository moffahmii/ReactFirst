import React from 'react';
import styles from './StarDivider.module.css';

export default function StarDivider({ color = 'white' }) {
    const dividerStyle = color === 'dark' ? styles.darkDivider : styles.whiteDivider;

    return (
        <div className={`d-flex align-items-center justify-content-center mb-3 ${dividerStyle}`}>
            <div className={styles.line}></div>
            <i className={`fa-solid fa-star mx-3 ${styles.icon}`}></i>
            <div className={styles.line}></div>
        </div>
    );
}