//* react core
import { useNavigate } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'

//* external
import styled from 'styled-components'
import { useSnapshot } from 'valtio'

//* internal
import { ChevronLeftIcon, CloseCircleIcon, SearchGrayIcon } from '../../assets/icons'
import { BREAK_POINT, MAZE_COLOR, MAZE_FONT } from '../../constants'
import { VALTIO } from '../../constants/valtio'
import { filterSpecialCharacters } from '../../Helpers'
import { searchApi } from '../../api'

const MobileSearchInput = () => {
  const { searchValue } = useSnapshot(VALTIO.SEARCH_VALUE)
  const [inputValue, setInputValue] = useState(searchValue)
  const inputRef = useRef(null)

  const navigate = useNavigate()

  const handleBack = () => {
    navigate(-1)
    VALTIO.SEARCH_VALUE.searchValue = ''
    sessionStorage.removeItem('searchValue')
  }

  const handleChangeSearchValue = value => {
    VALTIO.INPUT_FOCUS.isInputFocused = true

    const filteredValue = filterSpecialCharacters(value)

    if (filteredValue.length > 0) {
      setInputValue(filteredValue)
      VALTIO.SEARCH_VALUE.searchValue = filteredValue
    } else {
      setInputValue('')
    }
  }

  const handleFocus = () => {
    VALTIO.INPUT_FOCUS.isInputFocused = true
  }

  const handleClose = () => {
    VALTIO.SEARCH_VALUE.searchValue = ''
    sessionStorage.removeItem('searchValue')
    setInputValue('')
    VALTIO.INPUT_FOCUS.isInputFocused = true
  }

  const handleKeyDown = event => {
    event.preventDefault()
    if (inputValue.trim() !== '') {
      VALTIO.INPUT_FOCUS.isInputFocused = false
      searchApi(inputValue)
      inputRef.current.blur()
    }
  }

  useEffect(() => {
    setInputValue(searchValue)
  }, [searchValue])

  return (
    <ContainerDiv>
      <ChevronLeftIcon style={{ cursor: 'pointer', width: '36px', height: '36px' }} onClick={handleBack} />
      <InputWrapperForm onSubmit={handleKeyDown}>
        <SearchGrayIcon />
        <Input
          type='text'
          value={inputValue || ''}
          onChange={e => handleChangeSearchValue(e.target.value)}
          placeholder='어떤 어려움을 겪고 계신가요?'
          onFocus={handleFocus}
          ref={inputRef}
        />
        {!!inputValue?.length && <CloseCircleIcon style={{ cursor: 'pointer' }} onClick={handleClose} />}
      </InputWrapperForm>
    </ContainerDiv>
  )
}

export default MobileSearchInput

const ContainerDiv = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  padding: 24px 24px 24px 8px;
  z-index: 3;
  gap: 8px;
`

const InputWrapperForm = styled.form`
  width: 90%;
  display: flex;
  align-items: center;
  padding: 16px 14px;
  flex: 1;
  background-color: ${MAZE_COLOR.GREY50};
  border-radius: 12px;
  gap: 10px;
`

const Input = styled.input`
  width: 100%;
  flex: 1;
  background-color: transparent;
  border: none;
  outline: none;
  padding: 0;
  ${MAZE_FONT.CAPTION_LG_14M}

  &::placeholder {
    color: ${MAZE_COLOR.GREY300};
  }

  @media (max-width: ${BREAK_POINT.MOBILE_FOLD}px) {
    width: 100%;
  }
`
