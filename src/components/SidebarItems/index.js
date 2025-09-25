import {Link} from 'react-router-dom'
import {SidebarItem, SidebarBtn, SidebarName} from './styledComponents'

const SidebarItems = props => {
  const {sidebar, activeSidebar, changeActiveSidebar, isDark} = props
  const onChangeActiveSidebar = () => {
    changeActiveSidebar(sidebar.id)
  }
  return (
    <Link to={sidebar.path} className="nav-link">
      <SidebarItem activeSidebar={activeSidebar === sidebar.id} isDark={isDark}>
        <SidebarBtn
          type="button"
          activeSidebar={activeSidebar === sidebar.id}
          onClick={onChangeActiveSidebar}
          isDark={isDark}
        >
          {sidebar.icons}
          <SidebarName
            activeSidebar={activeSidebar === sidebar.id}
            isDark={isDark}
          >
            {sidebar.displayText}
          </SidebarName>
        </SidebarBtn>
      </SidebarItem>
    </Link>
  )
}

export default SidebarItems
