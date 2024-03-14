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

const filterKeywords = searchValue => {
  const filteredItems = []
  const keywords = KEYWORDS

  const searchKeywords = searchValue.split(' ')

  const regexes = searchKeywords.map(keyword => makeRegexByCho(keyword))

  keywords.forEach(keyword => {
    const isMatched = regexes.every(regex => regex.test(keyword))

    if (isMatched) {
      filteredItems.push(keyword)
    }
  })

  return filteredItems
}

export default filterKeywords

const KEYWORDS = [
  '가정폭력',
  '재산범죄',
  '횡령/배임',
  '사기/공갈',
  '기타 재산범죄',
  '성범죄',
  '성매매',
  '성폭력/강제 추행',
  '미성년 대상 성범죄',
  '디지털 성범죄',
  '교통사고',
  '교통사고/도주',
  '음주/무면허',
  '형사절차',
  '고소/소송절차',
  '수사/체포/구속',
  '폭행/협박',
  '폭행/협박/상해 일반',
  '명예훼손/모욕',
  '명예훼손/모욕 일반',
  '사이버 명예훼손/모욕',
  '형사사건',
  '마약/도박',
  '소년범죄/학교폭력',
  '형사일반/기타범죄',
  '부동산/임대차',
  '건축/부동산 일반',
  '재개발/재건축',
  '매매/소유권 등',
  '임대차',
  '금전/계약 문제',
  '손해배상',
  '대여금/채권추심',
  '계약일반/매매',
  '민사절차',
  '소송/집행절차',
  '가압류/가처분',
  '회생/파산',
  '가족',
  '이혼',
  '상속',
  '가사 일반',
  '회사',
  '기업법무',
  '노동/인사',
  '의료',
  '의료/식품의약',
  '세금/행정',
  '세금/행정/헌법',
  '병역/군형법',
  'IT/지식재산',
  '소비자/공정거래',
  'IT/개인정보',
  '지식재산권/엔터',
  '금융',
  '금융/보험',
]
