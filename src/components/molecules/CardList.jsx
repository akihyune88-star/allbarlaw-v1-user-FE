//* react core

//* external
import styled from 'styled-components'

//* internal
import { BlogCard, VideoCard } from '../molecules'
import { GrayButton } from '../atoms'

const CardList = ({ list, type, style }) => {
  return (
    <ContainerDiv style={{ ...style }}>
      {list.map((item, idx) => {
        return type === 'blog' ? (
          <BlogCard
            key={item.title + idx}
            categoryName={item.categoryName}
            subcategoryName={item.subcategoryName}
            thumbnail={item.thumbnail}
            isLike={item.isLiked}
            likesCount={item.likesCount}
            title={item.title}
            originalContent={item.originalContent}
          />
        ) : (
          <VideoCard
            key={item.title + idx}
            categoryName={item.categoryName}
            thumbnail={item.thumbnail}
            isLike={item.isLiked}
            likesCount={item.likesCount}
            title={item.title}
            originalContent={item.originalContent}
          />
        )
      })}
      <GrayButton style={{ width: '100%' }}>{type === 'blog' ? '블로그' : '동영상'} 더보기 (5/50)</GrayButton>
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
  padding: 0px 24px;
  gap: 20px;
`
