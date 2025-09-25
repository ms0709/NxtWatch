import styled from 'styled-components'

export const VideoItemContainer = styled.li`
  padding: 10px;
  margin-right: 10px;
  font-family: Roboto;
`
export const GamingThnumbnail = styled.img`
 width: 250px;
`
export const Title = styled.p`
 font-size: 18px;
 font-weight: 500;
 margin: 0px;
 color: ${props => (props.isDark ? '#ffffff' : '#000000')}
`
export const About = styled.p`
  font-size: 17px;
  color: #909090;
  margin-top: 8px;
`
