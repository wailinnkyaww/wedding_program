import { useState, useMemo, useEffect } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import {
  Heart,
  Calendar,
  MapPin,
  Clock,
  Users,
  Utensils,
  Search,
  MessageSquareHeart,
  Camera,
  Gift,
  QrCode,
  Check,
  X,
  Copy,
  Sparkles,
  Wine,
  Leaf,
  ChevronRight,
  Upload
} from 'lucide-react'

// ==========================================
// DATA DEFINITIONS
// ==========================================

const WEDDING_INFO = {
  couple: 'Maya & Daniel',
  date: 'June 20, 2027',
  venue: 'The Garden Pavilion',
  address: '420 Botanical Lane, Meadowbrook Estate',
  wifiName: 'GardenPavilion_Guest',
  wifiPass: 'MayaDaniel2027',
  welcomeMessage:
    'We are overjoyed to welcome you to celebrate the beginning of our forever. Thank you for traveling near and far to share in our love, laughter, and dancing under the stars.'
}

const TIMELINE_EVENTS = [
  {
    time: '3:30 PM',
    title: 'Guest Seating',
    location: 'Main Lawn',
    description:
      'Arrive, sign the guestbook, and enjoy chilled lavender lemonade while finding your seat.'
  },
  {
    time: '4:00 PM',
    title: 'Processional',
    location: 'Main Lawn',
    description:
      'String quartet begins as the wedding party and bride make their entrance.'
  },
  {
    time: '4:15 PM',
    title: 'Vows & Ring Exchange',
    location: 'Garden Arch',
    description:
      'Personal vows, exchange of rings, and the official pronouncement.'
  },
  {
    time: '4:45 PM',
    title: 'Cocktail Hour',
    location: 'West Terrace',
    description:
      'Signature cocktails, passed hors d’oeuvres, and live acoustic jazz.'
  },
  {
    time: '6:00 PM',
    title: 'Dinner & Toasts',
    location: 'Conservatory Hall',
    description:
      'A seasonal three-course dinner accompanied by heartfelt speeches from family and friends.'
  },
  {
    time: '8:00 PM',
    title: 'First Dance & Dancing',
    location: 'Conservatory Hall',
    description: 'Cake cutting followed by an open dance floor until midnight.'
  }
]

const WEDDING_PARTY = [
  {
    group: 'Parents & Officiant',
    members: [
      {
        name: 'Eleanor & Robert Chen',
        role: 'Parents of the Bride',
        initials: 'EC',
        note: 'Endless love, wisdom, and the best home-cooked meals.'
      },
      {
        name: 'Margaret & Thomas Brooks',
        role: 'Parents of the Groom',
        initials: 'MB',
        note: 'Our biggest cheerleaders and keepers of childhood stories.'
      },
      {
        name: 'Rev. Samuel Ortiz',
        role: 'Officiant',
        initials: 'SO',
        note: 'Family friend who has guided us through our engagement.'
      }
    ]
  },
  {
    group: 'Bridal Party',
    members: [
      {
        name: 'Chloe Chen',
        role: 'Maid of Honor',
        initials: 'CC',
        note: 'Maya’s sister, confidante, and undefeated trivia partner.'
      },
      {
        name: 'Priya Patel',
        role: 'Bridesmaid',
        initials: 'PP',
        note: 'College roommate who witnessed our very first coffee date.'
      },
      {
        name: 'Hannah Kim',
        role: 'Bridesmaid',
        initials: 'HK',
        note: 'Always ready with emergency snacks and dance floor energy.'
      }
    ]
  },
  {
    group: 'Groomsmen',
    members: [
      {
        name: 'Liam Brooks',
        role: 'Best Man',
        initials: 'LB',
        note: 'Daniel’s brother and lifelong adventure companion.'
      },
      {
        name: 'Mateo Alvarez',
        role: 'Groomsman',
        initials: 'MA',
        note: 'Fellow hiking enthusiast and master of weekend brunch.'
      },
      {
        name: 'Noah Bennett',
        role: 'Groomsman',
        initials: 'NB',
        note: 'Childhood friend who still owes Daniel a rematch at chess.'
      }
    ]
  }
]

const OUR_STORY = [
  {
    date: 'Autumn 2021',
    title: 'First Met',
    description:
      'We reached for the last almond croissant at a rainy Saturday farmers’ market and decided to split it over coffee.'
  },
  {
    date: 'Summer 2022',
    title: 'First Trip',
    description:
      'A spontaneous coastal road trip with bad playlists, incredible ocean views, and a flat tire we still laugh about.'
  },
  {
    date: 'Spring 2024',
    title: 'Moved In',
    description:
      'Combined two bookshelves, adopted our tabby cat Miso, and learned how to cook pasta from scratch together.'
  },
  {
    date: 'October 2025',
    title: 'The Proposal',
    description:
      'Under the golden ginkgo trees in the botanical garden—right near the spot where we are saying "I do" today.'
  }
]

const MENU_DATA = {
  Appetizers: [
    {
      name: 'Heirloom Tomato Bruschetta',
      desc: 'Whipped ricotta, aged balsamic glaze, fresh garden basil on sourdough.',
      tags: ['Vegetarian']
    },
    {
      name: 'Wild Mushroom Tartlet',
      desc: 'Truffle-infused chanterelles in a crisp thyme pastry shell.',
      tags: ['Vegetarian', 'Vegan Option']
    },
    {
      name: 'Herb-Seared Scallops',
      desc: 'Sweet corn purée and micro cilantro drizzle.',
      tags: ['Gluten-Free']
    }
  ],
  'Main Courses': [
    {
      name: 'Herb-Crusted Sea Bass',
      desc: 'Saffron risotto, charred broccolini, lemon-caper beurre blanc.',
      tags: ['Gluten-Free']
    },
    {
      name: 'Braised Short Rib',
      desc: 'Garlic parsnip mash, roasted heirloom carrots, cabernet reduction.',
      tags: ['Gluten-Free']
    },
    {
      name: 'Roasted Cauliflower Steak',
      desc: 'Romesco sauce, toasted pine nuts, herb quinoa pilaf.',
      tags: ['Vegan', 'Gluten-Free']
    }
  ],
  Dessert: [
    {
      name: 'Vanilla Bean Wedding Cake',
      desc: 'Layered with fresh raspberry compote and elderflower buttercream.',
      tags: ['Vegetarian']
    },
    {
      name: 'Pistachio & Rose Panna Cotta',
      desc: 'Topped with honeyed figs and crushed pistachios.',
      tags: ['Gluten-Free']
    }
  ],
  'Signature Cocktails': [
    {
      name: 'The Garden Spritz',
      desc: 'Botanical gin, elderflower liqueur, cucumber ribbon, sparkling prosecco.',
      tags: ['His & Hers']
    },
    {
      name: 'Golden Hour Old Fashioned',
      desc: 'Small-batch bourbon, honey-thyme syrup, orange peel, aromatic bitters.',
      tags: ['Classic']
    },
    {
      name: 'Lavender Lemonade Fizz',
      desc: 'House-steeped lavender syrup, fresh lemon juice, club soda.',
      tags: ['Zero-Proof']
    }
  ]
}

const SEATING_LIST = [
  {
    name: 'Eleanor Chen',
    table: 'Table 1',
    section: 'Garden View (Head Family)'
  },
  {
    name: 'Robert Chen',
    table: 'Table 1',
    section: 'Garden View (Head Family)'
  },
  {
    name: 'Margaret Brooks',
    table: 'Table 1',
    section: 'Garden View (Head Family)'
  },
  {
    name: 'Thomas Brooks',
    table: 'Table 1',
    section: 'Garden View (Head Family)'
  },
  { name: 'Chloe Chen', table: 'Table 2', section: 'Center Arch' },
  { name: 'Liam Brooks', table: 'Table 2', section: 'Center Arch' },
  { name: 'Priya Patel', table: 'Table 2', section: 'Center Arch' },
  { name: 'Mateo Alvarez', table: 'Table 3', section: 'West Terrace Side' },
  { name: 'Hannah Kim', table: 'Table 3', section: 'West Terrace Side' },
  { name: 'Noah Bennett', table: 'Table 3', section: 'West Terrace Side' },
  { name: 'Rev. Samuel Ortiz', table: 'Table 4', section: 'Conservatory East' },
  { name: 'David & Sarah Lin', table: 'Table 4', section: 'Conservatory East' },
  { name: 'Olivia Morales', table: 'Table 5', section: 'Fountain Courtyard' },
  { name: 'Ethan Wright', table: 'Table 5', section: 'Fountain Courtyard' },
  { name: 'Sophia Nguyen', table: 'Table 6', section: 'Orchard Corner' }
]

const INITIAL_WISHES = [
  {
    id: 1,
    name: 'Aunt Claire & Uncle Ben',
    message:
      'Wishing you a lifetime of slow Sunday mornings, shared adventures, and endless grace for one another.',
    time: 'Just now'
  },
  {
    id: 2,
    name: 'Priya Patel',
    message:
      'From college coffee dates to this breathtaking garden! So proud to stand beside you both today.',
    time: '12 mins ago'
  },
  {
    id: 3,
    name: 'Mateo Alvarez',
    message:
      'May your marriage be even warmer than your homemade pasta and brighter than today’s sunshine!',
    time: '28 mins ago'
  }
]

const NAV_ITEMS = [
  { id: 'hero', label: 'Home', icon: Heart },
  { id: 'timeline', label: 'Schedule', icon: Clock },
  { id: 'party', label: 'Party', icon: Users },
  { id: 'menu', label: 'Menu', icon: Utensils },
  { id: 'seating', label: 'Seating', icon: Search },
  { id: 'guestbook', label: 'Wishes', icon: MessageSquareHeart }
]

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function App () {
  const [activeNav, setActiveNav] = useState('hero')
  const [activeMenuTab, setActiveMenuTab] = useState('Appetizers')
  const [seatingQuery, setSeatingQuery] = useState('')
  const [wishes, setWishes] = useState(INITIAL_WISHES)
  const [wishName, setWishName] = useState('')
  const [wishMessage, setWishMessage] = useState('')
  const [wishSuccess, setWishSuccess] = useState(false)

  // Modals & feedback states
  const [showQrModal, setShowQrModal] = useState(false)
  const [showGiftModal, setShowGiftModal] = useState(false)
  const [copiedLink, setCopiedLink] = useState(false)
  const [photoUploadMsg, setPhotoUploadMsg] = useState('')

  // Smooth scroll helper
  const scrollToSection = id => {
    setActiveNav(id)
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  // Filtered seating chart
  const filteredSeats = useMemo(() => {
    const q = seatingQuery.trim().toLowerCase()
    if (!q) return SEATING_LIST.slice(0, 6)
    return SEATING_LIST.filter(
      guest =>
        guest.name.toLowerCase().includes(q) ||
        guest.table.toLowerCase().includes(q) ||
        guest.section.toLowerCase().includes(q)
    )
  }, [seatingQuery])

  // Handle guestbook submit
  const handleAddWish = e => {
    e.preventDefault()
    if (!wishName.trim() || !wishMessage.trim()) return

    const newWish = {
      id: Date.now(),
      name: wishName.trim(),
      message: wishMessage.trim(),
      time: 'Just now'
    }
    setWishes([newWish, ...wishes])
    setWishName('')
    setWishMessage('')
    setWishSuccess(true)
    setTimeout(() => setWishSuccess(false), 3500)
  }

  // Copy link helper
  const handleCopyLink = () => {
    const url = window.location.href
    navigator.clipboard?.writeText(url).catch(() => {})
    setCopiedLink(true)
    setTimeout(() => setCopiedLink(false), 2500)
  }

  // Simulated photo upload
  const handlePhotoUpload = () => {
    setPhotoUploadMsg(
      'Thank you! Your photo album link is ready—opening gallery...'
    )
    setTimeout(() => setPhotoUploadMsg(''), 4000)
  }

  // Update active nav on scroll
  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 180
      for (const item of [...NAV_ITEMS].reverse()) {
        const el = document.getElementById(item.id)
        if (el && el.offsetTop <= scrollPos) {
          setActiveNav(item.id)
          break
        }
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className='min-h-screen w-full bg-[#FAF7F2] text-[#2F352E] pb-24 md:pb-12 selection:bg-[#5C6B57] selection:text-[#FAF7F2]'>
      {/* DESKTOP STICKY TOP NAV */}
      <header className='hidden md:block sticky top-0 z-40 bg-[#FAF7F2]/90 backdrop-blur-md border-b border-[#B89B5E]/20'>
        <div className='max-w-5xl mx-auto px-6 h-16 flex items-center justify-between'>
          <button
            onClick={() => scrollToSection('hero')}
            className='font-serif-display text-xl tracking-wide text-[#5C6B57] flex items-center gap-2 cursor-pointer'
          >
            <span className='text-[#B89B5E]'>✦</span> {WEDDING_INFO.couple}
          </button>
          <nav className='flex items-center gap-1'>
            {NAV_ITEMS.map(item => {
              const isActive = activeNav === item.id
              return (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`px-3.5 py-2 rounded-full text-sm transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#5C6B57] text-[#FAF7F2] font-medium shadow-sm'
                      : 'text-[#5C6B57] hover:bg-[#5C6B57]/10'
                  }`}
                >
                  {item.label}
                </button>
              )
            })}
          </nav>
          <button
            onClick={() => setShowQrModal(true)}
            className='flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full border border-[#B89B5E]/50 text-[#5C6B57] hover:bg-[#B89B5E]/10 transition cursor-pointer'
          >
            <QrCode className='w-3.5 h-3.5 text-[#B89B5E]' /> Share QR
          </button>
        </div>
      </header>

      {/* ==========================================
          1. WELCOME HERO BANNER
      ========================================== */}
      <section
        id='hero'
        className='relative overflow-hidden pt-10 pb-14 px-5 sm:px-8 md:pt-16 md:pb-20'
      >
        {/* Subtle decorative background accents */}
        <div className='pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#5C6B57]/5 blur-3xl' />
        <div className='pointer-events-none absolute top-40 -left-20 w-64 h-64 rounded-full bg-[#B89B5E]/10 blur-3xl' />

        <div className='max-w-3xl mx-auto text-center relative z-10 fade-in-up'>
          {/* Top Share / QR Pill */}
          <div className='flex justify-center mb-6'>
            <button
              onClick={() => setShowQrModal(true)}
              className='inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 border border-[#B89B5E]/35 shadow-sm text-xs font-medium text-[#5C6B57] hover:border-[#B89B5E] transition cursor-pointer'
            >
              <QrCode className='w-3.5 h-3.5 text-[#B89B5E]' />
              <span>Share / QR Program Info</span>
            </button>
          </div>

          {/* Floral Arch Illustration Frame */}
          <div className='relative mx-auto w-56 sm:w-64 h-64 sm:h-72 mb-8 rounded-t-full border border-[#B89B5E]/50 p-2.5 bg-white/60 shadow-sm'>
            <div className='w-full h-full rounded-t-full bg-gradient-to-b from-[#ECEEE8] via-[#F4F2EC] to-[#FAF7F2] flex flex-col items-center justify-center p-4 relative overflow-hidden border border-[#5C6B57]/15'>
              {/* Minimal Botanical SVG */}
              <svg
                viewBox='0 0 120 120'
                className='w-24 h-24 text-[#5C6B57] mb-2 opacity-90'
                fill='none'
                stroke='currentColor'
                strokeWidth='1.2'
              >
                <path d='M60 105 C60 75, 60 45, 60 18' stroke='#5C6B57' />
                <path
                  d='M60 80 C42 74, 34 60, 32 48 C46 50, 56 64, 60 80Z'
                  fill='#5C6B57'
                  fillOpacity='0.16'
                />
                <path
                  d='M60 66 C78 60, 86 46, 88 34 C74 36, 64 50, 60 66Z'
                  fill='#5C6B57'
                  fillOpacity='0.16'
                />
                <path
                  d='M60 50 C45 45, 40 33, 40 24 C50 26, 57 38, 60 50Z'
                  fill='#B89B5E'
                  fillOpacity='0.22'
                  stroke='#B89B5E'
                />
                <path
                  d='M60 40 C75 35, 80 24, 80 16 C70 18, 63 29, 60 40Z'
                  fill='#B89B5E'
                  fillOpacity='0.22'
                  stroke='#B89B5E'
                />
                <circle cx='60' cy='18' r='4' fill='#B89B5E' />
              </svg>
              <span className='text-[11px] uppercase tracking-[0.25em] text-[#B89B5E] font-medium'>
                Together Forever
              </span>
              <span className='font-serif-display text-2xl text-[#5C6B57] mt-1'>
                M &amp; D
              </span>
            </div>
          </div>

          <p className='text-xs sm:text-sm uppercase tracking-[0.28em] text-[#B89B5E] font-medium mb-3'>
            The Wedding Ceremony Of
          </p>
          <h1 className='font-serif-display text-4xl sm:text-6xl font-medium text-[#5C6B57] tracking-tight mb-4'>
            {WEDDING_INFO.couple}
          </h1>

          <div className='flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-[#5C6B57] mb-6'>
            <span className='inline-flex items-center gap-1.5'>
              <Calendar className='w-4 h-4 text-[#B89B5E]' />
              {WEDDING_INFO.date}
            </span>
            <span className='hidden sm:inline text-[#B89B5E]'>•</span>
            <span className='inline-flex items-center gap-1.5'>
              <MapPin className='w-4 h-4 text-[#B89B5E]' />
              {WEDDING_INFO.venue}
            </span>
          </div>

          <p className='max-w-xl mx-auto text-sm sm:text-base leading-relaxed text-[#4F574D] font-light mb-8'>
            {WEDDING_INFO.welcomeMessage}
          </p>

          {/* Quick action buttons */}
          <div className='flex flex-wrap items-center justify-center gap-3'>
            <button
              onClick={() => scrollToSection('timeline')}
              className='px-6 py-3 rounded-full bg-[#5C6B57] text-[#FAF7F2] text-sm font-medium shadow-md hover:bg-[#4A5746] transition flex items-center gap-2 cursor-pointer'
            >
              View Ceremony Order
              <ChevronRight className='w-4 h-4' />
            </button>
            <button
              onClick={() => scrollToSection('seating')}
              className='px-6 py-3 rounded-full bg-white text-[#5C6B57] border border-[#5C6B57]/25 text-sm font-medium shadow-sm hover:border-[#B89B5E] transition flex items-center gap-2 cursor-pointer'
            >
              <Search className='w-4 h-4 text-[#B89B5E]' />
              Find Your Seat
            </button>
          </div>
        </div>
      </section>

      {/* Ornamental Divider */}
      <div className='max-w-xs mx-auto flex items-center gap-3 px-6 my-2'>
        <div className='flex-1 h-px bg-[#B89B5E]/30' />
        <Sparkles className='w-4 h-4 text-[#B89B5E]' />
        <div className='flex-1 h-px bg-[#B89B5E]/30' />
      </div>

      {/* ==========================================
          2. CEREMONY ORDER & TIMELINE
      ========================================== */}
      <section id='timeline' className='max-w-3xl mx-auto px-5 sm:px-8 py-14'>
        <div className='text-center mb-10'>
          <p className='text-xs uppercase tracking-[0.22em] text-[#B89B5E] font-medium mb-2'>
            Order of Events
          </p>
          <h2 className='font-serif-display text-3xl sm:text-4xl text-[#5C6B57]'>
            Ceremony &amp; Celebration
          </h2>
        </div>

        <div className='relative pl-6 sm:pl-8 space-y-6'>
          {/* Vertical line */}
          <div className='absolute left-2 sm:left-3 top-2 bottom-2 w-px bg-[#B89B5E]/40' />

          {TIMELINE_EVENTS.map((event, idx) => (
            <div
              key={idx}
              className='relative bg-white/85 rounded-2xl p-5 border border-[#B89B5E]/20 shadow-sm hover:shadow-md transition'
            >
              {/* Timeline dot */}
              <div className='absolute -left-[22px] sm:-left-[27px] top-6 w-3.5 h-3.5 rounded-full bg-[#FAF7F2] border-2 border-[#B89B5E]' />

              <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-1.5'>
                <span className='text-xs font-semibold tracking-wider uppercase text-[#B89B5E]'>
                  {event.time}
                </span>
                <span className='inline-flex items-center gap-1 text-xs text-[#5C6B57] bg-[#5C6B57]/10 px-2.5 py-0.5 rounded-full w-fit'>
                  <MapPin className='w-3 h-3' /> {event.location}
                </span>
              </div>
              <h3 className='font-serif-display text-xl text-[#5C6B57] mb-1'>
                {event.title}
              </h3>
              <p className='text-sm text-[#555E53] leading-relaxed font-light'>
                {event.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ==========================================
          3. THE PEOPLE (WEDDING PARTY)
      ========================================== */}
      <section
        id='party'
        className='bg-[#F3EFE7]/80 border-y border-[#B89B5E]/15 py-14 px-5 sm:px-8'
      >
        <div className='max-w-4xl mx-auto'>
          <div className='text-center mb-10'>
            <p className='text-xs uppercase tracking-[0.22em] text-[#B89B5E] font-medium mb-2'>
              Loved Ones Standing With Us
            </p>
            <h2 className='font-serif-display text-3xl sm:text-4xl text-[#5C6B57]'>
              The Wedding Party
            </h2>
          </div>

          <div className='space-y-10'>
            {WEDDING_PARTY.map(group => (
              <div key={group.group}>
                <h3 className='font-serif-display text-xl text-[#5C6B57] text-center mb-5 flex items-center justify-center gap-3'>
                  <span className='w-8 h-px bg-[#B89B5E]/40' />
                  {group.group}
                  <span className='w-8 h-px bg-[#B89B5E]/40' />
                </h3>
                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4'>
                  {group.members.map(member => (
                    <div
                      key={member.name}
                      className='bg-white rounded-2xl p-5 border border-[#B89B5E]/20 shadow-sm text-center flex flex-col items-center'
                    >
                      <div className='w-14 h-14 rounded-full bg-[#5C6B57]/10 border border-[#B89B5E]/40 flex items-center justify-center font-serif-display text-lg text-[#5C6B57] mb-3'>
                        {member.initials}
                      </div>
                      <h4 className='font-serif-display text-lg text-[#5C6B57]'>
                        {member.name}
                      </h4>
                      <span className='text-[11px] uppercase tracking-widest text-[#B89B5E] font-medium mt-0.5 mb-2'>
                        {member.role}
                      </span>
                      <p className='text-xs text-[#5B6359] leading-relaxed font-light'>
                        {member.note}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==========================================
          4. OUR STORY
      ========================================== */}
      <section className='max-w-4xl mx-auto px-5 sm:px-8 py-14'>
        <div className='text-center mb-8'>
          <p className='text-xs uppercase tracking-[0.22em] text-[#B89B5E] font-medium mb-2'>
            How We Got Here
          </p>
          <h2 className='font-serif-display text-3xl sm:text-4xl text-[#5C6B57]'>
            Our Story
          </h2>
        </div>

        {/* Horizontally scrollable on mobile, grid on desktop */}
        <div className='flex overflow-x-auto pb-4 gap-4 snap-x snap-mandatory md:grid md:grid-cols-4 md:overflow-visible'>
          {OUR_STORY.map((milestone, i) => (
            <div
              key={milestone.title}
              className='snap-center shrink-0 w-72 md:w-auto bg-white/90 rounded-2xl p-5 border border-[#B89B5E]/20 shadow-sm flex flex-col justify-between'
            >
              <div>
                <div className='flex items-center justify-between mb-3'>
                  <span className='text-xs font-semibold uppercase tracking-wider text-[#B89B5E]'>
                    {milestone.date}
                  </span>
                  <span className='text-xs text-[#5C6B57]/50 font-serif-display'>
                    0{i + 1}
                  </span>
                </div>
                <h3 className='font-serif-display text-xl text-[#5C6B57] mb-2'>
                  {milestone.title}
                </h3>
                <p className='text-sm text-[#555E53] leading-relaxed font-light'>
                  {milestone.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ==========================================
          5. DINNER MENU & DRINKS
      ========================================== */}
      <section
        id='menu'
        className='bg-[#F3EFE7]/80 border-y border-[#B89B5E]/15 py-14 px-5 sm:px-8'
      >
        <div className='max-w-3xl mx-auto'>
          <div className='text-center mb-8'>
            <p className='text-xs uppercase tracking-[0.22em] text-[#B89B5E] font-medium mb-2'>
              Evening Dining
            </p>
            <h2 className='font-serif-display text-3xl sm:text-4xl text-[#5C6B57]'>
              Menu &amp; Cocktails
            </h2>
          </div>

          {/* Category Tabs */}
          <div className='flex flex-wrap justify-center gap-2 mb-8'>
            {Object.keys(MENU_DATA).map(tab => {
              const isSelected = activeMenuTab === tab
              return (
                <button
                  key={tab}
                  onClick={() => setActiveMenuTab(tab)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition cursor-pointer ${
                    isSelected
                      ? 'bg-[#5C6B57] text-[#FAF7F2] shadow-sm'
                      : 'bg-white text-[#5C6B57] border border-[#B89B5E]/30 hover:border-[#B89B5E]'
                  }`}
                >
                  {tab === 'Signature Cocktails' && (
                    <Wine className='w-3.5 h-3.5 inline mr-1.5' />
                  )}
                  {tab}
                </button>
              )
            })}
          </div>

          {/* Menu Items Card */}
          <div className='bg-white rounded-3xl p-6 sm:p-8 border border-[#B89B5E]/25 shadow-sm space-y-6'>
            {MENU_DATA[activeMenuTab].map(item => (
              <div
                key={item.name}
                className='pb-5 last:pb-0 border-b last:border-b-0 border-[#B89B5E]/15'
              >
                <div className='flex flex-wrap items-baseline justify-between gap-2 mb-1'>
                  <h3 className='font-serif-display text-xl text-[#5C6B57]'>
                    {item.name}
                  </h3>
                  <div className='flex flex-wrap gap-1.5'>
                    {item.tags.map(tag => (
                      <span
                        key={tag}
                        className='inline-flex items-center gap-1 text-[10px] uppercase tracking-wider font-medium px-2 py-0.5 rounded-full bg-[#5C6B57]/10 text-[#5C6B57]'
                      >
                        {(tag === 'Vegan' || tag === 'Vegetarian') && (
                          <Leaf className='w-2.5 h-2.5 text-[#5C6B57]' />
                        )}
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <p className='text-sm text-[#5B6359] font-light leading-relaxed'>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==========================================
          6. SEATING CHART FINDER
      ========================================== */}
      <section id='seating' className='max-w-3xl mx-auto px-5 sm:px-8 py-14'>
        <div className='text-center mb-8'>
          <p className='text-xs uppercase tracking-[0.22em] text-[#B89B5E] font-medium mb-2'>
            Conservatory Hall
          </p>
          <h2 className='font-serif-display text-3xl sm:text-4xl text-[#5C6B57]'>
            Find Your Seat
          </h2>
          <p className='text-sm text-[#5B6359] mt-2 font-light'>
            Type your first or last name to see your assigned table.
          </p>
        </div>

        {/* Search Input */}
        <div className='relative max-w-md mx-auto mb-6'>
          <Search className='w-4 h-4 text-[#B89B5E] absolute left-4 top-1/2 -translate-y-1/2' />
          <input
            type='text'
            value={seatingQuery}
            onChange={e => setSeatingQuery(e.target.value)}
            placeholder='Search guest name (e.g., Priya, Liam)...'
            className='w-full pl-11 pr-10 py-3.5 rounded-full bg-white border border-[#B89B5E]/35 text-sm text-[#2F352E] placeholder:text-[#8E968C] focus:outline-none focus:ring-2 focus:ring-[#5C6B57]/30 shadow-sm'
          />
          {seatingQuery && (
            <button
              onClick={() => setSeatingQuery('')}
              className='absolute right-3.5 top-1/2 -translate-y-1/2 text-[#8E968C] hover:text-[#5C6B57] cursor-pointer'
              aria-label='Clear search'
            >
              <X className='w-4 h-4' />
            </button>
          )}
        </div>

        {/* Results Grid */}
        {filteredSeats.length > 0 ? (
          <div className='grid grid-cols-1 sm:grid-cols-2 gap-3'>
            {filteredSeats.map(guest => (
              <div
                key={guest.name}
                className='bg-white rounded-2xl p-4 border border-[#B89B5E]/20 shadow-sm flex items-center justify-between'
              >
                <div>
                  <p className='font-serif-display text-lg text-[#5C6B57]'>
                    {guest.name}
                  </p>
                  <p className='text-xs text-[#6B7369]'>{guest.section}</p>
                </div>
                <span className='px-3.5 py-1.5 rounded-full bg-[#5C6B57] text-[#FAF7F2] text-xs font-semibold shrink-0'>
                  {guest.table}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div className='text-center py-8 bg-white/70 rounded-2xl border border-[#B89B5E]/20'>
            <p className='text-sm text-[#5B6359]'>
              No guest found matching “{seatingQuery}”. Please check with an
              usher at the entrance.
            </p>
          </div>
        )}
        {!seatingQuery && (
          <p className='text-center text-xs text-[#7D857B] mt-3'>
            Showing 6 of {SEATING_LIST.length} guests. Search above to filter
            all tables.
          </p>
        )}
      </section>

      {/* ==========================================
          7. DIGITAL GUESTBOOK & WELL WISHES
      ========================================== */}
      <section
        id='guestbook'
        className='bg-[#F3EFE7]/80 border-y border-[#B89B5E]/15 py-14 px-5 sm:px-8'
      >
        <div className='max-w-3xl mx-auto'>
          <div className='text-center mb-8'>
            <p className='text-xs uppercase tracking-[0.22em] text-[#B89B5E] font-medium mb-2'>
              Leave a Note
            </p>
            <h2 className='font-serif-display text-3xl sm:text-4xl text-[#5C6B57]'>
              Digital Guestbook
            </h2>
          </div>

          {/* Wish Form */}
          <form
            onSubmit={handleAddWish}
            className='bg-white rounded-3xl p-6 border border-[#B89B5E]/25 shadow-sm mb-8 space-y-4'
          >
            <div>
              <label className='block text-xs font-medium text-[#5C6B57] uppercase tracking-wider mb-1.5'>
                Your Name
              </label>
              <input
                type='text'
                required
                value={wishName}
                onChange={e => setWishName(e.target.value)}
                placeholder='e.g., Aunt Maya & Uncle Leo'
                className='w-full px-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#B89B5E]/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#5C6B57]/30'
              />
            </div>
            <div>
              <label className='block text-xs font-medium text-[#5C6B57] uppercase tracking-wider mb-1.5'>
                Blessing or Marriage Advice
              </label>
              <textarea
                required
                rows={3}
                value={wishMessage}
                onChange={e => setWishMessage(e.target.value)}
                placeholder='Write a sweet wish for Maya & Daniel...'
                className='w-full px-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#B89B5E]/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#5C6B57]/30 resize-none'
              />
            </div>
            <div className='flex flex-wrap items-center justify-between gap-3'>
              <button
                type='submit'
                className='px-6 py-2.5 rounded-full bg-[#5C6B57] text-[#FAF7F2] text-sm font-medium hover:bg-[#4A5746] transition shadow-sm flex items-center gap-2 cursor-pointer'
              >
                <Heart className='w-4 h-4' />
                Sign Guestbook
              </button>
              {wishSuccess && (
                <span className='inline-flex items-center gap-1.5 text-xs font-medium text-[#5C6B57]'>
                  <Check className='w-4 h-4 text-[#B89B5E]' /> Your wish has
                  been added!
                </span>
              )}
            </div>
          </form>

          {/* Wishes Wall */}
          <div className='space-y-4'>
            {wishes.map(wish => (
              <div
                key={wish.id}
                className='bg-white rounded-2xl p-5 border border-[#B89B5E]/20 shadow-sm'
              >
                <p className='font-serif-display text-base sm:text-lg text-[#3D453B] italic leading-relaxed mb-3'>
                  “{wish.message}”
                </p>
                <div className='flex items-center justify-between text-xs text-[#7D857B]'>
                  <span className='font-medium text-[#5C6B57]'>
                    — {wish.name}
                  </span>
                  <span>{wish.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==========================================
          8. PHOTO SHARING & THANK YOU FOOTER
      ========================================== */}
      <footer className='max-w-3xl mx-auto px-5 sm:px-8 pt-14 pb-8 text-center'>
        {/* Photo Sharing Card */}
        <div className='bg-white rounded-3xl p-7 sm:p-9 border border-[#B89B5E]/25 shadow-sm mb-10'>
          <div className='w-12 h-12 rounded-full bg-[#5C6B57]/10 text-[#5C6B57] flex items-center justify-center mx-auto mb-4'>
            <Camera className='w-6 h-6' />
          </div>
          <h3 className='font-serif-display text-2xl sm:text-3xl text-[#5C6B57] mb-2'>
            Capture &amp; Share the Joy
          </h3>
          <p className='text-sm text-[#5B6359] max-w-md mx-auto mb-6 font-light leading-relaxed'>
            Did you snap a candid moment on the dance floor? Upload your photos
            to our shared wedding album so we can relive every smile.
          </p>
          <div className='flex flex-wrap items-center justify-center gap-3'>
            <button
              onClick={handlePhotoUpload}
              className='px-6 py-3 rounded-full bg-[#5C6B57] text-[#FAF7F2] text-sm font-medium hover:bg-[#4A5746] transition flex items-center gap-2 shadow-sm cursor-pointer'
            >
              <Upload className='w-4 h-4' />
              Upload Photos
            </button>
            <button
              onClick={() => setShowGiftModal(true)}
              className='px-5 py-3 rounded-full bg-[#FAF7F2] text-[#5C6B57] border border-[#B89B5E]/40 text-sm font-medium hover:border-[#B89B5E] transition flex items-center gap-2 cursor-pointer'
            >
              <Gift className='w-4 h-4 text-[#B89B5E]' />
              Gift &amp; Blessings Info
            </button>
          </div>
          {photoUploadMsg && (
            <p className='mt-4 text-xs font-medium text-[#5C6B57] inline-flex items-center gap-1.5 bg-[#5C6B57]/10 px-3 py-1.5 rounded-full'>
              <Check className='w-3.5 h-3.5 text-[#B89B5E]' /> {photoUploadMsg}
            </p>
          )}
        </div>

        {/* Venue Wi-Fi Info */}
        <p className='text-xs text-[#6B7369] mb-6'>
          Venue Wi-Fi:{' '}
          <strong className='text-[#5C6B57]'>{WEDDING_INFO.wifiName}</strong> •
          Password:{' '}
          <strong className='text-[#5C6B57]'>{WEDDING_INFO.wifiPass}</strong>
        </p>

        {/* Heartfelt Thank You */}
        <p className='font-serif-display text-2xl text-[#5C6B57] italic mb-2'>
          Thank you for celebrating with us.
        </p>
        <p className='text-xs uppercase tracking-[0.25em] text-[#B89B5E] font-medium'>
          With all our love, {WEDDING_INFO.couple}
        </p>
      </footer>

      {/* ==========================================
          MOBILE STICKY BOTTOM TAB BAR
      ========================================== */}
      <nav className='md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-md border-t border-[#B89B5E]/25 px-2 py-2 shadow-lg'>
        <div className='flex items-center justify-around'>
          {NAV_ITEMS.map(item => {
            const Icon = item.icon
            const isActive = activeNav === item.id
            return (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`flex flex-col items-center gap-0.5 px-2.5 py-1 rounded-xl transition cursor-pointer ${
                  isActive ? 'text-[#5C6B57] font-semibold' : 'text-[#8C948A]'
                }`}
              >
                <Icon
                  className={`w-4.5 h-4.5 ${isActive ? 'text-[#B89B5E]' : ''}`}
                />
                <span className='text-[10px]'>{item.label}</span>
              </button>
            )
          })}
        </div>
      </nav>

      {/* ==========================================
          QR / SHARE MODAL
      ========================================== */}
      {showQrModal && (
        <div className='fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4'>
          <div className='bg-[#FAF7F2] rounded-3xl p-6 max-w-sm w-full border border-[#B89B5E]/30 shadow-xl text-center relative'>
            <button
              onClick={() => setShowQrModal(false)}
              className='absolute right-4 top-4 text-[#6B7369] hover:text-[#5C6B57] cursor-pointer'
              aria-label='Close modal'
            >
              <X className='w-5 h-5' />
            </button>
            <h3 className='font-serif-display text-2xl text-[#5C6B57] mb-1'>
              Share Program
            </h3>
            <p className='text-xs text-[#6B7369] mb-5'>
              Let fellow guests scan or copy the link to view today’s schedule.
            </p>

            {/* Stylized QR Placeholder */}
            <div className='w-44 h-44 mx-auto bg-white rounded-2xl border border-[#B89B5E]/30 p-3 flex items-center justify-center shadow-inner mb-5'>
              <div className='w-full h-full border-2 border-dashed border-[#5C6B57]/30 rounded-xl flex flex-col items-center justify-center gap-2 text-[#5C6B57]'>
                <QRCodeSVG
                  value={['https://weddingprogram-psi.vercel.app/']}
                  size={200}
                  bgColor='#FFFFFF'
                  fgColor='#3A4236'
                  level='M'
                  marginSize={4}
                />
                <span className='text-[10px] uppercase tracking-widest text-[#B89B5E]'>
                  Scan at Table
                </span>
              </div>
            </div>

            <button
              onClick={handleCopyLink}
              className='w-full py-3 rounded-full bg-[#5C6B57] text-[#FAF7F2] text-sm font-medium flex items-center justify-center gap-2 hover:bg-[#4A5746] transition cursor-pointer'
            >
              {copiedLink ? (
                <>
                  <Check className='w-4 h-4' /> Link Copied!
                </>
              ) : (
                <>
                  <Copy className='w-4 h-4' /> Copy Program Link
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* ==========================================
          GIFT / BLESSINGS MODAL
      ========================================== */}
      {showGiftModal && (
        <div className='fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4'>
          <div className='bg-[#FAF7F2] rounded-3xl p-6 max-w-sm w-full border border-[#B89B5E]/30 shadow-xl text-center relative'>
            <button
              onClick={() => setShowGiftModal(false)}
              className='absolute right-4 top-4 text-[#6B7369] hover:text-[#5C6B57] cursor-pointer'
              aria-label='Close modal'
            >
              <X className='w-5 h-5' />
            </button>
            <div className='w-12 h-12 rounded-full bg-[#B89B5E]/15 text-[#B89B5E] flex items-center justify-center mx-auto mb-3'>
              <Gift className='w-6 h-6' />
            </div>
            <h3 className='font-serif-display text-2xl text-[#5C6B57] mb-2'>
              Your Presence Is Enough
            </h3>
            <p className='text-sm text-[#5B6359] font-light leading-relaxed mb-5'>
              Celebrating with us today is truly the greatest gift we could ask
              for. If you would like to contribute to our honeymoon fund, you
              may find details below.
            </p>
            <div className='bg-white rounded-2xl p-4 border border-[#B89B5E]/20 text-left text-xs space-y-1.5 text-[#555E53] mb-5'>
              <p>
                <strong className='text-[#5C6B57]'>Registry:</strong> Maya &amp;
                Daniel Honeymoon Fund
              </p>
              <p>
                <strong className='text-[#5C6B57]'>Digital Note:</strong>{' '}
                @MayaAndDaniel2027
              </p>
            </div>
            <button
              onClick={() => setShowGiftModal(false)}
              className='w-full py-2.5 rounded-full bg-[#5C6B57] text-[#FAF7F2] text-sm font-medium cursor-pointer'
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
