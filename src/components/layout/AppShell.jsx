import { Outlet } from 'react-router-dom';
import Navigation from './Navigation';
import BuddyWidget from '../../features/buddy/BuddyWidget';

export default function AppShell() {
  return (
    <div className="app-shell">
      <Navigation />
      <main className="app-main">
        {/* The current page (Feed, Playground, ...) renders here */}
        <Outlet />
      </main>
      <BuddyWidget />
    </div>
  );
}