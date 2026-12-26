'use client'

import Image from "next/image";
import { useState } from "react";

export default function Home() {
  const [page, setPage] = useState('Chat');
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
