//* react core

//* external
import styled from 'styled-components'

//* internal
import { SearchIconSmall } from '../../assets/icons'
import { MAZE_COLOR } from '../../constants'

const SearchInput = () => {
  return (
    <ContainerDiv>
      <Input type='text' placeholder='찾고 싶은 사례를 입력하세요.' />
      <SearchIconSmall />
    </ContainerDiv>
  )
}

export default SearchInput

const ContainerDiv = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 340px;
  padding: 16px 24px;
  margin-bottom: 4px;
  border-radius: 60px;
  box-shadow:
    0px 0px 4px rgba(0, 0, 0, 0.1),
    0px 4px 6px rgba(0, 0, 0, 0.12);
`

const Input = styled.input`
  width: 90%;
  border: none;
  outline: none;
  padding: 0;
  font-family: Pretendard;
  font-size: 16px;

  &::placeholder {
    color: ${MAZE_COLOR.GREY300};
  }
`
