import {Link} from 'react-router-dom'
import {formatDistanceToNow, parse} from 'date-fns'
import {
  VideoItemContainer,
  SavedVideoThumbnail,
  SavedVideoTitle,
  Row,
  ViewsContainer,
  ChannelName,
} from './styledComponents'
import WatchContext from '../../context/WatchContext'

const TrendingVideoItem = props => (
  <WatchContext.Consumer>
    {value => {
      const {isDark} = value
      const {video} = props
      const getYear = video.publishedAt
        ? formatDistanceToNow(
            parse(video.publishedAt, 'MMM dd, yyyy', new Date()),
          )
        : ''
      console.log(getYear)
      const year = getYear.includes('year') ? getYear.split(' ')[1] : '0'

      return (
        <VideoItemContainer>
          <Link to={`/videos/${video.id}`} className="nav-link">
            <Row>
              <SavedVideoThumbnail
                src={video.thumbnailUrl}
                alt="video thumbnail"
              />
              <div>
                <SavedVideoTitle isDark={isDark}>{video.title}</SavedVideoTitle>
                <ChannelName>{video.channel.name} views</ChannelName>
                <ViewsContainer isDark={isDark}>
                  <p>{video.viewCount}</p>
                  <p>{year} years ago</p>
                </ViewsContainer>
              </div>
            </Row>
          </Link>
        </VideoItemContainer>
      )
    }}
  </WatchContext.Consumer>
)

export default TrendingVideoItem
