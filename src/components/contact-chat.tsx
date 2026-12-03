"use client";
import { useEffect, useState } from "react";
import { ArrowUp, ArrowUpRight, MessageCircle } from "lucide-react";

export function ContactChat() {
  const [replied, setReplied] = useState(false);
  const [replyReady, setReplyReady] = useState(false);
  useEffect(() => { if (!replied) return; const timer = window.setTimeout(() => setReplyReady(true), 1500); return () => window.clearTimeout(timer); }, [replied]);
  return <section className="contact-chat" aria-label="Contact Luka">
    <header className="chat-header"><img className="chat-avatar" src="/media/luka-portrait.jpg" alt="Luka Jovanovic" width={46} height={46} /><div><h2>Luka Jovanovic</h2><p>Builder, based in Toronto</p></div><MessageCircle size={22} aria-hidden="true" /></header>
    <div className="chat-messages" role="log" aria-label="Conversation"><p className="chat-timestamp">A good conversation starts here.</p><div className="chat-message incoming"><img className="chat-message-avatar" src="/media/luka-portrait.jpg" alt="" width={32} height={32} /><span className="chat-sender">Luka</span><p>Hey! Are you interested in working with me? 👋</p></div>{replied && <><div className="chat-message outgoing"><p>I’d love to</p></div><div className="chat-message incoming"><img className="chat-message-avatar" src="/media/luka-portrait.jpg" alt="" width={32} height={32} /><span className="chat-sender">Luka</span>{replyReady ? <p>Great! Send me an email and tell me what you have in mind.</p> : <p className="chat-typing"><span className="sr-only">Luka is typing</span><span aria-hidden="true"><i /><i /><i /></span></p>}</div></>}</div>
    <div className="chat-composer">{replyReady ? <a className="chat-quick-reply" href="mailto:lukaj03556@gmail.com?subject=Let's%20talk">Email Luka <ArrowUpRight size={18} aria-hidden="true" /></a> : !replied ? <button type="button" className="chat-quick-reply" onClick={() => setReplied(true)}>I’d love to <ArrowUp size={18} aria-hidden="true" /></button> : null}</div>
  </section>;
}
