//* react core

//* external

//* internal
import { introBackground } from '../assets/images'
import { PageInfo } from '../components/atoms'

const Intro = () => {
  return (
    <>
      <PageInfo titleText='당신의 억울함, 올바로' imageUrl={introBackground} />
    </>
  )
}

export default Intro
