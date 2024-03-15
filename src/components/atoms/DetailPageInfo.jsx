import { styled } from 'styled-components'
import { MAZE_COLOR, MAZE_FONT, MEDIA_QUERY } from '../../constants'
import { useSnapshot } from 'valtio'
import { VALTIO } from '../../constants/valtio'
import { ChevronRightIcon, HeartIconBig, WhiteHeartIcon } from '../../assets/icons'
import { useMediaQuery } from '../../hooks'

const DetailPageInfo = ({ imageUrl }) => {
  const { categoryName, subcategoryName, isLiked, likesCount, title, publishedAt } = useSnapshot(VALTIO.DETAIL_CASE)
  const { isMobile } = useMediaQuery()

  const date = () => {
    const date = new Date(publishedAt)
    const year = date.getFullYear()
    const month = date.getMonth() + 1
    const day = date.getDate()
    return `${year}.${month.toString().padStart(2, 0)}.${day.toString().padStart(2, 0)}`
  }
  return (
    <ContainerDiv $imageUrl={imageUrl}>
      <TextWrapDiv>
        <CategoryTextDiv>
          {categoryName}
          <ChevronRightIcon style={{ width: 25, height: isMobile ? 7 : 10 }} />
          {subcategoryName}
        </CategoryTextDiv>
        <LikeWrapDiv>
          <WhiteHeartIcon fill={isLiked ? MAZE_COLOR.WHITE : 'none'} style={{ width: isMobile ? 16 : 24 }} />
          {likesCount}
        </LikeWrapDiv>
        <TitleTextP>{title}</TitleTextP>
        <DateTextP>{date()}</DateTextP>
      </TextWrapDiv>
    </ContainerDiv>
  )
}

const ContainerDiv = styled.div`
  background-image: url(${({ $imageUrl }) => $imageUrl});
  color: ${MAZE_COLOR.WHITE};
  padding: 40px 0;

  ${MEDIA_QUERY.mobile} {
    padding: 24px;
  }
`

const TextWrapDiv = styled.div`
  max-width: 700px;
  margin: 0 auto;
`

const CategoryTextDiv = styled.div`
  ${MAZE_FONT.BODY_SM_16B}
  color: ${MAZE_COLOR.WHITE};

  ${MEDIA_QUERY.mobile} {
    ${MAZE_FONT.CAPTION_SM_12M}
    color: ${MAZE_COLOR.WHITE};
  }
`

const LikeWrapDiv = styled.div`
  ${MAZE_FONT.HEADING_SM_20B}
  color: ${MAZE_COLOR.WHITE};
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 24px 0;

  ${MEDIA_QUERY.mobile} {
    font-size: 14px;
    padding: 20px 0;
  }
`

const TitleTextP = styled.p`
  ${MAZE_FONT.TITLE_LG_36B}
  color: ${MAZE_COLOR.WHITE};
  white-space: break-spaces;

  ${MEDIA_QUERY.mobile} {
    font-size: 24px;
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
