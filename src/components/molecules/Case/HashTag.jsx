//* react core
import { useEffect, useState } from 'react'

//* external
import _ from 'lodash'
import { styled } from 'styled-components'
import { useLocation, useNavigate } from 'react-router-dom'

//* internal
import { MAZE_COLOR, MAZE_FONT, MEDIA_QUERY, ROUTES } from '../../../constants'
import { useMediaQuery } from '../../../hooks'
import { VALTIO } from '../../../constants/valtio'
import { ChevronLeftIcon } from '../../../assets/icons'

//* type : content(상세 페이지), ai(추천리스트)
const HashTag = ({ tags, style, type = 'ai' }) => {
  const navigate = useNavigate()
  const [isSlice, setIsSlice] = useState(null)
  const { pathname } = useLocation()
  const { isMobile } = useMediaQuery()

  const stringTagList = tags.map(tag => `#${tag}`).join('')
  const tagList = stringTagList
    .slice(0, 50)
    .split('#')
    .filter(tag => tag.length)
  const newTagList = tagList.slice(
    0,
    tags[tagList.length - 1] === tagList[tagList.length - 1] ? tagList.length : tagList.length - 1
  )

  let scrolling

  const handleSlice = () => {
    setIsSlice(!isSlice)
  }

  const scrollHandler = () => {
    if (!!scrolling) {
      setIsSlice(true)
    }

    //* 일정시간(250ms) 뒤에 스크롤 동작 멈춤을 감지
    clearTimeout(scrolling)

    scrolling = setTimeout(() => {
      scrolling = undefined
    }, 250)
  }

  useEffect(() => {
    document.addEventListener('scroll', scrollHandler)

    return () => {
      document.removeEventListener('scroll', scrollHandler)
    }
  }, [pathname])

  useEffect(() => {
    if (stringTagList.length > 55) {
      setIsSlice(true)
    }
  }, [stringTagList])

  const clickTag = tag => {
    VALTIO.SEARCH_VALUE.searchValue = tag
    navigate(ROUTES.SEARCH)
  }

  return (
    !_.isEmpty(tags) && (
      <ContainerDiv style={style} $type={type} $isSlice={isSlice}>
        <TitleAndTagWrapDiv>
          <TitleP>{type === 'ai' ? 'AI추천 태그' : '키워드'}</TitleP>
          <TagWrapDiv $type={type}>
            {(isSlice ? newTagList : tags).map((item, idx) => (
              <TagP key={idx} onClick={() => clickTag(item)}>
                #{item}
              </TagP>
            ))}
          </TagWrapDiv>
        </TitleAndTagWrapDiv>

        {!isMobile &&
          type === 'ai' &&
          tags.length !== newTagList.length &&
          (isSlice ? (
            <MoreWrapDiv $isSlice={isSlice} onClick={handleSlice}>
              <MoreButton>전체보기</MoreButton>
              <ChevronLeftIcon
                style={{
                  transform: 'rotate(-90deg)',
                  width: '20px',
                  height: '20px',
                  cursor: 'pointer',
                }}
              />
            </MoreWrapDiv>
          ) : (
            <MoreWrapDiv $isSlice={isSlice} onClick={handleSlice}>
              <MoreButton>닫기</MoreButton>
              <ChevronLeftIcon
                style={{
                  transform: 'rotate(90deg)',
                  width: '20px',
                  height: '20px',
                  cursor: 'pointer',
                }}
              />
            </MoreWrapDiv>
          ))}
      </ContainerDiv>
    )
  )
}

const ContainerDiv = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  width: ${({ $type }) => ($type === 'ai' ? '1088px' : '100%')};
  padding: 10px 25px 10px 30px;
  border-radius: 12px;
  background: ${({ $type }) => ($type === 'ai' ? MAZE_COLOR.WHITE : MAZE_COLOR.GREY50)};
  box-shadow: ${({ $isSlice, $type }) =>
    !$isSlice && $type === 'ai' && '0px 0px 4px rgba(0, 0, 0, 0.1), 0px 4px 6px rgba(0, 0, 0, 0.12)'};

  ${MEDIA_QUERY.mobile} {
    width: ${({ $type }) => ($type === 'ai' ? '312px' : '100%')};
    padding: 10px 15px;
  }
`

const TitleAndTagWrapDiv = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 30px;

  ${MEDIA_QUERY.mobile} {
    width: 100%;
    flex-direction: column;
    gap: 0px;
  }
`

const TitleP = styled.p`
  font-family: 'Pretendard';
  font-weight: 700;
  font-size: ${({ $type }) => ($type === 'ai' ? '18px' : '16px')};
  line-height: ${({ $type }) => ($type === 'ai' ? '25.2px' : '22.4px')};
  color: #464646;

  ${MEDIA_QUERY.mobile} {
    ${MAZE_FONT.CAPTION_LG_14B}
    margin-right: 0;
    margin-bottom: ${({ $type }) => ($type === 'ai' ? '2px' : '10px')};
  }
`

const TagWrapDiv = styled.div`
  width: ${({ $type }) => ($type === 'ai' ? '828px' : 'calc(100% - 65px)')};
  display: flex;
  flex-wrap: wrap;
  transition: all 0.5s linear;
  gap: 10px;

  ${MEDIA_QUERY.mobile} {
    width: 100%;
    font-size: 12px;
    flex-wrap: ${({ $type }) => ($type === 'ai' ? 'nowrap' : 'wrap')};
    overflow-x: ${({ $type }) => $type === 'ai' && 'scroll'};
    white-space: ${({ $type }) => $type === 'ai' && 'nowrap'};
    border-radius: 0px;
  }

  div {
    ${MAZE_FONT.CAPTION_LG_14R}
    color: ${MAZE_COLOR.MAIN_GREEN};

    ${MEDIA_QUERY.mobile} {
      font-size: 12px;
    }
  }
`

const TagP = styled.p`
  ${MAZE_FONT.BODY_SM_16R};
  color: ${MAZE_COLOR.MAIN_GREEN};
  cursor: pointer;

  &:hover {
    transform: scale(1.1);
    text-decoration: underline;
  }

  ${MEDIA_QUERY.mobile} {
    font-size: 14px;
  }
`

const MoreWrapDiv = styled.div`
  display: flex;
  align-items: center;
  /* margin-left: ${({ $isSlice }) => ($isSlice ? '0px' : '40px')}; */
  cursor: pointer;
`

const MoreButton = styled.button`
  ${MAZE_FONT.CAPTION_LG_14R};
  color: ${MAZE_COLOR.GREY300};
  cursor: pointer;

  &:hover {
    transform: scale(1.1);
  }
`

export default HashTag
