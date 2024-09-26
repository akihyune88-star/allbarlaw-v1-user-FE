//* external
import styled from 'styled-components'
import { useLocation, useNavigate } from 'react-router-dom'
import isEmpty from 'lodash/isEmpty'

//* internal
import { MAZE_COLOR, MAZE_FONT, ROUTES } from '../../constants'
import { getRecommendedBlogApi, getRecommendedVideoApi } from '../../api'
import { useParamValtio } from '../../hooks'
import { VALTIO } from '../../constants/valtio'

const AccordionItem = ({ title, content = [], categoryId, isActive = false, onClick }) => {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const { subcategoryId } = useParamValtio()

  const clickItemHandler = subcategoryId => {
    if (pathname === ROUTES.CASE_LIST) {
      VALTIO.CASE_LIST.subcategoryId = subcategoryId
    } else {
      navigate(ROUTES.CASE_VIDEO, { replace: true })
      VALTIO.CASE_VIDEO.subcategoryId = subcategoryId
    }
    window.scrollTo(0, 0)
  }

  return (
    <ContainerDiv>
      <TitleDiv onClick={onClick}>
        {title}
        {isActive && !isEmpty(content) && (
          <ContentDiv>
            {content.map(item => (
              <ContentItemDiv
                key={item.id}
                style={{
                  ...MAZE_FONT.BODY_SM_16M,
                  color: subcategoryId === item.id ? MAZE_COLOR.MAIN_GREEN : MAZE_COLOR.BLACK,
                }}
                onClick={() => clickItemHandler(item.id, item.subcategoryName, categoryId, title)}
              >
                {item.subcategoryName}
              </ContentItemDiv>
            ))}
          </ContentDiv>
        )}
      </TitleDiv>
    </ContainerDiv>
  )
}

const ContainerDiv = styled.div`
  border-bottom: 1px solid ${MAZE_COLOR.GREY100};
`

const TitleDiv = styled.div`
  ${MAZE_FONT.BODY_SM_16B}
  transition: background-color 0.3s ease;
  margin: 12px 0px;
  cursor: pointer;
`

const ContentDiv = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding-top: 20px;
  padding-left: 24px;
`

const ContentItemDiv = styled.div`
  cursor: pointer;
`

export default AccordionItem
