//* react core

//* external
import styled from 'styled-components'
import { useSnapshot } from 'valtio'

//* internal
import { BlogCard, VideoCard } from '../molecules'
import { VALTIO } from '../../constants/valtio'

const CardList = ({ list, type, style, mustHighlight }) => {
  const { searchValue } = useSnapshot(VALTIO.SEARCH_VALUE)
  return (
    <ContainerDiv style={{ ...style }}>
      {list.map(item => {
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
            mustHighlight={mustHighlight}
            searchValue={searchValue}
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
            mustHighlight={mustHighlight}
            searchValue={searchValue}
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
