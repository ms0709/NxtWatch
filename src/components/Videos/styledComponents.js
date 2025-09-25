import styled from 'styled-components'

export const VideoItemDetailsContainer = styled.div`
  height: 100vh;
  background-color: ${props => (props.isDark ? '#212121' : '#f9f9f9')};
  color: ${props => (props.isDark ? '#f9f9f9' : '#212121')};
  font-family: Roboto;
`
export const BgContainer = styled.div`
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  width: 100%;
  height: 60vh;
`
export const ContentContainer = styled.div`
  width: 90%;
  height: 90vh;
  background-color: ${props => (props.isDark ? '#212121' : '#f9f9f9')};
  color: ${props => (props.isDark ? '#f9f9f9' : '#212121')};
  overflow-y: scroll;
  padding: 35px;
`
export const VideoPlayer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 100%;
`
export const Title = styled.p`
  font-size: 20px;
  font-weight: 500;
`
export const VideoInfo = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
`
export const ViewsContainer = styled.div`
  display: flex;
  flex-direction: row;
  gap: 20px;
  align-items: center;
  color: #909090;
`
export const Year = styled.p`
  font-size: 15px;
`

export const View = styled.p`
  font-size: 15px;
`
export const LikeBtn = styled.button`
  background-color: transparent;
  outline: none;
  border: none;
  cursor: pointer;
  color: ${props =>
    props.isLike === true && props.isDislike === false ? '#2563eb' : '#64748b'};
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 5px;
  padding-top:5px;
`

export const DislikeBtn = styled.button`
  background-color: transparent;
  outline: none;
  border: none;
  cursor: pointer;
  color: ${props =>
    props.isLike === false && props.isDislike === true ? '#2563eb' : '#64748b'};
  display: flex;
  flex-direction: row;
  gap: 5px;
  align-items: center;
`

export const SaveBtn = styled.button`
  background-color: transparent;
  outline: none;
  border: none;
  cursor: pointer;
  color: ${props => (props.isSaved ? '#2563eb' : '#64748b')};
  display: flex;
  flex-direction: row;
  gap: 5px;
  align-items: center;
`

export const Row = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
`
export const Line = styled.hr`
  width: 100%;
  color: #909090;
`

export const ChannelContainer = styled.div`
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  gap: 20px;
  margin-top: 20px;
`
export const ChannelLogo = styled.img`
  width: 40px;
`
export const ChannelInfo = styled.div`
  display: flex;
  flex-direction:column;
  align-items: flex-start;
`
export const ChannelName = styled.p`
  font-size: 18px;
  font-weight: 500;
  margin: 0px;
`

export const ChannelSub = styled.p`
  font-size: 15px;
  color: #909090;
  margin: 0px;
`
export const Descripiton = styled.p`
  font-size: 17px;
  line-height: 1.5;
`
