import styled from 'styled-components'

export const HomeContainer = styled.div`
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

export const BannerContainer = styled.div`
  background-image: url('https://assets.ccbp.in/frontend/react-js/nxt-watch-banner-bg.png');
  height: 200px;
  width: 100%;
  background-size: cover;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: flex-start;
  padding: 20px;
`
export const LogoImg = styled.img`
  width: 100px;
`
export const CloseBtn = styled.button`
  background-color: transparent;
  border: none;
  outline: none;
  cursor: pointer;
`
export const BannerDescription = styled.p`
  color: #000000;
  font-size: 15px;
  width: 300px;
  line-height: 1.5;
`
export const BannerBtn = styled.button`
  height: 30px;
  width: 100px;
  border: 1px solid #000000;
  background-color: transparent;
  cursor: pointer;
`
export const SearchInput = styled.input`
  border: 1px solid #818181;
  padding: 10px;
  width: 300px;
  height: 30px;
`
export const SearchContainer = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  margin-top: 10px;
  padding-left: 40px;
`
export const SearchBtn = styled.button`
  height: 30px;
  width: 60px;  
  border: 1px solid #818181;
  cursor: pointer;
`
export const VideosContainer = styled.ul`
  padding: 30px;
  list-style: none;
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  flex-wrap: wrap;
`
export const FailureImg = styled.img`
  width: 300px;`

export const FailureContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100%;
  padding: 20px;
  padding-top: 10px;
`
export const FailureHeading = styled.h1`
  color:${props => (props.isDark ? '#ffffff' : '#818181')};
  font-size: 20px;
`
export const FailureAbout = styled.p`
  color: #909090;
  font-weight: 500;
  font-size: 18px;
  text-align: center;
`
export const RetryBtn = styled.button`
  background-color: #00306e;
  color: #ffffff;
  width: 80px;
  height: 40px;
  border: none;
  outline: none;
  cursor: pointer;

`
