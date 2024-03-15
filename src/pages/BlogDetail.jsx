import React, { useEffect } from 'react'
import { styled } from 'styled-components'
import { DetailPageInfo } from '../components/atoms'
import { CaseListDetailInfo } from '../assets/images'
import { useNavigate, useParams } from 'react-router-dom'
import { getBlogDetailApi } from '../api'
import { Content, DetailFooter } from '../components/organisms/BlogDetail'

const BlogDetail = () => {
  const { id: caseId } = useParams()
  const navigate = useNavigate()

  const getDetailData = async () => {
    const { isSuccess } = await getBlogDetailApi(caseId)
    if (!isSuccess) {
      navigate(-1)
    }
  }
  useEffect(() => {
    getDetailData()
  }, [caseId])

  return (
    <div style={{ minHeight: '100%' }}>
      <DetailPageInfo imageUrl={CaseListDetailInfo} />
      <Content />
      <DetailFooter />
    </div>
  )
}

export default BlogDetail
