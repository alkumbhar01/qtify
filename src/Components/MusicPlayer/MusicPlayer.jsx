import AudioPlayer from 'react-h5-audio-player';
import 'react-h5-audio-player/lib/styles.css';

import song from '../../Assets/Mangalrang.mp3';


function MusicPlayer() {
  return (
    <AudioPlayer
      src={song}
      autoPlay={false}
      showJumpControls={true}
    />
  );
}

export default MusicPlayer;