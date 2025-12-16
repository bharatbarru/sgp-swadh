import React from 'react';
import '../styles/banner.css';
import bannerImg from '../images/banner.jpg';

export default function Banner(){
  return (
    <div className="inner-banner">
      {/* decorative banner image placed below the banner text/actions */}
      <div className="banner-image-wrap">
        <img className="banner-visual" src={bannerImg} alt="Swadh Farms fields" />
      </div>
    </div>
  )
}

