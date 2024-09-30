//* react core
import { useEffect, useState } from 'react'

//* external
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import { Navigation, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import 'swiper/css/scrollbar'
import styled from 'styled-components'

//* internal
import { AISwiperBlogItem, AISwiperVideoItem, ShadowBorder, SwiperBlogItem } from '../../atoms'
import { VideoCard } from '../../molecules'
import { setBlogLikeHandler, setVideoLikeHandler } from '../../../Helpers'
import { VALTIO } from '../../../constants/valtio'
import { MAZE_COLOR } from '../../../constants'

//* type : main(메인페이지), ai(추천리스트)
const MobileSwiperBox = ({ list, isVideo, type = 'main' }) => {
  const [width, setWidth] = useState(window.innerWidth)

  const setWidthHandler = () => {
    setWidth(window.innerWidth)
  }

  useEffect(() => {
    window.addEventListener('resize', setWidthHandler)

    return () => {
      window.removeEventListener('resize', setWidthHandler)
    }
  }, [])

  const renderSwiperItem = item => {
    const isMainType = type === 'main'

    if (isVideo) {
      return isMainType ? (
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
        <AISwiperVideoItem
          title={item.title}
          thumbnail={item.thumbnail}
          id={item.id}
          channelName={item.channelName}
          channelThumbnail={item.channelThumbnail}
          lawyerName={item.lawyerName}
          subscriberCount={item.subscriberCount}
        />
      )
    } else {
      return isMainType ? (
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
      ) : (
        <AISwiperBlogItem
          id={item.id}
          thumbnail={item.thumbnail}
          title={item.title}
          aiContent={item.aiContent}
          originalContentLength={item.originalContentLength}
        />
      )
    }
  }

  return (
    <ContainerDiv>
      <Swiper
        modules={type === 'ai' ? [Navigation, Pagination] : [Navigation]}
        spaceBetween={type === 'ai' ? 10 : 20}
        slidesPerView={1}
        centeredSlides={true}
        loop={true}
        pagination={{ clickable: true }}
        style={{ height: '100%', padding: type === 'ai' ? `0 ${(width - 272) / 2}px` : `0 ${(width - 250) / 2}px` }}
        initialSlide={0}
        // loopAdditionalSlides={4}
        onInit={swiper => {
          swiper.slides.forEach((slide, index) => {
            const isVisible = index === 1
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
          <SwiperSlide key={idx}>{renderSwiperItem(item)}</SwiperSlide>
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

  .swiper-pagination-bullet {
    background-color: transparent;
    border: 1px solid #ffffffcc;
    width: 6px;
    height: 6px;
    margin: 0 6px;
  }

  .swiper-pagination-bullet-active {
    background-color: ${MAZE_COLOR.WHITE};
  }

  .swiper-pagination {
    position: relative;
    margin-top: 25px;
    display: flex;
    justify-content: center;
    width: 100%;
    z-index: 10;
  }
`
