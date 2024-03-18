//* react core

//* external
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import { Navigation } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import 'swiper/css/scrollbar'

//* internal
import { NextIcon, PreviousIcon } from '../../../assets/icons'
import { SwiperBlogItem } from '../../atoms'
import styled from 'styled-components'
import { VideoCard } from '../../molecules'

const WebSwiperBox = ({ list, isVideo }) => {
  return (
    <ContainerDiv>
      <div
        className={
          isVideo ? 'swiper-button-video image-swiper-button-next-video' : 'swiper-button image-swiper-button-next'
        }
      >
        <NextIcon />
      </div>
      <div
        className={
          isVideo ? 'swiper-button-video image-swiper-button-prev-video' : 'swiper-button image-swiper-button-prev'
        }
      >
        <PreviousIcon />
      </div>
      <Swiper
        modules={[Navigation]}
        spaceBetween={20}
        slidesPerView={3}
        slidesPerGroup={3}
        pagination={{ clickable: true }}
        navigation={{
          nextEl: isVideo ? '.image-swiper-button-next-video' : '.image-swiper-button-next',
          prevEl: isVideo ? '.image-swiper-button-prev-video' : '.image-swiper-button-prev',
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

export default WebSwiperBox

const ContainerDiv = styled.div`
  margin-top: '40px';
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
    width: auto;
  }

  .swiper-button-prev:after,
  .swiper-button-next:after {
    display: none;
  }

  .swiper-button,
  .swiper-button-video {
    display: flex;
    position: absolute;
    top: calc(45%);
    z-index: 10;
    cursor: pointer;
  }

  .swiper-button,
  .swiper-button-video svg {
    width: 40px;
    height: 40px;
  }

  .image-swiper-button-prev,
  .image-swiper-button-prev-video {
    left: 50px;
  }

  .image-swiper-button-next,
  .image-swiper-button-next-video {
    right: 50px;
  }

  .swiper-button-disabled,
  .swiper-button-video-disabled {
    opacity: 0.5;
    pointer-events: none;
  }
`
