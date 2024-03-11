import React from 'react'
import { styled } from 'styled-components'
import BlogCard from '../BlogCard'
import { MAZE_COLOR, MAZE_FONT } from '../../../constants'

const BlogList = ({ blogCases }) => {
  return (
    <ContainerDiv>
      {blogCases.map(item => (
        <BlogCard
          key={item.id}
          categoryName={item.categoryName}
          subcategoryName={item.subcategoryName}
          thumbnail={item.thumbnail}
          isLike={item.isLiked}
          likesCount={item.likesCount}
          title={item.title}
          originalContent={item.originalContent}
        />
      ))}
      <OtherButton>블로그 더보기 (1/50)</OtherButton>
    </ContainerDiv>
  )
}

const ContainerDiv = styled.div`
  padding: 24px 0;
  display: flex;
  flex-direction: column;
  gap: 20px;
`

const OtherButton = styled.button`
  ${MAZE_FONT.CAPTION_SM_12M};
  color: ${MAZE_COLOR.GREY500};
  background-color: ${MAZE_COLOR.GREY50};
  padding: 8px;
  border-radius: 100px;
`

export default BlogList
