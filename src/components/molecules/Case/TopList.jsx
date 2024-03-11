import React from 'react'
import { styled } from 'styled-components'
import { useMediaQuery } from '../../../hooks'
import { MAZE_FONT } from '../../../constants'
import BlogCard from '../BlogCard'
import VideoCard from '../VideoCard'

const Top3List = ({ pickCases, type }) => {
  const { isMobile } = useMediaQuery()

  const isBlog = type === 'blog'
  return (
    <ContainerDiv>
      <InnerContainerDiv style={{ margin: 20 }}>
        <p style={isMobile ? MAZE_FONT.CAPTION_SM_12B : MAZE_FONT.CAPTION_LG_14B}>올바로 엄선 사례 TOP3</p>
        {isBlog
          ? pickCases.map(item => (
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
            ))
          : pickCases.map(item => (
              <VideoCard
                key={item.id}
                categoryName={item.categoryName}
                subcategoryName={item.subcategoryName}
                thumbnail={item.thumbnail}
                isLike={item.isLiked}
                likesCount={item.likeCount}
                title={item.title}
              />
            ))}
      </InnerContainerDiv>
    </ContainerDiv>
  )
}

const ContainerDiv = styled.div`
  border: 1px solid transparent;
  background-image: linear-gradient(#fff, #fff), linear-gradient(315.1deg, #86e983 0.01%, #15bdc8 100%);
  border-radius: 16px;
  background-origin: border-box;
  background-clip: content-box, border-box;
`

const InnerContainerDiv = styled.div`
  margin: 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
`

export default Top3List
