import { useState } from 'react'
import { Send, MessageCircle } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function Messages() {
  const { users, currentUser, messages, sendMessage } = useApp()
  const relevant = users.filter((user) => user.id !== currentUser.id)
  const [partnerId, setPartnerId] = useState(relevant[0]?.id || '')
  const [text, setText] = useState('')
  const conversation = messages.filter((message) => [message.senderId, message.receiverId].includes(currentUser.id) && [message.senderId, message.receiverId].includes(partnerId))
  const partner = users.find((user) => user.id === partnerId)
  const submit = (event) => { event.preventDefault(); sendMessage(partnerId, text); setText('') }
  return (
    <main className="page-container messages-page">
      <div className="messages-shell">
        <aside><div className="messages-title"><h1>Messages</h1><span>{relevant.length}</span></div>{relevant.map((user) => <button key={user.id} className={partnerId === user.id ? 'conversation active' : 'conversation'} onClick={() => setPartnerId(user.id)}><img src={user.avatar} alt="" /><div><strong>{user.name}</strong><span>Demo conversation</span></div></button>)}</aside>
        <section className="chat-window">{partner ? <><div className="chat-header"><img src={partner.avatar} alt="" /><div><strong>{partner.name}</strong><span>Demo account</span></div></div><div className="chat-body">{conversation.length ? conversation.map((message) => <div key={message.id} className={message.senderId === currentUser.id ? 'chat-message own' : 'chat-message'}><p>{message.text}</p><small>{new Date(message.createdAt).toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'})}</small></div>) : <div className="chat-empty"><MessageCircle size={32} /><p>Start a conversation with {partner.name.split(' ')[0]}.</p></div>}</div><form className="chat-compose" onSubmit={submit}><input value={text} onChange={(e) => setText(e.target.value)} placeholder="Write a message" /><button className="btn primary" type="submit"><Send size={17} /></button></form></> : <div className="chat-empty">Select a conversation</div>}</section>
      </div>
    </main>
  )
}
