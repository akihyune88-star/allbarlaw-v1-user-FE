import React, { useEffect, useState } from 'react'
import { styled } from 'styled-components'
import { MAZE_COLOR, MAZE_FONT, MEDIA_QUERY, ROUTES } from '../../../constants'
import { useMediaQuery, useParamValtio } from '../../../hooks'
import { MobileSwiperBox, WebSwiperBox } from '../../organisms'
import { useSnapshot } from 'valtio'
import { VALTIO } from '../../../constants/valtio'
import { HashTag } from '../Case'
import { useLocation } from 'react-router-dom'

//* type : content(상세 페이지), main(추천 리스트)
const AICaseTag = ({ type = 'main' }) => {
  const [width, setWidth] = useState(window.innerWidth)
  const { isMobile } = useMediaQuery()
  const { pathname } = useLocation()

  //* TODO: api 적용 시 수정 필, 영상/블로그 나눠서 가져오기
  const { legalCases, videoCases } = useSnapshot(VALTIO.RECOMMAND_CASE)
  const { tags } = useParamValtio()
  // const tags = ['AI', '추천', '변호사', '법률', '영상', '블로그']

  const isBlog = pathname === ROUTES.CASE_LIST || pathname === ROUTES.CASE_DETAIL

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
    <ContainerDiv $type={type}>
      <TitleP>{`AI 추천${isBlog ? '글' : '영상'}`}</TitleP>
      <DescP>{`찾고있는 변호사의 ${isBlog ? '글' : '영상'}을 AI가 분석하여 추천하는 ${
        isBlog ? '글' : '영상'
      }입니다`}</DescP>
      {isMobile ? (
        <MobileSwiperBox type='ai' list={isBlog ? legalCases : videoCases} isVideo={!isBlog} />
      ) : (
        <WebSwiperBox type='ai' list={isBlog ? legalCases : videoCases} isVideo={!isBlog} />
      )}
      <HashTagWrapDiv $width={width} $isBlog={isBlog} $type={type}>
        <HashTag tags={tags} type='ai' />
      </HashTagWrapDiv>
    </ContainerDiv>
  )
}

const ContainerDiv = styled.div`
  position: relative;
  width: 100%;
  display: flex;
  flex-direction: column;
  background: linear-gradient(0deg, #86e983 -57.74%, #15bdc8 193.45%);
  background: ${({ $type }) =>
    $type === 'main' ? 'transparent' : 'linear-gradient(0deg, #86E983 -57.74%, #15BDC8 193.45%)'};
  padding: ${({ $type }) => ($type === 'main' ? '14px 0px 10px' : '30px 0px 70px')};

  ${MEDIA_QUERY.mobile} {
    /* padding: ${({ $type }) => ($type === 'main' ? '10px 0px 20px' : '10px 0px 30px')}; */
    padding: 10px 0px 20px;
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

const HashTagWrapDiv = styled.div`
  position: absolute;
  top: ${({ $isBlog }) => ($isBlog ? '320px' : '370px')};
  left: ${({ $width }) => `${($width - 1088) / 2}px`};
  z-index: 30;

  ${MEDIA_QUERY.mobile} {
    position: static;
    top: unset;
    left: unset;
    z-index: 1;
    margin: ${({ $width }) => `12px ${($width - 314) / 2}px 0px`};
  }
`

export default AICaseTag
