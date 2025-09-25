import Popup from 'reactjs-popup'
import {withRouter} from 'react-router-dom'
import Cookies from 'js-cookie'
import WatchContext from '../../context/WatchContext'
import {PopupContainer, LogoutBtn, Row, Btn} from './styledComponents'

const LogoutPopup = props => (
  <WatchContext.Consumer>
    {value => {
      const {isDark} = value
      const onLogout = () => {
        const {history} = props
        Cookies.remove('jwt_token')
        history.replace('/login')
      }

      return (
        <PopupContainer isDark={isDark}>
          <Popup
            trigger={
              <LogoutBtn type="button" isDark={isDark}>
                Logout
              </LogoutBtn>
            }
          >
            {close => (
              <>
                <div>
                  <p>Are you sure, you want to logout</p>
                </div>
                <Row>
                  <Btn type="button" cancel onClick={() => close()}>
                    Cancel
                  </Btn>
                  <Btn type="button" onClick={onLogout}>
                    Confirm
                  </Btn>
                </Row>
              </>
            )}
          </Popup>
        </PopupContainer>
      )
    }}
  </WatchContext.Consumer>
)

export default withRouter(LogoutPopup)
