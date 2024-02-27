//* react core

//* external
import styled from 'styled-components'

//* internal
import { BlogCard } from '../molecules'
import { GrayButton } from '../atoms'

const CardList = () => {
  return (
    <ContainerDiv>
      <BlogCard />
      <BlogCard />
      <BlogCard />
      <GrayButton style={{ width: '100%' }}>블로그 더보기 (5/50)</GrayButton>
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
