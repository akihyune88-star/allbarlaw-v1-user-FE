//* react core

//* external
import styled from 'styled-components'

//* internal
import { MAZE_COLOR } from '../../../constants'
import { InfoTextBox } from '../../atoms'
import { MobileCategoryGrid } from '../../molecules'

const MobileCategoryBox = () => {
  return (
    <ContainerDiv>
      <InfoTextBox
        color={MAZE_COLOR.BLACK}
        caseInfo={'All in Allbarlaw'}
        description={'어떤 사례를 찾으시나요?'}
        style={{ marginBottom: '24px' }}
      />
      <MobileCategoryGrid />
    </ContainerDiv>
  )
}

export default MobileCategoryBox

const ContainerDiv = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 24px;
`
