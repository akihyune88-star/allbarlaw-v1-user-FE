const category = [
  {
    id: 1,
    category: '횡령 배임',
    subCategories: [
      { id: 1, subcategoryName: '횡령 배임' },
      { id: 2, subcategoryName: '사기/공갈' },
      { id: 3, subcategoryName: '기타 재산범위' },
      { id: 4, subcategoryName: '횡령 배임1' },
      { id: 5, subcategoryName: '사기/공갈1' },
      { id: 6, subcategoryName: '기타 재산범위1' },
      { id: 7, subcategoryName: '횡령 배임2' },
      { id: 8, subcategoryName: '사기/공갈2' },
      { id: 9, subcategoryName: '기타 재산범위2' },
      { id: 10, subcategoryName: '횡령 배임3' },
      { id: 11, subcategoryName: '사기/공갈3' },
      { id: 12, subcategoryName: '기타 재산범위3' },
    ],
  },
  {
    id: 2,
    category: '성 범죄',
    subCategories: [
      { id: 1, subcategoryName: '성폭력' },
      { id: 2, subcategoryName: '성추행' },
      { id: 3, subcategoryName: '음란물' },
      { id: 4, subcategoryName: '기타 성범죄' },
    ],
  },
  {
    id: 3,
    category: '폭력 범죄',
    subCategories: [
      { id: 1, subcategoryName: '폭행' },
      { id: 2, subcategoryName: '협박' },
      { id: 3, subcategoryName: '강도' },
      { id: 4, subcategoryName: '기타 폭력범죄' },
    ],
  },
  {
    id: 4,
    category: '교통 사고',
    subCategories: [
      { id: 1, subcategoryName: '폭행' },
      { id: 2, subcategoryName: '협박' },
      { id: 3, subcategoryName: '강도' },
      { id: 4, subcategoryName: '기타 폭력범죄' },
    ],
  },
  {
    id: 5,
    category: '형사 절차',
    subCategories: [
      { id: 1, subcategoryName: '폭행' },
      { id: 2, subcategoryName: '협박' },
      { id: 3, subcategoryName: '강도' },
      { id: 4, subcategoryName: '기타 폭력범죄' },
    ],
  },
  {
    id: 6,
    category: '명예훼손/모욕',
    subCategories: [
      { id: 1, subcategoryName: '폭행' },
      { id: 2, subcategoryName: '협박' },
      { id: 3, subcategoryName: '강도' },
      { id: 4, subcategoryName: '기타 폭력범죄' },
    ],
  },
  {
    id: 7,
    category: '재산범죄',
    subCategories: [
      { id: 1, subcategoryName: '기타 재산범죄' },
      { id: 2, subcategoryName: '재산' },
    ],
  },
  {
    id: 8,
    category: '재산범죄1',
    subCategories: [
      { id: 1, subcategoryName: '기타 재산범죄' },
      { id: 2, subcategoryName: '재산' },
    ],
  },
  {
    id: 9,
    category: '재산범죄2',
    subCategories: [
      { id: 1, subcategoryName: '기타 재산범죄' },
      { id: 2, subcategoryName: '재산' },
    ],
  },
  {
    id: 10,
    category: '재산범죄3',
    subCategories: [
      { id: 1, subcategoryName: '기타 재산범죄' },
      { id: 2, subcategoryName: '재산' },
    ],
  },
]

localStorage.setItem('category', JSON.stringify(category))

export default category
