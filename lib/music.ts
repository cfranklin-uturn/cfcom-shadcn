export interface Track {
  id: number
  title: string
  src: string
  duration?: string
  description?: string
  artist?: string
}

// Sample track data - replace with your actual tracks
export const tracks: Track[] = [
  {
    id: 1,
    title: "Neon",
    src: "/audio/Neon.mp3",
    duration: "3:56",
    description: "I was listening to a lot of Cyberpunk. This is my take on that kind of sound.",
    artist: "Carson Franklin"
  },
  {
    id: 2,
    title: "Northern Slights",
    src: "/audio/NorthernSlights.mp3", 
    duration: "4:07",
    description: "An electronic composition blending interesting vocal runs with a savage beat.",
    artist: "Carson Franklin"
  }
]

export function getLatestTrack(): Track | null {
  return tracks.length > 0 ? tracks[0] : null
}

export function getAllTracks(): Track[] {
  return tracks
}