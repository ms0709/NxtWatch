import {Switch, Route, Redirect} from 'react-router-dom'
import {Component} from 'react'
import ProtectedRoute from './components/ProtectedRoute'
import LoginPage from './components/LoginPage'
import Home from './components/Home'
import Videos from './components/Videos'
import './App.css'
import WatchContext from './context/WatchContext'
import SavedVideos from './components/SavedVideos'
import TrendingVideos from './components/TrendingVideos'
import NotFound from './components/NotFound'
import Gaming from './components/Gaming'

// Replace your code here
class App extends Component {
  state = {
    isDark: false,
    activeSidebar: 'HOME',
    savedVideos: [],
  }

  changeTheme = () => {
    this.setState(prevState => ({isDark: !prevState.isDark}))
  }

  changeActiveSidebar = sidebarId => {
    this.setState({activeSidebar: sidebarId})
  }

  addSavedVideos = savedVideo => {
    this.setState(prevState => {
      const videoExist = prevState.savedVideos.some(
        eachVideo => eachVideo.id === savedVideo.id,
      )
      if (!videoExist) {
        return {
          savedVideos: [...prevState.savedVideos, savedVideo],
        }
      }
      return {savedVideos: prevState.savedVideos}
    })
  }

  render() {
    const {isDark, activeSidebar, savedVideos} = this.state
    console.log(savedVideos)
    return (
      <WatchContext.Provider
        value={{
          isDark: isDark,
          changeTheme: this.changeTheme,
          changeActiveSidebar: this.changeActiveSidebar,
          activeSidebar: activeSidebar,
          savedVideos: savedVideos,
          addSavedVideos: this.addSavedVideos,
        }}
      >
        <Switch>
          <Route exact path="/login" component={LoginPage} />
          <ProtectedRoute exact path="/" component={Home} />
          <ProtectedRoute exact path="/videos/:id" component={Videos} />
          <ProtectedRoute exact path="/saved-videos" component={SavedVideos} />
          <ProtectedRoute exact path="/trending" component={TrendingVideos} />
          <ProtectedRoute exact path="/gaming" component={Gaming} />
          <Route exact path="/not-found" component={NotFound} />
          <Redirect to="/not-found" />
        </Switch>
      </WatchContext.Provider>
    )
  }
}
export default App
