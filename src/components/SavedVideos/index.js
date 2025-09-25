import {FaFireAlt} from 'react-icons/fa'
import WatchContext from '../../context/WatchContext'
import {
  SavedVideosContainer,
  BgContainer,
  ContentContainer,
  HeadingContainer,
  SavedVideosLogoCont,
  SavedVideoContainer,
  FailureContainer,
  NoSavedImg,
  NoSaveHeading,
  NoSaveAbout,
} from './styledComponents'
import Header from '../Header'
import Sidebar from '../Sidebar'
import SavedVideoItem from '../SavedVideoItem'

const SavedVideos = () => (
  <WatchContext.Consumer>
    {value => {
      const {isDark, activeSidebar, savedVideos, changeActiveSidebar} = value

      const successView = () => (
        <>
          <HeadingContainer isDark={isDark}>
            <SavedVideosLogoCont isDark={isDark}>
              <FaFireAlt size={25} color="#ff0000" />
            </SavedVideosLogoCont>
            <h1>Saved Videos</h1>
          </HeadingContainer>
          <SavedVideoContainer>
            {savedVideos.map(eachVideo => (
              <SavedVideoItem video={eachVideo} key={eachVideo.id} />
            ))}
          </SavedVideoContainer>
        </>
      )
      const noDataView = () => (
        <FailureContainer>
          <NoSavedImg
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-saved-videos-img.png"
            alt="no saved video"
          />
          <NoSaveHeading>No saved videos found</NoSaveHeading>
          <NoSaveAbout>
            You can save your videos while watching them
          </NoSaveAbout>
        </FailureContainer>
      )

      return (
        <SavedVideosContainer data-testid="savedVideos" isDark={isDark}>
          <Header />
          <BgContainer>
            <Sidebar
              isDark={isDark}
              activeSidebar={activeSidebar}
              changeActiveSidebar={changeActiveSidebar}
            />
            <ContentContainer isDark={isDark}>
              {savedVideos.length === 0 ? noDataView() : successView()}
            </ContentContainer>
          </BgContainer>
        </SavedVideosContainer>
      )
    }}
  </WatchContext.Consumer>
)

export default SavedVideos
