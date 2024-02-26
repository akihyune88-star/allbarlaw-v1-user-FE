//* react core

//* external
import styled from 'styled-components'

//* internal
import LikeBox from '../atoms/LikeBox'
import CategoryArrowBox from '../atoms/CategoryArrowBox'

const BlogCard = () => {
  return (
    <ContainerDiv>
      <LikeAndCateogryWrapperDiv>
        <LikeBox isLiked={false} count={212} />
        <CategoryArrowBox category='재산범죄' specificCategory='사기/공갈' />
      </LikeAndCateogryWrapperDiv>
    </ContainerDiv>
  )
}

export default BlogCard

const ContainerDiv = styled.div`
  width: 80%;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 24px;
  gap: 12px;
  border-radius: 16px;
  box-shadow:
    0px 0px 4px rgba(0, 0, 0, 0.1),
    0px 4px 6px rgba(0, 0, 0, 0.12);
`

const LikeAndCateogryWrapperDiv = styled.div`
  width: 70%;
  display: flex;
  align-items: center;
  gap: 20px;
`
