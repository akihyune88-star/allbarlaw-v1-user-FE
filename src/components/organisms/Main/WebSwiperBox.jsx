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
import { ShadowBorder, SwiperBlogItem } from '../../atoms'
import styled from 'styled-components'
import { VideoCard } from '../../molecules'
import { useEffect, useState } from 'react'
import { useMediaQuery } from '../../../hooks'
import { setBlogLikeHandler, setVideoLikeHandler } from '../../../Helpers'
import { VALTIO } from '../../../constants/valtio'

const WebSwiperBox = ({ list, isVideo }) => {
  const [width, setWidth] = useState(window.innerWidth)
  const { isTablet } = useMediaQuery()

  const extendedList = [...list, ...list]

  const setWidthHandler = () => {
    setWidth(window.innerWidth)
  }

  useEffect(() => {
    window.addEventListener('resize', setWidthHandler)

    return () => {
      window.removeEventListener('resize', setWidthHandler)
    }
  }, [])

  return (
    <ContainerDiv $innerWidth={width}>
      {!isTablet && (
        <>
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
        </>
      )}
      <Swiper
        modules={[Navigation]}
        spaceBetween={20}
        slidesPerView={3}
        slidesPerGroup={1}
        initialSlide={Math.round(list.length / 2)}
        loop={true}
        loopAdditionalSlides={3}
        pagination={{ clickable: true }}
        navigation={{
          nextEl: isVideo ? '.image-swiper-button-next-video' : '.image-swiper-button-next',
          prevEl: isVideo ? '.image-swiper-button-prev-video' : '.image-swiper-button-prev',
        }}
        style={{ height: '100%', padding: `5px ${(width - 1000) / 2}px` }}
        onInit={swiper => {
          swiper.slides.forEach((slide, index) => {
            const isVisible = index >= swiper.activeIndex && index < swiper.activeIndex + 3
            slide.style.opacity = isVisible ? '1' : '0.5'
            slide.style.pointerEvents = isVisible ? 'auto' : 'none'
          })
        }}
        onSlideChange={swiper => {
          swiper.slides.forEach((slide, index) => {
            const isVisible = index >= swiper.activeIndex && index < swiper.activeIndex + 3
            slide.style.opacity = isVisible ? '1' : '0.5'
            slide.style.pointerEvents = isVisible ? 'auto' : 'none'
          })
        }}
      >
        {extendedList.map((item, idx) => (
          <SwiperSlide key={idx}>
            {isVideo ? (
              <ShadowBorder style={{ width: 320 }}>
                <VideoCard
                  categoryName={item.categoryName}
                  subcategoryName={item.subcategoryName}
                  thumbnail={item.thumbnail}
                  isLiked={item.isLiked}
                  likesCount={item.likesCount}
                  title={item.title}
                  id={item.id}
                  isPadding
                  clickLikeFn={() => setVideoLikeHandler(item.id, VALTIO.RECOMMAND_CASE)}
                />
              </ShadowBorder>
            ) : (
              <SwiperBlogItem
                id={item.id}
                categoryName={item.categoryName}
                thumbnail={item.thumbnail}
                isLiked={item.isLiked}
                likesCount={item.likesCount}
                title={item.title}
                aiContent={item.aiContent}
                originalContentLength={item.originalContentLength}
                clickLikeFn={() => setBlogLikeHandler(item.id, VALTIO.RECOMMAND_CASE)}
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
    position: absolute;
    top: 45%;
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
    left: 50%;
    transform: translateX(-580px);
  }

  .image-swiper-button-next,
  .image-swiper-button-next-video {
    right: 50%;
    transform: translateX(570px);
  }

  .swiper-button-disabled,
  .swiper-button-video-disabled {
    opacity: 0.5;
    pointer-events: none;
  }
`
