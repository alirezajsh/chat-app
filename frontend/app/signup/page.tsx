'use client';

import { useState } from 'react';

export default function Signup() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const send = async () => {
    setLoading(true);
    setMessage('');

    try{
        const res = await fetch('http://localhost:3001/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name,
          username,
          password,
          email,
        }),
      });
      if(!res.ok){
        throw new Error(`HTTP error! status:${res.status}`);
      }
      const data = await res.json();
      setMessage('ورود موفق بود');
      console.log('جواب', data);
    }catch(error){
        setMessage('خطا در ارسال درخواست');
        console.error('خطا', error);
    }finally {
      setLoading(false);
    }
  }
  return (
    <div>
        <div>
            <input type="text" placeholder='Your Name' value={name} onChange={(e)=> {setName(e.target.value)}}/>
            <input type="text" placeholder='username' value={username} onChange={(e)=>{setUsername(e.target.value)}}/>
            <input type="text"  placeholder='Email' value={email} onChange={(e)=>{setEmail(e.target.value)}}/>
            <input type="text" placeholder='Password' value={password} onChange={(e)=>setPassword(e.target.value)}/>
            <button
          className="px-4 py-2 rounded-[10px] bg-blue-500 text-white disabled:opacity-50"
          onClick={send}
          >
            {loading ? 'در حال ارسال...' : 'send'}
        </button>
        {message && <p className='text-red-600'>{message}</p>}
        </div>
    </div>
  )
}