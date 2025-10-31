// VideoComponent.js
import React from 'react';

const VideoComponent = () => {
  return (
    <div className="w-full sm:mt-10 sm:h-screen h-[20vh]    sm:bg-gray-900 flex items-center justify-center">
      <video className="w-full   sm:h-auto object-cover" autoPlay muted loop>
        <source src="/banner.mp4" type="video/mp4" />
        <source src="/path-to-your-video.webm" type="video/webm" />
        Your browser does not support the video tag.
      </video>
    </div>
  );
};

export default VideoComponent;
