import {formatDistanceToNow} from 'date-fns'
import {Link} from 'react-router-dom'

import {
  VideoContainer,
  Thumbnail,
  DetailsContainer,
  ChennalLogo,
  Details,
  Title,
  VideoDetails,
  Row,
} from './styledComponents'

const VideoItems = props => {
  const {video, isDark} = props
  // console.log(video)
  const getYear = formatDistanceToNow(new Date(video.publishedAt))
  const year = getYear.split(' ')

  return (
    <Link to={`/videos/${video.id}`} className="nav-link">
      <VideoContainer>
        <Thumbnail src={video.thumbnailUrl} alt="video thumbnail" />
        <DetailsContainer>
          <ChennalLogo src={video.channel.profileImageUrl} alt="channel logo" />
          <Details>
            <Title isDark={isDark}>{video.title}</Title>
            <VideoDetails>{video.channel.name}</VideoDetails>
            <Row>
              <VideoDetails>{year[1]} years ago</VideoDetails>
              <VideoDetails>{video.viewCount} views</VideoDetails>
            </Row>
          </Details>
        </DetailsContainer>
      </VideoContainer>
    </Link>
  )
}

export default VideoItems
