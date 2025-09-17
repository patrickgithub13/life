import { useState, useEffect, useRef } from "react";
import {
  Heart,
  Music,
  Star,
  Sparkles,
  Crown,
  Infinity,
  Volume2,
  VolumeX,
} from "lucide-react";

// ============== FLOATING HEART COMPONENT ==============
const FloatingHeart = ({ delay = 0, left = "50%" }) => {
  return (
    <div
      className="floating-heart"
      style={{
        position: "absolute",
        color: "rgba(255, 255, 255, 0.1)",
        animation: `float 6s ease-in-out infinite ${delay}s`,
        left,
        zIndex: 1,
      }}
    >
      <Heart size={16} />
    </div>
  );
};

// ============== INTERACTIVE HEART COMPONENT ==============
const InteractiveHeart = ({ id, position, clickedHearts, onHeartClick }) => {
  const isClicked = clickedHearts.has(id);

  return (
    <div
      className={`interactive-heart ${isClicked ? "clicked" : ""}`}
      style={{
        position: "absolute",
        ...position,
        cursor: "pointer",
        transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
        zIndex: 10,
        minWidth: "48px",
        minHeight: "48px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: "50%",
        background: isClicked ? "rgba(255, 255, 255, 0.15)" : "transparent",
        touchAction: "manipulation",
      }}
      onClick={() => onHeartClick(id)}
      onTouchStart={(e) => {
        e.preventDefault();
        e.currentTarget.style.transform = "scale(1.1)";
      }}
      onTouchEnd={(e) => {
        e.preventDefault();
        e.currentTarget.style.transform = "scale(1)";
        onHeartClick(id);
      }}
    >
      <Heart
        size={28}
        color={isClicked ? "#dc2626" : "#a855f7"}
        fill={isClicked ? "currentColor" : "none"}
        style={{
          filter: "drop-shadow(0 2px 8px rgba(0,0,0,0.4))",
          animation: isClicked ? "heartPulse 1.5s infinite" : "none",
        }}
      />
    </div>
  );
};

// ============== PROMISE CARD COMPONENT ==============
const PromiseCard = ({ promise, id, promisesMade, onPromiseClick }) => {
  const isRevealed = promisesMade.has(id);

  return (
    <div
      className={`promise-card ${isRevealed ? "revealed" : ""}`}
      onClick={() => onPromiseClick(id)}
      onTouchStart={(e) => {
        if (!isRevealed) {
          e.currentTarget.style.transform = "scale(1)";
        } else {
          e.currentTarget.style.transform = "scale(1.02)";
        }
      }}
      onTouchEnd={() => onPromiseClick(id)}
    >
      <div className="promise-content">
        {isRevealed ? (
          <p className="promise-text">{promise}</p>
        ) : (
          <div className="promise-hidden">
            <Heart size={18} fill="currentColor" />
            <span>Tap to reveal my promise</span>
          </div>
        )}
      </div>
    </div>
  );
};

// ============== ANIMATED BACKGROUND ==============
const AnimatedBackground = () => {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    const generateParticles = () => {
      const newParticles = [];
      for (let i = 0; i < 20; i++) {
        newParticles.push({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          delay: Math.random() * 5,
          duration: 4 + Math.random() * 4,
          size: 12 + Math.random() * 8,
        });
      }
      setParticles(newParticles);
    };

    generateParticles();
  }, []);

  return (
    <div className="animated-background">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="background-particle"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            animationDelay: `${particle.delay}s`,
            animationDuration: `${particle.duration}s`,
          }}
        >
          <Heart size={particle.size} />
        </div>
      ))}
    </div>
  );
};

// ============== INTERACTIVE LOVE EXPERIENCE COMPONENT ==============
const InteractiveLoveExperience = ({ audioRef, audioPlaying, toggleAudio }) => {
  const [currentSection, setCurrentSection] = useState(0);
  const [clickedHearts, setClickedHearts] = useState(new Set());
  const [messageRevealed, setMessageRevealed] = useState(false);
  const [promisesMade, setPromisesMade] = useState(new Set());
  const [finalMessageShown, setFinalMessageShown] = useState(false);

  const sections = [
    { title: "Welcome", icon: Heart },
    { title: "Hearts", icon: Sparkles },
    { title: "Story", icon: Star },
    { title: "Promises", icon: Crown },
    { title: "Forever", icon: Infinity },
  ];

  const handleHeartClick = (id) => {
    setClickedHearts((prev) => new Set([...prev, id]));
    if (clickedHearts.size + 1 >= 8) {
      setTimeout(() => setMessageRevealed(true), 500);
    }
  };

  const handlePromiseClick = (id) => {
    setPromisesMade((prev) => new Set([...prev, id]));
  };

  const renderSection = () => {
    switch (currentSection) {
      case 0:
        return (
          <div className="section-container welcome-section">
            <div className="welcome-hearts">
              <FloatingHeart delay={0} left="20%" />
              <FloatingHeart delay={0.5} left="80%" />
              <FloatingHeart delay={1} left="60%" />
            </div>
            <h2 className="section-title">Welcome to My Heart</h2>
            <p className="section-description">
              My dearest love, this is a journey through my heart, created just
              for you. Each section will show you a different way I love you.
            </p>
            <div className="music-indicator">
              <Music className="music-icon bounce" />
            </div>
          </div>
        );

      case 1:
        return (
          <div className="section-container hearts-section">
            <h2 className="section-title">
              Tap Each Heart to Unlock My Message
            </h2>

            <div className="hearts-grid">
              <InteractiveHeart
                id={1}
                position={{ top: "10%", left: "10%" }}
                clickedHearts={clickedHearts}
                onHeartClick={handleHeartClick}
              />
              <InteractiveHeart
                id={2}
                position={{ top: "20%", right: "15%" }}
                clickedHearts={clickedHearts}
                onHeartClick={handleHeartClick}
              />
              <InteractiveHeart
                id={3}
                position={{ top: "40%", left: "15%" }}
                clickedHearts={clickedHearts}
                onHeartClick={handleHeartClick}
              />
              <InteractiveHeart
                id={4}
                position={{ top: "30%", right: "25%" }}
                clickedHearts={clickedHearts}
                onHeartClick={handleHeartClick}
              />
              <InteractiveHeart
                id={5}
                position={{ bottom: "25%", left: "20%" }}
                clickedHearts={clickedHearts}
                onHeartClick={handleHeartClick}
              />
              <InteractiveHeart
                id={6}
                position={{ bottom: "15%", right: "20%" }}
                clickedHearts={clickedHearts}
                onHeartClick={handleHeartClick}
              />
              <InteractiveHeart
                id={7}
                position={{ top: "50%", left: "45%" }}
                clickedHearts={clickedHearts}
                onHeartClick={handleHeartClick}
              />
              <InteractiveHeart
                id={8}
                position={{ bottom: "30%", right: "40%" }}
                clickedHearts={clickedHearts}
                onHeartClick={handleHeartClick}
              />

              {messageRevealed && (
                <div className="revealed-message">
                  <p>
                    "Every heartbeat of mine belongs to you. You are my
                    everything, my today, my tomorrow, and my forever."
                  </p>
                </div>
              )}
            </div>

            <p className="hearts-counter">
              Hearts tapped: {clickedHearts.size}/8
            </p>
          </div>
        );

      case 2:
        return (
          <div className="section-container story-section">
            <h2 className="section-title">Our Love Story</h2>
            <div className="story-cards">
              <div className="story-card beginning-card">
                <Star className="story-icon" />
                <h3>The Beginning</h3>
                <p>
                  There is no one else for me. You are my one and only, my
                  soulmate, my everything.
                </p>
              </div>
              <div className="story-card forever-card">
                <Infinity className="story-icon" />
                <h3>Forever Yours</h3>
                <p>
                  You will be my last love, my final destination. With you, I
                  found my forever.
                </p>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="section-container promises-section">
            <h2 className="section-title">My Promises to You</h2>
            <p className="section-description">
              Tap each card to reveal my promise
            </p>
            <div className="promises-grid">
              <PromiseCard
                id={1}
                promise="I promise to love you more each day, to support your dreams, and to be your biggest cheerleader in everything you do."
                promisesMade={promisesMade}
                onPromiseClick={handlePromiseClick}
              />
              <PromiseCard
                id={2}
                promise="I promise to be faithful to you always. You are my one and only, and no one else will ever take your place."
                promisesMade={promisesMade}
                onPromiseClick={handlePromiseClick}
              />
              <PromiseCard
                id={3}
                promise="I promise to be patient, understanding, and to work through any challenges we face together as a team."
                promisesMade={promisesMade}
                onPromiseClick={handlePromiseClick}
              />
              <PromiseCard
                id={4}
                promise="I promise to make you laugh, to comfort you when you're sad, and to celebrate every moment of joy with you."
                promisesMade={promisesMade}
                onPromiseClick={handlePromiseClick}
              />
              <PromiseCard
                id={5}
                promise="I promise to grow old with you, to love you in sickness and health, and to be yours until my last breath."
                promisesMade={promisesMade}
                onPromiseClick={handlePromiseClick}
              />
              <PromiseCard
                id={6}
                promise="I promise that you will be my last and forever love. There is no other path for my heart but to you."
                promisesMade={promisesMade}
                onPromiseClick={handlePromiseClick}
              />
            </div>
          </div>
        );

      case 4:
        return (
          <div className="section-container forever-section">
            <h2 className="section-title">Forever and Always</h2>

            <div className="forever-content">
              <div className="forever-ring"></div>

              <div className="forever-card">
                <Infinity className="forever-icon" />
                <h3 className="forever-subtitle">You Are My Forever</h3>
                <p className="forever-text">
                  My darling, you are not just my girlfriend, you are my
                  destiny. In a world full of temporary things, you are my
                  constant. You are my last first kiss, my last first love, my
                  last everything.
                </p>
                <p className="forever-subtext">
                  I choose you today, tomorrow, and for all the days that
                  follow. No other woman exists in my heart because it's
                  completely filled with you.
                </p>

                <button
                  className={`final-message-btn ${
                    finalMessageShown ? "active" : ""
                  }`}
                  onClick={() => setFinalMessageShown(!finalMessageShown)}
                >
                  {finalMessageShown ? "Hide" : "Show"} My Final Message
                </button>

                {finalMessageShown && (
                  <div className="final-message">
                    <p>
                      "I love you more than words can express, more than actions
                      can show, and more than time can measure. You are my
                      everything, and I am forever yours."
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="love-experience">
      <AnimatedBackground />

      {/* Audio control button */}
      <button className="audio-button" onClick={toggleAudio}>
        {audioPlaying ? <Volume2 size={20} /> : <VolumeX size={20} />}
      </button>

      <div className="content-container">
        {/* Navigation */}
        <nav className="navigation">
          {sections.map((section, index) => {
            const Icon = section.icon;
            const isActive = currentSection === index;
            return (
              <button
                key={index}
                onClick={() => setCurrentSection(index)}
                className={`nav-button ${isActive ? "active" : ""}`}
              >
                <Icon size={18} />
                <span className="nav-text">{section.title}</span>
              </button>
            );
          })}
        </nav>

        {/* Main content */}
        <main className="main-content">{renderSection()}</main>

        {/* Navigation controls */}
        <div className="navigation-controls">
          <button
            onClick={() => setCurrentSection(Math.max(0, currentSection - 1))}
            disabled={currentSection === 0}
            className={`nav-control-btn ${
              currentSection === 0 ? "disabled" : ""
            }`}
          >
            Previous
          </button>

          <div className="page-indicator">
            {currentSection + 1} of {sections.length}
          </div>

          <button
            onClick={() =>
              setCurrentSection(
                Math.min(sections.length - 1, currentSection + 1)
              )
            }
            disabled={currentSection === sections.length - 1}
            className={`nav-control-btn ${
              currentSection === sections.length - 1 ? "disabled" : ""
            }`}
          >
            Next
          </button>
        </div>
      </div>

      <style>{`
        /* Reset and Base Styles */
        * {
          box-sizing: border-box;
          -webkit-tap-highlight-color: transparent;
          -webkit-touch-callout: none;
          -webkit-user-select: none;
          user-select: none;
        }

        .love-experience {
          min-height: 100vh;
          min-height: 100dvh;
          background: linear-gradient(135deg, #581c87 0%, #1e3a8a 50%, #991b1b 100%);
          font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          position: relative;
          overflow: hidden;
          width: 100%;
          padding: 0;
          margin: 0;
        }

        /* Animated Background */
        .animated-background {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          pointer-events: none;
          overflow: hidden;
          z-index: 1;
        }

        .background-particle {
          position: absolute;
          opacity: 0.08;
          color: rgba(255, 255, 255, 0.1);
          animation: float 6s ease-in-out infinite;
        }

        /* Audio Button */
        .audio-button {
          position: fixed;
          top: 20px;
          right: 20px;
          z-index: 1000;
          padding: 12px;
          border-radius: 50%;
          border: none;
          background: rgba(255, 255, 255, 0.9);
          color: #9333ea;
          cursor: pointer;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
          transition: all 0.3s ease;
          width: 48px;
          height: 48px;
          display: flex;
          align-items: center;
          justify-content: center;
          touch-action: manipulation;
        }

        .audio-button:hover {
          background: #c4b5fd;
          color: white;
          transform: scale(1.1);
        }

        /* Content Container */
        .content-container {
          position: relative;
          z-index: 2;
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
          padding: 20px;
          min-height: 100vh;
          min-height: 100dvh;
          display: flex;
          flex-direction: column;
        }

        /* Navigation */
        .navigation {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 8px;
          margin-bottom: 20px;
          padding: 20px 0;
        }

        .nav-button {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 12px 16px;
          border-radius: 25px;
          border: none;
          cursor: pointer;
          font-size: 0.875rem;
          font-weight: 500;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          background: rgba(255, 255, 255, 0.15);
          color: white;
          backdrop-filter: blur(10px);
          min-height: 48px;
          touch-action: manipulation;
        }

        .nav-button.active {
          background: rgba(255, 255, 255, 0.95);
          color: #9333ea;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        }

        .nav-button:hover:not(.active) {
          background: rgba(255, 255, 255, 0.25);
          transform: translateY(-2px);
        }

        /* Main Content */
        .main-content {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px 0;
          min-height: 60vh;
        }

        .section-container {
          width: 100%;
          max-width: 800px;
          margin: 0 auto;
          text-align: center;
        }

        .section-title {
          font-size: clamp(1.5rem, 4vw, 2.25rem);
          font-weight: 700;
          color: white;
          margin-bottom: 20px;
          line-height: 1.2;
          text-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
        }

        .section-description {
          font-size: clamp(0.9rem, 2.5vw, 1.125rem);
          color: #c4b5fd;
          margin-bottom: 24px;
          line-height: 1.6;
          max-width: 600px;
          margin-left: auto;
          margin-right: auto;
        }

        /* Welcome Section */
        .welcome-section {
          position: relative;
        }

        .welcome-hearts {
          position: relative;
          height: 60px;
          margin-bottom: 20px;
        }

        .music-indicator {
          display: flex;
          justify-content: center;
          margin-top: 20px;
        }

        .music-icon {
          color: #f87171;
          animation: bounce 1s infinite;
        }

        /* Hearts Section */
        .hearts-section {
          position: relative;
        }

        .hearts-grid {
          position: relative;
          height: clamp(300px, 50vh, 450px);
          width: 100%;
          margin: 0 auto 20px auto;
          max-width: 500px;
        }

        .interactive-heart {
          animation: heartFloat 3s ease-in-out infinite;
        }

        .interactive-heart.clicked {
          animation: heartPulse 1.5s infinite;
        }

        .revealed-message {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          background: linear-gradient(135deg, #dc2626, #9333ea);
          padding: clamp(16px, 4vw, 20px);
          border-radius: 12px;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
          max-width: 90%;
          animation: scaleIn 0.6s cubic-bezier(0.4, 0, 0.2, 1);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
        }

        .revealed-message p {
          color: white;
          font-weight: 500;
          font-size: clamp(0.875rem, 2.5vw, 1rem);
          line-height: 1.5;
          margin: 0;
        }

        .hearts-counter {
          color: #c4b5fd;
          font-size: clamp(0.8rem, 2vw, 0.875rem);
        }

        /* Story Section */
        .story-cards {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 20px;
          max-width: 100%;
          margin: 0 auto;
        }

        .story-card {
          background: linear-gradient(135deg, #9333ea, #2563eb);
          padding: clamp(16px, 4vw, 20px);
          border-radius: 12px;
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          transition: transform 0.3s ease;
          animation: cardSlideIn 0.8s ease-out;
        }

        .story-card:hover {
          transform: translateY(-5px);
        }

        .story-icon {
          display: block;
          margin: 0 auto 16px auto;
          color: #fde047;
          animation: iconSpin 4s linear infinite;
        }

        .story-card h3 {
          font-size: clamp(1.1rem, 3vw, 1.25rem);
          font-weight: 600;
          color: white;
          margin-bottom: 8px;
        }

        .story-card p {
          font-size: clamp(0.875rem, 2.5vw, 1rem);
          color: rgba(255, 255, 255, 0.9);
          line-height: 1.5;
          margin: 0;
        }

        /* Promises Section */
        .promises-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 16px;
          max-width: 100%;
          margin: 0 auto;
          padding: 0 8px;
        }

        .promise-card {
          background: linear-gradient(135deg, #9333ea, #2563eb);
          padding: clamp(20px, 5vw, 24px);
          border-radius: 16px;
          cursor: pointer;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          min-height: 120px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.25);
          border: 1px solid rgba(255, 255, 255, 0.15);
          touch-action: manipulation;
          opacity: 1;
          transform: scale(1);
          animation: cardFadeIn 0.8s ease-out forwards;
          position: relative;
          overflow: hidden;
        }

        .promise-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.1), transparent);
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .promise-card:hover::before {
          opacity: 1;
        }

        .promise-card.revealed {
          opacity: 1;
          transform: scale(1);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
          background: linear-gradient(135deg, #9333ea, #ef4444, #2563eb);
        }

        .promise-card.revealed::before {
          opacity: 0.2;
        }

        .promise-card:hover {
          transform: scale(1.02);
          box-shadow: 0 12px 35px rgba(0, 0, 0, 0.4);
        }

        .promise-card:active {
          transform: scale(0.98);
        }

        .promise-content {
          color: white;
          text-align: center;
          width: 100%;
        }

        .promise-text {
          font-size: clamp(0.875rem, 2.5vw, 1rem);
          line-height: 1.4;
          margin: 0;
        }

        .promise-hidden {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          flex-wrap: wrap;
        }

        .promise-hidden span {
          font-size: clamp(0.875rem, 2.5vw, 1rem);
        }

        /* Forever Section */
        .forever-content {
          position: relative;
          display: flex;
          justify-content: center;
          width: 100%;
        }

        .forever-ring {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: clamp(100px, 20vw, 150px);
          height: clamp(100px, 20vw, 150px);
          border: 3px solid #f87171;
          border-radius: 50%;
          animation: pulse 3s infinite;
          opacity: 0.6;
        }

        .forever-card {
          position: relative;
          z-index: 10;
          background: linear-gradient(135deg, #9333ea, #ef4444, #2563eb);
          padding: clamp(20px, 5vw, 24px);
          border-radius: 16px;
          box-shadow: 0 25px 50px rgba(0, 0, 0, 0.3);
          max-width: 100%;
          width: 100%;
          backdrop-filter: blur(15px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          animation: cardSlideUp 1s ease-out;
        }

        .forever-icon {
          display: block;
          margin: 0 auto 20px auto;
          color: white;
          animation: bounce 2s infinite;
        }

        .forever-subtitle {
          font-size: clamp(1.25rem, 4vw, 1.75rem);
          font-weight: 700;
          color: white;
          margin-bottom: 20px;
        }

        .forever-text {
          color: white;
          font-size: clamp(0.875rem, 2.5vw, 1rem);
          line-height: 1.6;
          margin-bottom: 16px;
        }

        .forever-subtext {
          color: #c4b5fd;
          font-size: clamp(0.875rem, 2.5vw, 1rem);
          margin-bottom: 20px;
          line-height: 1.5;
        }

        .final-message-btn {
          background: rgba(255, 255, 255, 0.95);
          color: #9333ea;
          padding: 16px 32px;
          border-radius: 25px;
          border: none;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          font-size: clamp(0.875rem, 2.5vw, 1rem);
          min-height: 48px;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
          touch-action: manipulation;
          width: 100%;
        }

        .final-message-btn:hover {
          background: #c4b5fd;
          color: white;
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
        }

        .final-message {
          margin-top: 20px;
          padding: clamp(16px, 4vw, 20px);
          background: rgba(255, 255, 255, 0.15);
          border-radius: 12px;
          backdrop-filter: blur(10px);
          animation: slideUp 0.5s ease-out;
          border: 1px solid rgba(255, 255, 255, 0.2);
        }

        .final-message p {
          color: white;
          font-size: clamp(0.875rem, 2.5vw, 1rem);
          font-weight: 500;
          line-height: 1.5;
          margin: 0;
        }

        /* Navigation Controls */
        .navigation-controls {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 20px;
          padding: 20px 0;
          gap: 12px;
        }

        .nav-control-btn {
          padding: 14px 24px;
          border-radius: 25px;
          border: none;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          font-size: clamp(0.8rem, 2vw, 0.875rem);
          font-weight: 500;
          min-height: 48px;
          min-width: 100px;
          touch-action: manipulation;
          background: rgba(255, 255, 255, 0.9);
          color: #9333ea;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        }

        .nav-control-btn:hover:not(.disabled) {
          background: #c4b5fd;
          color: white;
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
        }

        .nav-control-btn.disabled {
          background: rgba(255, 255, 255, 0.1);
          color: rgba(255, 255, 255, 0.4);
          cursor: not-allowed;
          box-shadow: none;
        }

        .page-indicator {
          color: white;
          font-size: clamp(0.8rem, 2vw, 0.875rem);
          font-weight: 500;
          background: rgba(255, 255, 255, 0.1);
          padding: 12px 20px;
          border-radius: 20px;
          backdrop-filter: blur(10px);
          min-width: 80px;
          text-align: center;
        }

        /* Animations */
        @keyframes float {
          0%, 100% { 
            transform: translateY(0px) rotate(0deg); 
            opacity: 0.1;
          }
          50% { 
            transform: translateY(-30px) rotate(180deg); 
            opacity: 0.2;
          }
        }

        @keyframes heartFloat {
          0%, 100% { 
            transform: translateY(0px); 
          }
          50% { 
            transform: translateY(-10px); 
          }
        }
        
        @keyframes heartPulse {
          0%, 100% { 
            transform: scale(1); 
            opacity: 1; 
          }
          50% { 
            transform: scale(1.1); 
            opacity: 0.8; 
          }
        }
        
        @keyframes scaleIn {
          from { 
            opacity: 0; 
            transform: translate(-50%, -50%) scale(0.8); 
          }
          to { 
            opacity: 1; 
            transform: translate(-50%, -50%) scale(1); 
          }
        }
        
        @keyframes slideUp {
          from { 
            opacity: 0; 
            transform: translateY(20px); 
          }
          to { 
            opacity: 1; 
            transform: translateY(0); 
          }
        }

        @keyframes cardSlideIn {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes cardFadeIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 0.8;
            transform: scale(0.98);
          }
        }

        @keyframes cardSlideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes iconSpin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        
        @keyframes pulse {
          0%, 100% { 
            transform: translate(-50%, -50%) scale(1); 
            opacity: 0.6; 
          }
          50% { 
            transform: translate(-50%, -50%) scale(1.05); 
            opacity: 0.4; 
          }
        }
        
        @keyframes bounce {
          0%, 20%, 53%, 80%, 100% { 
            transform: translateY(0); 
          }
          40%, 43% { 
            transform: translateY(-8px); 
          }
          70% { 
            transform: translateY(-4px); 
          }
          90% { 
            transform: translateY(-2px); 
          }
        }

        /* Mobile Responsive Breakpoints */
        @media (max-width: 480px) {
          .content-container {
            padding: 16px;
          }

          .navigation {
            gap: 6px;
            padding: 16px 0;
          }

          .nav-button {
            padding: 10px 12px;
            min-width: 44px;
          }

          .nav-text {
            display: none;
          }

          .audio-button {
            top: 16px;
            right: 16px;
          }

          .hearts-grid {
            height: 350px;
          }

          .story-cards {
            grid-template-columns: 1fr;
            gap: 16px;
            padding: 0 8px;
          }

          .promises-grid {
            grid-template-columns: 1fr;
            gap: 12px;
            padding: 0;
            max-width: 100%;
          }

          .promise-card {
            margin: 0 auto;
            max-width: 100%;
            width: 100%;
            min-height: 100px;
            padding: 18px;
          }

          .navigation-controls {
            padding: 16px 0;
            gap: 8px;
          }

          .nav-control-btn {
            padding: 12px 20px;
            min-width: 80px;
            font-size: 0.8rem;
          }

          .page-indicator {
            min-width: 60px;
            padding: 10px 16px;
            font-size: 0.8rem;
          }
        }

        /* Extra Small Mobile */
        @media (max-width: 375px) {
          .section-title {
            font-size: 1.4rem;
          }

          .section-description {
            font-size: 0.85rem;
          }

          .hearts-grid {
            height: 300px;
          }

          .promises-grid {
            gap: 10px;
            padding: 0;
          }

          .promise-card {
            min-height: 90px;
            padding: 16px;
            border-radius: 12px;
          }

          .nav-control-btn {
            padding: 10px 16px;
            min-width: 70px;
          }

          .page-indicator {
            min-width: 50px;
            padding: 8px 12px;
          }
        }

        /* Large Mobile Landscape */
        @media (max-height: 500px) and (orientation: landscape) {
          .content-container {
            padding: 12px;
          }

          .main-content {
            min-height: 40vh;
            padding: 12px 0;
          }

          .navigation {
            padding: 12px 0;
            margin-bottom: 12px;
          }

          .navigation-controls {
            padding: 12px 0;
            margin-top: 12px;
          }

          .hearts-grid {
            height: 250px;
          }
        }

        /* Tablet */
        @media (min-width: 768px) and (max-width: 1024px) {
          .content-container {
            padding: 24px;
          }

          .story-cards {
            grid-template-columns: repeat(2, 1fr);
          }

          .promises-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        /* High DPI screens */
        @media (-webkit-min-device-pixel-ratio: 2), (min-resolution: 192dpi) {
          .love-experience {
            -webkit-font-smoothing: antialiased;
            -moz-osx-font-smoothing: grayscale;
          }
        }

        /* iOS Safari specific fixes */
        @supports (-webkit-touch-callout: none) {
          .love-experience {
            min-height: -webkit-fill-available;
          }
        }

        /* Reduced motion for accessibility */
        @media (prefers-reduced-motion: reduce) {
          * {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
            scroll-behavior: auto !important;
          }
        }

        /* Focus styles for accessibility */
        button:focus-visible {
          outline: 2px solid #fff;
          outline-offset: 2px;
        }

        /* Enhanced touch targets */
        @media (pointer: coarse) {
          button, .interactive-heart, .promise-card {
            min-height: 48px;
            min-width: 48px;
          }
        }
      `}</style>
    </div>
  );
};

// ============== MAIN APP COMPONENT (Landing Page) ==============
export default function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const audioRef = useRef(null);

  const toggleAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      audio
        .play()
        .then(() => setAudioPlaying(true))
        .catch((e) => {
          console.log("Audio play failed:", e);
          setAudioPlaying(false);
        });
    } else {
      audio.pause();
      setAudioPlaying(false);
    }
  };

  const handleEnter = () => {
    setHasEntered(true);
    setTimeout(() => {
      const audio = audioRef.current;
      if (audio) {
        audio.volume = 0.7;
        audio
          .play()
          .then(() => {
            setAudioPlaying(true);
          })
          .catch((e) => {
            console.log("Audio play failed:", e);
            setAudioPlaying(false);
          });
      }
    }, 100);
  };

  // Show main experience if entered
  if (hasEntered) {
    return (
      <>
        <audio
          ref={audioRef}
          src="/music/Give.mp3"
          loop
          preload="auto"
          onError={(e) => console.error("Audio error:", e)}
          onLoadedData={() => console.log("Audio loaded successfully")}
        />
        <InteractiveLoveExperience
          audioRef={audioRef}
          audioPlaying={audioPlaying}
          toggleAudio={toggleAudio}
        />
      </>
    );
  }

  // Landing Page
  return (
    <div className="landing-page">
      <audio
        ref={audioRef}
        src="https://www.soundjay.com/misc/sounds/bell-ringing-05.wav"
        loop
        preload="auto"
        onError={(e) => console.error("Audio error:", e)}
        onLoadedData={() => console.log("Audio loaded successfully")}
      />

      <AnimatedBackground />

      <div className="landing-content">
        <div className="landing-card">
          <div className="landing-heart-container">
            <Heart className="landing-heart" />
            <div className="landing-ring"></div>
          </div>

          <h1 className="landing-title">For My Love</h1>
          <p className="landing-subtitle">
            A special journey through my heart, created just for you
          </p>

          <div className="landing-music-indicator">
            <Music className="landing-music-icon" />
            <span>With music and love</span>
            <Music className="landing-music-icon" />
          </div>

          <button className="landing-enter-btn" onClick={handleEnter}>
            <Heart size={16} />
            <span>Enter My Heart</span>
            <Heart size={16} />
          </button>

          <p className="landing-hint">
            Tap to start the music and begin our journey
          </p>
        </div>
      </div>

      <style>{`
        .landing-page {
          min-height: 100vh;
          min-height: 100dvh;
          background: linear-gradient(135deg, #581c87 0%, #1e3a8a 50%, #991b1b 100%);
          font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          position: relative;
          overflow: hidden;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }

        .landing-content {
          position: relative;
          z-index: 2;
          width: 100%;
          max-width: 500px;
          margin: 0 auto;
        }

        .landing-card {
          text-align: center;
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 20px;
          padding: clamp(24px, 6vw, 40px);
          box-shadow: 0 25px 50px rgba(0, 0, 0, 0.3);
          animation: landingCardSlideIn 1s ease-out;
        }

        .landing-heart-container {
          position: relative;
          margin-bottom: 24px;
          display: flex;
          justify-content: center;
          align-items: center;
          height: 80px;
        }

        .landing-heart {
          width: clamp(48px, 10vw, 64px);
          height: clamp(48px, 10vw, 64px);
          color: #ef4444;
          animation: landingHeartPulse 2s infinite;
          fill: currentColor;
          z-index: 2;
        }

        .landing-ring {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: clamp(64px, 12vw, 80px);
          height: clamp(64px, 12vw, 80px);
          border: 3px solid #f472b6;
          border-radius: 50%;
          animation: landingRingPing 2s infinite;
        }

        .landing-title {
          font-size: clamp(1.8rem, 6vw, 2.5rem);
          font-weight: 700;
          color: white;
          margin-bottom: 16px;
          animation: fadeInUp 1s ease-in 0.3s both;
          line-height: 1.2;
          text-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
        }

        .landing-subtitle {
          font-size: clamp(1rem, 3vw, 1.25rem);
          color: #c4b5fd;
          margin-bottom: 24px;
          animation: fadeInUp 1s ease-in 0.6s both;
          line-height: 1.5;
        }

        .landing-music-indicator {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          color: #93c5fd;
          font-size: clamp(0.9rem, 2.5vw, 1rem);
          margin-bottom: 32px;
          animation: fadeInUp 1s ease-in 0.9s both;
          flex-wrap: wrap;
        }

        .landing-music-icon {
          animation: bounce 1s infinite;
          flex-shrink: 0;
        }

        .landing-enter-btn {
          position: relative;
          padding: clamp(16px, 4vw, 18px) clamp(32px, 8vw, 48px);
          background: linear-gradient(135deg, #ef4444, #9333ea, #2563eb);
          color: white;
          font-size: clamp(0.9rem, 2.5vw, 1rem);
          font-weight: 600;
          border-radius: 50px;
          border: none;
          cursor: pointer;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          animation: fadeInUp 1s ease-in 1.2s both;
          min-height: 56px;
          width: 100%;
          touch-action: manipulation;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }

        .landing-enter-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 15px 35px rgba(0, 0, 0, 0.4);
        }

        .landing-enter-btn:active {
          transform: translateY(0);
        }

        .landing-hint {
          color: #d8b4fe;
          font-size: clamp(0.8rem, 2vw, 0.875rem);
          margin-top: 20px;
          animation: fadeInUp 1s ease-in 1.5s both;
          line-height: 1.4;
        }

        @keyframes landingCardSlideIn {
          from {
            opacity: 0;
            transform: translateY(30px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes landingHeartPulse {
          0%, 100% { 
            transform: scale(1); 
          }
          50% { 
            transform: scale(1.1); 
          }
        }

        @keyframes landingRingPing {
          0% { 
            transform: translate(-50%, -50%) scale(1); 
            opacity: 1; 
          }
          75%, 100% { 
            transform: translate(-50%, -50%) scale(1.3); 
            opacity: 0; 
          }
        }

        @keyframes fadeInUp {
          from { 
            opacity: 0; 
            transform: translateY(20px); 
          }
          to { 
            opacity: 1; 
            transform: translateY(0); 
          }
        }

        /* Mobile optimizations */
        @media (max-width: 480px) {
          .landing-page {
            padding: 16px;
          }

          .landing-card {
            padding: 24px;
          }

          .landing-music-indicator {
            gap: 8px;
          }
        }

        @media (max-height: 600px) {
          .landing-card {
            padding: 20px;
          }

          .landing-heart-container {
            height: 60px;
            margin-bottom: 16px;
          }

          .landing-title {
            margin-bottom: 12px;
          }

          .landing-subtitle {
            margin-bottom: 16px;
          }

          .landing-music-indicator {
            margin-bottom: 20px;
          }
        }
      `}</style>
    </div>
  );
}
