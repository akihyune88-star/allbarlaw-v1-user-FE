//* react core
import { useEffect, useState } from 'react'

//* external
import styled from 'styled-components'

//* internal
import _ from 'lodash'
import { SearchIconSmall } from '../../../assets/icons'
import { MAZE_COLOR, MAZE_FONT, ROUTES } from '../../../constants'
import { WebRecommendationList } from '../../molecules'
import { useSnapshot } from 'valtio'
import { VALTIO } from '../../../constants/valtio'
import { filterSpecialCharacters } from '../../../Helpers'
import { useLocation, useNavigate } from 'react-router-dom'

const SearchInput = () => {
  const { searchValue } = useSnapshot(VALTIO.SEARCH_VALUE)
  const { isReset } = useSnapshot(VALTIO.INPUT_VALUE_RESET)
  const [inputValue, setInputValue] = useState(searchValue || '')
  const [isRecommendationsVisible, setRecommendationsVisible] = useState(true)

  const location = useLocation()
  const navigate = useNavigate()

  const handleChangeSearchValue = value => {
    //* TODO : api 적용 후 삭제. 임시로 세팅해놓은 값임
    VALTIO.IS_SEARCHING.isSearching = false
    setRecommendationsVisible(true)
    const filteredValue = filterSpecialCharacters(value)

    if (filteredValue.length > 0) {
      setInputValue(filteredValue)
      VALTIO.SEARCH_VALUE.searchValue = filteredValue
    } else {
      setInputValue('')
      VALTIO.SEARCH_VALUE.searchValue = ''
    }
  }

  const handleKeyDown = event => {
    if (event.key === 'Enter') {
      if (inputValue.trim() !== '') {
        setRecommendationsVisible(false)
        VALTIO.IS_SEARCHING.isSearching = true

        if (location.pathname === ROUTES.MAIN || location.pathname === ROUTES.INTRO) {
          navigate(ROUTES.CASE_LIST)
        }
      }
    }
  }

  const handleSearchIconClick = () => {
    if (inputValue.trim() !== '') {
      setRecommendationsVisible(false)
      VALTIO.IS_SEARCHING.isSearching = true

      if (location.pathname === ROUTES.MAIN || location.pathname === ROUTES.INTRO) {
        navigate(ROUTES.CASE_LIST)
      }
    }
  }

  useEffect(() => {
    if (VALTIO.INPUT_VALUE_RESET.isReset) {
      setInputValue('')
      VALTIO.INPUT_VALUE_RESET.isReset = false
    }
  }, [isReset])

  useEffect(() => {
    setInputValue(searchValue)
  }, [searchValue])

  return (
    <ContainerDiv>
      <InputWrapper>
        <Input
          type='text'
          value={inputValue}
          placeholder='찾고 싶은 사례를 입력하세요.'
          onChange={e => handleChangeSearchValue(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <SearchIconSmall style={{ cursor: 'pointer' }} onClick={handleSearchIconClick} />
      </InputWrapper>
      {!!searchValue.length && !!inputValue.length && isRecommendationsVisible && (
        <WebRecommendationList
          searchValue={searchValue}
          setInputValue={setInputValue}
          setRecommendationsVisible={setRecommendationsVisible}
        />
      )}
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
  box-shadow: 0px 0px 4px rgba(0, 0, 0, 0.1), 0px 4px 6px rgba(0, 0, 0, 0.12);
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
