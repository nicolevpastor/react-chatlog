import './App.css';
import messages from './data/messages.json';
import ChatLog from './components/ChatLog';
import { useState } from 'react';

const App = () => {

  const [entries, setEntries] = useState(messages);

  const names = [...new Set(entries.map((entry) => entry.sender))];
  const localSender = entries[0]?.sender;
  const toggleLike = (entryId) => {
    setEntries((currentEntries) =>
      currentEntries.map((entry) => {
        if (entry.id === entryId) {
          return { ...entry, liked: !entry.liked };
        }
        return entry;
      })
    );
  };

  const numLikes = entries.filter(entry => entry.liked).length;

  return (
    <div id="App">
      <header>
        <h1>Chat Between {names.join(' and ')}</h1>
        <section>
          <span id="heartWidget">{numLikes} ❤️s</span>
        </section>
      </header>
      <main>
        <ChatLog
          entries={entries}
          onEntryLikeToggle={toggleLike}
          localSender={localSender}
        />
      </main>
    </div>
  );
};

export default App;
