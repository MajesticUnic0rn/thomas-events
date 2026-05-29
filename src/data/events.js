export const CATEGORIES = [
  { id: 'all', label: 'All Events' },
  { id: 'gala', label: 'Galas' },
  { id: 'concert', label: 'Concerts' },
  { id: 'exhibition', label: 'Exhibitions' },
  { id: 'workshop', label: 'Workshops' },
  { id: 'social', label: 'Social' },
]

export const SAMPLE_EVENTS = [
  {
    id: 1,
    title: 'Midnight Masquerade',
    subtitle: 'An evening of mystery & elegance',
    category: 'gala',
    date: '2026-06-14',
    time: '20:00',
    location: 'The Grand Atrium, Manhattan',
    capacity: 200,
    attending: 147,
    price: 150,
    featured: true,
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&q=80',
    description: 'Step into a world of velvet shadows and golden candlelight. Our annual masquerade returns with live orchestral performances, curated cocktails, and an unforgettable atmosphere of refined mystery.',
    tags: ['Black Tie', 'Live Music', 'Cocktails'],
  },
  {
    id: 2,
    title: 'Neon Frequencies',
    subtitle: 'Electronic music & immersive visuals',
    category: 'concert',
    date: '2026-06-21',
    time: '21:00',
    location: 'Warehouse 9, Brooklyn',
    capacity: 500,
    attending: 382,
    price: 45,
    featured: true,
    image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80',
    description: 'Three stages of cutting-edge electronic artists paired with reactive LED installations that respond to every beat. An experience where sound becomes architecture.',
    tags: ['Electronic', 'Art Installation', '21+'],
  },
  {
    id: 3,
    title: 'Ephemeral Forms',
    subtitle: 'Contemporary sculpture & light',
    category: 'exhibition',
    date: '2026-07-03',
    time: '11:00',
    location: 'Meridian Gallery, Chelsea',
    capacity: 80,
    attending: 52,
    price: 25,
    featured: false,
    image: 'https://images.unsplash.com/photo-1531243269054-5ebf6f34081e?w=800&q=80',
    description: 'Twelve emerging artists explore the intersection of permanence and transience through kinetic sculptures, projected light, and dissolving materials.',
    tags: ['Contemporary Art', 'Sculpture', 'Free Drinks'],
  },
  {
    id: 4,
    title: 'Sourdough & Stories',
    subtitle: 'Artisan bread workshop with tales',
    category: 'workshop',
    date: '2026-07-10',
    time: '10:00',
    location: 'The Flour Mill, Williamsburg',
    capacity: 20,
    attending: 18,
    price: 85,
    featured: false,
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800&q=80',
    description: 'Master the ancient art of sourdough while local storytellers weave tales of grain, migration, and community. Take home your starter and a fresh loaf.',
    tags: ['Hands-on', 'Food', 'Intimate'],
  },
  {
    id: 5,
    title: 'Rooftop Solstice',
    subtitle: 'Summer celebration under the stars',
    category: 'social',
    date: '2026-06-20',
    time: '18:00',
    location: 'Sky Terrace, Midtown',
    capacity: 120,
    attending: 98,
    price: 65,
    featured: true,
    image: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&q=80',
    description: 'Welcome the longest day of the year with panoramic city views, botanical cocktails, a curated vinyl DJ set, and connections that last well past sunset.',
    tags: ['Rooftop', 'DJ Set', 'Networking'],
  },
  {
    id: 6,
    title: 'Ink & Intention',
    subtitle: 'Calligraphy for the modern age',
    category: 'workshop',
    date: '2026-07-18',
    time: '14:00',
    location: 'Paper House Studio, SoHo',
    capacity: 15,
    attending: 11,
    price: 95,
    featured: false,
    image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&q=80',
    description: 'Discover the meditative precision of brush calligraphy with master penman Elara Voss. All materials provided, no experience necessary. Leave with a framed piece.',
    tags: ['Creative', 'Beginner-Friendly', 'Materials Included'],
  },
  {
    id: 7,
    title: 'Velvet Underground Revival',
    subtitle: 'Indie rock & underground cinema',
    category: 'concert',
    date: '2026-08-02',
    time: '19:30',
    location: 'The Cavern, Lower East Side',
    capacity: 300,
    attending: 210,
    price: 35,
    featured: false,
    image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=800&q=80',
    description: 'Five indie bands, two floors, one legendary night. Between sets, catch 16mm screenings of rare underground films from the 1970s.',
    tags: ['Indie', 'Film', 'Multi-Stage'],
  },
  {
    id: 8,
    title: 'Glass & Light Symposium',
    subtitle: 'Where science meets art',
    category: 'exhibition',
    date: '2026-08-15',
    time: '12:00',
    location: 'Crystal Pavilion, Hudson Yards',
    capacity: 150,
    attending: 89,
    price: 30,
    featured: false,
    image: 'https://images.unsplash.com/photo-1518998053901-5348d3961a04?w=800&q=80',
    description: 'An immersive exhibition where hand-blown glass installations interact with programmed light sequences, creating ever-shifting environments of color and form.',
    tags: ['Immersive', 'Science', 'Photography Welcome'],
  },
]

export function formatDate(dateStr) {
  const date = new Date(dateStr + 'T00:00:00')
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  })
}

export function formatTime(timeStr) {
  const [h, m] = timeStr.split(':')
  const hour = parseInt(h)
  const ampm = hour >= 12 ? 'PM' : 'AM'
  const displayHour = hour % 12 || 12
  return `${displayHour}:${m} ${ampm}`
}

export function getDaysUntil(dateStr) {
  const now = new Date()
  const event = new Date(dateStr + 'T00:00:00')
  const diff = Math.ceil((event - now) / (1000 * 60 * 60 * 24))
  if (diff < 0) return 'Past'
  if (diff === 0) return 'Today'
  if (diff === 1) return 'Tomorrow'
  return `${diff} days`
}
