//* react core
import { useState, useEffect } from 'react'

//* external
import styled from 'styled-components'

//* internal
import { SearchIconBig, SearchIconSmall } from '../../assets/icons'
import { BREAK_POINT, MAZE_COLOR } from '../../constants'

const SearchInput = () => {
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
    <SearchInputDiv>
      <Input type='text' placeholder='찾고 싶은 사례를 입력하세요.' />
      {isMid ? <SearchIconSmall /> : <SearchIconBig />}
    </SearchInputDiv>
  )
}

export default SearchInput

const SearchInputDiv = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 450px;
  margin-bottom: 4px;
  padding: 16px 30px;
  border-radius: 60px;
  box-shadow:
    0px 0px 4px rgba(0, 0, 0, 0.1),
    0px 4px 6px rgba(0, 0, 0, 0.12);

  @media (max-width: ${BREAK_POINT.PC_1280}px) {
    width: 340px;
    padding: 16px 24px;
  }
`

const Input = styled.input`
  width: 90%;
  border: none;
  outline: none;
  padding: 0;
  font-family: Pretendard;
  font-size: 20px;

  &::placeholder {
    color: ${MAZE_COLOR.GREY300};
  }

  @media (max-width: ${BREAK_POINT.PC_1280}px) {
    font-size: 16px;
  }
`
