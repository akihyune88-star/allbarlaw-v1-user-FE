import BREAK_POINT from './breakPoint'

const MEDIA_QUERY = {
  mobile_fold: `@media (max-width: ${BREAK_POINT.MOBILE_FOLD}px)`,
  mobile: `@media (max-width: ${BREAK_POINT.MOBILE}px)`,
  tablet: `@media (max-width: 768px) and (max-width: ${BREAK_POINT.PC_1280}px)`,
  DESKTOP_1920: `@media (max-width: ${BREAK_POINT.PC_1920}px)`,
}

export default MEDIA_QUERY
