import {
  caseListState,
  categoryState,
  inputFocusState,
  recommandCaseState,
  searchValueState,
  detailCaseState,
  caseVideoState,
  detailVideoState,
  isSearchingState,
} from '../valtio'

export const VALTIO = {
  CASE_LIST: caseListState,
  CASE_VIDEO: caseVideoState,
  CATEGOTY: categoryState,
  RECOMMAND_CASE: recommandCaseState,
  SEARCH_VALUE: searchValueState,
  INPUT_FOCUS: inputFocusState,
  DETAIL_CASE: detailCaseState,
  DETAIL_VIDEO: detailVideoState,
  IS_SEARCHING: isSearchingState,
}
