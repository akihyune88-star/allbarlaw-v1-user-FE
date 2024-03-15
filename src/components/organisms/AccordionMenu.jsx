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
`

export default AccordionMenu

const category = [
  {
    id: 1,
    categoryName: '재산범죄',
    imageUrl: 'https://allbarlaw-bucket.s3.ap-northeast-2.amazonaws.com/allbarlaw/icons/1709883113360_iptime1.png',
    subcategories: [
      {
        id: 1,
        subcategoryName: '횡령/배임',
        categoryId: 1,
      },
      {
        id: 2,
        subcategoryName: '사기/공갈',
        categoryId: 1,
      },
      {
        id: 3,
        subcategoryName: '기타 재산범죄',
        categoryId: 1,
      },
    ],
  },
  {
    id: 2,
    categoryName: '성범죄',
    imageUrl: 'https://allbarlaw-bucket.s3.ap-northeast-2.amazonaws.com/allbarlaw/icons/1709883125774_iptime1.png',
    subcategories: [
      {
        id: 4,
        subcategoryName: '성범죄 소분류 1',
        categoryId: 2,
      },
      {
        id: 5,
        subcategoryName: '성범죄 소분류 2',
        categoryId: 2,
      },
      {
        id: 6,
        subcategoryName: '성범죄 소분류 3',
        categoryId: 2,
      },
      {
        id: 7,
        subcategoryName: '성범죄 소분류 4',
        categoryId: 2,
      },
      {
        id: 8,
        subcategoryName: '성범죄 소분류 5',
        categoryId: 2,
      },
    ],
  },
  {
    id: 3,
    categoryName: '교통사고',
    imageUrl: 'https://allbarlaw-bucket.s3.ap-northeast-2.amazonaws.com/allbarlaw/icons/1709883129236_iptime1.png',
    subcategories: [
      {
        id: 10,
        subcategoryName: '교통사고 소분류 1',
        categoryId: 3,
      },
      {
        id: 11,
        subcategoryName: '교통사고 소분류 2',
        categoryId: 3,
      },
      {
        id: 12,
        subcategoryName: '교통사고 소분류 3',
        categoryId: 3,
      },
      {
        id: 13,
        subcategoryName: '교통사고 소분류 4',
        categoryId: 3,
      },
    ],
  },
  {
    id: 4,
    categoryName: '형사절차',
    imageUrl: 'https://allbarlaw-bucket.s3.ap-northeast-2.amazonaws.com/allbarlaw/icons/1709883137140_iptime1.png',
    subcategories: [
      {
        id: 14,
        subcategoryName: '형사절차 소분류 1',
        categoryId: 4,
      },
      {
        id: 15,
        subcategoryName: '형사절차 소분류 2',
        categoryId: 4,
      },
      {
        id: 16,
        subcategoryName: '형사절차 소분류 3',
        categoryId: 4,
      },
      {
        id: 17,
        subcategoryName: '형사절차 소분류 4',
        categoryId: 4,
      },
      {
        id: 18,
        subcategoryName: '형사절차 소분류 5',
        categoryId: 4,
      },
    ],
  },
]

localStorage.setItem('category', JSON.stringify(category))

const setSubCategory = () => {
  const subcategories = category.reduce((acc, cur) => {
    const newSubcategories = cur.subcategories.map(item => ({ ...item, categoryName: cur.categoryName }))
    return acc.concat(newSubcategories)
  }, [])
  return subcategories
}
localStorage.setItem('subcategories', JSON.stringify(setSubCategory()))
