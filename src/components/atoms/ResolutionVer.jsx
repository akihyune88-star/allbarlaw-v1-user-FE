//* react core

//* extrenal
import styled from 'styled-components'

//* internal
import { MAZE_FONT, MAZE_COLOR, MEDIA_QUERY } from '../../constants'
import { useMediaQuery } from '../../hooks'

const ResolutionVer = props => {
  const { index, children } = props

  const { isMobile } = useMediaQuery()

  return (
    <ContainerDiv
      style={{
        ...(isMobile ? MAZE_FONT.CAPTION_SM_12M : MAZE_FONT.HEADING_SM_20M),
        color: index > 0 ? MAZE_COLOR.MAIN_GREEN : MAZE_COLOR.WHITE,
        backgroundColor: index > 0 ? 'rgba(8, 172, 4, 0.05)' : MAZE_COLOR.MAIN_GREEN,
      }}
    >
      {children}
    </ContainerDiv>
  )
}

export default ResolutionVer

const ContainerDiv = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 4px 15.5px;
  border-radius: 60px;
  cursor: pointer;

  ${MEDIA_QUERY.mobile} {
    padding: 4px 13.5px;
  }
`
