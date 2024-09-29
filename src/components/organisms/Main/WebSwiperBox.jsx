//* react core

//* external
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import { Navigation, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import 'swiper/css/scrollbar'

//* internal
import { NextIcon, PreviousIcon } from '../../../assets/icons'
import { AISwiperBlogItem, AISwiperVideoItem, ShadowBorder, SwiperBlogItem } from '../../atoms'
import styled from 'styled-components'
import { VideoCard } from '../../molecules'
import { useEffect, useState } from 'react'
import { useMediaQuery } from '../../../hooks'
import { setBlogLikeHandler, setVideoLikeHandler } from '../../../Helpers'
import { VALTIO } from '../../../constants/valtio'
import { MAZE_COLOR } from '../../../constants'

//* type : main(메인페이지), ai(추천리스트)
const WebSwiperBox = ({ list, isVideo, type = 'main' }) => {
  const [width, setWidth] = useState(window.innerWidth)
  const { isTablet } = useMediaQuery()

  // list 배열이 원본이고, 이를 바탕으로 길이가 10개가 되는 extendedList 생성, 한 번에 총 10개의 아이템이 보여지도록 함
  const extendedList = isVideo
    ? Array.from({ length: 10 }, (_, i) => list[i % list.length])
    : type === 'main'
    ? [...list, ...list]
    : list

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
    <ContainerDiv $innerWidth={width} $type={type}>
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
        modules={type === 'ai' ? [Navigation, Pagination] : [Navigation]}
        spaceBetween={20}
        slidesPerView={type === 'ai' ? 2 : 3}
        loop={true}
        slidesPerGroup={1}
        initialSlide={Math.round(list.length / 2) - 1}
        loopAdditionalSlides={type === 'ai' ? 2 : 3}
        pagination={{
          clickable: true,
        }}
        navigation={{
          nextEl: isVideo ? '.image-swiper-button-next-video' : '.image-swiper-button-next',
          prevEl: isVideo ? '.image-swiper-button-prev-video' : '.image-swiper-button-prev',
        }}
        style={{
          height: '100%',
          padding: `5px ${(width - 1000) / 2}px`,
        }}
        onInit={swiper => {
          const plus = type === 'ai' ? 2 : 3
          swiper.slides.forEach((slide, index) => {
            const isVisible = index >= swiper.activeIndex && index < swiper.activeIndex + plus
            slide.style.opacity = isVisible ? '1' : '0.5'
            slide.style.pointerEvents = isVisible ? 'auto' : 'none'
          })
        }}
        onSlideChange={swiper => {
          const plus = type === 'ai' ? 2 : 3
          swiper.slides.forEach((slide, index) => {
            const isVisible = index >= swiper.activeIndex && index < swiper.activeIndex + plus
            slide.style.opacity = isVisible ? '1' : '0.5'
            slide.style.pointerEvents = isVisible ? 'auto' : 'none'
          })
        }}
      >
        {extendedList.map((item, idx) => (
          <SwiperSlide key={idx}>{renderSwiperItem(item)}</SwiperSlide>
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
    z-index: 0;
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
    top: ${({ $type }) => ($type === 'ai' ? '30%' : '45%')};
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

  .swiper-pagination-bullet {
    background-color: transparent;
    border: 2.5px solid #ffffffcc;
    width: 10px;
    height: 10px;
    margin: 0 10px;
  }

  .swiper-pagination-bullet-active {
    background-color: ${MAZE_COLOR.WHITE};
  }

  .swiper-pagination {
    position: relative;
    margin-top: 35px;
    display: flex;
    justify-content: center;
    width: 100%;
    z-index: 10;
  }
`
