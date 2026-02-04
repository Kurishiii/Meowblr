import { useState, useRef, useEffect } from 'react';
import './ProfileMusic.css';

const ProfileMusic = ({ config }) => {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(config?.volume || 0.5);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [showPlayer, setShowPlayer] = useState(true);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = volume;

    const handleLoadedMetadata = () => {
      setDuration(audio.duration);
    };

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
    };

    const handleEnded = () => {
      setIsPlaying(false);
      if (config?.loop) {
        audio.currentTime = 0;
        audio.play();
        setIsPlaying(true);
      }
    };

    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('ended', handleEnded);

    // Attempt autoplay if configured
    if (config?.autoplay) {
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => setIsPlaying(true))
          .catch(() => {
            // Autoplay blocked, show play button
            setIsPlaying(false);
          });
      }
    }

    return () => {
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [config?.autoplay, config?.loop, volume]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play();
      setIsPlaying(true);
    }
  };

  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume;
    }
  };

  const handleSeek = (e) => {
    const audio = audioRef.current;
    if (!audio) return;

    const seekTime = parseFloat(e.target.value);
    audio.currentTime = seekTime;
    setCurrentTime(seekTime);
  };

  const formatTime = (seconds) => {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (!config?.enabled || !config?.url) return null;

  return (
    <div className={`profile-music ${showPlayer ? 'expanded' : 'collapsed'}`}>
      <audio ref={audioRef} src={config.url} loop={config.loop} preload="metadata" />

      <button
        className="music-toggle"
        onClick={() => setShowPlayer(!showPlayer)}
        aria-label={showPlayer ? 'Hide player' : 'Show player'}
      >
        {showPlayer ? '🎵' : '🎵'}
      </button>

      {showPlayer && (
        <div className="music-player">
          <button className="music-play-btn" onClick={togglePlay}>
            {isPlaying ? '⏸️' : '▶️'}
          </button>

          <div className="music-controls">
            <div className="music-progress">
              <span className="music-time">{formatTime(currentTime)}</span>
              <input
                type="range"
                min="0"
                max={duration || 0}
                value={currentTime}
                onChange={handleSeek}
                className="music-seek"
              />
              <span className="music-time">{formatTime(duration)}</span>
            </div>

            <div className="music-volume">
              <span className="volume-icon">{volume === 0 ? '🔇' : volume < 0.5 ? '🔉' : '🔊'}</span>
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={volume}
                onChange={handleVolumeChange}
                className="music-volume-slider"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfileMusic;
