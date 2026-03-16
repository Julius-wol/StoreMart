import React from 'react';
import banner from '../assets/bia1.jpg';

const HomeComponent = () => {
    return (
        <div className="home-container">
            <img
                src={banner}
                alt="Banner"
                className="img-fluid banner-image"
            />
        </div>
    );
};

export default HomeComponent;
