//* react core
import { useState, useEffect } from 'react'

//* external
import styled from 'styled-components'

//* internal
import { AllBarLawLogoBig, AllBarLawLogoMid } from '../../../assets/icons'
import { MAZE_FONT, MAZE_COLOR, BREAK_POINT } from '../../../constants'

const LogoBox = () => {
  const [isMid, setIsMid] = useState(false)

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth
      setIsMid(width <= BREAK_POINT.PC_1280)
    }

    window.addEventListener('resize', handleResize)
    handleResize()

    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return (
    <ContainerDiv>
      {isMid ? <AllBarLawLogoMid /> : <AllBarLawLogoBig />}
      <p
        style={{
          ...(isMid ? MAZE_FONT.CAPTION_SM_12M : MAZE_FONT.HEADING_SM_20M),
          color: MAZE_COLOR.GREY500,
          margin: 0,
        }}
      >
        당신의 억울함, 올바로!
      </p>
    </ContainerDiv>
  )
}

export default LogoBox

const ContainerDiv = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
`
