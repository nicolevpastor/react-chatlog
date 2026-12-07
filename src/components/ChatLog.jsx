import './ChatLog.css';
import ChatEntry from './ChatEntry';
import PropTypes from 'prop-types';

const ChatLog = ({ entries, onEntryLikeToggle, localSender }) => {
  const chatComponents = entries.map((entry) => (
    <ChatEntry
      key={entry.id}
      id={entry.id}
      sender={entry.sender}
      localSender={localSender}
      body={entry.body}
      timeStamp={entry.timeStamp}
      liked={entry.liked}
      onLikeToggle={onEntryLikeToggle}
    />
  ));

  return (
    <section className="chat-log">
      {chatComponents}
    </section>
  );
};

ChatLog.propTypes = {
  entries: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      sender: PropTypes.string.isRequired,
      body: PropTypes.string.isRequired,
      timeStamp: PropTypes.string.isRequired,
      liked: PropTypes.bool.isRequired,
    })
  ).isRequired,
  onEntryLikeToggle: PropTypes.func.isRequired,
  localSender: PropTypes.string.isRequired,
};

export default ChatLog;