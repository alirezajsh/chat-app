'use client';

import { useState } from 'react';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const send = async () => {
    setLoading(true);
    setMessage('');

    try {
      const res = await fetch('http://localhost:3001/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username,
          password,
        }),
      });

      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }

      const data = await res.json();
      console.log('جواب', data)
      setMessage('ورود موفق بود ');
    } catch (error) {
      console.error('خطا:', error);
      setMessage('خطا در ارسال درخواست ');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className='flex flex-col gap-5'>
        <input
          type="text"
          placeholder="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          type="password"
          placeholder="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button
          className="px-4 py-2 rounded-[10px] bg-blue-500 text-white disabled:opacity-50"
          onClick={send}
          disabled={loading}
        >
          {loading ? 'در حال ارسال...' : 'send'}
        </button>

        {message && <p className='text-red-600'>{message}</p>}
      </div>
    </div>
  );
}