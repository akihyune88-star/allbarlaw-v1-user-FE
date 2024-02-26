//* react core
import { useState } from 'react'

//* external
import styled from 'styled-components'

//* internal
import { AccordionItem } from '../atoms'
import { MAZE_COLOR } from '../../constants'

const AccordionMenu = () => {
  const [activeIndex, setActiveIndex] = useState(null)

  const toggleAccordion = index => {
    if (activeIndex === index) {
      setActiveIndex(null)
    } else {
      setActiveIndex(index)
    }
  }

  return (
    <AccordionWrapperDiv>
      {menuItems.map((item, index) => (
        <AccordionItem
          key={index}
          title={item.title}
          content={item.content}
          isActive={activeIndex === index}
          onClick={() => toggleAccordion(index)}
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

const menuItems = [
  {
    title: '재산범죄',
    content: ['횡령/배임', '사기/공갈', '기타 재산범죄'],
  },
  {
    title: '성범죄',
    content: ['횡령/배임', '사기/공갈', '기타 재산범죄'],
  },
  {
    title: '교통사고',
    content: ['횡령/배임', '사기/공갈', '기타 재산범죄'],
  },
]
