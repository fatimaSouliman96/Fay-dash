import '../style/slider.css'
import { Swiper, SwiperSlide } from 'swiper/react';
import { useState } from 'react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import 'swiper/css/grid';

// import required modules
import { Pagination, Navigation, Grid } from 'swiper/modules';
import CardRating from '../cardRating/CardRating';

export default function SliderRating() {


  

  return (
    <div className="slider-rating">
      <Swiper
        slidesPerView={2}
        spaceBetween={8}
        pagination={{
          type: 'fraction',
        }}
        navigation={true}
        modules={[Pagination, Navigation]}
        className="mySwiper"
      >
        

            <SwiperSlide  >
              <CardRating />
            </SwiperSlide>
            <SwiperSlide  >
              <CardRating />
            </SwiperSlide>
            <SwiperSlide  >
              <CardRating />
            </SwiperSlide>
  


      </Swiper>

    </div>
  );
}
