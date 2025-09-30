import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation, Autoplay } from 'swiper/modules';
import './Swipeimg.css'; // import CSS
import { Link } from 'react-router-dom';

function Swipeimg() {
  const img = [
    "https://i.pinimg.com/1200x/dd/fe/f8/ddfef8991a22c8f00fbfefe8d203beff.jpg",
    "https://i.pinimg.com/1200x/65/59/bb/6559bb3e07f8b0072dbf3c7a98fed0e5.jpg",
    "https://i.pinimg.com/1200x/5a/e7/d7/5ae7d75e0483b4ad9b3b5cb96863d3d7.jpg",
  ];

  return (
    <div className="slider-container">
      <Swiper
        modules={[Autoplay, Navigation]}
        spaceBetween={100}
        slidesPerView={1}
        loop={true}
        autoplay={{ delay: 3000 }}
        // navigation={true}
        pagination={false}
      >
        {img.map((img, index) => (
          <SwiperSlide key={index}>
            <div className="slide">
              <img src={img} alt={`Slide ${index + 1}`} />
              <div className="overlay">
                <h1>Welcome to Our Store</h1>
                <p>Discover the latest sneakers collection</p>
               <Link to='/product'><button>Shop Now</button></Link> 
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

export default Swipeimg;




