//* react core
import { useEffect, useState } from 'react'

//* external
import styled, { css } from 'styled-components'

//* internal
import _ from 'lodash'
import { SearchGrayIcon } from '../../../assets/icons'
import { MAZE_COLOR, MAZE_FONT, ROUTES } from '../../../constants'
import { WebRecommendationList } from '../../molecules'
import { useSnapshot } from 'valtio'
import { VALTIO } from '../../../constants/valtio'
import { filterSpecialCharacters } from '../../../Helpers'
import { useNavigate } from 'react-router-dom'
import { searchApi } from '../../../api'

const SearchInput = ({ isScroll }) => {
  const { searchValue } = useSnapshot(VALTIO.SEARCH_VALUE)
  const [inputValue, setInputValue] = useState(searchValue ?? '')
  const [isRecommendationsVisible, setRecommendationsVisible] = useState(false)
  const navigate = useNavigate()

  const handleChangeSearchValue = value => {
    //* TODO : api 적용 후 삭제. 임시로 세팅해놓은 값임
    VALTIO.IS_SEARCHING.isSearching = false
    setRecommendationsVisible(true)
    const filteredValue = filterSpecialCharacters(value)

    if (filteredValue.length > 0) {
      setInputValue(filteredValue)
      VALTIO.SEARCH_VALUE.searchValue = filteredValue
      sessionStorage.setItem('searchValue', filteredValue)
    } else {
      setInputValue('')
      VALTIO.SEARCH_VALUE.searchValue = ''
    }
  }

  const handleSearchIconClick = e => {
    e.preventDefault()
    if (inputValue.trim() !== '') {
      searchApi(inputValue)
      sessionStorage.setItem('searchValue', inputValue)
      setRecommendationsVisible(false)
      VALTIO.IS_SEARCHING.isSearching = true
      VALTIO.INPUT_FOCUS.isInputFocused = false
      navigate(ROUTES.SEARCH)
      e.target.blur()
    }
  }

  useEffect(() => {
    setInputValue(searchValue)
  }, [searchValue])

  return (
    <ContainerDiv onSubmit={handleSearchIconClick}>
      <InputWrapper $isScroll={isScroll}>
        <Input
          type='text'
          value={inputValue}
          placeholder='찾고 싶은 사례를 입력하세요.'
          onChange={e => handleChangeSearchValue(e.target.value)}
          onFocus={() => setRecommendationsVisible(true)}
          $isScroll={isScroll}
        />
        <SearchGrayIcon
          style={{ cursor: 'pointer', width: 30, height: 30 }}
          color={isScroll ? MAZE_COLOR.MAIN_GREEN : MAZE_COLOR.WHITE}
          onClick={handleSearchIconClick}
        />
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

const ContainerDiv = styled.form`
  position: relative;
  width: 340px;
`

const InputWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  height: 47px;
  padding: 12px 24px;
  border-radius: 60px;
  border: 1px solid ${MAZE_COLOR.GREY100};

  ${({ $isScroll }) =>
    !$isScroll &&
    css`
      border: 1px solid ${MAZE_COLOR.WHITE};
    `}
`

const Input = styled.input`
  ${MAZE_FONT.BODY_SM_16M}
  width: 90%;
  border: none;
  outline: none;
  padding: 0;
  background-color: transparent;
  ${({ $isScroll }) =>
    $isScroll
      ? css`
          color: ${MAZE_COLOR.BLACK};
        `
      : css`
          color: ${MAZE_COLOR.WHITE};
        `}
  &::placeholder {
    ${({ $isScroll }) =>
      $isScroll
        ? css`
            color: ${MAZE_COLOR.GREY300};
          `
        : css`
            color: ${MAZE_COLOR.WHITE};
          `}
  }
`
