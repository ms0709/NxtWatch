import {formatDistanceToNow, parse} from 'date-fns'
import {Component} from 'react'
import Cookies from 'js-cookie'
import ReactPlayer from 'react-player'
import {MdPlaylistAdd} from 'react-icons/md'
import {AiTwotoneLike, AiTwotoneDislike} from 'react-icons/ai'
import WatchContext from '../../context/WatchContext'
import {
  VideoItemDetailsContainer,
  BgContainer,
  ContentContainer,
  VideoPlayer,
  Title,
  VideoInfo,
  ViewsContainer,
  Year,
  View,
  Row,
  LikeBtn,
  DislikeBtn,
  Line,
  ChannelLogo,
  ChannelContainer,
  ChannelInfo,
  ChannelName,
  ChannelSub,
  Descripiton,
  SaveBtn,
} from './styledComponents'
import Header from '../Header'
import Sidebar from '../Sidebar'

const renderStatusConstant = {
  loading: 'LOADING',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

let savedVideosList = []

class Videos extends Component {
  state = {
    videoDetail: [],
    renderStatus: renderStatusConstant.loading,
    isLike: false,
    isDislike: false,
    isSaved: false,
  }

  componentDidMount() {
    this.getVideoDetails()
  }

  getVideoDetails = async () => {
    const {match} = this.props
    const {id} = match.params
    this.setState({renderStatus: renderStatusConstant.loading})
    const url = `https://apis.ccbp.in/videos/${id}`
    const jwtToken = Cookies.get('jwt_token')
    const options = {
      method: 'GET',
      headers: {Authorization: `Bearer ${jwtToken}`},
    }
    const response = await fetch(url, options)
    const data = await response.json()
    if (response.ok) {
      const videoDetail = data.video_details
      const formatedVideoDetails = {
        channel: {
          name: videoDetail.channel.name,
          profileImageUrl: videoDetail.channel.profile_image_url,
          subscriberCount: videoDetail.channel.subscriber_count,
        },
        description: videoDetail.description,
        id: videoDetail.id,
        publishedAt: videoDetail.published_at,
        thumbnailUrl: videoDetail.thumbnail_url,
        title: videoDetail.title,
        videoUrl: videoDetail.video_url,
        viewCount: videoDetail.view_count,
      }

      this.setState(prevState => {
        const videoExist = savedVideosList.some(eachId => eachId.id === id)

        if (videoExist) {
          return {
            videoDetail: formatedVideoDetails,
            renderStatus: renderStatusConstant.success,
            isSaved: !prevState.isSaved,
          }
        }
        return {
          videoDetail: formatedVideoDetails,
          renderStatus: renderStatusConstant.success,
        }
      })
    } else {
      this.setState({renderStatus: renderStatusConstant.failure})
    }
  }

  onClickLike = () => {
    this.setState({isLike: true, isDislike: false})
  }

  onClickDislike = () => {
    this.setState(prevState => {
      if (prevState.isLike) {
        return {isDislike: true, isLike: false}
      }
      return false
    })
  }

  render() {
    const {videoDetail, renderStatus, isLike, isSaved, isDislike} = this.state
    // console.log(renderStatus)
    const {channel} = videoDetail

    const getYear = videoDetail.publishedAt
      ? formatDistanceToNow(
          parse(videoDetail.publishedAt, 'MMM dd, yyyy', new Date()),
        )
      : ''
    console.log(getYear)
    const year = getYear.includes('year') ? getYear.split(' ')[1] : '0'

    return (
      <WatchContext.Consumer>
        {value => {
          const {
            isDark,
            activeSidebar,
            changeActiveSidebar,
            addSavedVideos,
            savedVideos,
          } = value

          savedVideosList = savedVideos

          const onClickSave = () => {
            this.setState({isSaved: true})
            addSavedVideos(videoDetail)
          }

          return (
            <VideoItemDetailsContainer
              data-testid="videoItemDetails"
              isDark={isDark}
            >
              <Header />
              <BgContainer>
                <Sidebar
                  isDark={isDark}
                  activeSidebar={activeSidebar}
                  changeActiveSidebar={changeActiveSidebar}
                />
                <ContentContainer isDark={isDark}>
                  <VideoPlayer>
                    <ReactPlayer
                      width={1050}
                      height={500}
                      url={videoDetail.videoUrl}
                      controls
                    />
                  </VideoPlayer>
                  <Title>{videoDetail.title}</Title>
                  <VideoInfo>
                    <ViewsContainer>
                      <View>{videoDetail.viewCount} views</View>
                      <Year>{year} years ago</Year>
                    </ViewsContainer>
                    <ViewsContainer>
                      <Row>
                        <LikeBtn
                          type="button"
                          isLike={isLike}
                          isDislike={isDislike}
                          onClick={this.onClickLike}
                        >
                          <AiTwotoneLike size={20} /> Like
                        </LikeBtn>
                      </Row>
                      <Row>
                        <DislikeBtn
                          type="button"
                          isLike={isLike}
                          isDislike={isDislike}
                          onClick={this.onClickDislike}
                        >
                          <AiTwotoneDislike size={20} /> Dislike
                        </DislikeBtn>
                      </Row>
                      <Row>
                        <SaveBtn
                          type="button"
                          isSaved={isSaved}
                          onClick={onClickSave}
                        >
                          <MdPlaylistAdd size={20} />
                          {isSaved ? 'Saved' : 'Save'}
                        </SaveBtn>
                      </Row>
                    </ViewsContainer>
                  </VideoInfo>
                  <Line />
                  <ChannelContainer>
                    {channel && channel.profileImageUrl ? (
                      <ChannelLogo
                        src={channel.profileImageUrl}
                        alt="channel logo"
                      />
                    ) : (
                      ''
                    )}
                    <ChannelInfo>
                      {channel && channel.name ? (
                        <ChannelName>{channel.name}</ChannelName>
                      ) : (
                        ''
                      )}
                      {channel && channel.subscriberCount ? (
                        <ChannelSub>
                          {channel.subscriberCount} subscribers
                        </ChannelSub>
                      ) : (
                        ''
                      )}
                    </ChannelInfo>
                  </ChannelContainer>
                  <Descripiton>{videoDetail.description}</Descripiton>
                </ContentContainer>
              </BgContainer>
            </VideoItemDetailsContainer>
          )
        }}
      </WatchContext.Consumer>
    )
  }
}

export default Videos
