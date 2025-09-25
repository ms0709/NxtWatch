import styled from 'styled-components'

export const PopupContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background-color: ${props => (props.isDark ? '#212121' : '#909090')}
  color: ${props => (props.isDark ? '#909090' : '#212121')}
`
export const LogoutBtn = styled.button`
  background-color: transparent;
  border: 1px solid ${props => (props.isDark ? '#ffffff' : '#3b82f6')};
  color:  ${props => (props.isDark ? '#ffffff' : '#3b82f6')};
  width: 100px;
  height: 30px;
  cursor: pointer;
`
export const Row = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
`
export const Btn = styled.button`
  width: 100px;
  height: 40px;
`
