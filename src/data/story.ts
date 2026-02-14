export interface StoryConfig {
  couple: { name1: string; name2: string }
  title: string
  subtitle: string
  beginning: {
    date: string
    location: string
    story: string
    photo?: string
  }
  memories: Array<{
    photo: string
    caption: string
    frameSize?: 'sm' | 'md' | 'lg'
  }>
  timeline: Array<{
    date: string
    title: string
    description: string
    photo?: string
  }>
  gallery: Array<{
    photo: string
    title: string
  }>
  loveLetters: Array<{
    text: string
    attribution?: string
    font?: 'serif' | 'handwritten'
  }>
  finale: {
    message: string
    closingNote: string
    photo?: string
  }
}

export const story: StoryConfig = {
  couple: { name1: 'William', name2: 'My Love' },
  title: "Viv's and Will's Museum",
  subtitle: 'A journey through our favorite moments',

  beginning: {
    date: '14 Feb 2025',
    location: 'First Valentines',
    story: 'This was us last year at Swanston Central on the brown couch. I gave you flowers that I totally knew were heart shaped and we spent lots of time hugging on the couch while listening to music on the TV. Today is 1 year after this happened. Crazy.',
    photo: '/photos/firstmemory.JPG',
  },

  memories: [
    {
      photo: '/photos/3DD808DF-DFB4-49F1-AAC7-20FBE9626C75.JPG',
      caption: 'Our first adventure together',
      frameSize: 'lg',
    },
    {
      photo: '/photos/CCE77D67-F8BB-4841-B7B8-AF8DA36204DA.JPG',
      caption: 'That sunset we chased',
      frameSize: 'md',
    },
    {
      photo: 'https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=600&q=80',
      caption: 'When we got lost on purpose',
      frameSize: 'md',
    },
    {
      photo: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=600&q=80',
      caption: 'Dancing in the kitchen',
      frameSize: 'sm',
    },
  ],

  timeline: [
    {
      date: 'December 2024',
      title: 'The Day We Met',
      description: 'Crazy how we met at a badminton court. Still remember how we played then went to my apartment for some cake.',
    },
    {
      date: 'February 2025',
      title: 'The Big 3',
      description: 'The best month ever probably. The beach, officialy dating, and first valentines.',
    },
    {
      date: 'April 2025',
      title: 'Werribee Trip & Your Birthday',
      description: "The trip we've planned since our talking stage! also celebrating ur bday together for the first time.",
    },
    {
      date: 'June 2025',
      title: 'Sydney Trip',
      description: 'Best trip ever, we experienced a lot. Personally, first time I ACTUALLY had fun on a plane trip.',
    },
    {
      date: 'July 2025',
      title: 'She Leaves',
      description: 'Broken hearts.',
    },
    {
      date: 'February 2026',
      title: 'Now',
      description: 'And here we are now, we just had one first anniversary and now our second valentines!',
    },
  ],

  gallery: [
    { photo: 'https://images.unsplash.com/photo-1474552226712-ac0f0961a954?w=900&q=80', title: 'Golden Hour' },
    { photo: 'https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=900&q=80', title: 'Quiet Mornings' },
    { photo: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=900&q=80', title: 'Adventures' },
    { photo: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=900&q=80', title: 'Dancing' },
    { photo: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=900&q=80', title: 'Sunsets' },
  ],

  loveLetters: [
    {
      text: 'I love you sooooo muchh',
      font: 'handwritten',
    },
    {
      text: 'And I will continue to foreveer',
      font: 'handwritten',
    },
    {
      text: 'Here\'s to more Valetines together!',
      font: 'handwritten',
    },
    {
      text: 'Happy Valentines my love!!!',
      font: 'handwritten',
    },
  ],

  finale: {
    message: 'Happy Valentine\'s Day',
    closingNote: 'Here\'s to us, and to every moment still to come.',
    photo: '/photos/AEA702BC-7B58-4CF5-8DEA-2F4630F91D7A.JPG',
  },
}
