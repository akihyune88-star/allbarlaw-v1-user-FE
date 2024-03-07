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
import { SwiperBlogItem } from '../../atoms'

const MobileSwiperBox = ({ list }) => {
  return (
    <div style={{ marginTop: '32px', position: 'relative' }}>
      <Swiper
        modules={[Navigation]}
        spaceBetween={20}
        slidesPerView={1}
        centeredSlides={true}
        loop={false}
        pagination={{ clickable: true }}
        style={{ height: '100%', padding: '0px 120px' }}
        initialSlide={0}
        onInit={swiper => {
          swiper.slides.forEach((slide, index) => {
            const isVisible = index === 0
            slide.style.opacity = isVisible ? '1' : '0.5'
            slide.style.pointerEvents = isVisible ? 'auto' : 'none'
          })
        }}
        onSlideChange={swiper => {
          const visibleIndex = swiper.activeIndex
          swiper.slides.forEach((slide, index) => {
            const isVisible = index === visibleIndex
            slide.style.opacity = isVisible ? '1' : '0.5'
            slide.style.pointerEvents = isVisible ? 'auto' : 'none'
          })
        }}
      >
        {list.map((item, idx) => (
          <SwiperSlide key={idx}>
            <SwiperBlogItem item={item} isMobile />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  )
}

export default MobileSwiperBox
