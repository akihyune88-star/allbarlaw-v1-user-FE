//* react core
import { Fragment } from 'react'

//* external
import styled, { css } from 'styled-components'
import { useSnapshot } from 'valtio'

//* internal
import { BlogCard, VideoCard } from '../molecules'
import { VALTIO } from '../../constants/valtio'
import { MAZE_COLOR, MEDIA_QUERY } from '../../constants'
import { setBlogLikeHandler, setVideoLikeHandler } from '../../Helpers'

const CardList = ({ list, type, style, mustHighlight, valtio }) => {
  const { searchValue } = useSnapshot(VALTIO.SEARCH_VALUE)
  return (
    <ContainerDiv style={{ ...style }} $isBlog={type === 'blog'}>
      {list.map(item => {
        return type === 'blog' ? (
          <Fragment key={item.id}>
            <BlogCard
              categoryName={item.categoryName}
              subcategoryName={item.subcategoryName}
              thumbnail={item.thumbnail}
              isLiked={item.isLiked}
              likesCount={item.likesCount}
              title={item.title}
              aiContent={item.aiContent}
              id={item.id}
              mustHighlight={mustHighlight}
              searchValue={searchValue}
              originalContentLength={item.originalContentLength}
              lawfirmName={item.lawfirmName}
              lawyerName={item.lawyerName}
              clickLikeFn={() => setBlogLikeHandler(item.id, valtio)}
            />
            <SeparatorDiv />
          </Fragment>
        ) : (
          <VideoCard
            key={item.id}
            categoryName={item.categoryName}
            subcategoryName={item.subcategoryName}
            thumbnail={item.thumbnail}
            isLiked={item.isLiked}
            likesCount={item.likesCount}
            title={item.title}
            id={item.id}
            mustHighlight={mustHighlight}
            searchValue={searchValue}
            clickLikeFn={() => setVideoLikeHandler(item.id, valtio)}
          />
        )
      })}
    </ContainerDiv>
  )
}

export default CardList

const ContainerDiv = styled.div`
  width: 100%;

  ${({ $isBlog }) =>
    !$isBlog &&
    css`
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 20px;
      padding-top: 20px;

      ${MEDIA_QUERY.mobile} {
        display: flex;
        flex-direction: column;
      }
    `}

  ${MEDIA_QUERY.mobile} {
    padding-left: 24px;
    padding-right: 24px;
  }
`

const SeparatorDiv = styled.div`
  margin: 0 24px;
  height: 1px;
  background-color: ${MAZE_COLOR.GREY50};
`
