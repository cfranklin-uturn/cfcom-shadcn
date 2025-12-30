import { SectionCards } from "@/components/section-cards"
import { getAllPosts } from "@/lib/posts"
import { getLatestTrack } from "@/lib/music"

export function SectionCardsWrapper() {
  const posts = getAllPosts()
  const latestPost = posts[0] || null
  const latestTrack = getLatestTrack()

  return <SectionCards latestPost={latestPost} latestTrack={latestTrack} />
}