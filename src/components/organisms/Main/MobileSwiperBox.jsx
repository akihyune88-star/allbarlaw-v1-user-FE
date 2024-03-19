//* react core

//* external
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import { Navigation } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import 'swiper/css/scrollbar'
import styled from 'styled-components'

//* internal
import { SwiperBlogItem } from '../../atoms'
import { VideoCard } from '../../molecules'
import { useMediaQuery } from '../../../hooks'

const MobileSwiperBox = ({ list, isVideo }) => {
  const { isMobileFold } = useMediaQuery()

  return (
    <ContainerDiv>
      <Swiper
        modules={[Navigation]}
        spaceBetween={20}
        slidesPerView={1}
        centeredSlides={true}
        loop={false}
        pagination={{ clickable: true }}
        style={{ height: '100%', padding: isMobileFold ? '0px 40px' : '0px 80px' }}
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
            {isVideo ? (
              <VideoCard
                key={item.id}
                categoryName={item.categoryName}
                subcategoryName={item.subcategoryName}
                thumbnail={item.thumbnail}
                isLiked={item.isLiked}
                likesCount={item.likesCount}
                title={item.title}
                id={item.id}
              />
            ) : (
              <SwiperBlogItem
                id={item.id}
                categoryName={item.categoryName}
                thumbnail={item.thumbnail}
                isLike={item.isLiked}
                likesCount={item.likesCount}
                title={item.title}
                aiContent={item.aiContent}
              />
            )}
          </SwiperSlide>
        ))}
      </Swiper>
    </ContainerDiv>
  )
}

export default MobileSwiperBox

const ContainerDiv = styled.div`
  margin-top: '32px';
  position: relative;
  .swiper {
    width: 100%;
    height: 100%;
  }

  .swiper-slide {
    display: flex;
    justify-content: center;
    align-items: center;
    align-self: center;
    width: 80%;
  }

  .swiper-button-prev:after,
  .swiper-button-next:after {
    display: none;
  }
`
