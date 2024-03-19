//* react core

//* external
import styled from 'styled-components'

//* internal
import { BlogCard, VideoCard } from '../molecules'

const CardList = ({ list, type, style }) => {
  return (
    <ContainerDiv style={{ ...style }}>
      {list.map((item, idx) => {
        return type === 'blog' ? (
          <BlogCard
            key={item.id}
            categoryName={item.categoryName}
            subcategoryName={item.subcategoryName}
            thumbnail={item.thumbnail}
            isLike={item.isLiked}
            likesCount={item.likesCount}
            title={item.title}
            aiContent={item.aiContent}
            id={item.id}
          />
        ) : (
          <VideoCard
            key={item.id}
            categoryName={item.categoryName}
            subcategoryName={item.subcategoryName}
            thumbnail={item.thumbnail}
            isLiked={item.isLiked}
            likesCount={item.likesCount}
            title={item.title}
            id={item.id}
          />
        )
      })}
    </ContainerDiv>
  )
}

export default CardList

const ContainerDiv = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 20px;
`
