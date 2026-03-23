export const currentSession = {
  id: 'session-001',
  title: '2026-03-22 스윙댄스 클럽 세트',
  status: 'live',
  started_at: '2026-03-22T21:00:00',
  presence: 43,
  share_code: 'SW2322',
}

export const prevTrack = {
  id: 'track-001',
  title: 'Autumn Leaves',
  artist: 'Bill Evans Trio',
  bpm: 124,
  likes: 41,
  dislikes: 2,
}

export const currentTrack = {
  id: 'track-002',
  title: 'So What',
  artist: 'Miles Davis',
  bpm: 138,
  likes: 32,
  dislikes: 3,
}

export const nextTrack = {
  id: 'track-003',
  title: 'Take Five',
  artist: 'Dave Brubeck Quartet',
  bpm: 168,
}

export const history = [
  { id: 'track-001', title: 'Autumn Leaves', artist: 'Bill Evans Trio', bpm: 124, likes: 41, dislikes: 2 },
  { id: 'track-h1', title: 'My Favorite Things', artist: 'John Coltrane', bpm: 118, likes: 28, dislikes: 5 },
  { id: 'track-h2', title: 'Blue in Green', artist: 'Miles Davis', bpm: 92, likes: 35, dislikes: 1 },
  { id: 'track-h3', title: 'Misty', artist: 'Erroll Garner', bpm: 104, likes: 22, dislikes: 3 },
]

export const vibeData = {
  like: [
    { key: 'best',    emoji: '🌊', label: '최고야',  count: 18 },
    { key: 'perfect', emoji: '🕺', label: '딱 좋아', count: 9 },
    { key: 'hotter',  emoji: '🔥', label: '더 달아', count: 3 },
    { key: 'chills',  emoji: '💫', label: '소름이야', count: 2 },
  ],
  dislike: [
    { key: 'faster', emoji: '⚡',  label: '더빠르게',  count: 2 },
    { key: 'rest',   emoji: '😮‍💨', label: '쉬어가자', count: 1 },
    { key: 'meh',    emoji: '😐',  label: '그냥별로', count: 0 },
    { key: 'nope',   emoji: '🙈',  label: '이건아냐', count: 0 },
  ],
}

export const songRequests = [
  { id: 'req-1', title: 'Caravan', artist: 'Duke Ellington', status: 'pending' },
  { id: 'req-2', title: 'Sing Sing Sing', artist: 'Benny Goodman', status: 'pending' },
]

export const reportSessions = [
  {
    id: 'session-001',
    title: '2026-03-22 스윙댄스 클럽 세트',
    date: '2026-03-22',
    duration: '2시간 30분',
    trackCount: 12,
    maxPresence: 67,
    tracks: [
      { order: 1, title: 'So What',          artist: 'Miles Davis',          bpm: 138, likes: 47, dislikes: 3  },
      { order: 2, title: 'Autumn Leaves',     artist: 'Bill Evans Trio',      bpm: 124, likes: 41, dislikes: 2  },
      { order: 3, title: 'Take Five',         artist: 'Dave Brubeck Quartet', bpm: 168, likes: 38, dislikes: 8  },
      { order: 4, title: 'My Favorite Things',artist: 'John Coltrane',        bpm: 118, likes: 28, dislikes: 5  },
      { order: 5, title: 'Blue in Green',     artist: 'Miles Davis',          bpm: 92,  likes: 35, dislikes: 1  },
      { order: 6, title: 'Misty',             artist: 'Erroll Garner',        bpm: 104, likes: 22, dislikes: 3  },
      { order: 7, title: 'Giant Steps',       artist: 'John Coltrane',        bpm: 286, likes: 5,  dislikes: 31 },
    ],
  },
]
