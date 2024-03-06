//* react core
import { useEffect, useState } from 'react'

//* external
import styled from 'styled-components'

//* internal
import { MAZE_COLOR } from '../../../constants'
import { InfoTextBox } from '../../atoms'
import SwiperBox from './SwiperBox'

const LegalCase = ({ categoryBoxHeight }) => {
  const [marginTop, setMarginTop] = useState(categoryBoxHeight - 100)

  useEffect(() => {
    console.log('change height', categoryBoxHeight, marginTop)
    setMarginTop(categoryBoxHeight - 100)
  }, [categoryBoxHeight])

  return (
    <ContainerDiv $marginTop={marginTop}>
      <InfoTextBox
        color={MAZE_COLOR.WHITE}
        caseInfo={'Allbarlaw Legal Case'}
        description={'올바로에서 엄선한 올바른 법률정보 사례'}
      />
      <SwiperBox list={BlogList} />
    </ContainerDiv>
  )
}

export default LegalCase

const ContainerDiv = styled.div`
  background: linear-gradient(to right, #15bdc8, #86e983);
  width: 100%;
  margin-top: ${({ $marginTop }) => `${$marginTop}px`};
  padding: 160px 0px 80px;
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
