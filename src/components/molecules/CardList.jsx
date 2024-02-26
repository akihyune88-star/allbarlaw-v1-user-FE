//* react core

//* external
import styled from 'styled-components'

//* internal
import { BlogCard } from '../molecules'

const CardList = () => {
  return (
    <ContainerDiv>
      <BlogCard />
      <BlogCard />
      <BlogCard />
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
  padding: 20px 24px;
  gap: 20px;
`
