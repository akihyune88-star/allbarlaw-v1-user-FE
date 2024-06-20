//* react core

//* external

//* internal
import { introBackground, introFirstImage, introSecondImage, introThirdImage } from '../assets/images'
import { PageInfo } from '../components/atoms'
import Content from '../components/organisms/Intro/Content'
import Description from '../components/organisms/Intro/Description'

const Intro = () => {
  return (
    <>
      <PageInfo titleText='당신의 억울함, 올바로' imageUrl={introBackground} />
      <Description />
      <Content
        subTitle='Right legal information'
        title={`올바로는 '올바른 법률정보'만을\n제공하고자 합니다.`}
        desc={`법률문제를 겪게 된 사람들은 해결책을 찾기 위해 사람들은 네이버, 유튜브 같은 플랫폼에서 내 문제를 검색합니다. 하지만 검색 결과에서 내가 원하는 정보를 찾는 것은 쉽지 않습니다.\n\n올바로는 정확한 법률 정보를 선별하여 법률 문제를 겪고있는 사용자에게 '올바른 법률정보'를 제공하는 것을 목표로 합니다.`}
        image={introFirstImage}
      />
      <Content
        subTitle='Dedication'
        title={`'올바른 법률정보'를 위한\n올바로의 노력`}
        desc={`올바로의 법률전문디렉터들은 수만, 수십만에 이르는 법률 블로그, 법률 유튜브 영상에서 법률문제를 겪고 있는 사람들에게 도움이 될 수 있는 올바른 정보만을 선정합니다.\n\n그 후 법률정보를 찾고 있는 사용자가 쉽게 접근 할 수 있도록 선별된 블로그와 영상들을 분야별, 사건별로 분류합니다.`}
        image={introSecondImage}
      />
      <Content
        subTitle='AI technology'
        title={`'쉬운' 이해를 위한\nAI 축약`}
        desc={`법률 정보의 내용을 완벽히 이해하는 것은 어렵습니다. 만약 내용을 쉽게 이해할 수 있다면 자신의 상황에 대한 객관적인 판단이 가능해지고, 이는 변호사를 선택하는 것에 큰 도움을 줄 수 있습니다.\n\n올바로는 사용자가 법률정보를 보다 쉽게 이해할 수 있도록 AI 기술을 활용해 블로그 글을 분석, 축약, 변환 한 후 사용자에게 제공합니다.`}
        image={introThirdImage}
      />
      <div style={{ height: 86 }} />
    </>
  )
}

export default Intro
