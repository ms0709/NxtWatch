import styled from 'styled-components'

export const TrendingContainer = styled.div`
  height: 100vh;
  width: 100%;
  font-family: 'Roboto';
  background-color: ${props => (props.isDark ? '#212121' : '#f9f9f9')};
  color: ${props => (props.isDark ? '#f9f9f9' : '#212121')};
`
export const BgContainer = styled.div`
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  width: 100%;
  padding: 0px;
`
export const ContentContainer = styled.div`
  width: 90%;
  height: 90vh;
  background-color: ${props => (props.isDark ? '#000000' : '#f9f9f9')};
  color: ${props => (props.isDark ? '#f9f9f9' : '#212121')};
  overflow-y: scroll;
`
export const HeadingContainer = styled.div`
  background-color: ${props => (props.isDark ? '#181818' : '#f1f1f1')};
  display: flex;
  flex-direction: row;
  align-items: center;
  height: 20%;
  align-self: stretch;
  padding: 30px;
  gap: 30px;
`
export const SavedVideosLogoCont = styled.div`
  width: 80px;
  height: 80px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  border-radius: 50px;
  background-color: ${props => (props.isDark ? '#000000' : '#ffffff')};
  `
export const TrendingVideoContainer = styled.ul`
  list-style: none;
  height: 100%;
  align-self: flex-start;
`
