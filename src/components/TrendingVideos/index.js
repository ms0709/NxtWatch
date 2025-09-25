import {Component} from 'react'
import Cookies from 'js-cookie'
import {FaFireAlt} from 'react-icons/fa'
import Loader from 'react-loader-spinner'
import WatchContext from '../../context/WatchContext'
import TrendingVideoItem from '../TrendingVideoItem'
import {
  TrendingContainer,
  ContentContainer,
  BgContainer,
  HeadingContainer,
  SavedVideosLogoCont,
  TrendingVideoContainer,
} from './styledComponents'
import Header from '../Header'
import Sidebar from '../Sidebar'

const renderViewConstant = {
  loading: 'LOADING',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

class TrendingVideos extends Component {
  state = {trendingVideos: [], renderStatus: renderViewConstant.loading}

  componentDidMount() {
    this.getTrendingVideos()
  }

  getTrendingVideos = async () => {
    const jwtToken = Cookies.get('jwt_token')
    const url = 'https://apis.ccbp.in/videos/trending'
    const options = {headers: {Authorization: `Bearer ${jwtToken}`}}
    const response = await fetch(url, options)
    const data = await response.json()
    console.log(data)
    const videoDetail = data.videos
    const formatedVideoDetails = videoDetail.map(eachVideo => ({
      channel: {
        name: eachVideo.channel.name,
        profileImageUrl: eachVideo.channel.profile_image_url,
      },
      id: eachVideo.id,
      publishedAt: eachVideo.published_at,
      thumbnailUrl: eachVideo.thumbnail_url,
      title: eachVideo.title,
      viewCount: eachVideo.view_count,
    }))
    this.setState({
      trendingVideos: formatedVideoDetails,
      renderStatus: renderViewConstant.success,
    })

    // console.log(formatedVideoDetails)
  }

  loaderSection = isDark => (
    <div className="loader-container" data-testid="loader">
      <Loader
        type="ThreeDots"
        color={isDark ? '#ffffff' : '#00306e'}
        height="50"
        width="50"
      />
    </div>
  )

  successView = isDark => {
    const {trendingVideos} = this.state
    return (
      <>
        <HeadingContainer isDark={isDark}>
          <SavedVideosLogoCont isDark={isDark}>
            <FaFireAlt size={25} color="#ff0000" />
          </SavedVideosLogoCont>
          <h1>Trending</h1>
        </HeadingContainer>
        <TrendingVideoContainer>
          {trendingVideos.map(eachVideo => (
            <TrendingVideoItem video={eachVideo} key={eachVideo.id} />
          ))}
        </TrendingVideoContainer>
      </>
    )
  }

  render() {
    return (
      <WatchContext.Consumer>
        {value => {
          const {isDark, activeSidebar, changeActiveSidebar} = value
          const {renderStatus} = this.state

          return (
            <TrendingContainer isDark={isDark} data-testid="trending">
              <Header />
              <BgContainer>
                <Sidebar
                  isDark={isDark}
                  activeSidebar={activeSidebar}
                  changeActiveSidebar={changeActiveSidebar}
                />
                <ContentContainer isDark={isDark}>
                  {renderStatus === renderViewConstant.loading
                    ? this.loaderSection(isDark)
                    : this.successView(isDark)}
                </ContentContainer>
              </BgContainer>
            </TrendingContainer>
          )
        }}
      </WatchContext.Consumer>
    )
  }
}

export default TrendingVideos
