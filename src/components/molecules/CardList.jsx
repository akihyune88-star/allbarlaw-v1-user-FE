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
          <BlogCard key={item.title + idx} id={item.id} />
        ) : (
          <VideoCard key={item.title + idx} id={item.id} />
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
