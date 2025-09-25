import {Link} from 'react-router-dom'
// import Cookies from 'js-cookie'
import {FaMoon} from 'react-icons/fa'
import {BsBrightnessHigh} from 'react-icons/bs'
import WatchContext from '../../context/WatchContext'
import LogoutPopup from '../LogoutPopup'
import {
  HeaderContainer,
  LogoImg,
  HeaderOptionContainer,
  ThemBtn,
  ProfileImg,
} from './styledComponents'

const Header = props => (
  <WatchContext.Consumer>
    {value => {
      const {isDark, changeTheme} = value

      return (
        <HeaderContainer isDark={isDark}>
          {isDark ? (
            <Link to="/" className="nav-link">
              <LogoImg
                src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png"
                alt="website logo"
              />
            </Link>
          ) : (
            <Link to="/" className="nav-link">
              <LogoImg
                src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
                alt="website logo"
              />
            </Link>
          )}
          <HeaderOptionContainer>
            {isDark ? (
              <ThemBtn
                type="button"
                data-testid="theme"
                isDark={isDark}
                onClick={changeTheme}
              >
                <BsBrightnessHigh size={25} />
              </ThemBtn>
            ) : (
              <ThemBtn
                type="button"
                data-testid="theme"
                isDark={isDark}
                onClick={changeTheme}
              >
                <FaMoon size={25} />
              </ThemBtn>
            )}
            <ProfileImg
              src="https://assets.ccbp.in/frontend/react-js/nxt-watch-profile-img.png"
              alt="profile"
            />
            <LogoutPopup />
          </HeaderOptionContainer>
        </HeaderContainer>
      )
    }}
  </WatchContext.Consumer>
)

export default Header
