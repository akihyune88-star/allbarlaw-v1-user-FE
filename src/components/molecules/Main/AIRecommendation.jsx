import React, { useState } from 'react'
import { styled } from 'styled-components'
import { MAZE_COLOR, MAZE_FONT, MEDIA_QUERY } from '../../../constants'
import { ChevronExpand } from '../../../assets/icons'

const AIRecommendation = ({ type = 'blog', onOpenChange, isOpen }) => {
  const toggleOpen = () => {
    onOpenChange(prev => !prev)
  }

  return (
    <>
      {isOpen ? (
        <SlideUpContainerDiv $isOpen={isOpen}>
          <ToggleDiv onClick={toggleOpen} $isOpen={isOpen}>
            <div>AI 추천 글 닫기</div>
            <ChevronExpand
              style={{
                transition: 'transform 0.3s ease',
                transform: 'rotate(180deg)',
              }}
            />
          </ToggleDiv>
          <RecommendationTitle>AI 추천 글</RecommendationTitle>
        </SlideUpContainerDiv>
      ) : (
        <ToggleDiv onClick={toggleOpen} $isOpen={isOpen}>
          <div>AI 추천으로 맞춤형 스토리를 살펴보세요!</div>
          <ChevronExpand
            style={{
              transition: 'transform 0.3s ease',
              transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
            }}
          />
        </ToggleDiv>
      )}
    </>
  )
}

const ToggleDiv = styled.div`
  ${MAZE_FONT.HEADING_SM_20M}
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  position: ${({ $isOpen }) => ($isOpen ? 'block' : 'absolute')};
  left: 0;
  bottom: 0;
  padding: 12px 0px;
  color: ${MAZE_COLOR.WHITE};
  background: ${({ $isOpen }) => ($isOpen ? 'transparent' : 'linear-gradient(0deg, #86E983 -57.74%, #15BDC8 193.45%)')};
  cursor: pointer;
  border-top-right-radius: 32px;
  border-top-left-radius: 32px;
  gap: 10px;
  transition: bottom 0.5s ease;
`

const SlideUpContainerDiv = styled.div`
  position: absolute;
  bottom: ${({ $isOpen }) => ($isOpen ? '0' : '-100%')};
  left: 0;
  width: 100%;
  display: flex;
  flex-direction: column;
  background: linear-gradient(0deg, #86e983 -57.74%, #15bdc8 193.45%);
  transition: bottom 0.5s ease;
  padding-bottom: 30px;
  border-top-right-radius: 32px;
  border-top-left-radius: 32px;
  box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.2);
`

const RecommendationTitle = styled.div`
  ${MAZE_FONT.HEADING_LG_24B};
  text-align: center;
  margin-bottom: 20px;

  ${MEDIA_QUERY.mobile} {
    font-size: 20px;
  }
`

export default AIRecommendation
