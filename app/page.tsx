'use client'

import { useState } from 'react'

export default function Home() {
  const [currentScreen, setCurrentScreen] = useState('screen1')

  const showScreen = (screenId: string) => {
    setCurrentScreen(screenId)
  }

  const submitWhatsApp = (screenId: string) => {
    let textareaId: string
    if (screenId === 'screen3A') {
      textareaId = 'textarea3A'
    } else if (screenId === 'screen3B-textarea') {
      textareaId = 'textarea3B'
    } else {
      return
    }

    const textarea = document.getElementById(textareaId) as HTMLTextAreaElement
    const message = textarea.value.trim()

    if (!message) {
      alert('Please write something first!')
      return
    }

    setCurrentScreen('screen4')

    setTimeout(() => {
      const encodedMessage = encodeURIComponent(message)
      const whatsappUrl = 'https://wa.me/917817901273?text=' + encodedMessage
      window.open(whatsappUrl, '_blank')
    }, 500)
  }

  const submitWhatsAppDirect = (message: string) => {
    setCurrentScreen('screen4')

    setTimeout(() => {
      const encodedMessage = encodeURIComponent(message)
      const whatsappUrl = 'https://wa.me/917817901273?text=' + encodedMessage
      window.open(whatsappUrl, '_blank')
    }, 500)
  }

  return (
    <>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        @import url('https://fonts.googleapis.com/css2?family=Fredoka+One&family=Patrick+Hand&family=Poppins:wght@400;500;600&display=swap');

        body {
          font-family: 'Poppins', sans-serif;
          background: linear-gradient(135deg, #f5e6d3 0%, #f8ebe0 100%);
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }

        .container {
          width: 100%;
          max-width: 500px;
          background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100"><rect fill="%23f5e6d3" width="100" height="100"/><circle cx="10" cy="10" r="1" fill="%23e8d7c3" opacity="0.3"/><circle cx="50" cy="50" r="1" fill="%23e8d7c3" opacity="0.3"/></svg>');
          border-radius: 20px;
          padding: 40px 30px;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.6);
          position: relative;
          overflow: hidden;
        }

        .container::before {
          content: '';
          position: absolute;
          top: -20px;
          left: 30px;
          width: 80px;
          height: 30px;
          background: repeating-linear-gradient(
            45deg,
            #ff8fb1,
            #ff8fb1 2px,
            #f5e6d3 2px,
            #f5e6d3 4px
          );
          transform: rotate(-20deg);
          opacity: 0.4;
          pointer-events: none;
        }

        .container::after {
          content: '✨';
          position: absolute;
          top: 20px;
          right: 30px;
          font-size: 24px;
          opacity: 0.5;
        }

        .screen {
          text-align: center;
          animation: fadeIn 0.5s ease-in-out;
          min-height: 300px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .screen.hidden {
          display: none;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        h1 {
          font-family: 'Fredoka One', sans-serif;
          font-size: 36px;
          color: #ff8fb1;
          margin-bottom: 15px;
          letter-spacing: 0.5px;
        }

        .subtitle {
          font-family: 'Patrick Hand', cursive;
          font-size: 18px;
          color: #d97ba8;
          margin-bottom: 30px;
          font-style: italic;
        }

        .text {
          font-size: 18px;
          color: #333;
          margin-bottom: 30px;
          line-height: 1.6;
        }

        .button-group {
          display: flex;
          gap: 15px;
          justify-content: center;
          flex-wrap: wrap;
          margin-top: 30px;
        }

        button {
          background: #ff8fb1;
          color: white;
          border: none;
          padding: 12px 32px;
          border-radius: 50px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          box-shadow: 0 4px 15px rgba(255, 143, 177, 0.3);
          transition: all 0.3s ease;
          font-family: 'Poppins', sans-serif;
        }

        button:hover {
          background: #ff6b9d;
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(255, 143, 177, 0.4);
          animation: bounce 0.5s ease;
        }

        @keyframes bounce {
          0%, 100% {
            transform: translateY(-2px);
          }
          50% {
            transform: translateY(-8px);
          }
        }

        textarea {
          width: 100%;
          padding: 15px;
          border: 2px solid #ff8fb1;
          border-radius: 12px;
          font-family: 'Patrick Hand', cursive;
          font-size: 16px;
          resize: vertical;
          min-height: 120px;
          margin-bottom: 20px;
          background: rgba(255, 255, 255, 0.8);
          color: #333;
        }

        textarea::placeholder {
          color: #d97ba8;
          opacity: 0.7;
        }

        textarea:focus {
          outline: none;
          border-color: #ff6b9d;
          box-shadow: 0 0 10px rgba(255, 143, 177, 0.2);
        }

        .doodle {
          font-size: 24px;
          margin: 0 8px;
          display: inline-block;
        }

        .success-message {
          font-family: 'Fredoka One', sans-serif;
          font-size: 28px;
          color: #ff8fb1;
          margin-bottom: 15px;
        }

        .heart-decoration {
          font-size: 32px;
          margin: 20px 0;
          animation: heartBeat 1.5s infinite;
        }

        @keyframes heartBeat {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.2);
          }
        }
      `}</style>

      <div className="container">
        {currentScreen === 'screen1' && (
          <div className="screen">
            <h1>Heyy Miss Pokkie Master 💌</h1>
            <p className="subtitle">Just wanted to check in on you...</p>
            <button onClick={() => showScreen('screen2')}>Next ➜</button>
          </div>
        )}

        {currentScreen === 'screen2' && (
          <div className="screen">
            <p className="text">Kya baat... hamari yaad nahi aati kya hamari? </p>
            <div className="button-group">
              <button onClick={() => showScreen('screen3A')}>Yes</button>
              <button onClick={() => showScreen('screen3B')}>No</button>
            </div>
          </div>
        )}

        {currentScreen === 'screen3A' && (
          <div className="screen">
            <p className="text">Kya yaad aata hai? 💭</p>
            <textarea
              id="textarea3A"
              placeholder="Yahan likho..."
            ></textarea>
            <button onClick={() => submitWhatsApp('screen3A')}>Submit</button>
          </div>
        )}

        {currentScreen === 'screen3B' && (
          <div className="screen">
            <p className="text">Lagta hai hamare efforts itne zyada nahi hai... </p>
            <div className="button-group">
              <button onClick={() => submitWhatsAppDirect('Thode aur efforts karo')}>
                Yes
              </button>
              <button onClick={() => showScreen('screen3B-textarea')}>No</button>
            </div>
          </div>
        )}

        {currentScreen === 'screen3B-textarea' && (
          <div className="screen">
            <p className="text">Phir batao main kya karu?</p>
            <textarea
              id="textarea3B"
              placeholder="Yahan likho..."
            ></textarea>
            <button onClick={() => submitWhatsApp('screen3B-textarea')}>Submit</button>
          </div>
        )}

        {currentScreen === 'screen4' && (
          <div className="screen">
            <div className="success-message">Thank You! 💌</div>
            <p className="text">Your message has been sent!</p>
            <div className="heart-decoration">💕</div>
            <button onClick={() => showScreen('screen1')}>Start Again</button>
          </div>
        )}
      </div>
    </>
  )
}
