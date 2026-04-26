'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import Particles from '@/components/Particles'
import Image from 'next/image'

export default function Home () {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<
    'idle' | 'loading' | 'success' | 'error'
  >('idle')
  const [errorMessage, setErrorMessage] = useState('')
  const [count, setCount] = useState(0)

  useEffect(() => {
    const fetchCount = async () => {
      const { count } = await supabase
        .from('waitlist')
        .select('*', { count: 'exact', head: true })
      setCount(count || 0)
    }
    fetchCount()
  }, [])

  const handleSubmit = async () => {
    if (!email || !email.includes('@')) {
      setErrorMessage('Please enter a valid email address.')
      setStatus('error')
      return
    }
    setStatus('loading')
    setErrorMessage('')
    const { error } = await supabase.from('waitlist').insert([{ email }])
    if (error) {
      if (error.code === '23505') {
        setErrorMessage("You're already on the list.")
      } else {
        setErrorMessage('Something went wrong. Try again.')
      }
      setStatus('error')
      return
    }
    setStatus('success')
    setCount(prev => prev + 1)
  }

  return (
    <main className='relative min-h-screen flex flex-col items-center justify-center px-6 py-16 overflow-hidden'>
      <Particles />

      <div className='relative z-10 flex flex-col items-center text-center max-w-2xl w-full gap-8 sm:gap-12'>
        {/* Logo Mark — Abstract Grid */}
        <div className='flex items-center gap-3'>
          <div className='flex items-center gap-3'>
            <Image
              src='/logo-new.png'
              alt='Scrive'
              width={32}
              height={32}
              style={{ objectFit: 'contain' }}
            />
            <span
              className='text-sm font-bold text-white uppercase'
              style={{ letterSpacing: '0.5em' }}
            >
              Scrive
            </span>
          </div>
        </div>
        {/* Headline */}
        <div className='flex flex-col gap-8 sm:gap-12 items-center'>
          <h1 className='text-6xl sm:text-8xl font-black leading-[1.05] tracking-tight'>
            <span className='text-white'>Before you build —</span>
            <br />
            <span style={{ color: '#2dd4bf' }}>you scrive.</span>
          </h1>
          <p className='text-lg text-zinc-400 leading-relaxed max-w-md mx-10 flex-1 items-center'>
            The visual architecture tool for developers who treat building as a
            craft.
          </p>
        </div>
        {/* Email Capture */}
        <div className='w-4/5 sm:w-full max-w-md flex flex-col items-center gap-4'>
          {status === 'success' ? (
            <div className='flex flex-col items-center gap-3 py-6'>
              <svg
                width='28'
                height='28'
                viewBox='0 0 28 28'
                fill='none'
                xmlns='http://www.w3.org/2000/svg'
              >
                <rect x='0' y='0' width='8' height='8' fill='#2dd4bf' />
                <rect
                  x='10'
                  y='0'
                  width='8'
                  height='8'
                  fill='white'
                  fillOpacity='0.12'
                />
                <rect x='20' y='0' width='8' height='8' fill='white' />
                <rect
                  x='0'
                  y='10'
                  width='8'
                  height='8'
                  fill='white'
                  fillOpacity='0.12'
                />
                <rect x='10' y='10' width='8' height='8' fill='#2dd4bf' />
                <rect
                  x='20'
                  y='10'
                  width='8'
                  height='8'
                  fill='white'
                  fillOpacity='0.12'
                />
                <rect x='0' y='20' width='8' height='8' fill='white' />
                <rect
                  x='10'
                  y='20'
                  width='8'
                  height='8'
                  fill='white'
                  fillOpacity='0.12'
                />
                <rect x='20' y='20' width='8' height='8' fill='#2dd4bf' />
              </svg>
              <p className='text-white text-lg font-semibold'>
                {"You're on the list."}
              </p>
              <p className='text-zinc-500 text-sm'>
                {"We'll reach out when Scrive is ready."}
              </p>
            </div>
          ) : (
            <>
              {/* Input — full width, tall, standalone */}
              <input
                type='email'
                placeholder='your@email.com'
                value={email}
                onChange={e => {
                  setEmail(e.target.value)
                  setErrorMessage('')
                  setStatus('idle')
                }}
                onKeyDown={e => e.key === 'Enter' && handleSubmit()}
                className='w-full bg-transparent outline-none
                   text-white placeholder-zinc-600
                   text-base px-5 py-4
                   transition-colors duration-200'
                style={{
                  border: '1px solid rgba(255,255,255,0.15)',
                  borderBottom: '2px solid rgba(45,212,191,0.5)'
                }}
                onFocus={e => {
                  e.currentTarget.style.border =
                    '1px solid rgba(45,212,191,0.4)'
                  e.currentTarget.style.borderBottom = '2px solid #2dd4bf'
                }}
                onBlur={e => {
                  e.currentTarget.style.border =
                    '1px solid rgba(255,255,255,0.15)'
                  e.currentTarget.style.borderBottom =
                    '2px solid rgba(45,212,191,0.5)'
                }}
              />

              {errorMessage && (
                <p className='text-red-400 text-xs self-start pl-1 -mt-2 justify-center flex gap-1'>
                  {errorMessage}
                </p>
              )}

              {/* Button — full width, tall, 3D feel */}
              <button
                onClick={handleSubmit}
                disabled={status === 'loading'}
                className='w-full py-4 text-sm font-bold uppercase tracking-widest
                   disabled:opacity-50 transition-all duration-150
                   active:translate-y-[2px]'
                style={{
                  color: '#000000',
                  background: '#2dd4bf',
                  boxShadow:
                    '0 6px 0 #0f766e, 0 8px 16px rgba(45,212,191,0.25)',
                  border: 'none'
                }}
                onMouseEnter={e => {
                  ;(e.currentTarget as HTMLButtonElement).style.background =
                    '#5eead4'
                  ;(e.currentTarget as HTMLButtonElement).style.boxShadow =
                    '0 6px 0 #0f766e, 0 10px 20px rgba(45,212,191,0.35)'
                }}
                onMouseLeave={e => {
                  ;(e.currentTarget as HTMLButtonElement).style.background =
                    '#2dd4bf'
                  ;(e.currentTarget as HTMLButtonElement).style.boxShadow =
                    '0 6px 0 #0f766e, 0 8px 16px rgba(45,212,191,0.25)'
                }}
                onMouseDown={e => {
                  ;(e.currentTarget as HTMLButtonElement).style.boxShadow =
                    '0 2px 0 #0f766e, 0 4px 8px rgba(45,212,191,0.2)'
                  ;(e.currentTarget as HTMLButtonElement).style.transform =
                    'translateY(4px)'
                }}
                onMouseUp={e => {
                  ;(e.currentTarget as HTMLButtonElement).style.boxShadow =
                    '0 6px 0 #0f766e, 0 8px 16px rgba(45,212,191,0.25)'
                  ;(e.currentTarget as HTMLButtonElement).style.transform =
                    'translateY(0)'
                }}
              >
                {status === 'loading' ? 'Joining...' : 'Notify me →'}
              </button>
            </>
          )}

          {/* Live Counter */}
          {count > 0 && (
            <p className='text-zinc-600 text-xs'>
              {`Join ${count} developer${
                count === 1 ? '' : 's'
              } already waiting.`}
            </p>
          )}
        </div>
        {/* Divider + Description */}
        <div className='flex flex-col items-center gap-4 w-full max-w-md border-t border-zinc-900 pt-8'>
          <p className='text-zinc-600 text-xs uppercase tracking-widest'>
            What is Scrive?
          </p>
          <p className='text-zinc-500 text-sm leading-relaxed text-center'>
            Design your architecture visually. Choose your stack. Set your
            conventions. Download a production-ready project structure in
            seconds.
          </p>
        </div>
        {/* Footer */}
        <p className='text-zinc-700 text-xs pb-8'>
          scrive.dev · built by{' '}
          <span
            style={{ color: '#71717a' }}
            onMouseEnter={e =>
              ((e.currentTarget as HTMLSpanElement).style.color = '#2dd4bf')
            }
            onMouseLeave={e =>
              ((e.currentTarget as HTMLSpanElement).style.color = '#71717a')
            }
            className='cursor-pointer transition-colors duration-200'
          >
            Newman
          </span>
        </p>
      </div>
    </main>
  )
}
