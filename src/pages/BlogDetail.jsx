//* react core
import React, { useEffect, useState } from 'react'

//* external
import { useNavigate, useParams } from 'react-router-dom'

//* internal
import { DetailPageInfo } from '../components/atoms'
import { getBlogDetailApi } from '../api'
import { Content, DetailFooter } from '../components/organisms/BlogDetail'
import { AiLoadingModal } from '../components/molecules/Case'
import { useBodyOverflow } from '../hooks'

const BlogDetail = () => {
  const [isLoading, setIsLoading] = useState(false)
  const { id: caseId } = useParams()
  const navigate = useNavigate()

  const getDetailData = async () => {
    const { isSuccess } = await getBlogDetailApi(caseId)
    if (!isSuccess) {
      navigate(-1)
    }
  }
  useBodyOverflow(isLoading)

  useEffect(() => {
    getDetailData()

    if (Math.random() > 0.5) {
      setIsLoading(true)
    }
  }, [caseId])
  return (
    <div style={{ minHeight: '100%' }}>
      <DetailPageInfo />
      <Content />
      <DetailFooter />

      {isLoading && <AiLoadingModal setIsLoading={setIsLoading} />}
    </div>
  )
}

export default BlogDetail
