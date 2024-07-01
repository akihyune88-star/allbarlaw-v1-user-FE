//* react core
import { useEffect, useState } from 'react'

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
import { ShadowBorder, SwiperBlogItem } from '../../atoms'
import { VideoCard } from '../../molecules'
import { setBlogLikeHandler, setVideoLikeHandler } from '../../../Helpers'
import { VALTIO } from '../../../constants/valtio'

const MobileSwiperBox = ({ list, isVideo }) => {
  const [width, setWidth] = useState(window.innerWidth)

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
    <ContainerDiv>
      <Swiper
        modules={[Navigation]}
        spaceBetween={20}
        slidesPerView={1}
        loop={true}
        loopAdditionalSlides={1}
        pagination={{ clickable: true }}
        style={{ height: '100%', padding: `0 ${(width - 250) / 2}px` }}
        initialSlide={Math.round(list.length / 2) - 1}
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
        {extendedList.map((item, idx) => (
          <SwiperSlide key={idx}>
            {isVideo ? (
              // <ShadowBorder style={{ padding: '24px' }}>
              <VideoCard
                categoryName={item.categoryName}
                subcategoryName={item.subcategoryName}
                thumbnail={item.thumbnail}
                likesCount={item.likesCount}
                isLiked={item.isLiked}
                title={item.title}
                id={item.id}
                isPadding
                clickLikeFn={() => setVideoLikeHandler(item.id, VALTIO.RECOMMAND_CASE)}
              />
            ) : (
              // </ShadowBorder>
              <SwiperBlogItem
                id={item.id}
                categoryName={item.categoryName}
                thumbnail={item.thumbnail}
                likesCount={item.likesCount}
                isLiked={item.isLiked}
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
    width: auto;
  }

  .swiper-button-prev:after,
  .swiper-button-next:after {
    display: none;
  }
`
