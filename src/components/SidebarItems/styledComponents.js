import styled from 'styled-components'

export const SidebarItem = styled.li`
  background-color: ${props => props.activeSidebar && '#ebebeb'};
  background-color: ${props =>
    props.activeSidebar && props.isDark ? '#424242' : ''};
  margin-bottom: 20px;
  margin-left: 0px;
  padding-left: 10px
  margin-top: 0px;
`
// #424242
export const SidebarBtn = styled.button`
  background-color: transparent;
  border: none;
  outline: none;
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 10px;
  color: ${props => (props.activeSidebar ? '#ff0000' : '#64748b')};
  color: ${props => props.isDark && '#f1f1f1'};
  color: ${props => (props.isDark && props.activeSidebar ? '#ff0000' : '')};
  cursor: pointer;
  width: 100%;
`
export const SidebarName = styled.p`
  color: ${props => (props.activeSidebar ? '#181818' : null)};
  color: ${props => (props.isDark ? '#f1f1f1' : '#181818')};
  font-size: 16px;
  font-weight: ${props => (props.activeSidebar ? 600 : null)};
`
