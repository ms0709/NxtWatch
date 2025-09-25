import {MdPlaylistAdd, MdHome} from 'react-icons/md'
import {FaFireAlt} from 'react-icons/fa'
import {SiYoutubegaming} from 'react-icons/si'
import SidebarItems from '../SidebarItems'
import {
  ContectUsContainer,
  ContactUsTxt,
  SocialMedias,
  SidebarItemList,
  About,
  SidebarContainer,
  SocialMediaImg,
} from './styledComponents'

const sidebarItemList = [
  {id: 'HOME', displayText: 'Home', icons: <MdHome size={25} />, path: '/'},
  {
    id: 'TRENDING',
    displayText: 'Trending',
    icons: <FaFireAlt size={25} />,
    path: '/trending',
  },
  {
    id: 'GAMING',
    displayText: 'Gaming',
    icons: <SiYoutubegaming size={25} />,
    path: '/gaming',
  },
  {
    id: 'SAVED',
    displayText: 'Saved videos',
    icons: <MdPlaylistAdd size={25} />,
    path: '/saved-videos',
  },
]

const Sidebar = props => {
  const {isDark, activeSidebar, changeActiveSidebar} = props
  return (
    <SidebarContainer isDark={isDark}>
      <SidebarItemList>
        {sidebarItemList.map(eachBar => (
          <SidebarItems
            sidebar={eachBar}
            key={eachBar.id}
            activeSidebar={activeSidebar}
            changeActiveSidebar={changeActiveSidebar}
            isDark={isDark}
          />
        ))}
      </SidebarItemList>
      <ContectUsContainer isDark={isDark}>
        <ContactUsTxt>CONTACT US</ContactUsTxt>
        <SocialMedias>
          <SocialMediaImg
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-facebook-logo-img.png"
            alt="facebook logo"
          />
          <SocialMediaImg
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-twitter-logo-img.png"
            alt="twitter logo"
          />
          <SocialMediaImg
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-linked-in-logo-img.png"
            alt="linked in logo"
          />
        </SocialMedias>
        <About>Enjoy! Now to see your channels and recommendations!</About>
      </ContectUsContainer>
    </SidebarContainer>
  )
}

export default Sidebar
