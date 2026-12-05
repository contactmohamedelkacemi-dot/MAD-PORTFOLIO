import { Analytics } from '@vercel/analytics/react';
import StormBackground from './components/StormBackground.jsx';
import TerminalMessages from './components/TerminalMessages.jsx';
import PressStartGate from './components/PressStartGate.jsx';
import TopBar from './components/TopBar.jsx';
import CharacterCard from './components/CharacterCard.jsx';
import SocialSlots from './components/SocialSlots.jsx';
import StatsCard from './components/StatsCard.jsx';
import Arcade from './components/Arcade.jsx';
import Achievements from './components/Achievements.jsx';
import DailyBuff from './components/DailyBuff.jsx';
import Quests from './components/Quests.jsx';
import SessionLog from './components/SessionLog.jsx';
import Hackside from './components/Hackside.jsx';
import Footer from './components/Footer.jsx';
import MusicDock from './components/MusicDock.jsx';
import ResetModal from './components/ResetModal.jsx';
import ShadowProtocol from './components/ShadowProtocol.jsx';
import TrollLayer from './components/TrollLayer.jsx';
import useLobbyEngine from './hooks/useLobbyEngine.js';

// One page, assembled from components — same layout/order as the artifact.
export default function App() {
  useLobbyEngine();
  return (
    <>
      <StormBackground />
      <TerminalMessages />
      <PressStartGate />
      <TopBar />
      <main className="lobby" id="lobbyMain">
        <CharacterCard />
        <SocialSlots />
        <StatsCard />
        <Arcade />
        <Achievements />
        <DailyBuff />
        <Quests />
        <SessionLog />
      </main>
      <Hackside />
      <Footer />
      <MusicDock />
      <ResetModal />
      <ShadowProtocol />
      <TrollLayer />
      <Analytics />
    </>
  );
}
