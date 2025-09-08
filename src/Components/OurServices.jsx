import React, { Component } from "react";
import "../styles/ourServices.css";

import grill from "../images/grill.svg";
import tree from "../images/tree.svg";
import washing from "../images/washing.svg";
import window from "../images/window.svg";
import gutter from "../images/gutter.svg";
import painting from "../images/painting.svg";

import powerWashing from "../videos/power-washing.mp4";
import windowCleaning from "../videos/window-cleaning.mp4";
import guttersCleaning from "../videos/gutter-cleaning.mp4";
import patioCleaning from "../videos/patio-cleaning.mp4";
import paintingVideo from "../videos/painting.mp4";
import christmas from "../videos/christmas.mp4";

import image1 from "../images/photo1.svg";
import image2 from "../images/photo2.svg";
import image3 from "../images/photo3.svg";
import image4 from "../images/photo4.svg";
import image5 from "../images/photo5.svg";
import image6 from "../images/photo6.svg";
import image7 from "../images/cleaning.jpg";
import image8 from "../images/christmasPhoto.jpg";
import image9 from "../images/powerWash.jpg";
import image10 from "../images/gutterPhoto.jpg";
import image11 from "../images/windowPhoto.jpg";
import image12 from "../images/repair.jpg";

import icon3 from "../images/icon3.svg";
import mark from "../images/mark.svg";

class OurServices extends Component {
  constructor(props) {
    super(props);
    this.state = { hoverIndex: null, galleryStartIndex: 0 };
  }

  handleMouseEnter = (index) => this.setState({ hoverIndex: index });
  handleMouseLeave = () => this.setState({ hoverIndex: null });

  handlePrevGallery = () => {
    const { galleryStartIndex } = this.state;
    const total = 12;
    const visibleCount = 6;
    this.setState({
      galleryStartIndex:
        galleryStartIndex - visibleCount < 0
          ? total - visibleCount
          : galleryStartIndex - visibleCount,
    });
  };

  handleNextGallery = () => {
    const { galleryStartIndex } = this.state;
    const total = 12;
    const visibleCount = 6;
    this.setState({
      galleryStartIndex:
        galleryStartIndex + visibleCount >= total
          ? 0
          : galleryStartIndex + visibleCount,
    });
  };

  render() {
    const { servicesRef, galleryRef, keyServicesRef } = this.props;

    const services = [
      {
        name: "Window Cleaning",
        icon: window,
        hover: windowCleaning,
        isVideo: true,
      },
      {
        name: "Gutter Cleaning",
        icon: gutter,
        hover: guttersCleaning,
        isVideo: true,
      },
      {
        name: "Power Washing",
        icon: washing,
        hover: powerWashing,
        isVideo: true,
      },
      {
        name: "Patio, BBQ & Umbrella Cleaning",
        icon: grill,
        hover: patioCleaning,
        isVideo: true,
      },
      {
        name: "Painting: Interlock & Wood Fence",
        icon: painting,
        hover: paintingVideo,
        isVideo: true,
      },
      {
        name: "Christmas Lights Installation",
        icon: tree,
        hover: christmas,
        isVideo: true,
      },
    ];

    const galleryImages = [
      image1,
      image2,
      image3,
      image4,
      image5,
      image6,
      image7,
      image8,
      image9,
      image10,
      image11,
      image12,
    ];

    const visibleGallery = galleryImages.slice(
      this.state.galleryStartIndex,
      this.state.galleryStartIndex + 6
    );

    return (
      <div>
        {/* Our Services */}
        <div ref={servicesRef} className="services-title">
          Our Services
        </div>
        <div className="services-container">
          {services.map((service, index) => (
            <div
              className="service-item"
              key={index}
              onMouseEnter={() => this.handleMouseEnter(index)}
              onMouseLeave={this.handleMouseLeave}
            >
              {this.state.hoverIndex === index && service.isVideo ? (
                <video
                  src={service.hover}
                  autoPlay
                  loop
                  muted
                  className="hover-video"
                />
              ) : this.state.hoverIndex === index ? (
                <img
                  src={service.hover}
                  alt={service.name}
                  className="hover-image"
                />
              ) : (
                <>
                  <img src={service.icon} alt={service.name} />
                  <div>{service.name}</div>
                </>
              )}
            </div>
          ))}
        </div>

        <div ref={galleryRef} className="gallery-section">
          {/* Заголовок */}
          <div className="gallery-title">Our Gallery</div>

          {/* Контейнер с кнопками и картинками */}
          <div className="gallery-wrapper">
            <button className="gallery-prev" onClick={this.handlePrevGallery}>
              <svg viewBox="0 0 24 24">
                <path d="M15.41 7.41 14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
              </svg>
            </button>
            <button className="gallery-next" onClick={this.handleNextGallery}>
              <svg viewBox="0 0 24 24">
                <path d="M8.59 16.59 13.17 12 8.59 7.41 10 6l6 6-6 6z" />
              </svg>
            </button>

            <div className="gallery-container">
              {visibleGallery.map((img, index) => (
                <div className="gallery-item" key={index}>
                  <img src={img} alt={`Gallery ${index}`} />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Our Key Services */}
        <div className="key-services-container">
          <div ref={keyServicesRef} className="key-services-title">
            <span>Our Key Services</span>
            <img src={icon3} alt="icon" className="key-services-icon" />
          </div>

          <div className="key-services-wrapper">
            <div className="key-services-list">
              <div className="key-service-item">
                <span>
                  1. Exterior window cleaning (including commercial properties
                  and ground floors of private homes)
                </span>
                <img src={mark} alt="mark" className="check-icon" />
              </div>
              <div className="key-service-item">
                <span>2. Gutter cleaning</span>
                <img src={mark} alt="mark" className="check-icon" />
              </div>
              <div className="key-service-item">
                <span>
                  3. Pressure washing (facades, patios, walkways, fences, etc.)
                </span>
                <img src={mark} alt="mark" className="check-icon" />
              </div>
              <div className="key-service-item">
                <span>
                  4. Painting of interlock, wooden fences, railings, garage
                  doors
                </span>
                <img src={mark} alt="mark" className="check-icon" />
              </div>
              <div className="key-service-item">
                <span>5. BBQ and patio area preparation and maintenance</span>
                <img src={mark} alt="mark" className="check-icon" />
              </div>
              <div className="key-service-item">
                <span>6. Christmas light installation and removal</span>
                <img src={mark} alt="mark" className="check-icon" />
              </div>
              <div className="key-service-item">
                <span>
                  7. Interior window cleaning for homes and offices, including
                  hard-to-reach areas
                </span>
                <img src={mark} alt="mark" className="check-icon" />
              </div>
              <div className="key-service-item">
                <span>
                  8. Deck and patio sealing to protect wood surfaces from
                  weather damage
                </span>
                <img src={mark} alt="mark" className="check-icon" />
              </div>
              <div className="key-service-item">
                <span>
                  9. Fence and railing restoration, including sanding, painting,
                  and protective coating
                </span>
                <img src={mark} alt="mark" className="check-icon" />
              </div>
              <div className="key-service-item">
                <span>
                  10. Seasonal exterior maintenance, such as gutter guard
                  installation and snow removal preparation
                </span>
                <img src={mark} alt="mark" className="check-icon" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default OurServices;
