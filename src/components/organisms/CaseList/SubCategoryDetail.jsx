//* external
import { styled } from 'styled-components'

//* internal
import { MAZE_COLOR, MAZE_FONT, MEDIA_QUERY } from '../../../constants'
import { useGetListTitle, useMediaQuery } from '../../../hooks'
import { ChevronRightIcon } from '../../../assets/icons'
import { BlogList, ListTitle, Top3List } from '../../molecules/Case'
import { useState } from 'react'
import { MobileCategoryModal } from '../../molecules'

const SubCategoryDetail = () => {
  const [modalOpen, setModalOpen] = useState(false)
  const { categoryName } = useGetListTitle()
  const { isMobile } = useMediaQuery()

  const totalBlogCase = JSON.parse(localStorage.getItem('totalBlogCase'))
  const { subcategoryId, blogCaseCount, blogCases, sortedBy, subcategoryName, tags, pickCases } = totalBlogCase

  return (
    <ContainerDiv>
      <TitleWrapDiv>
        {categoryName}
        <ChevronRightIcon style={{ width: 20, height: 20 }} />
        {subcategoryName}
        {isMobile && <SelectCategoryButton onClick={() => setModalOpen(true)}>분야 선택</SelectCategoryButton>}
      </TitleWrapDiv>
      <HashTagWrapDiv>
        {tags.map(item => (
          <p key={item}>#{item}</p>
        ))}
      </HashTagWrapDiv>
      <ListWrapDiv>
        <ListTitle sortedBy={sortedBy} blogCaseCount={blogCaseCount} />
        <Top3List pickCases={pickCases} type='blog' />
        <BlogList blogCases={blogCases} />
      </ListWrapDiv>
      <MobileCategoryModal isOpen={modalOpen} selectedCategoryId={subcategoryId} />
    </ContainerDiv>
  )
}

const ContainerDiv = styled.div`
  padding-left: 40px;
  padding-right: 40px;
  max-width: 680px;

  ${MEDIA_QUERY.mobile} {
    padding-left: 0px;
    padding-right: 0px;
  }
`

const TitleWrapDiv = styled.div`
  ${MAZE_FONT.BODY_SM_16B}
  padding-top: 32px;
  padding-bottom: 32px;
  display: flex;
  align-items: center;
  position: relative;

  ${MEDIA_QUERY.mobile} {
    ${MAZE_FONT.CAPTION_SM_12B}
    padding: 15.5px 24px;
  }
`

const HashTagWrapDiv = styled.div`
  ${MAZE_FONT.CAPTION_LG_14R};
  display: flex;
  flex-wrap: wrap;
  padding: 20px 24px;
  background: rgba(8, 172, 4, 0.05);
  gap: 10px;
  color: ${MAZE_COLOR.MAIN_GREEN};

  ${MEDIA_QUERY.mobile} {
    font-size: 12px;
    /* padding: 20px 24px; */
    /* flex-wrap: nowrap; */
    overflow-x: scroll;
    white-space: nowrap;
  }
`

const SelectCategoryButton = styled.button`
  ${MAZE_FONT.CAPTION_SM_12M};
  color: ${MAZE_COLOR.WHITE};
  background-color: ${MAZE_COLOR.MAIN_GREEN};
  padding: 4px 12px;
  border-radius: 100px;
  position: absolute;
  right: 24px;
`

const ListWrapDiv = styled.div`
  ${MEDIA_QUERY.mobile} {
    padding-left: 24px;
    padding-right: 24px;
  }
`

export default SubCategoryDetail
