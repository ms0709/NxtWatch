import styled from 'styled-components'

export const VideoItemContainer = styled.li`
  display: flex;
  flex-direction: row;
  align-items: center;
  margin-bottom: 20px;
`

export const SavedVideoThumbnail = styled.img`
  width: 400px;
`
export const SavedVideoTitle = styled.h1`
  color: ${props => (props.isDark ? '#ffffff' : '#000000')};
  font-size: 20px;
  width: 600px;
`
export const Row = styled.div`
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  gap: 20px;
`
export const ViewsContainer = styled.div`
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  gap: 20px;
  color: #909090
`
export const ChannelName = styled.p`
 color: #909090;
 margin: 0px;
`
