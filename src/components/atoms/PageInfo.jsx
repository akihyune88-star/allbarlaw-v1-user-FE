import React, { useEffect, useState } from 'react'
import { styled } from 'styled-components'
import { MAZE_COLOR, MAZE_FONT, MEDIA_QUERY, ROUTES } from '../../constants'
import { AIRecommendation } from '../molecules'
import { useLocation } from 'react-router-dom'
import { useParamValtio } from '../../hooks'
import { isEmpty } from 'lodash'

const PageInfo = ({ imageUrl, titleText, descText, style }) => {
  const [isOpen, setIsOpen] = useState(false)
  const { pathname } = useLocation()
  const isBlog = pathname === ROUTES.CASE_LIST
  const isList = pathname === ROUTES.CASE_VIDEO || pathname === ROUTES.CASE_LIST

  //* TODO : 추천리스트 있는지 없는지 플래그 적용해서 isOpen값 관리
  const { aiCases } = useParamValtio()

  useEffect(() => {
    //* TODO : 추천리스트 있는지 없는지 플래그 적용해서 isOpen값 관리
  }, [pathname])

  return (
    <ContainerDiv $imageUrl={imageUrl} style={style} $isOpen={isOpen} $isBlog={isBlog}>
      <TitleP>{titleText}</TitleP>
      <DescP>{descText}</DescP>
      {isList && <AIRecommendation onOpenChange={setIsOpen} isOpen={isOpen} />}
    </ContainerDiv>
  )
}

const ContainerDiv = styled.div`
  width: 100%;
  height: ${({ $isOpen, $isBlog }) => ($isOpen ? ($isBlog ? '550px' : '580px') : '404px')};
  display: flex;
  flex-direction: column;
  justify-content: center;
  background-image: url(${({ $imageUrl }) => $imageUrl});
  background-size: cover;
  padding-top: 60px;
  position: relative;

  ${MEDIA_QUERY.mobile} {
    height: ${({ $isOpen, $isBlog }) => ($isOpen ? ($isBlog ? '520px' : '660px') : '257px')};
    padding-top: 110px;
  }
`
const TitleP = styled.p`
  ${MAZE_FONT.HEADING_LG_24B};
  color: ${MAZE_COLOR.WHITE};
  text-align: center;

  ${MEDIA_QUERY.mobile} {
    font-size: 18px;
  }
`

const DescP = styled.p`
  ${MAZE_FONT.BODY_LG_18M};
  color: ${MAZE_COLOR.WHITE};
  text-align: center;
  margin-top: 24px;
  white-space: pre-wrap;

  ${MEDIA_QUERY.mobile} {
    font-size: 12px;
    margin-top: 8px;
  }
`

export default PageInfo
