import { Timer } from './features/timer/components/Timer';
import { DailyNotepad } from './features/todos/components/DailyNotepad';

import './App.css';

function App() {
  return (
    <main className="app">
      <header className="app__header">
        <h1>Focus Room</h1>
        <span>Your quiet space</span>
      </header>

      <div className="app__workspace">
        <Timer />

        <DailyNotepad />
      </div>
    </main>
  );
}

export default App;
