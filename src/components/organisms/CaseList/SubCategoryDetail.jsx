//* external
import { styled } from 'styled-components'

//* internal
import { MAZE_COLOR, MAZE_FONT, MEDIA_QUERY } from '../../../constants'
import { useGetListTitle } from '../../../hooks'
import { ChevronRightIcon } from '../../../assets/icons'
import { BlogList, ListTitle, Top3List } from '../../molecules/Case'

const SubCategoryDetail = () => {
  const { categoryName } = useGetListTitle()

  const totalBlogCase = JSON.parse(localStorage.getItem('totalBlogCase'))
  const { blogCaseCount, blogCases, sortedBy, subcategoryName, tags, pickCases } = totalBlogCase

  return (
    <ContainerDiv>
      <TitleP>
        {categoryName}
        <ChevronRightIcon style={{ width: 20, height: 20 }} />
        {subcategoryName}
      </TitleP>
      <HashTagWrapDiv>
        {tags.map(item => (
          <p key={item}>#{item}</p>
        ))}
      </HashTagWrapDiv>
      <ListTitle sortedBy={sortedBy} blogCaseCount={blogCaseCount} />
      <Top3List pickCases={pickCases} type='blog' />
      <BlogList blogCases={blogCases} />
    </ContainerDiv>
  )
}

const ContainerDiv = styled.div`
  padding-left: 40px;
  padding-right: 40px;
  max-width: 680px;
`

const TitleP = styled.p`
  ${MAZE_FONT.BODY_SM_16B}
  padding-top: 32px;
  padding-bottom: 32px;
  display: flex;
  align-items: center;

  ${MEDIA_QUERY.mobile} {
    ${MAZE_FONT.CAPTION_SM_12B}
    padding-top: 15.5px;
    padding-bottom: 15.5px;
  }
`

const HashTagWrapDiv = styled.div`
  display: flex;
  flex-wrap: wrap;
  padding: 20px 24px;
  background: rgba(8, 172, 4, 0.05);
  gap: 10px;
  ${MAZE_FONT.CAPTION_LG_14R};
  color: ${MAZE_COLOR.MAIN_GREEN};

  ${MEDIA_QUERY.mobile} {
    ${MAZE_FONT.CAPTION_SM_12R};
  }
`

export default SubCategoryDetail
