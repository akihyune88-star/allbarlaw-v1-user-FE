//* react core

//* external
import styled from 'styled-components'
import { MAZE_COLOR } from '../../constants'

//* internal

const MobileTab = ({ selectedTab, setSelectedTab }) => {
  return (
    <ContainerDiv>
      {TAB.map((tab, idx) => (
        <TabDiv key={idx} onClick={() => setSelectedTab(idx)} $selected={selectedTab === idx}>
          <div>{tab}</div>
        </TabDiv>
      ))}
    </ContainerDiv>
  )
}

export default MobileTab

const TAB = ['전체', '블로그', '동영상']

const ContainerDiv = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0px 48px;
  border-bottom: 2px solid ${MAZE_COLOR.GREY50};
  position: relative;
`

const TabDiv = styled.div`
  padding: 8px;
  cursor: pointer;
  border-bottom: 2px solid ${({ $selected }) => ($selected ? MAZE_COLOR.BLACK : 'none')};
  font-weight: 700;

  div {
    color: ${({ $selected }) => ($selected ? MAZE_COLOR.BLACK : MAZE_COLOR.GREY300)};
  }
`
