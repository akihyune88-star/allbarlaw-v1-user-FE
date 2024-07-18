//* react core
import { useEffect, useState } from 'react'

//* external
import { styled } from 'styled-components'
import { useLocation, useNavigate } from 'react-router-dom'
import _, { set } from 'lodash'

//* internal
import { MAZE_COLOR, MAZE_FONT, MEDIA_QUERY, ROUTES } from '../../../constants'
import { useMediaQuery } from '../../../hooks'
import { VALTIO } from '../../../constants/valtio'

const HashTag = ({ tags }) => {
  const navigate = useNavigate()
  const [isSlice, setIsSlice] = useState(null)
  const { pathname } = useLocation()
  const { isMobile } = useMediaQuery()

  const stringTagList = tags.map(tag => `#${tag}`).join('')
  const tagList = stringTagList.slice(0, 125).split('#')
  const newTagList = tagList.slice(1, tagList.length - 1)

  let scrolling

  const handleSlice = () => {
    setIsSlice(!isSlice)
  }

  const scrollHandler = () => {
    if (scrolling) {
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
    if (stringTagList.length > 150) {
      setIsSlice(true)
    }
  }, [stringTagList])

  const clickTag = tag => {
    VALTIO.SEARCH_VALUE.searchValue = tag
    navigate(ROUTES.SEARCH)
  }

  return (
    <div>
      {!_.isEmpty(tags) && (
        <TagWrapDiv>
          {(isSlice ? newTagList : tags).map((item, idx) => (
            <TagP key={idx} onClick={() => clickTag(item)}>
              #{item}
            </TagP>
          ))}
          {!isMobile &&
            !_.isNull(isSlice) &&
            (isSlice ? (
              <div>
                <span>...</span>
                <MoreButton onClick={handleSlice}>더보기</MoreButton>
              </div>
            ) : (
              <div style={{ marginLeft: 'auto' }}>
                <MoreButton onClick={handleSlice}>닫기</MoreButton>
              </div>
            ))}
        </TagWrapDiv>
      )}
    </div>
  )
}

const TagWrapDiv = styled.div`
  display: flex;
  flex-wrap: wrap;
  padding: 20px 24px;
  background: rgba(8, 172, 4, 0.05);
  gap: 12px;
  color: ${MAZE_COLOR.MAIN_GREEN};
  border-radius: 8px;
  transition: all 0.5s linear;

  div {
    display: flex;
    align-items: center;
    gap: 8px;
    cursor: pointer;
  }

  ${MEDIA_QUERY.mobile} {
    font-size: 12px;
    flex-wrap: nowrap;
    overflow-x: scroll;
    white-space: nowrap;
    border-radius: 0px;
    padding: 12px 24px;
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

const MoreButton = styled.button`
  ${MAZE_FONT.BODY_SM_16R};
  color: ${MAZE_COLOR.MAIN_GREEN};
  cursor: pointer;
  margin-left: auto;

  &:hover {
    transform: scale(1.1);
  }
`

export default HashTag
