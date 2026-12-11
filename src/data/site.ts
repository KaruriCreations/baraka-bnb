// Everything the site says lives here. Update prices, reviews or ratings in this one file.

import cozyLiving from '../assets/homes/cozy-living.jpg'
import cozyBedroom from '../assets/homes/cozy-bedroom.jpg'
import cozyBed from '../assets/homes/cozy-bed.jpg'
import cozyTv from '../assets/homes/cozy-tv.jpg'
import cozyWardrobe from '../assets/homes/cozy-wardrobe.jpg'
import luxuryLiving from '../assets/homes/luxury-living.jpg'
import luxuryLounge from '../assets/homes/luxury-lounge.jpg'
import luxuryTv from '../assets/homes/luxury-tv.jpg'
import luxuryKitchen from '../assets/homes/luxury-kitchen.jpg'

export const BUSINESS = {
  name: 'Baraka Homes',
  place: 'Sagana',
  region: 'Kirinyaga County, Kenya',
  url: 'https://baraka-bnb.vercel.app',
  host: 'Rosaline',
  phoneDisplay: '+254 723 657 392',
  phone: '+254723657392',
  whatsapp: '254723657392',
  email: 'ednakanyosh@gmail.com',
  formspree: 'https://formspree.io/f/mojkyapn',
  checkIn: '12:00',
  checkOut: '10:00',
  currency: 'KSh',
  // Combined Airbnb host profile (both homes)
  rating: 4.87,
  reviewCount: 46,
  responseTime: 'within an hour',
  responseRate: '100%',
  hostingYears: 2,
  landmark: 'near ACK Town Church',
  // Exact pin for Baraka Homes, shared from Google Maps
  mapsUrl: 'https://maps.app.goo.gl/wpEsE5yLDRGe1Gtn9',
}

export type HomeId = 'cozy' | 'luxury'

export const HOMES = [
  {
    id: 'cozy' as HomeId,
    name: 'Peaceful Cozy',
    tagline: 'Guest favourite · warm, homely and calm',
    blurb:
      'A one-bedroom house with a plush queen bed, a comfy lounge with Netflix, a dedicated workspace and a fully equipped kitchen. Guests love how clean and quiet it is.',
    price: 2999,
    rating: 4.94,
    reviewCount: 32,
    guestFavourite: true,
    facts: ['1 bedroom', '1 queen bed', '1 bathroom', 'Up to 2 guests'],
    features: ['Fast Wi-Fi + workspace', 'Netflix on the TV', 'Air conditioning', 'Pets welcome'],
    airbnb: 'https://www.airbnb.co.uk/rooms/1316709310709612589',
    photos: [
      { src: cozyLiving, alt: 'Living room with grey corner sofa and orange cushions', caption: 'Living room' },
      { src: cozyBedroom, alt: 'Bedroom with a queen bed and red headboard', caption: 'Bedroom' },
      { src: cozyBed, alt: 'Queen bed with patterned pillows by the window', caption: 'Queen bed' },
      { src: cozyTv, alt: 'Wall-mounted TV, fan and water dispenser', caption: 'TV & workspace' },
      { src: cozyWardrobe, alt: 'Open wardrobe with hangers', caption: 'Wardrobe' },
    ],
  },
  {
    id: 'luxury' as HomeId,
    name: 'Peaceful Luxury',
    tagline: 'Bright, newly built and stylish',
    blurb:
      'A bright, newly built one-bedroom house with stylish decor, plush bedding, room-darkening blinds and a modern kitchen. Private, quiet and secure.',
    price: 2999,
    rating: 4.71,
    reviewCount: 14,
    guestFavourite: false,
    facts: ['1 bedroom', '1 bed', '1 bathroom', 'Up to 2 guests'],
    features: ['Fast Wi-Fi', 'Air conditioning', 'Room-darkening blinds', 'Pets welcome'],
    airbnb: 'https://www.airbnb.co.uk/rooms/1439322449678289677',
    photos: [
      { src: luxuryLiving, alt: 'Living area with TV and wooden coffee table', caption: 'Living area' },
      { src: luxuryLounge, alt: 'Grey sofa under a wall of woven baskets', caption: 'Lounge' },
      { src: luxuryTv, alt: 'TV wall with fan and water dispenser', caption: 'TV corner' },
      { src: luxuryKitchen, alt: 'Kitchenette with microwave, kettle and gas cooker', caption: 'Kitchen' },
    ],
  },
]

export const HERO_PHOTOS = {
  main: cozyLiving,
  top: cozyBedroom,
  bottom: luxuryLounge,
}

/** Amenities confirmed by the host and listed on both Airbnb listings unless noted */
export const AMENITIES = [
  { icon: 'wifi', title: 'High-speed Wi-Fi', text: 'Gigabit internet for streaming, video calls and remote work.' },
  { icon: 'shield', title: 'Top security', text: '24/7 CCTV on the exterior and parking, plus smart locks.' },
  { icon: 'car', title: 'Free, secure parking', text: 'Designated parking on the premises at both homes.' },
  { icon: 'key', title: 'Self check-in', text: 'Staff are on site 24 hours a day to let you in.' },
  { icon: 'snowflake', title: 'Air conditioning', text: 'Cool and comfortable, even on hot Sagana afternoons.' },
  { icon: 'cooking', title: 'Equipped kitchen', text: 'Fridge, cooker, microwave, kettle, plates and cutlery.' },
  { icon: 'tv', title: 'TV & Netflix', text: 'Flat-screen TV in the lounge; Netflix at Peaceful Cozy.' },
  { icon: 'sun', title: 'Bright, airy rooms', text: 'Floor-to-ceiling windows and warm ambient lighting.' },
  { icon: 'bed', title: 'Fresh linen & towels', text: 'Plush bedding, extra pillows and blankets, iron and hangers.' },
  { icon: 'shower', title: 'Hot shower', text: 'Hot water with soap, shower gel and toiletries provided.' },
  { icon: 'paw', title: 'Pets welcome', text: 'Bring your pet along; just let us know when you book.' },
  { icon: 'laptop', title: 'Workspace', text: 'A dedicated desk at Peaceful Cozy for working stays.' },
]

/** Real guest reviews, copied from the two Airbnb listings */
export const REVIEWS = [
  {
    name: 'Catherine',
    from: 'Nairobi, Kenya',
    home: 'Peaceful Cozy',
    date: 'October 2026',
    rating: 5,
    text: 'Just amazing. Very responsive host, she went out of her way to help me out. Would recommend anytime. Definitely booking again whenever I’m around Sagana.',
  },
  {
    name: 'Sarah',
    from: '3 years on Airbnb',
    home: 'Peaceful Luxury',
    date: 'August 2026',
    rating: 5,
    text: 'She a very good host, very responsive and she even waited for us to arrive. The place looks exactly as its shown on the photos and its very clean. I definitely recommend.',
  },
  {
    name: 'Anto',
    from: 'Nairobi, Kenya',
    home: 'Peaceful Cozy',
    date: 'July 2026',
    rating: 5,
    text: 'Our stay was absolutely worthwhile, and we would highly recommend this place. The property was clean, comfortable, and exactly as described. The host was incredibly welcoming and made the entire process smooth and stress-free. We would definitely stay here again.',
  },
  {
    name: 'Esther',
    from: 'Nairobi, Kenya',
    home: 'Peaceful Luxury',
    date: 'November 2025',
    rating: 5,
    text: 'The house is clean, safe, quiet. Has all amenities for a comfortable stay. Great internet, pictures are of the house. Rosaline was very accommodating and response with requests made. I highly recommend her place. Will definitely stay again when in the area.',
  },
  {
    name: 'Teddy',
    from: 'Nairobi, Kenya',
    home: 'Peaceful Cozy',
    date: 'June 2026',
    rating: 5,
    text: 'As usual, this homestay remains to be my preferred choice when visiting Sagana for work or leisure. Comfy, clean and accessible.',
  },
  {
    name: 'Julie',
    from: '11 years on Airbnb',
    home: 'Peaceful Cozy',
    date: 'January 2026',
    rating: 5,
    text: 'Great stay at Baraka Homes! Secure location. This was a last-minute booking due to an unexpected emergency. The host was very responsive, empathetic and went the extra mile to assist and advise.',
  },
  {
    name: 'Evans',
    from: 'Nairobi, Kenya',
    home: 'Peaceful Luxury',
    date: 'August 2025',
    rating: 5,
    text: 'Visited during the cold season and the night was very warm. Newly built so quite clean. Also very quiet at night. I enjoyed the stay.',
  },
  {
    name: 'Posedian',
    from: '5 years on Airbnb',
    home: 'Peaceful Cozy',
    date: 'December 2025',
    rating: 5,
    text: 'I liked that the place was spotlessly clean. The linen, carpet, curtains, sinks, walls were all very clean. The check-in process was so smooth. Rosaline’s communication was also impressive. … Highly recommended.',
  },
  {
    name: 'Doreen',
    from: '1 year on Airbnb',
    home: 'Peaceful Luxury',
    date: 'June 2025',
    rating: 5,
    text: 'Enjoyed my 1 week stay at this place. It felt just like home! Very great host and everything is as is shown here 💯',
  },
  {
    name: 'Sunny',
    from: '9 months on Airbnb',
    home: 'Peaceful Cozy',
    date: 'August 2026',
    rating: 5,
    text: 'Very clean, cozy, and welcoming! Easy to find, just in Sagana town.',
  },
]

/** Category scores from the Peaceful Cozy listing (the larger set of reviews) */
export const SCORES = [
  { label: 'Cleanliness', value: 4.9 },
  { label: 'Accuracy', value: 4.9 },
  { label: 'Communication', value: 4.9 },
  { label: 'Value', value: 4.9 },
  { label: 'Check-in', value: 4.8 },
  { label: 'Location', value: 4.8 },
]

const u = (id: string) => `https://images.unsplash.com/photo-${id}`

export const ACTIVITIES = [
  {
    title: 'Guided walk to Sagana Rapids',
    tag: 'Offered by your host',
    distance: 'From your door',
    text: 'Scenic trails, hidden gems and the best photo spots, at a discounted rate for Baraka guests. Ask when you book.',
    photo: u('1706398976871-8c7293efcc64'),
    alt: 'Two people walking up a grassy hill trail',
    directions: null,
  },
  {
    title: 'White-water rafting',
    tag: 'Savage Wilderness',
    distance: '15 min drive',
    text: 'Rafting on the Tana River, zip-lining over the water, kayaking and archery.',
    photo: u('1692095296859-60427614df87'),
    alt: 'A raft of paddlers riding white-water rapids',
    directions: 'Savage Wilderness Sagana',
  },
  {
    title: 'Waterfalls & picnics',
    tag: 'Rapids Camp Sagana',
    distance: '12 min drive',
    text: 'Scenic river waterfalls, picnic grounds, camping and team-building activities.',
    photo: u('1663436295926-0c101c580d5c'),
    alt: 'Waterfall tumbling over dark rocks',
    directions: 'Rapids Camp Sagana',
  },
  {
    title: 'Riverside camping',
    tag: 'Jangwani Camp',
    distance: '20 min drive',
    text: 'Quiet camping spots, nature walks and relaxing riverside views.',
    photo: u('1653379714531-47f3f491c509'),
    alt: 'Tent pitched among trees beside a river',
    directions: 'Jangwani Camp Sagana',
  },
  {
    title: 'Spa & pool day',
    tag: 'Nokras Riverine Hotel & Spa',
    distance: '15 min drive',
    text: 'Spa treatments, riverside dining and swimming pools for a slow day.',
    photo: u('1645379033960-72d6cb488c0e'),
    alt: 'Lounge chairs on a deck surrounded by palm trees',
    directions: 'Nokras Riverine Hotel Sagana',
  },
  {
    title: 'Food, shops & nightlife',
    tag: 'Sagana town',
    distance: 'Walking distance',
    text: 'Kenyan dishes and street food, a big Maguna supermarket, and live music in the evenings.',
    photo: u('1726177973983-6bcc1621fd4f'),
    alt: 'Friends sharing food around a wooden table',
    directions: 'Maguna Supermarket Sagana',
  },
]

export const FAQ = [
  {
    q: 'What are the check-in and check-out times?',
    a: `Check-in is from ${BUSINESS.checkIn} and check-out is by ${BUSINESS.checkOut}. Check-in is self-service, and staff are on site 24 hours a day to let you in.`,
  },
  {
    q: 'How do I book and pay?',
    a: 'Send a request with the form or on WhatsApp and Rosaline will confirm availability and payment details, usually within the hour. You can also book either home on Airbnb.',
  },
  {
    q: 'How many guests can stay?',
    a: 'Each home sleeps up to 2 guests in one bed. Travelling as a group of up to 4? Book both homes for the same dates.',
  },
  {
    q: 'Are pets allowed?',
    a: 'Yes, both homes welcome pets. Please mention your pet in your booking request.',
  },
  {
    q: 'Is there parking?',
    a: 'Yes. Free parking on the premises, watched by exterior CCTV cameras. The cameras cover only the outside of the property.',
  },
  {
    q: 'Can I work from the homes?',
    a: 'Yes. Both have high-speed Wi-Fi, and Peaceful Cozy has a dedicated workspace.',
  },
  {
    q: 'Where exactly are the homes?',
    a: `In Sagana town, ${BUSINESS.landmark}, within walking distance of shops and restaurants and just off the highway. The exact pin is in the Location section above; open it in Google Maps for turn-by-turn directions.`,
  },
  {
    q: 'What is the cancellation policy?',
    a: 'For direct bookings, cancellation terms are confirmed with you when you book. On Airbnb, the listing’s own cancellation policy applies.',
  },
]
