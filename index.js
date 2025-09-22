import 'expo-router/entry';
import TrackPlayer from 'react-native-track-player';
import { playbackService } from './player.service';

TrackPlayer.registerPlaybackService(() => playbackService);