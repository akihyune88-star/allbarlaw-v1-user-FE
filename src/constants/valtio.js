import { caseListState, categoryState, recommandCaseState } from '../valtio'
import { caseVideoState } from '../valtio/caseVideoStore'

export const VALTIO = {
  CASE_LIST: caseListState,
  CASE_VIDEO: caseVideoState,
  CATEGOTY: categoryState,
  RECOMMAND_CASE: recommandCaseState,
}
