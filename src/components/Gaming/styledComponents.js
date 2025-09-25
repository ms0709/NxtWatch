import styled from 'styled-components'

export const GamingContainer = styled.div`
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
export const GamingListContainer = styled.ul`
  display: flex;
  flex-direction: row;
  aign-items: flex-start;
  flex-wrap: wrap;
  list-style: none;
`
