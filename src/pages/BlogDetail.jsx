//* react core
import React, { useEffect } from 'react'

//* external
import { useLocation, useNavigate, useParams } from 'react-router-dom'

//* internal
import { DetailPageInfo } from '../components/atoms'
import { getBlogDetailApi } from '../api'
import { AiGradient, Content, DetailFooter } from '../components/organisms/BlogDetail'
import { AICaseTag, AIRecommendation } from '../components/molecules'

const BlogDetail = () => {
  const { id: caseId } = useParams()
  const navigate = useNavigate()
  const { pathname } = useLocation()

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
      <AICaseTag type='content' />
    </div>
  )
}

export default BlogDetail
