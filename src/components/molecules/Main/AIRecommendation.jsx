import React, { useEffect, useState } from 'react'
import { styled } from 'styled-components'
import { MAZE_COLOR, MAZE_FONT, MEDIA_QUERY, ROUTES } from '../../../constants'
import { ChevronExpand } from '../../../assets/icons'
import { useMediaQuery, useParamValtio } from '../../../hooks'
import { MobileSwiperBox, WebSwiperBox } from '../../organisms'
import { useSnapshot } from 'valtio'
import { VALTIO } from '../../../constants/valtio'
import { HashTag } from '../Case'
import { useLocation } from 'react-router-dom'

const AIRecommendation = ({ onOpenChange, isOpen }) => {
  const [width, setWidth] = useState(window.innerWidth)
  const { isMobile } = useMediaQuery()
  const { pathname } = useLocation()

  //* TODO: api 적용 시 수정 필, 영상/블로그 나눠서 가져오기
  const { legalCases, videoCases } = useSnapshot(VALTIO.RECOMMAND_CASE)
  const { tags } = useParamValtio()

  const isBlog = pathname === ROUTES.CASE_LIST || pathname === ROUTES.CASE_DETAIL
  const isList = pathname === ROUTES.CASE_LIST || pathname === ROUTES.CASE_VIDEO
  const iconSize = isMobile ? 20 : 30
  const hashTagStyle = !isMobile
    ? { position: 'absolute', top: '375px', left: `${(width - 1088) / 2}px`, zIndex: '30' }
    : { margin: `12px ${(width - 314) / 2}px 0px` }

  const toggleOpen = () => {
    onOpenChange(prev => !prev)
  }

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
    <>
      {isOpen && (
        <SlideUpContainerDiv $isOpen={isOpen}>
          {isList && (
            <>
              <ToggleDiv onClick={toggleOpen} $isOpen={isOpen}>
                <div>AI 추천 닫기</div>
                <ChevronExpand
                  width={iconSize}
                  height={iconSize}
                  style={{
                    transition: 'transform 0.3s ease',
                    transform: 'rotate(180deg)',
                  }}
                />
              </ToggleDiv>
              <SeparatorDiv />
            </>
          )}
          <TitleP>{`AI 추천${isBlog ? '글' : '영상'}`}</TitleP>
          <DescP>{`찾고있는 변호사의 ${isBlog ? '글' : '영상'}을 AI가 분석하여 추천하는 ${
            isBlog ? '글' : '영상'
          }입니다`}</DescP>
          {isMobile ? (
            <MobileSwiperBox type='ai' list={isBlog ? legalCases : videoCases} isVideo={!isBlog} />
          ) : (
            <WebSwiperBox type='ai' list={isBlog ? legalCases : videoCases} isVideo={!isBlog} />
          )}
          <HashTag tags={tags} style={hashTagStyle} />
        </SlideUpContainerDiv>
      )}
      {!isOpen && (
        <ToggleDiv onClick={toggleOpen} $isOpen={isOpen}>
          <div>{isMobile ? 'AI 추천 열기' : 'AI 추천으로 맞춤형 스토리를 살펴보세요!'}</div>
          <ChevronExpand
            width={iconSize}
            height={iconSize}
            style={{
              transition: 'transform 0.3s ease',
              transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
            }}
          />
        </ToggleDiv>
      )}
    </>
  )
}

const ToggleDiv = styled.div`
  ${MAZE_FONT.HEADING_SM_20M}
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  position: ${({ $isOpen }) => ($isOpen ? 'block' : 'absolute')};
  left: 0;
  bottom: 0;
  padding: 12px 0;
  color: ${MAZE_COLOR.WHITE};
  background: ${({ $isOpen }) => ($isOpen ? 'transparent' : 'linear-gradient(0deg, #86E983 -57.74%, #15BDC8 193.45%)')};
  cursor: pointer;
  border-top-right-radius: 32px;
  border-top-left-radius: 32px;
  gap: 10px;
  transition: bottom 0.5s ease;

  ${MEDIA_QUERY.mobile} {
    font-size: 12px;
    padding: 8px 0;
    border-top-right-radius: 18px;
    border-top-left-radius: 18px;
    gap: 5px;
  }
`

const SeparatorDiv = styled.div`
  margin: 0 45px 14px 44px;
  height: 1px;
  background: ${MAZE_COLOR.WHITE};

  ${MEDIA_QUERY.mobile} {
    margin: 0 20px 10px;
  }
`

const SlideUpContainerDiv = styled.div`
  position: absolute;
  bottom: ${({ $isOpen }) => ($isOpen ? '0' : '-100%')};
  left: 0;
  width: 100%;
  display: flex;
  flex-direction: column;
  background: linear-gradient(0deg, #86e983 -57.74%, #15bdc8 193.45%);
  transition: bottom 0.5s ease;
  padding-bottom: 105px;
  border-top-right-radius: 32px;
  border-top-left-radius: 32px;
  box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.2);

  ${MEDIA_QUERY.mobile} {
    padding-bottom: 20px;
    border-top-right-radius: 18px;
    border-top-left-radius: 18px;
  }
`

const TitleP = styled.p`
  font-family: 'Pretendard-Bold';
  font-size: 28px;
  text-align: center;
  color: ${MAZE_COLOR.WHITE};
  margin-bottom: 5px;
  line-height: 40px;

  ${MEDIA_QUERY.mobile} {
    ${MAZE_FONT.CAPTION_LG_14B}
    color: ${MAZE_COLOR.WHITE};
    margin-bottom: 2px;
  }
`

const DescP = styled.p`
  ${MAZE_FONT.HEADING_SM_20M}
  text-align: center;
  color: ${MAZE_COLOR.WHITE};
  margin-bottom: 25px;

  ${MEDIA_QUERY.mobile} {
    ${MAZE_FONT.CAPTION_SM_12M}
    color: ${MAZE_COLOR.WHITE};
    margin-bottom: 15px;
  }
`

export default AIRecommendation
