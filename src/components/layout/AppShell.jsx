import { Outlet } from 'react-router-dom';
import Navigation from './Navigation';
import MascotProvider from '../../features/mascot/MascotProvider';
import MascotWidget from '../../features/mascot/MascotWidget';

export default function AppShell() {
  return (
    // The provider wraps everything, so the widget and the Settings page
    // share one mascot (same name, same look, same conversation).
    <MascotProvider>
      <div className="app-shell">
        <Navigation />
        <main className="app-main">
          {/* The current page (Hobbies, Community, Settings, ...) renders here */}
          <Outlet />
        </main>
        <MascotWidget />
      </div>
    </MascotProvider>
  );
}