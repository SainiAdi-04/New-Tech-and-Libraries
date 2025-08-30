import { useRef } from 'react';
import './App.css'
import VideoJS from './components/videojs'

function App() {
  const playerRef = useRef(null);

  const handlePlayerReady = (player) => {
    playerRef.current = player;

    // You can handle player events here, for example:
    player.on('waiting', () => {
      console.log('player is waiting');
    });

    player.on('dispose', () => {
      console.log('player will dispose');
    });
  };
  const videoJsOptions = {
    autoplay: false,
    controls: true,
    responsive: true,
    fluid: true,
    sources: [{
      src: 'https://ik.imagekit.io/roadsidecoder/yt/example.mp4/ik-master.m3u8?tr=sr-240_360_480_720_1080', //adaptive bitrate streaming
      type: 'application/x-mpegURL'
    }],
    poster: 'https://ik.imagekit.io/roadsidecoder/yt/example.mp4/ik-thumbnail.jpg?tr=so-9',
    tracks:[
      {
        kind: 'captions',
        label: 'English',
        src: '/english.vtt',
        srclang: 'en',
        default: true
      },
      {
        kind: 'captions',
        label: 'Hindi',
        src: '/hindi.vtt',
        srclang: 'hi',
      }
    ]
  };

  return (
    <div>
      <VideoJS options={videoJsOptions} onReady={handlePlayerReady} />
    </div>
  )
}

export default App
