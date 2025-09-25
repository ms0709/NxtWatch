import styled from 'styled-components'

export const HeaderContainer = styled.div`
  background-color: ${props => (props.isDark ? '#212121' : '#ffffff')};
  height: 10%;
  padding: 20px;
  padding-right: 30px;
  display: flex;
  flex-direction: row;
  justify-content:space-between;
  align-items: center;
  border-bottom: 1px solid ${props => (props.isDark ? null : '#e2e8f0')};
`
export const LogoImg = styled.img`
  width: 100px;
`
export const HeaderOptionContainer = styled.ul`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  width: 300px;
`
export const ThemBtn = styled.button`
  background-color: transparent;
  border: none;
  outline: none;
  cursor: pointer;
  color: ${props => (props.isDark ? '#ffffff' : '#000000')};
`
export const ProfileImg = styled.img`
  width: 25px;
`
