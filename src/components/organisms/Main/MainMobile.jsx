//* react core
import { useEffect, useState } from 'react'

//* external
import styled from 'styled-components'

//* internal
import { CategoryBox, MobileMainBackground, SortBox } from '../../atoms'
import { CardList, MobileCategoryModal } from '../../molecules'

const MainMobile = () => {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState({ category: '', subCategories: -1 })

  const handleCategoryChange = (category, idx) => {
    setSelectedCategory({ category, subCategories: idx })
    setIsModalOpen(false)
  }

  //* 모달 떠 있을 때 body 스크롤 방지
  useEffect(() => {
    const body = document.querySelector('body')
    body.style.overflow = isModalOpen ? 'hidden' : 'auto'

    return () => {
      body.style.overflow = 'auto'
    }
  }, [isModalOpen])

  return (
    <ContainerDiv>
      {isModalOpen && (
        <MobileCategoryModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          selectedCategory={selectedCategory}
          handleCategoryChange={handleCategoryChange}
        />
      )}
      <MobileMainBackground />
      <CategoryBox onClick={() => setIsModalOpen(true)} />
      <SortBox />
      <CardList list={BlogList} type={'blog'} />
      <CardList list={VideoList} type={'video'} style={{ paddingBottom: '20px' }} />
    </ContainerDiv>
  )
}

export default MainMobile

const ContainerDiv = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`

//* TODO : 키 값 추후 변경
const BlogList = [
  {
    isLiked: false,
    category: '재산범죄',
    specificCategory: '사기/공갈',
    title: '보이스피싱 인출책에 대한 검찰단계에서 무혐의 처분을 받아낸 사례',
    content:
      '보이스피싱 하위 조직원들에 대한 형량은 정부 지침 및 대검찰청 가이드라인에 따라 계속 늘어나고 있고, 구속율과 실형 선고율도 급속히높아졌는데요. 오늘은 바로 이 보이스피싱 인출책에 대하여 검찰 단계에서부터 기소를 막은, 3개가 보이스피싱 하위 조직원들에 대한 형량은 정부 지침 및 대검찰청 가이드라인에 따라 계속 늘어나고 있고, 구속율과 실형 선고율도 급속히높아졌는데요. 오늘은 바로 이 보이스피싱 인출책에 대하여 검찰 단계에서부터 기소를 막은, 3개가',
    blogImage: '',
  },
  {
    isLiked: false,
    category: '재산범죄',
    specificCategory: '사기/공갈',
    title: '보이스피싱 인출책에 대한 검찰단계에서 무혐의 처분을 받아낸 사례',
    content:
      '보이스피싱 하위 조직원들에 대한 형량은 정부 지침 및 대검찰청 가이드라인에 따라 계속 늘어나고 있고, 구속율과 실형 선고율도 급속히높아졌는데요. 오늘은 바로 이 보이스피싱 인출책에 대하여 검찰 단계에서부터 기소를 막은, 3개가 보이스피싱 하위 조직원들에 대한 형량은 정부 지침 및 대검찰청 가이드라인에 따라 계속 늘어나고 있고, 구속율과 실형 선고율도 급속히높아졌는데요. 오늘은 바로 이 보이스피싱 인출책에 대하여 검찰 단계에서부터 기소를 막은, 3개가',
    blogImage: '',
  },
  {
    isLiked: false,
    category: '재산범죄',
    specificCategory: '사기/공갈',
    title: '보이스피싱 인출책에 대한 검찰단계에서 무혐의 처분을 받아낸 사례',
    content:
      '보이스피싱 하위 조직원들에 대한 형량은 정부 지침 및 대검찰청 가이드라인에 따라 계속 늘어나고 있고, 구속율과 실형 선고율도 급속히높아졌는데요. 오늘은 바로 이 보이스피싱 인출책에 대하여 검찰 단계에서부터 기소를 막은, 3개가 보이스피싱 하위 조직원들에 대한 형량은 정부 지침 및 대검찰청 가이드라인에 따라 계속 늘어나고 있고, 구속율과 실형 선고율도 급속히높아졌는데요. 오늘은 바로 이 보이스피싱 인출책에 대하여 검찰 단계에서부터 기소를 막은, 3개가',
    blogImage: '',
  },
]

const VideoList = [
  {
    isLiked: false,
    category: '재산범죄',
    specificCategory: '사기/공갈',
    title: '보이스피싱 인출책에 대한 검찰단계에서 무혐의 처분을 받아낸 사례',
  },
  {
    isLiked: false,
    category: '재산범죄',
    specificCategory: '사기/공갈',
    title: '보이스피싱 인출책에 대한 검찰단계에서 무혐의 처분을 받아낸 사례',
  },
  {
    isLiked: false,
    category: '재산범죄',
    specificCategory: '사기/공갈',
    title: '보이스피싱 인출책에 대한 검찰단계에서 무혐의 처분을 받아낸 사례',
  },
]
