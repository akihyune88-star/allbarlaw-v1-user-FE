//* react core
import { useState } from 'react'

//* external
import styled from 'styled-components'

//* internal
import { AccordionItem } from '../atoms'
import { MAZE_COLOR } from '../../constants'

const AccordionMenu = () => {
  const category = JSON.parse(localStorage.getItem('category'))
  const [activeId, setActiveId] = useState(null)

  const toggleAccordion = id => {
    if (activeId === id) {
      setActiveId(null)
    } else {
      setActiveId(id)
    }
  }

  return (
    <AccordionWrapperDiv>
      {category.map(item => (
        <AccordionItem
          key={item.id}
          title={item.category}
          content={item.subCategories}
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
  margin-top: 25px;
`

export default AccordionMenu
