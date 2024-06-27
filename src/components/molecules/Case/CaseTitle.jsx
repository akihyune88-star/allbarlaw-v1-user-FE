//* react core
import { useState } from 'react'

//* external
import { styled } from 'styled-components'
import isEmpty from 'lodash/isEmpty'

//* internal
import { useMediaQuery, useParamValtio } from '../../../hooks'
import { MAZE_COLOR, MAZE_FONT, MEDIA_QUERY } from '../../../constants'
import { ChevronRightIcon } from '../../../assets/icons'
import MobileCategoryModal from '../Main/MobileCategoryModal'
import { VALTIO } from '../../../constants/valtio'
import { modalClose, modalOpen } from '../../../Helpers'

const CaseTitle = () => {
  const { categoryName, subcategoryName } = useParamValtio()
  const { isMobile } = useMediaQuery()

  const clickModalHandler = () => {
    modalOpen(MobileCategoryModal, {
      onClose: () => modalClose(MobileCategoryModal),
    })
  }
  return (
    <div>
      <TitleWrapDiv>
        {categoryName}
        {!isEmpty(subcategoryName) && (
          <>
            <ChevronRightIcon />
            {subcategoryName}
          </>
        )}
        {isMobile && <SelectCategoryButton onClick={clickModalHandler}>분야 선택</SelectCategoryButton>}
      </TitleWrapDiv>
    </div>
  )
}

const TitleWrapDiv = styled.div`
  ${MAZE_FONT.BODY_LG_18B}
  padding-top: 20px;
  padding-bottom: 20px;
  display: flex;
  align-items: center;
  gap: 8px;
  position: relative;

  ${MEDIA_QUERY.mobile} {
    ${MAZE_FONT.BODY_SM_16B}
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
