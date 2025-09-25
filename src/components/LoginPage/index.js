import {Component} from 'react'
import Cookies from 'js-cookie'
import {Redirect} from 'react-router-dom'
import {
  LoginContainer,
  LoginFormContainer,
  Label,
  Inputs,
  LoginLogoImg,
  CheckBoxContainer,
  CheckBoxPassword,
  LoginBtn,
  ErrorMsg,
} from './styledComponents'

class LoginPage extends Component {
  state = {
    username: '',
    password: '',
    passwordType: 'password',
    errorMsg: '',
    showError: false,
  }

  onChangeUsername = event => {
    this.setState({username: event.target.value})
  }

  onChangePassword = event => {
    this.setState({password: event.target.value})
  }

  onShowPassword = event => {
    if (event.target.checked) {
      this.setState({passwordType: 'text'})
    } else {
      this.setState({passwordType: 'password'})
    }
  }

  renderForm = () => {
    const {username, password, passwordType, showError, errorMsg} = this.state
    return (
      <>
        <div>
          <Label htmlFor="username">USERNAME</Label>
          <br />
          <Inputs
            type="text"
            placeholder="Username"
            id="username"
            onChange={this.onChangeUsername}
            value={username}
          />
        </div>
        <div>
          <Label htmlFor="password">PASSWORD</Label>
          <br />
          <Inputs
            type={passwordType}
            placeholder="Password"
            isPassword
            id="passwrod"
            onChange={this.onChangePassword}
            value={password}
          />
          <CheckBoxContainer>
            <CheckBoxPassword
              type="checkbox"
              id="showPassword"
              onChange={this.onShowPassword}
            />
            <Label htmlFor="showPassword">Show Password</Label>
          </CheckBoxContainer>
        </div>
        <LoginBtn type="submit">Login</LoginBtn>
        {showError ? <ErrorMsg>*{errorMsg}</ErrorMsg> : null}
      </>
    )
  }

  onSubmitSuccess = data => {
    this.setState({showError: false})
    const jwtToken = data.jwt_token
    Cookies.set('jwt_token', jwtToken, {expires: 30})
    const {history} = this.props
    history.replace('/')
  }

  onSubmitFailure = data => {
    this.setState({errorMsg: data.error_msg, showError: true})
  }

  onSubmitLogin = async event => {
    event.preventDefault()
    const {username, password} = this.state
    const userDetails = {username, password}
    const url = 'https://apis.ccbp.in/login'
    const options = {method: 'POST', body: JSON.stringify(userDetails)}
    const response = await fetch(url, options)
    const data = await response.json()
    console.log(data)
    if (response.ok) {
      this.onSubmitSuccess(data)
    } else {
      this.onSubmitFailure(data)
    }
  }

  render() {
    const jwtToken = Cookies.get('jwt_token')
    if (jwtToken !== undefined) {
      return <Redirect to="/" />
    }
    return (
      <LoginContainer>
        <LoginFormContainer onSubmit={this.onSubmitLogin}>
          <LoginLogoImg
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
            alt="logo"
          />
          {this.renderForm()}
        </LoginFormContainer>
      </LoginContainer>
    )
  }
}

export default LoginPage
