//songs
import phoebe from '/src/assets/phoebe.png'
import radiohead from '/src/assets/radiohead.png'
import backseatLovers from '/src/assets/backseatlovers.jpeg'
import sza from '/src/assets/sza.png'
import saviorComplexSong from '/src/assets/saviorComplex.mp3'
import poolHouseSong from '/src/assets/Pool House.mp3'
import cryBabySong from '/src/assets/cry baby.mp3'
import letDownSong from '/src/assets/let down.mp3'
//movies & shows
import fleabag from '/src/assets/fleabag.jpg'
import gilmoreGirls from '/src/assets/gilmoreGirls.jpeg'
import everythingEverywhere from '/src/assets/everythingEverywhere.jpg'
import hungerGames from '/src/assets/hungerGames.jpg'
import laLaLand from '/src/assets/laLaLand.png'
//books
import anxiousPeople from '/src/assets/anxiousPeople.jpg'
import evelyn from '/src/assets/evelynHugo.jpg'
import frankenstein from '/src/assets/frankenstein.jpeg'
import bigNate from '/src/assets/bigNate.jpg'
import educated from '/src/assets/educated.jpg'
import nightingale from '/src/assets/nightingale.jpg'
import wildGeese from '/src/assets/wildGeese.png'
import carrieSoto from '/src/assets/carrieSoto.jpg'

export const musiclist = [
  {
    title: 'savior complex, by phoebe bridgers',
    src: saviorComplexSong,
    img: phoebe,
    desc: '',
    uniqueId: 2,
  },
  {
    title: 'pool house, by the backseat lovers',
    src: poolHouseSong,
    img: backseatLovers,
    desc: '',
    uniqueId: 5,
  },
  {
    title: 'cry baby, by sza',
    src: cryBabySong,
    img: sza,
    desc: '',
    uniqueId: 3,
  },
  {
    title: 'let down, by radiohead',
    src: letDownSong,
    img: radiohead,
    desc: '',
    uniqueId: 4,
  },
]

export const booklist = [
  { uniqueId: 1, title: 'The Seven Husbands of Evelyn Hugo', author: 'Taylor Jenkins Reid', img: evelyn, rating: 5, desc: 'literary fiction: on fame and what it costs' },
  { uniqueId: 2, title: 'Big Nate: On a Roll', author: 'Lincoln Peirce', rating: 4, img: bigNate, desc: 'middle grade: the first novel i ever read :)' },
  { uniqueId: 3, title: 'Wild Geese', author: 'Mary Oliver', rating: 5, img: wildGeese, desc: 'poem: speaks for itself' },
  { uniqueId: 4, title: 'Anxious People', author: 'Frederick Backman', rating: 5, img: anxiousPeople, desc: 'literary fiction: my favorite book of all time!' },
  { uniqueId: 5, title: 'Frankenstein', author: 'Mary Shelley', rating: 5, img: frankenstein, desc: 'a classic for a reason!' },
  { uniqueId: 6, title: 'The Nightingale', author: 'Kristin Hannah', rating: 4, img: nightingale, desc: 'historical fiction: powerful and very, very sad :(' },
  { uniqueId: 7, title: 'Educated', author: 'Tara Westover', rating: 5, img: educated, desc: 'memoir: incredibly moving and inspiring!!' },
  { uniqueId: 8, title: 'Carrie Soto is Back', author: 'Taylor Jenkins Reid', rating: 5, img: carrieSoto, desc: "literary fiction: in case you can't tell, i LOVE taylor jenkins reid!!! a powerful story about women and ambition" },

]

export const screenlist = [
  { uniqueId: 1, kind: 'show', title: 'Fleabag', year: '2016\u20132019', desc: 'beautifully written: favorite show of all time', img: fleabag },
  { uniqueId: 2, kind: 'movie', title: 'La La Land', year: '2016', img: laLaLand, desc: 'one of the most realistic, bittersweet depictions of love' },
  { uniqueId: 3, kind: 'show', title: 'Gilmore Girls', year: '2000\u20132007', desc: 'the ultimate autumn comfort show', img: gilmoreGirls},
  { uniqueId: 5, kind: 'movie', title: 'Hunger Games: Mockingjay', year: '2015', img: hungerGames, desc: 'best dystopian film of all time!' },
  { uniqueId: 6, kind: 'movie', title: 'Everything Everywhere All at Once', year: '2022', desc: 'so, so moving and unique: never seen anything else like it!', img: everythingEverywhere },
]
