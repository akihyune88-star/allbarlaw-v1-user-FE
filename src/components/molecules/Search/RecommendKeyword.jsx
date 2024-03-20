//* react core

//* external
import styled from 'styled-components'

//* internal
import { BREAK_POINT, KEYWORDS, MAZE_COLOR, MAZE_FONT, ROUTES } from '../../../constants'
import { useMediaQuery } from '../../../hooks'
import { Button } from '../../atoms'
import { VALTIO } from '../../../constants/valtio'

const RecommendKeyword = ({ isBorder, style }) => {
  const { isMobile } = useMediaQuery()

  const handlekeywordClick = keyword => {
    VALTIO.SEARCH_VALUE.searchValue = keyword
    VALTIO.IS_SEARCHING.isSearching = true
  }

  return (
    <KeywordWrapperDiv $isBorder={isBorder} style={style}>
      <div style={{ ...(isMobile ? MAZE_FONT.CAPTION_LG_14B : MAZE_FONT.BODY_LG_18B) }}>이런 검색어는 어때요?</div>
      <KeywordListDiv>
        {KEYWORDS.slice(0, 12).map(keyword => (
          <Button
            style={{ padding: isMobile ? '8px 24px' : '12px 24px' }}
            key={keyword.id}
            onClick={() => handlekeywordClick(keyword.keywordName)}
          >
            {keyword.keywordName}
          </Button>
        ))}
      </KeywordListDiv>
    </KeywordWrapperDiv>
  )
}

export default RecommendKeyword

const KeywordWrapperDiv = styled.div`
  padding: 40px 0px;
  border-top: 1px solid ${MAZE_COLOR.GREY100};
  border-bottom: 1px solid ${MAZE_COLOR.GREY100};

  @media (max-width: ${BREAK_POINT.MOBILE}px) {
    padding: 24px 0px;
    border-top: none;
    border-bottom: ${({ $isBorder }) => ($isBorder ? `1px solid ${MAZE_COLOR.GREY100}` : 'none')};
  }
`

const KeywordListDiv = styled.div`
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  margin-top: 20px;

  @media (max-width: ${BREAK_POINT.MOBILE}px) {
    gap: 12px;
  }
`
