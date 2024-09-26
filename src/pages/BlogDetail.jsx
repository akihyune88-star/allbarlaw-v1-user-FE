//* react core
import React, { useEffect } from 'react'

//* external
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { isEmpty } from 'lodash'

//* internal
import { DetailPageInfo } from '../components/atoms'
import { getBlogDetailApi } from '../api'
import { AiGradient, Content, DetailFooter } from '../components/organisms/BlogDetail'
import { AICaseTag } from '../components/molecules'
import { useSnapshot } from 'valtio'
import { VALTIO } from '../constants/valtio'

const BlogDetail = () => {
  const { id: caseId } = useParams()
  const navigate = useNavigate()
  const { pathname } = useLocation()

  const { aiCases } = useSnapshot(VALTIO.DETAIL_CASE)

  const getDetailData = async () => {
    const { isSuccess } = await getBlogDetailApi(caseId)
    if (!isSuccess) {
      navigate(-1)
    }
  }

  useEffect(() => {
    getDetailData()
  }, [pathname])
  return (
    <div style={{ minHeight: '100%' }}>
      <AiGradient />
      <DetailPageInfo />
      <Content />
      <DetailFooter />
      {!isEmpty(aiCases) && <AICaseTag type='content' />}
    </div>
  )
}

export default BlogDetail
