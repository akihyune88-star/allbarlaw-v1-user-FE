//* react core
import { useState } from 'react'

//* external
import styled from 'styled-components'

//* internal
import { AccordionItem } from '../atoms'
import { MAZE_COLOR } from '../../constants'
import { useSnapshot } from 'valtio'
import { VALTIO } from '../../constants/valtio'

const AccordionMenu = () => {
  const { categories } = useSnapshot(VALTIO.CATEGOTY)
  const [activeId, setActiveId] = useState(null)

  const toggleAccordion = id => {
    setActiveId(id)
  }
  return (
    <AccordionWrapperDiv>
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
  top: 100px;
  align-self: flex-start;
`

export default AccordionMenu
