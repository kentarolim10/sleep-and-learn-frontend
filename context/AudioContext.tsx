import { createContext,useContext,useState,useRef } from "react";
import { useAudioPlayer } from "expo-audio";

type AudioCtx = {
    loadAndPlayLesson: (url: string) => void;
    pauseLesson: () => void;
    stopLesson: () => Promise<void>;
    setLessonVolume: (v: number) => void;
    lessonPlaying: boolean;

    loadAndPlayBackground: (url: string) => void;
    pauseBackground: () => void;
    stopBackground: () => Promise<void>;
    setBackgroundVolume: (v: number) => void;
    backgroundPlaying: boolean;

    pause: () => void;
    stop: () => void;
}

const Ctx = createContext<AudioCtx | null>(null);

export const AudioProvider: React.FC<React.PropsWithChildren> = ({children}) => {

    const lesson = useAudioPlayer();
    const background = useAudioPlayer();

    const lessonPlaying = lesson.playing;
    const backgroundPlaying = background.playing;

    function loadAndPlayLesson(url: string) {
        if (url) {
            lesson.replace(url);
        }
        lesson.play();
    }
    function pauseLesson() {
        lesson.pause();
    }
    async function stopLesson() {
        lesson.pause();
        await lesson.seekTo(0);
    }

    function setLessonVolume(v: number) {
        lesson.
    }
}