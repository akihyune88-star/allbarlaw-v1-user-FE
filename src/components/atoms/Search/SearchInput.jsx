//* react core

//* external
import styled from 'styled-components'

//* internal
import { SearchIconSmall } from '../../../assets/icons'
import { MAZE_COLOR, MAZE_FONT } from '../../../constants'
import { WebRecommendationList } from '../../molecules'
import { useSnapshot } from 'valtio'
import { VALTIO } from '../../../constants/valtio'

const SearchInput = () => {
  const { searchValue } = useSnapshot(VALTIO.SEARCH_VALUE)

  const handleChangeSearchValue = value => {
    VALTIO.SEARCH_VALUE.searchValue = value
  }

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
