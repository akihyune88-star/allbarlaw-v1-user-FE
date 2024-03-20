//* react core
import { useEffect, useRef, useState } from 'react'

//* external
import styled from 'styled-components'

//* internal
import { MAZE_COLOR } from '../../../constants'
import { SubCategory, WebCategoryGrid } from '../../molecules'
import { InfoTextBox } from '../../atoms'
import { VALTIO } from '../../../constants/valtio'

const WebCategoryBox = ({ onBoxHeightChange }) => {
  const [selectedCategory, setSelectedCategory] = useState(VALTIO.CATEGOTY?.categories[0].categoryName)

  const boxRef = useRef(null)

  const handleCategoryChange = category => {
    setSelectedCategory(category)
  }

  useEffect(() => {
    const resizeObserver = new ResizeObserver(entries => {
      for (let entry of entries) {
        const { height } = entry.contentRect
        onBoxHeightChange(height)
      }
    })

    if (boxRef.current) {
      resizeObserver.observe(boxRef.current)
    }

    return () => {
      resizeObserver.disconnect()
    }
  }, [onBoxHeightChange])

  return (
    <ContainerDiv ref={boxRef}>
      <InfoTextBox
        color={MAZE_COLOR.BLACK}
        caseInfo={'All in Allbarlaw'}
        description={'어떤 사례를 찾으시나요?'}
        style={{ marginBottom: '40px' }}
      />
      <WebCategoryGrid selectedCategory={selectedCategory} onCategoryChange={handleCategoryChange} />
      <Hr />
      <SubCategory selectedCategory={selectedCategory} />
    </ContainerDiv>
  )
}

export default WebCategoryBox

const ContainerDiv = styled.div`
  width: 1072px;
  background-color: ${MAZE_COLOR.WHITE};
  position: absolute;
  top: 210px;
  left: 50%;
  transform: translate(-50%, 0%);
  padding: 40px 80px 60px 80px;
  border-radius: 32px;
  box-shadow: 0px 0px 4px rgba(0, 0, 0, 0.1), 0px 4px 6px rgba(0, 0, 0, 0.12);
`

const Hr = styled.hr`
  border: none;
  border-bottom: 1px solid ${MAZE_COLOR.GREY100};
  margin: 40px 0px;
`
