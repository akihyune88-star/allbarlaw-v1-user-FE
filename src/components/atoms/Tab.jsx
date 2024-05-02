//* react core

//* external
import styled, { css } from 'styled-components'
import { MAZE_COLOR, MAZE_FONT, MEDIA_QUERY } from '../../constants'

//* internal

const Tab = ({ selectedTab, setSelectedTab }) => {
  const TAB_OPTION = ['전체', '블로그', '동영상']

  return (
    <ContainerDiv>
      <TabOptionsDiv>
        {TAB_OPTION.map((tab, idx) => (
          <TabItemButton key={idx} onClick={() => setSelectedTab(idx)} $selected={selectedTab === idx}>
            <p>{tab}</p>
          </TabItemButton>
        ))}
      </TabOptionsDiv>
    </ContainerDiv>
  )
}

export default Tab

const ContainerDiv = styled.div`
  border-bottom: 2px solid ${MAZE_COLOR.GREY50};
`

const TabOptionsDiv = styled.div`
  max-width: 720px;
  margin: 24px auto 0;
  display: flex;
  justify-content: space-evenly;
  align-items: center;
  gap: 60px;

  ${MEDIA_QUERY.mobile} {
    margin: 0 auto;
    padding: 0 48px;
    gap: 50px;
  }
`

const TabItemButton = styled.button`
  ${MAZE_FONT.BODY_SM_16B};
  flex: 1;
  text-align: center;
  position: relative;
  padding: 12px;
  bottom: -2px;

  ${({ $selected }) =>
    $selected
      ? css`
          color: ${MAZE_COLOR.BLACK};
          border-bottom: 2px solid ${MAZE_COLOR.BLACK};
        `
      : css`
          color: ${MAZE_COLOR.GREY300};
          border-bottom: 2px solid transparent;
        `}

  ${MEDIA_QUERY.mobile} {
    padding: 8px;
    white-space: nowrap;
  }
`
