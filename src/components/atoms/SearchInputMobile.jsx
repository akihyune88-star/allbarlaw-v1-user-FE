//* react core
import { useNavigate } from 'react-router-dom'

//* external
import styled from 'styled-components'

//* internal
import { ChevronLeftIcon, CloseCircleIcon, SearchGrayIcon } from '../../assets/icons'
import { MAZE_COLOR, MAZE_FONT } from '../../constants'

const SearchInputMobile = ({ searchValue, onChange }) => {
  const navigation = useNavigate()

  return (
    <ContainerDiv>
      <ChevronLeftIcon style={{ cursor: 'poiner' }} onClick={() => navigation.pop()} />
      <InputWrapperDiv>
        <SearchGrayIcon />
        <Input
          type='text'
          value={searchValue}
          onChange={e => onChange(e.target.value)}
          placeholder='찾고 싶은 사례를 입력하세요.'
        />
        {!!searchValue.length && <CloseCircleIcon style={{ cursor: 'poiner' }} onClick={() => onChange('')} />}
      </InputWrapperDiv>
    </ContainerDiv>
  )
}

export default SearchInputMobile

const ContainerDiv = styled.div`
  display: flex;
  /* justify-content: space-between; */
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
