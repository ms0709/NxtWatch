import styled from 'styled-components'

export const VideoContainer = styled.div`
  display: flex;
  flex-direction: Column;
  justify-content: space-between;
  align-items: flex-start;
  width: 380px;
  height: 400px;
  padding: 10px;
  margin-bottom: 30px;
  cursor: pointer;
`
export const Thumbnail = styled.img`
width: 100%;`

export const DetailsContainer = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  width: 100%;
  margin-top: 10px;
  gap: 20px;
`

export const ChennalLogo = styled.img`
  width: 40px;
`
export const Details = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
`
export const Title = styled.p`
  font-size: 17px;
  font-weight: 500;
  margin: 0px;
  color: ${props => (props.isDark ? '#f9f9f9' : '#212121')}
`
export const VideoDetails = styled.p`
  color: #909090;
  margin-top: 10px;
  font-size: 14px;
`
export const Row = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 20px;
`
