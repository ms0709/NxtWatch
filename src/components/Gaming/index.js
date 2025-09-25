import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import WatchContext from '../../context/WatchContext'
import GamingVideoItem from '../GamingVideoItem'
import {
  GamingContainer,
  BgContainer,
  ContentContainer,
  GamingListContainer,
} from './styledComponents'
import Header from '../Header'
import Sidebar from '../Sidebar'

const renderViewConstant = {
  loading: 'LOADING',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

class Gaming extends Component {
  state = {gamingVideos: [], renderStatus: renderViewConstant.loading}

  componentDidMount() {
    this.getGamingVideos()
  }

  getGamingVideos = async () => {
    const jwtToken = Cookies.get('jwt_token')
    const url = 'https://apis.ccbp.in/videos/gaming'
    const options = {headers: {Authorization: `Bearer ${jwtToken}`}}
    const response = await fetch(url, options)
    const data = await response.json()
    console.log(data)
    const videoDetails = data.videos
    const gamingVideosList = videoDetails.map(eachVideo => ({
      id: eachVideo.id,
      title: eachVideo.title,
      thumbnaiUrl: eachVideo.thumbnail_url,
      viewCount: eachVideo.view_count,
    }))
    this.setState({
      gamingVideos: gamingVideosList,
      renderStatus: renderViewConstant.success,
    })
    console.log(gamingVideosList)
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
    const {gamingVideos} = this.state

    return (
      <GamingListContainer isDark={isDark}>
        {gamingVideos.map(eachVideo => (
          <GamingVideoItem video={eachVideo} key={eachVideo.id} />
        ))}
      </GamingListContainer>
    )
  }

  render() {
    return (
      <WatchContext.Consumer>
        {value => {
          const {isDark, activeSidebar, changeActiveSidebar} = value
          const {renderStatus} = this.state
          return (
            <GamingContainer isDark={isDark} data-testid="gaming">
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
            </GamingContainer>
          )
        }}
      </WatchContext.Consumer>
    )
  }
}

export default Gaming
