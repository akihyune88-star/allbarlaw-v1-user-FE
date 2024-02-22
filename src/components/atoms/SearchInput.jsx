//* react core

//* external
import styled from 'styled-components'

//* internal
import { SearchIcon } from '../../assets/icons'
import { MAZE_COLOR, MAZE_FONT } from '../../constants'

const SearchInput = () => {
  return (
    <SearchInputDiv>
      <Input
        type='text'
        placeholder='찾고 싶은 사례를 입력하세요.'
        style={{ ...MAZE_FONT.HEADING_SM_20M, padding: 0 }}
      />
      <SearchIcon />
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
`

const Input = styled.input`
  width: 90%;
  border: none;
  outline: none;

  &::placeholder {
    color: ${MAZE_COLOR.GREY300};
  }
`
