//* react core

//* external

//* internal
import styled from 'styled-components'
import { BREAK_POINT, MAZE_COLOR } from '../../../constants'
import { Button, InfoTextBox } from '../../atoms'
import { BlogCard } from '../../molecules'

const RecomendationCase = ({ list, isMobile }) => {
  return (
    <ContainerDiv>
      <InfoTextBox
        color={MAZE_COLOR.BLACK}
        caseInfo={'Blog Case'}
        description={'올바로 추천 사례 모음'}
        isMobile={isMobile}
        style={{ marginBottom: isMobile ? '32px' : '40px' }}
      />
      <div>
        {list.map((item, idx) => (
          <BlogCard key={item.title + idx} item={item} />
        ))}
      </div>
      <Button selected style={{ width: '100%', marginTop: '20px' }}>
        올바른 사례 모음 더 알아보기
      </Button>
    </ContainerDiv>
  )
}

export default RecomendationCase

const ContainerDiv = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 80px 340px;

  @media (max-width: ${BREAK_POINT.MOBILE}px) {
    padding: 40px 24px;
  }
`
