import React from 'react'

const WatchContext = React.createContext({
  isDark: false,
  changeTheme: () => {},
  activeSidebar: 'HOME',
  changeActiveSidebar: () => {},
  savedVideo: [],
  addSavedVideos: () => {},
})

export default WatchContext
