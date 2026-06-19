import ChatHeader from './components/ChatHeader.jsx';
import MessageList from './components/MessageList.jsx';
import Composer from './components/Composer.jsx';
import ChatFooter from './components/ChatFooter.jsx';
import { useChat } from './hooks/useChat.js';

export default function App() {
  const { messages, loading, error, send, hasUserMessage } = useChat();

  return (
    <div className="dm-root">
      <div className="dm-card">
        <ChatHeader />
        <MessageList
          messages={messages}
          loading={loading}
          error={error}
          showQuick={!hasUserMessage}
          onPickQuestion={send}
        />
        <Composer onSend={send} disabled={loading} />
        <ChatFooter />
      </div>
    </div>
  );
}