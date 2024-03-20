import {
  caseListState,
  caseVideoState,
  categoryState,
  recommandCaseState,
  searchValueState,
  inputFocusState,
  isSearchingState,
  inputValueResetState,
  detailCaseState,
  detailVideoState,
  searchResultState,
  loadingState,
} from '../valtio'

export const VALTIO = {
  CASE_LIST: caseListState,
  CASE_VIDEO: caseVideoState,
  CATEGOTY: categoryState,
  RECOMMAND_CASE: recommandCaseState,
  SEARCH_VALUE: searchValueState,
  INPUT_FOCUS: inputFocusState,
  IS_SEARCHING: isSearchingState,
  INPUT_VALUE_RESET: inputValueResetState,
  DETAIL_CASE: detailCaseState,
  DETAIL_VIDEO: detailVideoState,
  SEARCH_RESULT: searchResultState,
  LOADING: loadingState,
}
