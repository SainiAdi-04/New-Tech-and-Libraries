import React, { useEffect } from 'react'
import { useRef } from 'react'
import videojs from 'video.js'
import 'video.js/dist/video-js.css'

import 'videojs-contrib-quality-levels'; //to add high quality kevels in HLS/DASH streams
import 'videojs-http-source-selector';   //to add high quality selector ui to the player

const VideoJS = ({ options, onReady }) => {
    const playerRef = useRef(null);
    const videoRef = useRef(null);

    useEffect(() => {
        if (!videoRef.current) return;

        if (!playerRef.current) {
            const videoElement = document.createElement("video-js");
            videoElement.classList.add("vjs-big-play-centered");
            videoRef.current.appendChild(videoElement);

            const player = (playerRef.current = videojs(videoElement, options, () => {
                videojs.log('player is ready');
                onReady && onReady(player);
            }));
            console.log(player);

            player.ready(()=>{
                if(typeof player.httpSourceSelector==='function'){
                    player.httpSourceSelector({
                        default: 'auto'  //let the player choose the quality automatically
                    })
                }
            })
        }

    }, [options, onReady])

//cleanup fuction
    useEffect(()=>{
        return()=>{
            if(playerRef.current && !playerRef.current.isDisposed()){
                playerRef.current.dispose();
                playerRef.current = null;
            }
        };
    }, []);



    return (
        <div data-vjs-player>
            <div ref={videoRef} />
        </div>
    )
}

export default VideoJS