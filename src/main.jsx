import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, Flower2, Music2, ArrowDown, Stars } from 'lucide-react';
import './styles.css';

const memories = [
  { file: '/photos/memory-1.jpg', caption: 'One of my favourite moments with you.' },
  { file: '/photos/memory-2.jpg', caption: 'A memory I wish I could relive.' },
  { file: '/photos/memory-3.jpg', caption: 'You make ordinary days feel special.' },
  { file: '/photos/memory-4.jpg', caption: 'My favourite place is next to you.' },
  { file: '/photos/memory-5.jpg', caption: 'And so many more memories to make.' },
];

const reasons = [
  ['Your heart', 'The kindness and genuineness you carry make the world feel softer.'],
  ['Your strength', 'You keep showing up, growing, and inspiring me without even trying.'],
  ['Your smile', 'It has a way of making even the simplest day feel brighter.'],
  ['Being you', 'I wouldn’t change a thing about the person you are.'],
];

function FloatingHearts() {
  return <div className="floating-hearts" aria-hidden="true">{Array.from({ length: 16 }, (_, i) =>
    <motion.span key={i} initial={{ y: '110vh', opacity: 0 }} animate={{ y: '-15vh', opacity: [0, .65, .65, 0], x: [0, i % 2 ? 18 : -18, 0] }}
      transition={{ duration: 12 + (i % 5) * 2, delay: i * .8, repeat: Infinity, ease: 'linear' }}
      style={{ left: `${(i * 37) % 100}%`, fontSize: `${12 + (i % 4) * 7}px` }}>♡</motion.span>
  )}</div>;
}

function App() {
  const [opened, setOpened] = useState(false);
  const [musicOn, setMusicOn] = useState(false);

  return <main>
    <FloatingHearts />
    <nav className="topbar"><a className="brand" href="#home"><Heart size={16} fill="currentColor" /> a little love note</a>
      <button className="music" onClick={() => setMusicOn(!musicOn)} aria-label="Toggle music"><Music2 size={16}/>{musicOn ? 'Music on' : 'A little soundtrack'}</button>
    </nav>

    <section className="hero" id="home">
      <div className="glow glow-one"/><div className="glow glow-two"/>
      <motion.div className="hero-content" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
        <div className="eyebrow"><Sparkles size={14}/> TODAY IS ALL ABOUT YOU <Sparkles size={14}/></div>
        <p className="tiny-script">To my pretty little babyy,</p>
        <h1>Happy Birthday,<br/><em>Selvi.</em></h1>
        <p className="hero-copy">A little corner of the internet, made just for you — and filled with a whole lot of love.</p>
        <button className="primary-btn" onClick={() => { setOpened(true); document.getElementById('letter')?.scrollIntoView({ behavior: 'smooth' }); }}>
          Open your little surprise <Heart size={17} fill="currentColor"/>
        </button>
        <div className="scroll-hint"><ArrowDown size={14}/> scroll a little, my love</div>
      </motion.div>
      <motion.div className="hero-sticker" animate={{ y: [0, -12, 0], rotate: [-5, 3, -5] }} transition={{ duration: 5, repeat: Infinity }}>
        <span>♡</span><small>made with<br/>love</small>
      </motion.div>
      <div className="hero-bottom">SUVISESH <span>♡</span> SELVI</div>
    </section>

    <section className="intro section-pad">
      <div className="section-kicker"><Flower2 size={15}/> A DAY AS SPECIAL AS YOU</div>
      <h2>To the girl who makes<br/><em>life feel lovely.</em></h2>
      <p>Today deserves a little extra magic, because someone as wonderful as you deserves to feel celebrated in every possible way.</p>
      <div className="little-hearts">♡　♡　♡</div>
    </section>

    <section className="memories section-pad" id="memories">
      <div className="section-kicker"><Stars size={15}/> LITTLE MOMENTS, BIG FEELINGS</div>
      <h2>Our little <em>memory lane.</em></h2>
      <p className="section-sub">A few moments I wish I could keep in my pocket forever.</p>
      <div className="photo-grid">
        {memories.map((m, i) => <motion.figure className={`photo-card photo-${i + 1}`} key={m.file}
          initial={{ opacity: 0, y: 28, rotate: i % 2 ? 2 : -2 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ delay: i * .08, duration: .6 }}>
          <div className="photo-frame"><img src={m.file} alt={`Memory ${i + 1} of Suvisesh and Selvi`} onError={e => { e.currentTarget.style.display = 'none'; e.currentTarget.nextSibling.style.display = 'flex'; }}/>
            <div className="photo-placeholder"><Heart size={28}/><span>Your photo goes here</span><small>{m.file.split('/').pop()}</small></div>
          </div>
          <figcaption>{m.caption}</figcaption>
        </motion.figure>)}
      </div>
      <p className="photo-note">♡ Replace these five photo spots with your favourite pictures together.</p>
    </section>

    <section className="letter-section section-pad" id="letter">
      <div className="letter-card">
        <div className="letter-top"><span>✿</span><span> A LETTER FOR YOU </span><span>✿</span></div>
        <AnimatePresence>
          {opened ? <motion.div key="letter" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8 }}>
            <h2>My pretty little <em>babyy,</em></h2>
            <p>Happy Birthday, sweetheart.</p>
            <p>Looking back at all the moments we have shared, I realize how lucky I am to walk through life with someone as genuine, strong, and wonderful as you.</p>
            <p>You inspire me every single day just by being yourself. Wishing you a year filled with endless joy, big wins, and all the love you deserve.</p>
            <p className="letter-sign">With all my love, always,</p>
            <p className="signature">Suvisesh <Heart size={18} fill="currentColor"/></p>
          </motion.div> : <div className="locked-letter"><div className="seal"><Heart size={28} fill="currentColor"/></div><h2>A little note, sealed with love.</h2><p>There's something I want you to read, sweetheart.</p><button className="primary-btn" onClick={() => setOpened(true)}>Read my letter <Heart size={16}/></button></div>}
        </AnimatePresence>
      </div>
    </section>

    <section className="reasons section-pad">
      <div className="section-kicker"><Heart size={14}/> JUST A FEW OF A MILLION</div>
      <h2>Reasons I love <em>you.</em></h2>
      <div className="reason-grid">{reasons.map(([title, body], i) => <motion.article className="reason-card" key={title} whileHover={{ y: -6, rotate: i % 2 ? 1 : -1 }}>
        <span className="reason-number">0{i + 1}</span><Heart className="reason-heart" size={19} fill="currentColor"/><h3>{title}</h3><p>{body}</p>
      </motion.article>)}</div>
    </section>

    <section className="ending section-pad">
      <motion.div animate={{ scale: [1, 1.08, 1] }} transition={{ duration: 2.8, repeat: Infinity }} className="big-heart">♡</motion.div>
      <div className="section-kicker">MY FAVOURITE PERSON, ALWAYS</div>
      <h2>Here's to you,<br/><em>today & every day.</em></h2>
      <p>May this new chapter be as beautiful, warm, and wonderful as your heart.</p>
      <div className="forever">I love you, Selvi. <Heart size={17} fill="currentColor"/></div>
      <div className="from">MADE WITH LOVE BY SUVISESH</div>
    </section>
    <footer>For Selvi, with all my heart <span>♡</span></footer>
  </main>;
}

createRoot(document.getElementById('root')).render(<App />);
