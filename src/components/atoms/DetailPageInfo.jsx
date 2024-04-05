//* external
import { useSnapshot } from 'valtio'
import { styled } from 'styled-components'

//* internal
import { MAZE_COLOR, MAZE_FONT, MEDIA_QUERY } from '../../constants'
import { VALTIO } from '../../constants/valtio'
import { ChevronRightIcon } from '../../assets/icons'
import { useMediaQuery } from '../../hooks'
import DetailLikeBox from './DetailLikeBox'
import Sympathy from './Sympathy'

const DetailPageInfo = () => {
  const { categoryName, subcategoryName, title, publishedAt, thumbnail, likesCount } = useSnapshot(VALTIO.DETAIL_CASE)
  const { isMobile } = useMediaQuery()

  const date = () => {
    const date = new Date(publishedAt)
    const year = date.getFullYear()
    const month = date.getMonth() + 1
    const day = date.getDate()
    return `${year}.${month.toString().padStart(2, 0)}.${day.toString().padStart(2, 0)}`
  }
  return (
    <ContainerDiv $imageUrl={thumbnail}>
      <TextWrapDiv>
        <CategoryTextDiv>
          {categoryName}
          <ChevronRightIcon style={{ width: 25, height: isMobile ? 7 : 10 }} />
          {subcategoryName}
        </CategoryTextDiv>
        <Sympathy style={{ color: MAZE_COLOR.WHITE }} likesCount={likesCount} />
        <TitleTextP>{title}</TitleTextP>
      </TextWrapDiv>
    </ContainerDiv>
  )
}

const ContainerDiv = styled.div`
  background-image: linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${({ $imageUrl }) => $imageUrl});
  background-size: cover;
  background-position: center;
  color: ${MAZE_COLOR.WHITE};
  padding: 40px 0;

  ${MEDIA_QUERY.mobile} {
    padding: 24px 0;
  }
`

const TextWrapDiv = styled.div`
  max-width: 700px;
  margin: 0 auto;
  ${MEDIA_QUERY.mobile} {
    padding: 0 24px;
  }
`

const CategoryTextDiv = styled.div`
  ${MAZE_FONT.BODY_SM_16B}
  color: ${MAZE_COLOR.WHITE};
  padding-bottom: 24px;

  ${MEDIA_QUERY.mobile} {
    ${MAZE_FONT.CAPTION_SM_12M}
    color: ${MAZE_COLOR.WHITE};
    padding-bottom: 20px;
  }
`

const TitleTextP = styled.p`
  ${MAZE_FONT.TITLE_LG_36B}
  color: ${MAZE_COLOR.WHITE};
  white-space: break-spaces;
  padding-top: 24px;

  ${MEDIA_QUERY.mobile} {
    font-size: 24px;
    padding-top: 20px;
  }
`

const DateTextP = styled.p`
  ${MAZE_FONT.CAPTION_LG_14M}
  color: ${MAZE_COLOR.WHITE};
  padding-top: 24px;

  ${MEDIA_QUERY.mobile} {
    font-size: 12px;
    padding-top: 20px;
  }
`

export default DetailPageInfo
