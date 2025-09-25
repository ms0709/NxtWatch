import WatchContext from '../../context/WatchContext'
import {
  NotFoundContainer,
  NotFoundImg,
  BgContainer,
  ContentContainer,
  About,
} from './styledComponents'
import Header from '../Header'
import Sidebar from '../Sidebar'

const NotFound = () => (
  <WatchContext.Consumer>
    {value => {
      const {isDark, activeSidebar, changeActiveSidebar} = value

      return (
        <NotFoundContainer isDark={isDark}>
          <Header />
          <BgContainer>
            <Sidebar
              isDark={isDark}
              activeSidebar={activeSidebar}
              changeActiveSidebar={changeActiveSidebar}
            />
            <ContentContainer isDark={isDark}>
              <NotFoundImg
                src={
                  isDark
                    ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-not-found-dark-theme-img.png'
                    : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-not-found-light-theme-img.png'
                }
                alt="not found"
              />
              <h1>Page Not Found</h1>
              <About>We are sorry, the page you </About>
            </ContentContainer>
          </BgContainer>
        </NotFoundContainer>
      )
    }}
  </WatchContext.Consumer>
)

export default NotFound
