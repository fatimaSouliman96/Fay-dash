import CardBook from '../cardBook/CardBook'
import '../style/sliderProduct.css'
import { Swiper, SwiperSlide } from 'swiper/react';
import { useState } from 'react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import 'swiper/css/grid';
import PobUpAbout from '../pobUpAbout/PobUpAbout';

// import required modules
import { Pagination, Navigation, Grid } from 'swiper/modules';

export default function Slider({ cardsData, showPdf, onClickTrash, reloadData }) {


  

  return (
    <div className="slider-pro">
      <Swiper
        slidesPerView={2}
        grid={{
          rows: 2,
        }}
        spaceBetween={8}
        pagination={{
          type: 'fraction',
        }}
        navigation={true}
        modules={[Pagination, Grid, Navigation]}
        className="mySwiper"
      >
        {
          cardsData.map((card, index) => [
            <SwiperSlide id={index} >
              <CardBook reloadData={reloadData} data={card} surePopUp={onClickTrash} showPdf={showPdf}  />
            </SwiperSlide>

          ])
        }


      </Swiper>

    </div>
  );
}


