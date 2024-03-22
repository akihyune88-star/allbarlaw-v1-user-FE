//* react core

//* external
import styled from 'styled-components'
import { useSnapshot } from 'valtio'

//* internal
import { BREAK_POINT, KEYWORDS, MAZE_COLOR, MAZE_FONT } from '../../../constants'
import { useMediaQuery } from '../../../hooks'
import { Button } from '../../atoms'
import { VALTIO } from '../../../constants/valtio'
import { searchApi } from '../../../api'

const RecommendKeyword = ({ isBorder, style }) => {
  const { isMobile } = useMediaQuery()
  //* TODO : 현재 빈 배열. 올바로 측에서 키워드 배열 넘겨줘야 함.
  const { keywords } = useSnapshot(VALTIO.SEARCH_RESULT)

  const handlekeywordClick = keyword => {
    VALTIO.SEARCH_VALUE.searchValue = keyword
  }

  return (
    <KeywordWrapperDiv $isBorder={isBorder} style={style}>
      <div style={{ ...(isMobile ? MAZE_FONT.CAPTION_LG_14B : MAZE_FONT.BODY_LG_18B) }}>이런 검색어는 어때요?</div>
      <KeywordListDiv>
        {/* {keywords.map(keyword => (
          <Button
            style={{ padding: isMobile ? '8px 24px' : '12px 24px' }}
            key={keyword.id}
            onClick={() => handlekeywordClick(keyword.keywordName)}
          >
            {keyword.keywordName}
          </Button>
        ))} */}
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
