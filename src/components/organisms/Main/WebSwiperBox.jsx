//* react core

//* external
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import { Navigation } from 'swiper/modules'
import './webSwiper.css'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import 'swiper/css/scrollbar'

//* internal
import { NextIcon, PreviousIcon } from '../../../assets/icons'
import { SwiperBlogItem } from '../../atoms'

const WebSwiperBox = ({ list }) => {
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
        navigation={{
          nextEl: '.image-swiper-button-next',
          prevEl: '.image-swiper-button-prev',
        }}
        style={{ height: '100%', padding: '0px 120px' }}
        initialSlide={1}
        onInit={swiper => {
          swiper.slides.forEach((slide, index) => {
            const isVisible = index < 3
            slide.style.opacity = isVisible ? '1' : '0.5'
            slide.style.pointerEvents = isVisible ? 'auto' : 'none'
          })
        }}
        onSlideChange={swiper => {
          swiper.slides.forEach((slide, index) => {
            const visibleIndex = swiper.activeIndex + 1
            const isVisible = Math.abs(visibleIndex - index) <= 1
            slide.style.opacity = isVisible ? '1' : '0.5'
            slide.style.pointerEvents = isVisible ? 'auto' : 'none'
          })
        }}
      >
        {list.map((item, idx) => (
          <SwiperSlide key={idx}>
            <SwiperBlogItem item={item} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  )
}

export default WebSwiperBox
