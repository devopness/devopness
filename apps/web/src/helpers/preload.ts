const preloadVideo = (video: string) =>
  fetch(video, { mode: 'no-cors' })

export const preloadVideos = () => {
  [
    'https://staging.devopness.com/videos/1-Zoom-Out.mp4',
    'https://staging.devopness.com/videos/2-Terra-Loop.mp4',
  ]
    .map(preloadVideo)
}
