import styled from 'styled-components'

export const SidebarContainer = styled.div`
  width: 20%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  background-color: ${props => (props.isDark ? '#212121' : '#ffffff')};
  height: 90vh;
`
export const SidebarItemList = styled.ul`
  list-style: none;
  padding: 0px;
  height: 100%;
  
`
export const ContectUsContainer = styled.div`
  padding: 20px 10px;
  color: ${props => (props.isDark ? '#f1f1f1' : '#181818')};
`
export const ContactUsTxt = styled.p`
  font-size: 15px;
  font-weight: 600;
`
export const SocialMedias = styled.div`
  display: flex;
  flex-direction: row;
  align-items:center;
  width: 100%;
  gap: 10px;
`
export const SocialMediaImg = styled.img`
  width: 40px;
`
export const About = styled.p`
  font-size: 15px;
  font-weight: 500;
  line-height: 1.5;
`
