//* react core
import { useState } from 'react'

//* external

//* internal
import { LegalCase, WebMainTop } from '../components/organisms'
import { CATEGORY } from '../constants'
import RecomendationCase from '../components/organisms/Main/RecommendationCase'

const WebMain = () => {
  const [selectedCategory, setSelectedCategory] = useState(CATEGORY[0].category)
  const [selectedSubCategory, setSelectedSubCategory] = useState('')

  const handleCategoryChange = category => {
    setSelectedCategory(category)
  }

  const handleSubCategoryChange = subCategoryIdx => {
    setSelectedSubCategory(subCategoryIdx)
  }

  return (
    <div style={{ width: '100%' }}>
      <WebMainTop
        selectedCategory={selectedCategory}
        onCategoryChange={handleCategoryChange}
        selectedSubCategory={selectedSubCategory}
        onSubCategoryChange={handleSubCategoryChange}
        list={BlogList}
      />
      <RecomendationCase list={BlogList} />
      <LegalCase caseInfo={'Video Case'} description={'올바른 법률정보 사례 영상'} list={VideoList} isVideo />
    </div>
  )
}

export default WebMain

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
    isLiked: true,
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
    isLiked: true,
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
  {
    isLiked: false,
    category: '재산범죄',
    specificCategory: '사기/공갈',
    title: '보이스피싱 인출책에 대한 검찰단계에서 무혐의 처분을 받아낸 사례',
  },
]
