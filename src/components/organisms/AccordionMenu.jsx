//* react core
import { useState } from 'react'

//* external
import styled from 'styled-components'
import { useLocation, useNavigate } from 'react-router-dom'

//* internal
import { AccordionItem } from '../atoms'
import { MAZE_COLOR, ROUTES } from '../../constants'
import { useSnapshot } from 'valtio'
import { VALTIO } from '../../constants/valtio'
import { getRecommendedBlogApi, getRecommendedVideoApi } from '../../api'

const AccordionMenu = () => {
  const { categories } = useSnapshot(VALTIO.CATEGOTY)
  const [activeId, setActiveId] = useState(null)

  const { pathname } = useLocation()
  const navigate = useNavigate()

  const toggleAccordion = id => {
    setActiveId(id)
  }

  const clickAllCategoryMenuHandler = () => {
    if (pathname === ROUTES.CASE_LIST) {
      getRecommendedBlogApi()
    } else {
      navigate(ROUTES.CASE_VIDEO, { replace: true })
      getRecommendedVideoApi()
    }
    window.scrollTo(0, 0)
  }

  return (
    <AccordionWrapperDiv>
      <AccordionItem title={'전체'} categoryId={0} onClick={clickAllCategoryMenuHandler} />
      {categories.map(item => (
        <AccordionItem
          key={item.id}
          title={item.categoryName}
          content={item.subcategories}
          categoryId={item.id}
          isActive={activeId === item.id}
          onClick={() => toggleAccordion(item.id)}
        />
      ))}
    </AccordionWrapperDiv>
  )
}

const AccordionWrapperDiv = styled.div`
  width: 240px;
  background-color: ${MAZE_COLOR.WHITE};
  padding: 32px;
  justify-self: flex-end;
  position: sticky;
  /* top: 64px; */
  top: 180px;

  align-self: flex-start;
`

export default AccordionMenu
