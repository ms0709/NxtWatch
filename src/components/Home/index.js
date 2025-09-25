import {AiOutlineClose} from 'react-icons/ai'
import Loader from 'react-loader-spinner'
import Cookies from 'js-cookie'
import {Component} from 'react'
import Header from '../Header'
import VideoItems from '../VideoItems'
import Sidebar from '../Sidebar'
import {
  BgContainer,
  ContentContainer,
  HomeContainer,
  BannerContainer,
  LogoImg,
  CloseBtn,
  BannerDescription,
  SearchInput,
  BannerBtn,
  SearchContainer,
  SearchBtn,
  VideosContainer,
  FailureContainer,
  FailureImg,
  FailureHeading,
  FailureAbout,
  RetryBtn,
} from './styledComponents'

import WatchContext from '../../context/WatchContext'

const renderViewConstant = {
  loading: 'LOADING',
  success: 'SUCCESS',
  failure: 'FAILURE',
  listEmpty: 'EMPTY',
}

class Home extends Component {
  state = {
    showBanner: true,
    renderStatus: renderViewConstant.loading,
    videos: [],
    search: '',
  }

  componentDidMount() {
    this.getVideos()
  }

  successResponse = data => {
    if (data.videos.length === 0) {
      this.setState({renderStatus: renderViewConstant.listEmpty})
    } else {
      const formatedVideoData = data.videos.map(eachVideo => ({
        channel: {
          name: eachVideo.channel.name,
          profileImageUrl: eachVideo.channel.profile_image_url,
        },
        id: eachVideo.id,
        publishedAt: eachVideo.published_at,
        thumbnailUrl: eachVideo.thumbnail_url,
        viewCount: eachVideo.view_count,
        title: eachVideo.title,
      }))
      this.setState({
        renderStatus: renderViewConstant.success,
        videos: formatedVideoData,
      })
    }
  }

  failureResponse = () => {
    this.setState({renderStatus: renderViewConstant.failure})
  }

  getVideos = async () => {
    this.setState({renderStatus: renderViewConstant.loading})
    const jwtToken = Cookies.get('jwt_token')
    const {search} = this.state
    const url = `https://apis.ccbp.in/videos/all?search=${search}`
    const options = {
      method: 'GET',
      headers: {Authorization: `Bearer ${jwtToken}`},
    }
    const response = await fetch(url, options)
    const data = await response.json()
    if (response.ok) {
      this.successResponse(data)
    } else {
      this.failureResponse()
    }
  }

  closeBanner = () => {
    this.setState({showBanner: false})
  }

  bannerSection = () => (
    <BannerContainer data-testid="banner">
      <div>
        <LogoImg
          src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
          alt="nxt watch logo"
        />
        <BannerDescription>
          Buy Nxt Watch Premium prepad plans with UPI
        </BannerDescription>
        <BannerBtn>GET IT NOW</BannerBtn>
      </div>
      <CloseBtn data-testid="close" onClick={this.closeBanner}>
        <AiOutlineClose size={25} />
      </CloseBtn>
    </BannerContainer>
  )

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

  failureView = isDark => (
    <FailureContainer>
      <FailureImg
        src={
          isDark
            ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-dark-theme-img.png'
            : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png'
        }
        alt="failure view"
      />
      <FailureHeading isDark={isDark}>
        Oops! Something Went Wrong
      </FailureHeading>
      <FailureAbout>
        We are having some trouble to complete your request.
        <br /> Please try again.
      </FailureAbout>
      <RetryBtn type="button" onClick={this.getVideos}>
        Retry
      </RetryBtn>
    </FailureContainer>
  )

  successView = isDark => {
    const {videos} = this.state
    return (
      <VideosContainer>
        {videos.map(eachVideo => (
          <VideoItems video={eachVideo} key={eachVideo.id} isDark={isDark} />
        ))}
      </VideosContainer>
    )
  }

  onChangeSearchValue = event => {
    this.setState({search: event.target.value})
  }

  onClickSearch = () => {
    this.getVideos()
  }

  noSearchView = isDark => (
    <FailureContainer>
      <FailureImg
        src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-search-results-img.png"
        alt="no videos"
      />
      <FailureHeading isDark={isDark}>No Search results  found</FailureHeading>
      <FailureAbout>
        Try different key words or remove search filter
      </FailureAbout>
      <RetryBtn type="button" onClick={this.onClickSearch}>
        Retry
      </RetryBtn>
    </FailureContainer>
  )

  render() {
    const {showBanner, renderStatus} = this.state
    // console.log(videos)
    return (
      <WatchContext.Consumer>
        {value => {
          const {isDark, changeActiveSidebar, activeSidebar} = value
          const {search} = this.state
          return (
            <HomeContainer data-testid="home" isDark={isDark}>
              <Header />
              <BgContainer>
                <Sidebar
                  isDark={isDark}
                  activeSidebar={activeSidebar}
                  changeActiveSidebar={changeActiveSidebar}
                />

                <ContentContainer isDark={isDark}>
                  {showBanner ? this.bannerSection() : null}
                  <SearchContainer>
                    <SearchInput
                      type="search"
                      placeholder="Search"
                      onChange={this.onChangeSearchValue}
                      value={search}
                    />
                    <SearchBtn
                      type="button"
                      data-testid="searchButton"
                      onClick={this.onClickSearch}
                    >
                      Search
                    </SearchBtn>
                  </SearchContainer>
                  {renderStatus === renderViewConstant.loading &&
                    this.loaderSection(isDark)}
                  {renderStatus === renderViewConstant.listEmpty &&
                    this.noSearchView(isDark)}
                  {renderStatus === renderViewConstant.success &&
                    this.successView(isDark)}
                  {renderStatus === renderViewConstant.failure &&
                    this.failureView(isDark)}
                </ContentContainer>
              </BgContainer>
            </HomeContainer>
          )
        }}
      </WatchContext.Consumer>
    )
  }
}

export default Home
