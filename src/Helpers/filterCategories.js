import { VALTIO } from '../constants/valtio'

const CHO_HANGUL = [
  'ㄱ',
  'ㄲ',
  'ㄴ',
  'ㄷ',
  'ㄸ',
  'ㄹ',
  'ㅁ',
  'ㅂ',
  'ㅃ',
  'ㅅ',
  'ㅆ',
  'ㅇ',
  'ㅈ',
  'ㅉ',
  'ㅊ',
  'ㅋ',
  'ㅌ',
  'ㅍ',
  'ㅎ',
]

const HANGUL_START_CHARCODE = '가'.charCodeAt()

const CHO_PERIOD = Math.floor('까'.charCodeAt() - '가'.charCodeAt())
const JUNG_PERIOD = Math.floor('개'.charCodeAt() - '가'.charCodeAt())

const combine = (cho, jung, jong) => {
  return String.fromCharCode(HANGUL_START_CHARCODE + cho * CHO_PERIOD + jung * JUNG_PERIOD + jong)
}

const makeRegexByCho = (search = '') => {
  // 특수 문자들을 이스케이핑 처리
  const escapedSearchValue = search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

  const regex = CHO_HANGUL.reduce(
    (acc, cho, index) => acc.replace(new RegExp(cho, 'g'), `[${combine(index, 0, 0)}-${combine(index + 1, 0, -1)}]`),
    escapedSearchValue
  )

  return new RegExp(`(${regex})`, 'g')
}

const filterCategories = searchValue => {
  const filteredItems = []
  const { categories } = VALTIO.CATEGOTY

  const regex = makeRegexByCho(searchValue)

  categories.forEach(item => {
    const categoryInfo = {
      category: item.category,
      subCategories: item.subCategories.filter(subCategory => regex.test(subCategory.subcategoryName)),
    }

    if (categoryInfo.subCategories.length > 0) {
      if (regex.test(item.category) || categoryInfo.subCategories.length > 0) {
        filteredItems.push(categoryInfo)
      }
    }
  })

  return filteredItems
}

export default filterCategories
