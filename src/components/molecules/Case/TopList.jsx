//* external
import { css, styled } from 'styled-components'
import { useLocation } from 'react-router-dom'

//* internal
import { useParamValtio } from '../../../hooks'
import { MAZE_FONT, MEDIA_QUERY, ROUTES } from '../../../constants'
import BlogCard from '../BlogCard'
import VideoCard from '../VideoCard'
import { setBlogLikeHandler, setVideoLikeHandler } from '../../../Helpers'

const Top3List = () => {
  const { pathname } = useLocation()
  const { pickCases } = useParamValtio()
  const isBlog = pathname === ROUTES.CASE_LIST

  return (
    <ContainerDiv>
      <InnerContainerDiv style={{ margin: 20 }} $isBlog={isBlog}>
        <TitleP>올바로 엄선 사례 TOP3</TitleP>
        {isBlog
          ? pickCases.map(item => (
              <BlogCard
                key={item.id}
                categoryName={item.categoryName}
                subcategoryName={item.subcategoryName}
                thumbnail={item.thumbnail}
                isLiked={item.isLiked}
                likesCount={item.likesCount}
                title={item.title}
                aiContent={item.aiContent}
                id={item.id}
                likeSubmitHandler={setBlogLikeHandler}
              />
            ))
          : pickCases.map(item => (
              <VideoCard
                key={item.id}
                categoryName={item.categoryName}
                subcategoryName={item.subcategoryName}
                thumbnail={item.thumbnail}
                isLiked={item.isLiked}
                likesCount={item.likesCount}
                title={item.title}
                id={item.id}
                likeSubmitHandler={setVideoLikeHandler}
              />
            ))}
      </InnerContainerDiv>
    </ContainerDiv>
  )
}

const ContainerDiv = styled.div`
  border: 1px solid transparent;
  background-image: linear-gradient(#fff, #fff), linear-gradient(315.1deg, #86e983 0.01%, #15bdc8 100%);
  border-radius: 16px;
  background-origin: border-box;
  background-clip: content-box, border-box;
`
const TitleP = styled.p`
  ${MAZE_FONT.CAPTION_LG_14B};
  grid-column: 1 / 4;

  ${MEDIA_QUERY.mobile} {
    ${MAZE_FONT.CAPTION_SM_12B};
  }
`

const InnerContainerDiv = styled.div`
  margin: 20px;
  ${({ $isBlog }) =>
    $isBlog
      ? css`
          display: flex;
          flex-direction: column;
        `
      : css`
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
        `}
  gap: 16px;

  ${MEDIA_QUERY.mobile} {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
`

export default Top3List
