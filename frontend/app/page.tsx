'use client'

import Image from "next/image";
import { useState } from "react";


function ChatCart({ fullName, lastMessage }: { fullName: string; lastMessage: string }){
  return (
    <div className="flex flex-col h-[50px] gap-[3px] overflow-hidden">
      <span className="text-black text-[16px]">{fullName}</span>
      <span className="text-gray-500 text-[10px]">{lastMessage}</span>
    </div>
  )
}



export default function Home() {
  const [page, setPage] = useState('Chat');
  const [message, setMessage] = useState('');
  const [receiverId, setReceiverId] = useState('');
  type Chat = { fullName: string; lastMessage: string };
  const [chats, setChats] = useState<Chat[]>([]);


  const sendMessage = () => {

  }
  const showPage = () => {
    if(page === 'Chat'){
      return <>
      <h1>You Can Chat With Your Friends</h1>
      <h2>How The Platform work?</h2>
      <p>you can sign up then make your account and send your message to your friends you should give your friend username</p>
      <h2>About us</h2>
      <p>we attemp to make easier sending the message to Your friand.</p>
      <h2>Connact with us</h2>
      <input type="text" placeholder="name"/>
      <input type="text" placeholder="your phone number"/>
      <input type="text" placeholder="why do you want to connact with us"/>
      </>
    }else if(page === 'profile'){
      
    }else if(page === 'send-message'){
      return (
        <div>
          <h1>Send a Message</h1>
          <input type="text" placeholder="Receiver ID"/>
          <textarea name="" id="">متن خود را وارد کنید ...</textarea>
          <button ></button>
        </div>
      )
    }else if(page === 'receive'){
      return (
        <div>
          {
            chats.map((chat, index) => (<ChatCart key={index} fullName={chat.fullName} lastMessage={chat.lastMessage}></ChatCart>))
          }
        </div>
      )
    }
  }
  return (
    <>
      <header className="flex-8 ">
          <span onClick={()=>setPage('Chat')}>Chat</span>
          <span onClick={()=>setPage('profile')}>profile</span>
          <span onClick={()=>setPage('send-message')}>send message</span>
          <span onClick={()=>setPage('receive')}>receive box</span>
          <span onClick={()=>setPage('about')}>about us</span>
          <span onClick={()=>setPage('connact')}>connact with us</span>
      </header>
      <main>
        {
          showPage()
        }
      </main>
    </>
  );
}

