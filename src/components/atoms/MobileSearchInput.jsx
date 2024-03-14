//* react core
import { useNavigate } from 'react-router-dom'

//* external
import styled from 'styled-components'

//* internal
import { ChevronLeftIcon, CloseCircleIcon, SearchGrayIcon } from '../../assets/icons'
import { MAZE_COLOR, MAZE_FONT } from '../../constants'
import { inputFocusState } from '../../valtio/search'

const MobileSearchInput = ({ searchValue, onChange }) => {
  const navigate = useNavigate()

  const handleFocus = () => {
    inputFocusState.isInputFocused = true
  }

  const handleClose = () => {
    onChange('')
    inputFocusState.isInputFocused = true
  }

  return (
    <ContainerDiv>
      <ChevronLeftIcon style={{ cursor: 'pointer' }} onClick={() => navigate(-1)} />
      <InputWrapperDiv>
        <SearchGrayIcon />
        <Input
          type='text'
          value={searchValue}
          onChange={e => onChange(e.target.value)}
          placeholder='찾고 싶은 사례를 입력하세요.'
          onFocus={handleFocus}
        />
        {!!searchValue.length && <CloseCircleIcon style={{ cursor: 'pointer' }} onClick={handleClose} />}
      </InputWrapperDiv>
    </ContainerDiv>
  )
}

export default MobileSearchInput

const ContainerDiv = styled.div`
  display: flex;
  align-items: center;
  padding: 24px 24px 24px 8px;
  z-index: 3;
  gap: 8px;
`

const InputWrapperDiv = styled.div`
  display: flex;
  align-items: center;
  padding: 16px 14px;
  flex: 1;
  background-color: ${MAZE_COLOR.GREY50};
  border-radius: 12px;
  gap: 10px;
`

const Input = styled.input`
  flex: 1;
  background-color: ${MAZE_COLOR.GREY50};
  border: none;
  outline: none;
  padding: 0;
  ${MAZE_FONT.CAPTION_LG_14M}

  &::placeholder {
    color: ${MAZE_COLOR.GREY300};
  }
`
