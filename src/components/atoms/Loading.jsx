import React from 'react'
import { css, keyframes, styled } from 'styled-components'
import { MEDIA_QUERY } from '../../constants'
import { Loader } from '../../assets/images'

const Loading = ({ webSize, mobileSize, style }) => {
  return <LoaderImg style={style} src={Loader} alt='Loader' $webSize={webSize} $mobileSize={mobileSize} />
}

const Animation = keyframes`
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
`

const LoaderImg = styled.img`
  ${({ $webSize }) =>
    $webSize &&
    css`
      width: ${$webSize};
      height: ${$webSize};
    `}
  margin: 60px;
  animation: ${Animation} 1.5s linear infinite;

  ${MEDIA_QUERY.mobile} {
    ${({ $mobileSize }) =>
      $mobileSize &&
      css`
        width: ${$mobileSize};
        height: ${$mobileSize};
      `}
    margin: 40px;
  }
`
export default Loading
