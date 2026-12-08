import { useState } from 'react'
import './App.css'

const products = [
  {
    name: 'White Swan Chair',
    price: '$40',
    image:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=85',
    alt: 'Warm dining room with a wooden table and chairs',
  },
  {
    name: 'Minimal Lounge Chair',
    price: '$68',
    image:
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=85',
    alt: 'Bright modern living room with a comfortable armchair',
  },
  {
    name: 'Modern Living Set',
    price: '$120',
    image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=85',
    alt: 'Light-filled contemporary living room',
  },
]

const rooms = [
  { label: 'Living Room', icon: '▤' },
  { label: 'Kitchen', icon: '♙' },
  { label: 'Dining Room', icon: '♧' },
  { label: 'Office', icon: '▦' },
  { label: 'Bed Room', icon: '▱' },
  { label: 'Hallway', icon: '⌑' },
]

const roomImages = {
  'Living Room':
    'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85',
  Kitchen:
    'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85',
  'Dining Room':
    'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85',
  Office:
    'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=85',
  'Bed Room':
    'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85',
  Hallway:
    'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85',
}

function App() {
  const [activeRoom, setActiveRoom] = useState('Office')
  const [activeTab, setActiveTab] = useState('Shop By Room')
  const [liked, setLiked] = useState([])
  const [productOffset, setProductOffset] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const toggleLike = (name) => {
    setLiked((current) =>
      current.includes(name)
        ? current.filter((item) => item !== name)
        : [...current, name],
    )
  }

  const visibleProducts = [
    ...products.slice(productOffset),
    ...products.slice(0, productOffset),
  ]

  const subscribe = (event) => {
    event.preventDefault()
    if (event.currentTarget.reportValidity()) setSubscribed(true)
  }

  return (
    <main className="page-shell">
      <header className="site-header">
        <a className="brand" href="#home" aria-label="DudeShape home">
          DudeShape
        </a>
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#furniture" onClick={() => setMenuOpen(false)}>Features</a>
          <a href="#subscribe" onClick={() => setMenuOpen(false)}>Contact</a>
        </nav>
        <div className="header-actions">
          <button className="icon-button search-button" aria-label="Search">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="10.8" cy="10.8" r="6.4" />
              <path d="m15.5 15.5 4.2 4.2" />
            </svg>
          </button>
          <button
            className="icon-button menu-button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      <section className="hero" id="home">
        <div className="hero-photo" role="img" aria-label="Elegant chair in a calm interior" />
        <div className="hero-copy">
          <p className="eyebrow">Comfort meets character</p>
          <h1>We Help You Make Modern Furniture</h1>
          <p>
            All of our furniture uses the best materials and choices for our
            customers. All of our furniture uses the best materials.
          </p>
          <a className="button button-light" href="#furniture">Explore More</a>
        </div>
      </section>

      <section className="popular section" id="furniture">
        <div className="section-heading">
          <div>
            <h2>Our Popular Furniture</h2>
            <p>
              All of our furniture uses the best materials and choices for our
              customers. All of our furniture uses the best materials and
              choices for our customers.
            </p>
          </div>
          <div className="carousel-controls" aria-label="Product carousel controls">
            <button
              aria-label="Previous products"
              onClick={() => setProductOffset((productOffset + products.length - 1) % products.length)}
            >
              ‹
            </button>
            <button
              aria-label="Next products"
              onClick={() => setProductOffset((productOffset + 1) % products.length)}
            >
              ›
            </button>
          </div>
        </div>
        <div className="product-grid">
          {visibleProducts.map((product) => (
            <article className="product-card" key={product.name}>
              <img src={product.image} alt={product.alt} />
              <div className="product-details">
                <div className="product-title-row">
                  <h3>{product.name}</h3>
                  <button
                    className={liked.includes(product.name) ? 'like-button liked' : 'like-button'}
                    aria-label={`${liked.includes(product.name) ? 'Remove' : 'Add'} ${product.name} ${liked.includes(product.name) ? 'from' : 'to'} favorites`}
                    onClick={() => toggleLike(product.name)}
                  >
                    {liked.includes(product.name) ? '♥' : '♡'}
                  </button>
                </div>
                <div className="product-buy-row">
                  <span>{product.price}</span>
                  <button className="button button-dark">Buy Now</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="all-furniture section" id="about">
        <h2>All Furniture</h2>
        <div className="category-tabs" role="tablist" aria-label="Furniture categories">
          {['Shop By Room', 'Shop By Category', 'Shop By Style'].map((tab) => (
            <button
              className={activeTab === tab ? 'category-tab active' : 'category-tab'}
              role="tab"
              aria-selected={activeTab === tab}
              key={tab}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>
        <div className="room-showcase">
          <div className="room-image-wrap">
            <img src={roomImages[activeRoom]} alt={`${activeRoom} furniture inspiration`} />
          </div>
          <div className="room-grid">
            {rooms.map((room) => (
              <button
                className={activeRoom === room.label ? 'room-option selected' : 'room-option'}
                key={room.label}
                onClick={() => setActiveRoom(room.label)}
              >
                <span className="room-icon" aria-hidden="true">{room.icon}</span>
                <span>{room.label}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="subscribe" id="subscribe">
        {subscribed ? (
          <div className="subscribe-success" role="status">
            <h2>Thanks for subscribing!</h2>
            <p>Furniture inspiration is on its way to {email}.</p>
          </div>
        ) : (
          <>
            <h2>Subscribe to get the latest news<br />about us</h2>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
              eiusmod tempor incididunt ut labore et dolore.
            </p>
            <form className="subscribe-form" onSubmit={subscribe}>
              <label className="email-field">
                <span aria-hidden="true">✉</span>
                <input
                  type="email"
                  placeholder="Enter your email"
                  aria-label="Your email address"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                />
              </label>
              <button className="button button-teal" type="submit">Register</button>
            </form>
          </>
        )}
      </section>
    </main>
  )
}

export default App
