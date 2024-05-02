//* react core
import { useState } from 'react'

//* external
import { styled } from 'styled-components'

//* internal
import { useMediaQuery, useParamValtio } from '../../../hooks'
import { MAZE_COLOR, MAZE_FONT, MEDIA_QUERY } from '../../../constants'
import { ChevronRightIcon } from '../../../assets/icons'
import MobileCategoryModal from '../Main/MobileCategoryModal'

const CaseTitle = () => {
  const [modalOpen, setModalOpen] = useState(false)
  const { categoryName, subcategoryName } = useParamValtio()
  const { isMobile } = useMediaQuery()
  return (
    <div>
      <TitleWrapDiv>
        {categoryName}
        <ChevronRightIcon style={{ width: isMobile ? 20 : 30, height: isMobile ? 15 : 25 }} />
        {subcategoryName}
        {isMobile && <SelectCategoryButton onClick={() => setModalOpen(true)}>분야 선택</SelectCategoryButton>}
      </TitleWrapDiv>
      <MobileCategoryModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  )
}

const TitleWrapDiv = styled.div`
  ${MAZE_FONT.TITLE_SM_30B}
  padding-top: 32px;
  padding-bottom: 32px;
  display: flex;
  align-items: center;
  gap: 8px;
  position: relative;

  ${MEDIA_QUERY.mobile} {
    ${MAZE_FONT.HEADING_SM_20B}
    padding: 15.5px 24px;
    border-bottom: 1px solid ${MAZE_COLOR.GREY50};
    gap: 5px;
  }
`
const SelectCategoryButton = styled.button`
  ${MAZE_FONT.CAPTION_SM_12M};
  color: ${MAZE_COLOR.WHITE};
  background-color: ${MAZE_COLOR.MAIN_GREEN};
  padding: 7.5px 12px;
  border-radius: 100px;
  position: absolute;
  right: 24px;
`

export default CaseTitle
