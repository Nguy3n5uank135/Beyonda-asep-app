import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import AuthProvider from './features/community/AuthProvider';
import AppShell from './components/layout/AppShell';
import HobbiesPage from './features/hobbies/HobbiesPage';
import HobbyKitPage from './features/hobbies/HobbyKitPage';
import HobbyFinderPage from './features/hobbies/HobbyFinderPage';
import ExplorePage from './features/explore/ExplorePage';
import CommunityLayout from './features/community/CommunityLayout';
import CommunityPage from './features/community/CommunityPage';
import ClubPage from './features/community/ClubPage';
import BuddyPage from './features/buddy/BuddyPage';
import SettingsPage from './features/settings/SettingsPage';
import MascotProvider from './features/mascot/MascotProvider';
import MascotWidget from './features/mascot/MascotWidget';
import MascotPage from './features/mascot/MascotPage';


export default function App() {
  return (
    <HashRouter>
      <AuthProvider>
        <MascotProvider>
          <Routes>
            <Route element={<AppShell />}>
              <Route index element={<Navigate to="/hobbies" replace />} />


              <Route path="hobbies" element={<HobbiesPage />} />
              <Route path="hobbies/finder" element={<HobbyFinderPage />} />
              <Route path="hobbies/explore" element={<ExplorePage />} />
              <Route path="hobbies/:hobbyId" element={<HobbyKitPage />} />


              {/* CommunityLayout is the login gate; its <Outlet /> shows the child below */}
              <Route path="community" element={<CommunityLayout />}>
                <Route index element={<CommunityPage />} />
                <Route path=":clubId" element={<ClubPage />} />
              </Route>


              <Route path="buddy" element={<BuddyPage />} />
              <Route path="mascot" element={<MascotPage />} />
              <Route path="settings" element={<SettingsPage />} />


              <Route path="*" element={<Navigate to="/hobbies" replace />} />
            </Route>
          </Routes>
          <MascotWidget />
        </MascotProvider>
      </AuthProvider>
    </HashRouter>
  );
}