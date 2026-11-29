import type { SubjectId } from './subjects'

// YouTube playlists supplied by Danielle (29 Nov 2026). Tracking `si=` parameters removed.
// Titles, thumbnails and per-video spec mapping will be added in stage 4. Individual videos must be
// mapped to spec topics one by one: a playlist's topic is not assumed for every video in it.

export interface Playlist {
  id: string
  subject: SubjectId
  group: string
  creator: string
  order: number
  title?: string
}

export const creators: Record<string, { name: string; channel?: string }> = {
  zz: { name: 'Zeeshan Zamurred' },
  scienceshorts: { name: 'Science Shorts' },
  zphysics: { name: 'ZPhysics' },
  craigndave: { name: "Craig'n'Dave" },
  bicen: { name: 'Bicen Maths' }
}

export const playlists: Playlist[] = [
  { id: 'PLo41lMdYNV1kYoZX3N8PKWuDi5W8RsSOu', subject: 'maths', group: 'Pure', creator: 'zz', order: 1 },
  { id: 'PLo41lMdYNV1n-m6LE7lH8DLwnW-k1T166', subject: 'maths', group: 'Pure', creator: 'zz', order: 2 },
  { id: 'PLo41lMdYNV1lKKiE8WPuFW_9ndkIsgha2', subject: 'maths', group: 'Pure', creator: 'zz', order: 3 },
  { id: 'PLo41lMdYNV1mnrskqtpbIFJoI2zq-bd2A', subject: 'maths', group: 'Pure', creator: 'zz', order: 4 },
  { id: 'PLo41lMdYNV1nG2GVM09B4gxjN1IjJBFa-', subject: 'maths', group: 'Pure', creator: 'zz', order: 5 },
  { id: 'PLo41lMdYNV1m8EafJw7eQbygliabFXsFJ', subject: 'maths', group: 'Pure', creator: 'zz', order: 6 },
  { id: 'PLo41lMdYNV1m6VH0PAXbxHv98Vaouzmhl', subject: 'maths', group: 'Pure', creator: 'zz', order: 7 },
  { id: 'PLo41lMdYNV1lC639HvfPgh3L33jLf0bfj', subject: 'maths', group: 'Pure', creator: 'zz', order: 8 },
  { id: 'PLo41lMdYNV1ldz39sVqG2ORjSnH9e5yHq', subject: 'maths', group: 'Pure', creator: 'zz', order: 9 },
  { id: 'PLo41lMdYNV1kbzFeHvjgqhuLsR3xZtC3u', subject: 'maths', group: 'Pure', creator: 'zz', order: 10 },
  { id: 'PLo41lMdYNV1l7Z3xh8tRALo_HlzZOQjom', subject: 'maths', group: 'Pure', creator: 'zz', order: 11 },
  { id: 'PLo41lMdYNV1mo-rgpxe9xxFSfb0-_P6k5', subject: 'maths', group: 'Pure', creator: 'zz', order: 12 },
  { id: 'PLo41lMdYNV1kUZhVrxovlJihQiahzwivu', subject: 'maths', group: 'Pure', creator: 'zz', order: 13 },
  { id: 'PLo41lMdYNV1lo5znVdjcSF8KpGPBSe7hO', subject: 'maths', group: 'Pure', creator: 'zz', order: 14 },
  { id: 'PLo41lMdYNV1mBKLCyU3yuZ6vN8hddYhFz', subject: 'maths', group: 'Pure', creator: 'zz', order: 15 },
  { id: 'PLo41lMdYNV1narKEOjF0Qm3WopATLWQkj', subject: 'maths', group: 'Pure', creator: 'zz', order: 16 },
  { id: 'PLo41lMdYNV1lLsYSbrxhWj8KfcCZmXKCR', subject: 'maths', group: 'Pure', creator: 'zz', order: 17 },
  { id: 'PLo41lMdYNV1mR6vOiegRFfsASSSeeeJcY', subject: 'maths', group: 'Pure', creator: 'zz', order: 18 },
  { id: 'PLo41lMdYNV1n5TyVi_R-KlRdFJvyWvu7q', subject: 'maths', group: 'Pure', creator: 'zz', order: 19 },
  { id: 'PLo41lMdYNV1kw4hRmTFiSAT5rY5IShh0D', subject: 'maths', group: 'Pure', creator: 'zz', order: 20 },
  { id: 'PLo41lMdYNV1lWy3yginlDIPm8RV30z5Oz', subject: 'maths', group: 'Pure', creator: 'zz', order: 21 },
  { id: 'PLo41lMdYNV1n5oZPj66Q2kNPMV6ZvI12t', subject: 'maths', group: 'Pure', creator: 'zz', order: 22 },
  { id: 'PLo41lMdYNV1kf2KATmaDlYnn_GCxdETmM', subject: 'maths', group: 'Pure', creator: 'zz', order: 23 },
  { id: 'PLo41lMdYNV1l5hBis2KQTeE_NlQRsoost', subject: 'maths', group: 'Pure', creator: 'zz', order: 24 },
  { id: 'PLo41lMdYNV1njwJtAqPBNC-9VfRSpDlFQ', subject: 'maths', group: 'Pure', creator: 'zz', order: 25 },
  { id: 'PLo41lMdYNV1lPr1ZJzcrE_uMY48Pj8sYg', subject: 'maths', group: 'Pure', creator: 'zz', order: 26 },
  { id: 'PLo41lMdYNV1mfw7HrtQY0A40E0DSnE-rH', subject: 'maths', group: 'Statistics', creator: 'zz', order: 1 },
  { id: 'PLo41lMdYNV1kPRx-8X7qWWpkRPdH1Nwsl', subject: 'maths', group: 'Statistics', creator: 'zz', order: 2 },
  { id: 'PLo41lMdYNV1lH1t38jUoEuhl2iz2LtIhB', subject: 'maths', group: 'Statistics', creator: 'zz', order: 3 },
  { id: 'PLo41lMdYNV1mEpCeZhRPg_jxpiRvwKEJv', subject: 'maths', group: 'Statistics', creator: 'zz', order: 4 },
  { id: 'PLo41lMdYNV1m3mP-6Dzs5kiQ3HpRm4KRx', subject: 'maths', group: 'Statistics', creator: 'zz', order: 5 },
  { id: 'PLo41lMdYNV1k4mcgVktfW7EBZcIcRcQ7P', subject: 'maths', group: 'Statistics', creator: 'zz', order: 6 },
  { id: 'PLo41lMdYNV1l1GFUMKxexqSicXzNg5wh4', subject: 'maths', group: 'Statistics', creator: 'zz', order: 7 },
  { id: 'PLo41lMdYNV1keNegTTWraUtlbbtVI939i', subject: 'maths', group: 'Statistics', creator: 'zz', order: 8 },
  { id: 'PLo41lMdYNV1mk1_JB9q2LjTOduVUp_9Mn', subject: 'maths', group: 'Statistics', creator: 'zz', order: 9 },
  { id: 'PLo41lMdYNV1kza6lC3k-OqQMbgal-wuo6', subject: 'maths', group: 'Statistics', creator: 'zz', order: 10 },
  { id: 'PLo41lMdYNV1l8qJbJM-tq12VWzDlg_C2B', subject: 'maths', group: 'Mechanics', creator: 'zz', order: 1 },
  { id: 'PLo41lMdYNV1n5d5SwSNAODA337gVI4Q3d', subject: 'maths', group: 'Mechanics', creator: 'zz', order: 2 },
  { id: 'PLo41lMdYNV1m56gmndnw4hQ39HvP6SrBm', subject: 'maths', group: 'Mechanics', creator: 'zz', order: 3 },
  { id: 'PLo41lMdYNV1nR8G3u-XCrioD5XeCAghNP', subject: 'maths', group: 'Mechanics', creator: 'zz', order: 4 },
  { id: 'PLo41lMdYNV1nPd1IXh1uIwsKzCbhBSqK6', subject: 'maths', group: 'Mechanics', creator: 'zz', order: 5 },
  { id: 'PLo41lMdYNV1k5OgYqd7gQcUin6FjrYPpR', subject: 'maths', group: 'Mechanics', creator: 'zz', order: 6 },
  { id: 'PLo41lMdYNV1mFUEt-7smdqd1AdAUM5q7X', subject: 'maths', group: 'Mechanics', creator: 'zz', order: 7 },
  { id: 'PLo41lMdYNV1kphodGG4PCibacTWyA413R', subject: 'maths', group: 'Mechanics', creator: 'zz', order: 8 },
  { id: 'PLGvD8d3gDHUVK712cHqejuqRlLQbQPk21', subject: 'physics', group: 'Physics', creator: 'scienceshorts', order: 1 },
  { id: 'PLGvD8d3gDHUVSUcRS17n4zTWk6HV8lQiT', subject: 'physics', group: 'Physics', creator: 'scienceshorts', order: 2 },
  { id: 'PLSygKZqfTjPBdvJQtsf1h3MMLNbzPMYiG', subject: 'physics', group: 'Physics', creator: 'zphysics', order: 1 },
  { id: 'PLCiOXwirraUDUYF_qDYcZV8Hce8dsE_Ho', subject: 'cs', group: 'Computer Science', creator: 'craigndave', order: 1 }
]

export const playlistUrl = (id: string) => `https://www.youtube.com/playlist?list=${id}`

// Still to come from Danielle: Bicen Maths playlists.
