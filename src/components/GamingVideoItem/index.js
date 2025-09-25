import {Link} from 'react-router-dom'
import {
  VideoItemContainer,
  GamingThnumbnail,
  Title,
  About,
} from './styledComponents'
import WatchContext from '../../context/WatchContext'

const GamingVideoItem = props => (
  <WatchContext.Consumer>
    {value => {
      const {isDark} = value
      const {video} = props
      return (
        <VideoItemContainer>
          <Link to={`/videos/${video.id}`} className="nav-link">
            <GamingThnumbnail src={video.thumbnaiUrl} alt="video thumbnail" />
            <Title isDark={isDark}>{video.title}</Title>
            <About>{video.viewCount} watching worldwide</About>
          </Link>
        </VideoItemContainer>
      )
    }}
  </WatchContext.Consumer>
)

export default GamingVideoItem
