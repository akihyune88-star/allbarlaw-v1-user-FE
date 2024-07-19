//* react core
import { useEffect } from 'react'

//* external
import { useSnapshot } from 'valtio'
import { styled } from 'styled-components'
import { useLocation } from 'react-router-dom'

//* internal
import { MAZE_COLOR, MAZE_FONT, MEDIA_QUERY } from '../../constants'
import { VALTIO } from '../../constants/valtio'
import { ChevronRightIcon } from '../../assets/icons'
import { useMediaQuery } from '../../hooks'
import { setHistory } from '../../Helpers'
import { FontSizeSetting } from '../molecules/Case'

const DetailPageInfo = () => {
  const { categoryName, subcategoryName, title, thumbnail } = useSnapshot(VALTIO.DETAIL_CASE)
  const { isMobile } = useMediaQuery()

  const { pathname } = useLocation()

  useEffect(() => {
    if (title) {
      setHistory('blog', pathname, title)
    }
  }, [title])

  return (
    <ContainerDiv $imageUrl={thumbnail}>
      <TextWrapDiv>
        <CategoryAndSettingWrapDiv>
          <CategoryTextDiv>
            {categoryName}
            <ChevronRightIcon style={{ width: 25, height: isMobile ? 7 : 10 }} />
            {subcategoryName}
          </CategoryTextDiv>
          <FontSizeSettingWrapper>
            <FontSizeSetting />
          </FontSizeSettingWrapper>
        </CategoryAndSettingWrapDiv>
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
  max-width: 1200px;
  margin: 0 auto;
  ${MEDIA_QUERY.mobile} {
    padding: 0 24px;
  }
`

const CategoryAndSettingWrapDiv = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;

  ${MEDIA_QUERY.mobile} {
    flex-direction: column;
    gap: 5px;
    justify-content: center;
    align-items: flex-start;
  }
`

const FontSizeSettingWrapper = styled.div`
  ${MEDIA_QUERY.mobile} {
    width: 100%;
    display: flex;
    justify-content: flex-end;
  }
`

const CategoryTextDiv = styled.div`
  ${MAZE_FONT.BODY_SM_16B}
  color: ${MAZE_COLOR.WHITE};

  ${MEDIA_QUERY.mobile} {
    ${MAZE_FONT.CAPTION_SM_12M}
    color: ${MAZE_COLOR.WHITE};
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
