import { CATEGORY } from '../constants'

const getCharCode = char => char.charCodeAt(0) - 44032

const convertToHangul = char => {
  const cho = [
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
  const jung = [
    'ㅏ',
    'ㅐ',
    'ㅑ',
    'ㅒ',
    'ㅓ',
    'ㅔ',
    'ㅕ',
    'ㅖ',
    'ㅗ',
    'ㅘ',
    'ㅙ',
    'ㅚ',
    'ㅛ',
    'ㅜ',
    'ㅝ',
    'ㅞ',
    'ㅟ',
    'ㅠ',
    'ㅡ',
    'ㅢ',
    'ㅣ',
  ]
  const jong = [
    '',
    'ㄱ',
    'ㄲ',
    'ㄳ',
    'ㄴ',
    'ㄵ',
    'ㄶ',
    'ㄷ',
    'ㄹ',
    'ㄺ',
    'ㄻ',
    'ㄼ',
    'ㄽ',
    'ㄾ',
    'ㄿ',
    'ㅀ',
    'ㅁ',
    'ㅂ',
    'ㅄ',
    'ㅅ',
    'ㅆ',
    'ㅇ',
    'ㅈ',
    'ㅊ',
    'ㅋ',
    'ㅌ',
    'ㅍ',
    'ㅎ',
  ]

  const idx = getCharCode(char)
  if (idx < 0 || idx > 11171) return char
  const chosung = cho[Math.floor(idx / 588)]
  const jungsung = jung[Math.floor((idx - 588 * Math.floor(idx / 588)) / 28)]
  const jongsung = jong[idx % 28]
  return chosung + jungsung + jongsung
}

const filterCategories = searchValue => {
  const filteredItems = []

  CATEGORY.forEach(item => {
    const categoryInfo = {
      category: item.category,
      subCategories: item.subCategories.filter(
        subCategory =>
          convertToHangul(subCategory).includes(convertToHangul(searchValue)) ||
          subCategory.includes(searchValue) ||
          searchValue.split('').every(char => subCategory.includes(char))
      ),
    }

    if (item.subCategories.some(subCategory => convertToHangul(subCategory).includes(convertToHangul(searchValue)))) {
      filteredItems.push(categoryInfo)
    } else if (categoryInfo.subCategories.length > 0) {
      filteredItems.push(categoryInfo)
    }
  })

  return filteredItems
}

export default filterCategories
