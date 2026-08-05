import {
  useEffect,
  useRef,
  useState
}

  from 'react';
import CloseIcon from '@mui/icons-material/Close';
import SendIcon from '@mui/icons-material/Send';
import './ChatPanel.css';

export default function ChatPanel({
  open, onClose, messages, onSend

}) {
  const [text,
    setText] = useState('');
  const endRef = useRef(null);

  useEffect(() => {
    if (open) endRef.current?.scrollIntoView({
      behavior: 'smooth', block: 'end'
    });
  }

    , [messages, open]);

  const submit = event => {
    event.preventDefault();
    if (!text.trim()) return;
    onSend(text);
    setText('');
  }

    ;

  return <aside className={
    `chat-panel $ {
    open ? 'chat-panel--open': ''
  }

  `
  }

    aria-hidden={
      !open
    }

  ><header><div><p className="eyebrow">Meeting chat</p><h2>Messages</h2></div><button className="icon-button" type="button" aria-label="Close chat" onClick={
    onClose
  }

  ><CloseIcon /></button></header><div className="chat-panel__messages"> {
    messages.length ? messages.map((message, index) => <article key={
      `$ {
        message.time
      }

      -$ {
        index
      }

      `
    }

      className={
        message.sender === 'You' ? 'chat-message chat-message--own' : 'chat-message'
      }

    ><b> {
      message.sender
    }

      </b><p> {
        message.data
      }

      </p><time> {
        new Date(message.time).toLocaleTimeString([], {
          hour: '2-digit', minute: '2-digit'
        })
      }

      </time></article>) : <p className="empty-state">Start the conversation.</p>
  }

      <div ref={
        endRef
      }

      /></div><form className="chat-panel__form" onSubmit={
        submit
      }

      ><input aria-label="Chat message" value={
        text
      }

        onChange={
          event => setText(event.target.value)
        }

        placeholder="Write a message" /><button className="icon-button" aria-label="Send message"><SendIcon /></button></form></aside>;
}