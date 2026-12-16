import { Navigate, Route, Routes } from 'react-router-dom';
import { StoreProvider } from './store';
import Layout from './components/Layout';
import Feed from './components/Feed';
import CreatePost from './pages/CreatePost';
import Profile from './pages/Profile';
import Family from './pages/Family';
import FamilyRooms from './pages/FamilyRooms';
import FamilyRoomDetail from './pages/FamilyRoomDetail';
import Diaspora from './pages/Diaspora';
import Entertainment from './pages/Entertainment';
import Messenger from './pages/Messenger';
import Notifications from './pages/Notifications';
import SearchPage from './pages/SearchPage';
import Discover from './pages/Discover';
import Settings from './pages/Settings';

export default function App() {
  return (
    <StoreProvider>
      <Routes>
        {/* Conversation view renders full-screen without the tab shell */}
        <Route path="/messages/:conversationId" element={<Messenger />} />

        <Route element={<Layout />}>
          <Route path="/" element={<Feed />} />
          <Route path="/create" element={<CreatePost />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/profile/:userId" element={<Profile />} />
          <Route path="/family" element={<Family />} />
          <Route path="/family/rooms" element={<FamilyRooms />} />
          <Route path="/family/:roomId" element={<FamilyRoomDetail />} />
          <Route path="/diaspora" element={<Diaspora />} />
          <Route path="/entertainment" element={<Entertainment />} />
          <Route path="/messages" element={<Messenger />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/discover" element={<Discover />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/extras" element={<Navigate to="/family" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </StoreProvider>
  );
}
