const filterSpecialCharacters = value => {
  return value.replace(/[^\w\sㄱ-ㅎㅏ-ㅣ가-힣\/]/g, '')
}

export default filterSpecialCharacters
