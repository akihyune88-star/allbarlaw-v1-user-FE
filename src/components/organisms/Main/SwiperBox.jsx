//* react core

//* external
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import { Navigation } from 'swiper/modules'

import './swiper.css'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import 'swiper/css/scrollbar'

//* internal
import { NextIcon, PreviousIcon } from '../../../assets/icons'

const SwiperBox = () => {
  return (
    <div style={{ marginTop: '40px', position: 'relative' }}>
      <div className='swiper-button image-swiper-button-next'>
        <NextIcon />
      </div>
      <div className='swiper-button image-swiper-button-prev'>
        <PreviousIcon />
      </div>
      <Swiper
        modules={[Navigation]}
        spaceBetween={20}
        slidesPerView={3}
        slidesPerGroup={3}
        pagination={{ clickable: true }}
        loopAddBlankSlides={true}
        navigation={{
          nextEl: '.image-swiper-button-next',
          prevEl: '.image-swiper-button-prev',
        }}
        style={{ height: '100%', padding: '0px 120px' }}
        initialSlide={1}
      >
        <SwiperSlide>Slide 1</SwiperSlide>
        <SwiperSlide>Slide 2</SwiperSlide>
        <SwiperSlide>Slide 3</SwiperSlide>
        <SwiperSlide>Slide 4</SwiperSlide>
        <SwiperSlide>Slide 5</SwiperSlide>
        <SwiperSlide>Slide 6</SwiperSlide>
        <SwiperSlide>Slide 7</SwiperSlide>
        <SwiperSlide>Slide 8</SwiperSlide>
        <SwiperSlide>Slide 9</SwiperSlide>
      </Swiper>
    </div>
  )
}

export default SwiperBox
