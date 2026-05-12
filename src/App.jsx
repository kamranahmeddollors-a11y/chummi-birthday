import { useEffect, useMemo, useRef, useState } from "react";
import heroImg from "./assets/hero.png";
import aImg from "./assets/a.jpeg";
import iImg from "./assets/i.jpeg";
import kImg from "./assets/k.jpeg";
import nImg from "./assets/n.jpeg";
import sImg from "./assets/s.jpeg";
import tImg from "./assets/t.jpeg";

const gifData = [
  { src: aImg, caption: "A cute memory 😊" },
  { src: iImg, caption: "Innocent smile 😄" },
  { src: kImg, caption: "Kind heart 💖" },
  { src: nImg, caption: "Nice vibes ✨" },
  { src: sImg, caption: "Sweet moments 🎀" },
  { src: tImg, caption: "Tender love 💕" },
];

const photoData = [
  { src: sImg, caption: "A magical birthday moment 🎉" },
  { src: aImg, caption: "Special memory 😊" },
  { src: iImg, caption: "A lovely snapshot 💖" },
  { src: tImg, caption: "A sweet birthday smile ✨" },
];

const cuteReasons = [
  "Your cute smile 😊",
  "Your adorable nature 🎀",
  "Your sweet voice 🌸",
  "Your innocent heart 💖",
  "Your fun energy ✨",
  "The way you make everyone happy 🎉",
  "Your beautiful laugh 😄",
  "Because you are super cute 🧸",
  "Your lovely personality 💕",
  "Because you shine like a star 🌟",
];

const surpriseTexts = [
  "You are the cutesttt 🎀",
  "Birthday princess alert 👑💖",
  "Too much cuteness detected 😚",
  "You deserve all the happiness 🎂✨",
];

const noTexts = [
  "Areee click yes naaa 😭",
  "Birthday surprise waiting 🥹",
  "Only yes allowed 🎀",
  "No no no, today is your day 😌",
  "Try again cutiee 😄",
];

export default function App() {
  const [started, setStarted] = useState(false);
  const [showMain, setShowMain] = useState(false);
  const [toast, setToast] = useState("");
  const [selectedImage, setSelectedImage] = useState(null);
  const [showLetter, setShowLetter] = useState(false);
  const [showCuteReveal, setShowCuteReveal] = useState(false);
  const [visibleReasons, setVisibleReasons] = useState(4);
  const [confetti, setConfetti] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [noCount, setNoCount] = useState(0);

  const audioRef = useRef(null);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 2500);
    return () => clearTimeout(t);
  }, [toast]);

  const hearts = useMemo(() => {
    return Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: 14 + Math.random() * 18,
      duration: 7 + Math.random() * 8,
      delay: Math.random() * 4,
    }));
  }, []);

  const showToast = (msg) => setToast(msg);

  const blast = () => {
    setConfetti(true);
    setTimeout(() => setConfetti(false), 3000);
  };

  const startExperience = async () => {
    setStarted(true);
    try {
      await audioRef.current?.play();
      setPlaying(true);
    } catch (e) {}
  };

  const handleYes = () => {
    blast();
    showToast("Yayyyy 🎉 Welcome birthday girl!");
    setTimeout(() => setShowMain(true), 900);
  };

  const moveNo = () => {
    const count = noCount + 1;
    setNoCount(count);
    showToast(noTexts[(count - 1) % noTexts.length]);
    setNoPos({
      x: Math.random() * 160 - 80,
      y: Math.random() * 110 - 55,
    });
  };

  const handleSurprise = () => {
    showToast(surpriseTexts[Math.floor(Math.random() * surpriseTexts.length)]);
    setShowCuteReveal(true);
  };

  const handleCake = () => {
    blast();
    showToast("Happy Birthday Cutiee 🎂🎉");
  };

  const toggleMusic = async () => {
    if (!audioRef.current) return;
    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else {
      try {
        await audioRef.current.play();
        setPlaying(true);
      } catch (e) {}
    }
  };

  const toggleMute = () => {
    if (!audioRef.current) return;
    const next = !muted;
    audioRef.current.muted = next;
    setMuted(next);
  };

  return (
    <>
      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body {
          font-family: 'Poppins', sans-serif;
          background: linear-gradient(180deg, #fff7fb 0%, #fff2f8 45%, #f7efff 100%);
          color: #2b2230;
          overflow-x: hidden;
        }
        .container { width: min(1120px, 92%); margin: auto; }
        .section { padding: 90px 0; position: relative; z-index: 2; }
        .card {
          background: rgba(255,255,255,0.78);
          backdrop-filter: blur(14px);
          border: 1px solid rgba(255, 182, 193, 0.4);
          border-radius: 30px;
          box-shadow: 0 20px 60px rgba(233, 107, 153, 0.12);
        }
        .btn {
          border: none;
          outline: none;
          cursor: pointer;
          border-radius: 999px;
          padding: 15px 28px;
          font-size: 1rem;
          font-weight: 700;
          transition: 0.25s ease;
        }
        .btn:hover { transform: translateY(-3px) scale(1.03); }
        .btn-primary {
          background: linear-gradient(135deg, #ff5ba7, #ff7b88);
          color: white;
          box-shadow: 0 16px 30px rgba(255, 91, 167, 0.28);
        }
        .btn-light {
          background: white;
          color: #ea4c89;
          border: 1px solid #ffc4db;
          box-shadow: 0 14px 28px rgba(0,0,0,0.08);
        }
        .center { text-align: center; }
        .title {
          font-size: clamp(2.2rem, 6vw, 4.8rem);
          font-weight: 800;
          line-height: 1.08;
          background: linear-gradient(90deg, #ff4f9c, #ff6f91, #a25bff);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .subtitle { color: #6f6470; font-size: 1.08rem; line-height: 1.8; }
        .pill {
          display: inline-flex; align-items: center; gap: 10px;
          padding: 10px 18px; border-radius: 999px; background: rgba(255,255,255,.75);
          border: 1px solid rgba(255, 192, 203, .5); box-shadow: 0 10px 20px rgba(0,0,0,.05);
        }
        .hearts { position: fixed; inset: 0; overflow: hidden; pointer-events: none; z-index: 0; }
        .heart {
          position: absolute; bottom: -40px; color: rgba(255, 96, 155, 0.75);
          animation: floatUp linear infinite;
        }
        @keyframes floatUp {
          0% { transform: translateY(0) translateX(0) rotate(0); opacity: 0; }
          15% { opacity: 1; }
          100% { transform: translateY(-120vh) translateX(30px) rotate(20deg); opacity: 0; }
        }
        .top-controls {
          position: fixed; top: 16px; right: 16px; z-index: 1000; display: flex; gap: 10px;
        }
        .icon-btn {
          width: 48px; height: 48px; border-radius: 50%; border: 1px solid #ffd1e1;
          background: rgba(255,255,255,.85); backdrop-filter: blur(10px); cursor: pointer; font-size: 1.2rem;
          box-shadow: 0 10px 24px rgba(0,0,0,.08);
        }
        .toast {
          position: fixed; left: 50%; bottom: 24px; transform: translateX(-50%);
          background: white; border: 1px solid #ffd3e3; border-radius: 999px; padding: 14px 22px;
          box-shadow: 0 20px 40px rgba(0,0,0,.12); z-index: 1000;
        }
        .screen { min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 24px; position: relative; z-index: 2; }
        .intro-card, .question-card { width: min(760px, 100%); padding: 52px 32px; text-align: center; }
        .question-buttons { position: relative; min-height: 180px; display: flex; align-items: center; justify-content: center; gap: 22px; margin-top: 36px; flex-wrap: wrap; }
        .grid { display: grid; gap: 24px; }
        .grid-3 { grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); }
        .grid-4 { grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); }
        .gallery-card { padding: 18px; cursor: pointer; transition: .25s ease; }
        .gallery-card:hover { transform: translateY(-8px) scale(1.02); }
        .gallery-card img { width: 100%; height: 260px; object-fit: cover; border-radius: 22px; }
        .gif-card img { object-fit: contain; background: #fff2f7; }
        .section-title { text-align: center; color: #f24f95; font-size: clamp(2rem, 5vw, 3.2rem); margin-bottom: 14px; font-weight: 800; }
        .cute-reveal {
          margin-top: 40px; overflow: hidden; border-radius: 34px; border: 1px solid rgba(255, 182, 193, 0.4);
          background: rgba(255,255,255,.95); box-shadow: 0 30px 60px rgba(0,0,0,.18);
        }
        .cute-grid { display: grid; grid-template-columns: 1fr 1fr; }
        .cute-photo { position: relative; min-height: 420px; }
        .cute-photo img { width: 100%; height: 100%; object-fit: cover; }
        .cute-overlay { position: absolute; inset: 0; background: linear-gradient(to top, rgba(255,105,180,.45), rgba(255,255,255,.08)); }
        .cute-caption { position: absolute; left: 28px; right: 28px; bottom: 26px; color: white; }
        .cute-caption p { letter-spacing: .35em; text-transform: uppercase; color: #fff1f6; font-size: .76rem; }
        .cute-caption h3 { font-size: 2rem; margin-top: 10px; }
        .cute-letter {
          padding: 36px 34px; color: #6b5160;
          background: linear-gradient(180deg, #fff8fb, #fff1f7);
        }
        .script-label { letter-spacing: .3em; text-transform: uppercase; color: #ff77ae; font-size: .76rem; margin-bottom: 18px; }
        .script-text {
          font-family: Georgia, serif; font-size: 1.06rem; line-height: 2.1; color: #6b5160;
        }
        .fancy {
          font-family: cursive;
          font-size: 2rem;
          color: #ff77ae;
        }
        .letter-box { padding: 38px; background: linear-gradient(135deg, #fff9f2, #fff2f7); }
        .letter-text { margin-top: 26px; line-height: 2; color: #5a4a55; font-size: 1.05rem; font-family: Georgia, serif; }
        .reason { padding: 22px; font-size: 1.08rem; font-weight: 600; }
        .fun-buttons { display: flex; flex-wrap: wrap; justify-content: center; gap: 14px; }
        .cake-box { max-width: 780px; margin: auto; padding: 44px 24px; text-align: center; }
        .big-emoji { font-size: 4.4rem; }
        .modal {
          position: fixed; inset: 0; background: rgba(0,0,0,.45); backdrop-filter: blur(6px); z-index: 1200;
          display: flex; align-items: center; justify-content: center; padding: 18px;
        }
        .modal-content { max-width: 720px; width: 100%; background: white; padding: 20px; border-radius: 28px; }
        .modal-content img { width: 100%; max-height: 70vh; object-fit: contain; border-radius: 18px; }
        .confetti {
          position: fixed; inset: 0; z-index: 999; pointer-events: none;
          display: flex; align-items: center; justify-content: center; font-size: 3rem;
          animation: pop .8s infinite alternate;
        }
        @keyframes pop { from { transform: scale(1); } to { transform: scale(1.08); } }
        @media (max-width: 860px) {
          .cute-grid { grid-template-columns: 1fr; }
          .cute-photo { min-height: 300px; }
        }
        @media (max-width: 640px) {
          .intro-card, .question-card { padding: 42px 22px; }
          .section { padding: 70px 0; }
          .gallery-card img { height: 220px; }
        }
      `}</style>

      <audio
        ref={audioRef}
        loop
        muted={muted}
        src="https://cdn.pixabay.com/download/audio/2022/03/15/audio_c8f7c0d72f.mp3?filename=romantic-piano-114384.mp3"
      />

      <div className="hearts">
        {hearts.map((h) => (
          <div
            key={h.id}
            className="heart"
            style={{
              left: `${h.left}%`,
              fontSize: `${h.size}px`,
              animationDuration: `${h.duration}s`,
              animationDelay: `${h.delay}s`,
            }}
          >
            ❤️
          </div>
        ))}
      </div>

      {confetti && <div className="confetti">🎉✨🎂🎀🎊</div>}

      <div className="top-controls">
        <button className="icon-btn" onClick={toggleMusic}>🎵</button>
        <button className="icon-btn" onClick={toggleMute}>{muted ? "🔇" : "🔊"}</button>
      </div>

      {toast && <div className="toast">{toast}</div>}

      {!started ? (
        <section className="screen">
          <div className="card intro-card">
            <div style={{ fontSize: "3rem", marginBottom: "16px" }}>🎁</div>
            <h1 className="title">Hey Cutiee 🎀</h1>
            <p className="subtitle" style={{ marginTop: "16px" }}>
              A cute little birthday surprise just for you 🎂✨
            </p>
            <button className="btn btn-primary" style={{ marginTop: "28px" }} onClick={startExperience}>
              Open My Surprise 🎁
            </button>
          </div>
        </section>
      ) : !showMain ? (
        <section className="screen">
          <div className="card question-card">
            <h2 className="section-title">Are you ready for your birthday surprise? 🥺🎂</h2>
            <div className="question-buttons">
              <button className="btn btn-primary" onClick={handleYes}>Yes 🎉</button>
              <button
                className="btn btn-light"
                style={{ transform: `translate(${noPos.x}px, ${noPos.y}px)` }}
                onMouseEnter={moveNo}
                onClick={moveNo}
              >
                No 🙈
              </button>
            </div>
            <p className="subtitle" style={{ marginTop: "24px" }}>Only one correct answer today 😄</p>
          </div>
        </section>
      ) : (
        <>
          <main>
            <section className="screen center">
              <div className="container">
                <div className="pill">✨ A cute little world made just for the birthday girl</div>
                <h1 className="title" style={{ marginTop: "22px" }}>Happy Birthday Cutest Girl 🎂🎀</h1>
                <p className="subtitle" style={{ maxWidth: "800px", margin: "24px auto 0" }}>
                  Today is all about your smile, your cuteness, and the happiness you bring to everyone around you 🎉✨
                </p>
                <button className="btn btn-light" style={{ marginTop: "28px" }} onClick={handleSurprise}>
                  Click Here for a Cute Surprise 🎁
                </button>

                {showCuteReveal && (
                  <div className="cute-reveal">
                    <div className="cute-grid">
                      <div className="cute-photo">
                        <img src={heroImg} alt="Birthday surprise" />
                        <div className="cute-overlay"></div>
                        <div className="cute-caption">
                          <p>For The Birthday Girl</p>
                          <h3>A Little Surprise, A Lot of Sweetness 🎀</h3>
                        </div>
                      </div>
                      <div className="cute-letter">
                        <div className="script-label">Sweet Birthday Note</div>
                        <div className="script-text">
                          <p><span className="fancy">To the cutest birthday girl</span> 🎀</p>
                          <p style={{ marginTop: "14px" }}>
                            Today is your special day, and I just wanted to remind you how adorable, sweet, and lovely you are.
                          </p>
                          <p style={{ marginTop: "14px" }}>
                            Your smile is so precious, your energy is so cute, and your presence makes everyone around you feel happy.
                          </p>
                          <p style={{ marginTop: "14px" }}>
                            May this birthday bring you lots of joy, laughter, chocolates, gifts, and all the happiness in the world ✨🎂💖
                          </p>
                          <p style={{ marginTop: "14px" }}>
                            Stay cute, stay happy, and keep shining like the little star you are  🌟
                          </p>
                          <p style={{ marginTop: "14px" }}>
                            Happy Birthday Chummi🎉💖
                            Best of Luck for Your results 🍀📚
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </section>

            <section className="section">
              <div className="container">
                <h2 className="section-title">Cute Bubu & Dudu Vibes 🧸💕</h2>
                <div className="grid grid-3">
                  {gifData.map((item, i) => (
                    <div key={i} className="card gallery-card gif-card" onClick={() => setSelectedImage(item)}>
                      <img src={item.src} alt={item.caption} />
                      <p style={{ marginTop: "14px", fontWeight: 600, textAlign: "center" }}>{item.caption}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section className="section">
              <div className="container">
                <h2 className="section-title">Beautiful Birthday Memories 📸</h2>
                <div className="grid grid-4">
                  {photoData.map((item, i) => (
                    <div key={i} className="card gallery-card" onClick={() => setSelectedImage(item)}>
                      <img src={item.src} alt={item.caption} />
                      <p style={{ marginTop: "14px", fontWeight: 600, textAlign: "center" }}>{item.caption}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section className="section">
              <div className="container">
                <h2 className="section-title">A Sweet Birthday Note For You 💌</h2>
                <div className="card letter-box" style={{ maxWidth: "900px", margin: "auto" }}>
                  <div className="center">
                    <button className="btn btn-primary" onClick={() => setShowLetter(!showLetter)}>
                      Read This 🎀
                    </button>
                  </div>
                  {showLetter && (
                    <div className="letter-text">
                      Happy Birthday to the cutest little princess 🎂🎀💖
                      <br /><br />
                      Today is all about you, your smile, your happiness, and the beautiful joy you bring to everyone around you.
                      You are truly so sweet, adorable, and special in your own lovely way.
                      <br /><br />
                      May your life always be filled with laughter, fun, success, cute memories, and endless reasons to smile.
                      May all your dreams come true and may this year bring you lots of blessings, love, and happiness.
                      <br /><br />
                      Keep shining, keep smiling, and always stay the cutest version of yourself 🌸✨🎉
                    </div>
                  )}
                </div>
              </div>
            </section>

            <section className="section">
              <div className="container">
                <h2 className="section-title">Why You Are So Cute 🎀</h2>
                <div className="grid grid-3">
                  {cuteReasons.slice(0, visibleReasons).map((reason, i) => (
                    <div key={i} className="card reason">{reason}</div>
                  ))}
                </div>
                {visibleReasons < cuteReasons.length && (
                  <div className="center" style={{ marginTop: "28px" }}>
                    <button className="btn btn-light" onClick={() => setVisibleReasons((v) => Math.min(v + 2, cuteReasons.length))}>
                      Show More Cuteness 🥹
                    </button>
                  </div>
                )}
              </div>
            </section>

            <section className="section">
              <div className="container">
                <h2 className="section-title">Cute Fun Buttons 🎉</h2>
                <div className="fun-buttons">
                  <button className="btn btn-light" onClick={() => showToast("You are the cutesttt 🎀")}>Am I Cute? 🥺</button>
                  <button className="btn btn-light" onClick={() => showToast("1000/10 absolutely adorable 💖")}>How Cute Am I? 😚</button>
                  <button className="btn btn-light" onClick={() => showToast("You deserve lots of cake and gifts 🎂🎁")}>Birthday Wish ✨</button>
                  <button className="btn btn-light" onClick={() => showToast("Sending you a warm birthday hug 🤗")}>Hug Me 🤗</button>
                  <button className="btn btn-light" onClick={() => showToast("Keep smiling always 😄💞")}>Smile Button 😊</button>
                  <button className="btn btn-light" onClick={() => showToast("You are everyone’s favorite cutie 🌸")}>Secret Message 🔐</button>
                </div>
              </div>
            </section>

            <section className="section">
              <div className="container">
                <h2 className="section-title">Time to Celebrate 🎂</h2>
                <div className="card cake-box">
                  <div className="big-emoji">🎂✨🎈</div>
                  <p className="subtitle" style={{ marginTop: "14px" }}>
                    A sweet little celebration for the cutest birthday girl 💖
                  </p>
                  <button className="btn btn-primary" style={{ marginTop: "26px" }} onClick={handleCake}>
                    Cut the Cake 🎂
                  </button>
                </div>
              </div>
            </section>

            <section className="section center">
              <div className="container">
                <h2 className="title" style={{ fontSize: "clamp(2rem, 6vw, 4rem)" }}>
                  Stay Cute, Happy & Blessed Always 🎂🎀
                </h2>
                <p className="subtitle" style={{ marginTop: "16px", fontSize: "1.15rem" }}>
                  Happy Birthday Once Again, Cutiee 🎉💖
                </p>
                <p className="subtitle" style={{ marginTop: "14px" }}>
                  Wishing you lots of joy, fun, and beautiful memories always ✨
                </p>
                <button className="btn btn-light" style={{ marginTop: "28px" }} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
                  Replay the Surprise 🎁
                </button>
              </div>
            </section>
          </main>

          {selectedImage && (
            <div className="modal" onClick={() => setSelectedImage(null)}>
              <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <img src={selectedImage.src} alt={selectedImage.caption} />
                <p className="center" style={{ marginTop: "14px", fontWeight: 600 }}>{selectedImage.caption}</p>
              </div>
            </div>
          )}
        </>
      )}
    </>
  );
}