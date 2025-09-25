import styled from 'styled-components'

export const LoginContainer = styled.div`
  height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  font-family: "Roboto";
`
export const LoginFormContainer = styled.form`
  
  box-shadow: 0px 4px 16px 0px #efefef;
  padding: 50px;
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  align-items: center;
`
export const LoginLogoImg = styled.img`
  width: 200px;
   margin-bottom: 40px;
`
export const Label = styled.label`
  color: #475569;
  font-weight: 500;
`
export const Inputs = styled.input`
  width: 400px;
  height: 40px;
  margin-bottom: ${props => (props.isPassword ? '10px' : '20px')};
  border: 2px solid #f1f5f9;
  border-radius: 5px;
  padding: 10px;
  align-self: flex-start;
`
export const CheckBoxContainer = styled.div`
  display:flex;
  flex-direction:row;
  align-items: center;
  color: #475569;
  gap:10px;
  cursor: pointer;
  
`
export const CheckBoxPassword = styled.input`
  height: 15px;
  width: 15px;
`
export const LoginBtn = styled.button`
  background-color:  #3b82f6;
  color: #ffffff;
  border-radius: 10px;
  padding: 5px;
  width: 400px;
  height: 40px;
  border: none;
  outline: none;
  margin-top: 20px;
  cursor: pointer;

`
export const ErrorMsg = styled.p`
  color: #ff0000;
  align-self: flex-start;
`
