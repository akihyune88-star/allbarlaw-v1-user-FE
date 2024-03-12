//* react core
import { useState } from 'react'

//* external
import styled from 'styled-components'

//* internal
import { SearchIconSmall } from '../../../assets/icons'
import { MAZE_COLOR, MAZE_FONT } from '../../../constants'
import { WebRecommendationList } from '../../molecules'

const SearchInput = () => {
  //* TODO : 발티오로 관리하는 것으로 변경
  const [searchValue, setSearchValue] = useState('')

  const handleChangeSearchValue = value => setSearchValue(value)

  return (
    <ContainerDiv>
      <InputWrapper>
        <Input
          type='text'
          placeholder='찾고 싶은 사례를 입력하세요.'
          onChange={e => handleChangeSearchValue(e.target.value)}
        />
        <SearchIconSmall />
      </InputWrapper>
      {!!searchValue.length && <WebRecommendationList searchValue={searchValue} />}
    </ContainerDiv>
  )
}

export default SearchInput

const ContainerDiv = styled.div`
  position: relative;
  width: 340px;
`

const InputWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  padding: 16px 24px;
  margin-bottom: 4px;
  border-radius: 60px;
  box-shadow:
    0px 0px 4px rgba(0, 0, 0, 0.1),
    0px 4px 6px rgba(0, 0, 0, 0.12);
`

const Input = styled.input`
  ${MAZE_FONT.BODY_SM_16M}
  width: 90%;
  border: none;
  outline: none;
  padding: 0;

  &::placeholder {
    color: ${MAZE_COLOR.GREY300};
  }
`
