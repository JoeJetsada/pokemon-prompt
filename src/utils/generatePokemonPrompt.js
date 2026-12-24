import { pokemonDatabase } from '../data/pokemon.js'

const lightingByColor = {
  Red: 'Dramatic golden-hour sunlight breaking through clouds, warm rim lighting on the characters, volumetric light rays, crisp anime shadows, high contrast',
  Blue: 'Crisp cold blue mountain lighting with swirling snow particles, sharp cool rim lights, subtle atmospheric mist, clean anime cel-shaded contrast',
  Green: 'Bright sunbeams piercing clearing storm clouds, fresh vibrant colors, sparkling air particles, crisp dynamic anime lighting, uplifting mood',
  Yellow: 'Serene silver moonlight with deep indigo night sky, glowing aura and skill highlights from Pokémon, soft cool rim light, mystical anime mood',
  Black: 'Deep crimson and amber sunset sky, dramatic long shadows, fiery orange rim light along edges, moody cinematic anime atmosphere, rich contrast',
  Purple: 'Vibrant magenta and cyan neon accents cutting through moody dark shadows, sleek rim highlights, modern anime key visual lighting, bold contrast',
}

export const sceneByTimeOfDay = {
  Morning: 'grand Pokémon League champion hall',
  Afternoon: 'ancient desert temple',
  Evening: 'futuristic stadium roof',
  Night: 'snowy mountain peak',
}

export const lightingOptions = ['Red', 'Blue', 'Green', 'Yellow', 'Black', 'Purple']

export const championVariations = [
  {
    id: 'throne',
    style: 'On the ancient throne',
    styleTh: 'บนบัลลังก์โบราณ',
    th: 'นั่งอย่างมั่นใจบนบัลลังก์หินโบราณผุกร่อนที่แกะสลักตราสัญลักษณ์โปเกบอล ในท่าทางผ่อนคลายแต่ยังทรงอำนาจ—เอนตัวไปข้างหน้าเล็กน้อย มือข้างหนึ่งยกขึ้นใกล้ขมับ และอีกข้างวางบนที่พักแขนหิน',
    en: 'A Pokémon Champion sitting confidently on a weathered ancient stone throne carved with a Poké Ball emblem. The champion sits in a relaxed yet formidable posture—leaning slightly forward with one hand raised near the temple and the other resting on the stone armrest.',
  },
  {
    id: 'leagueDoors',
    style: 'At the League doors',
    styleTh: 'หน้าประตูหอแชมเปียน',
    th: 'ยืนพิงเสาหินหน้าประตูห้องโถงแชมเปียนที่ประดับธงโปเกบอลขนาดยักษ์ ในท่าทางสงบแต่ทรงพลัง—กอดอกหลวม ๆ ก้มหน้าลงเล็กน้อยและจ้องมองตรงอย่างเฉียบคม',
    en: 'A Pokémon Champion leaning confidently against a massive marble pillar in front of the Champion Hall doors, adorned with giant Poké Ball banners. Arms are loosely crossed, one shoulder rests against the pillar, and the head is tilted slightly down with a sharp gaze.',
  },
  {
    id: 'battlePlatform',
    style: 'Battle-ready arena',
    styleTh: 'พร้อมต่อสู้บนแท่นประลอง',
    th: 'ยืนกลางแท่นประลองลอยฟ้าที่พื้นแกะลวดลายสนามแบทเทิลและตราสัญลักษณ์โปเกบอลเรืองแสง ในท่าพร้อมต่อสู้—ก้าวเท้าเล็กน้อย มือข้างหนึ่งไว้ในกระเป๋า และอีกข้างชูโปเกบอลขึ้นระดับสายตา',
    en: 'A Pokémon Champion standing at the center of a floating battle platform engraved with battlefield markings and a glowing Poké Ball emblem. The champion takes a half-step forward, one hand calmly tucked into a pocket, and the other holding a Poké Ball at eye level.',
  },
  {
    id: 'towerBalcony',
    style: 'Tower balcony',
    styleTh: 'ระเบียงบนยอดหอคอย',
    th: 'นั่งห้อยขาบนระเบียงหินสูงเสียดฟ้าของหอคอยโปเกมอนลีกขนาบด้วยรูปปั้นมังกรคู่ ในท่าผ่อนคลายและอิสระ—เอนตัวไปด้านหลัง มือยันพื้นหินและยิ้มมุมปากอย่างผู้ชนะ',
    en: 'A Pokémon Champion sitting with legs dangling over a towering stone balcony at the top of the Pokémon League spire, flanked by twin dragon statues. The champion leans back with both hands braced on the stone ledge and looks toward the sky with a victorious smirk.',
  },
  {
    id: 'grandStairs',
    style: 'Grand throne stairs',
    styleTh: 'บันไดสู่บัลลังก์',
    th: 'ยืนอยู่บนบันไดหินอ่อนที่ปูพรมแดงเข้มซึ่งนำไปสู่แท่นบูชาสัญลักษณ์โปเกบอลทองคำ ในท่าทางสง่างามและกดดัน—เอี้ยวตัวหันมามอง มือข้างหนึ่งไพล่หลังและอีกข้างเชิญให้เข้าท้าประลอง',
    en: 'A Pokémon Champion standing on grand marble stairs lined with deep crimson carpet, leading to an altar with a golden Poké Ball emblem. The champion glances back over a shoulder, one hand behind the back and the other extended in an invitation to challenge.',
  },
  {
    id: 'glassWindow',
    style: 'Strategic window',
    styleTh: 'หน้ากระจกหน้าต่างโค้ง',
    th: 'ยืนหน้ากระจกหน้าต่างโค้งมหึมาในห้องรับรองแชมเปียนที่กรอบเหล็กดัดเป็นรูปโปเกบอล ในท่าทางนักวางกลยุทธ์—หันข้างมองนอกหน้าต่าง มือจับคางคิดอย่างเยือกเย็นและถือโปเกบอลแนบลำตัว',
    en: 'A Pokémon Champion standing before a colossal arched window inside the Champion lounge, with wrought-iron framing shaped like a Poké Ball emblem. The champion looks outward in profile, one hand thoughtfully resting on the chin and the other holding a Poké Ball at the side.',
  },
]

const pronounsByGender = {
  Male: { description: 'male', subject: 'He', verb: 'sits', possessive: 'his' },
  Female: { description: 'female', subject: 'She', verb: 'sits', possessive: 'her' },
  Other: { description: 'gay', subject: 'They', verb: 'sit', possessive: 'their' },
}

function getParity(value) {
  return value % 2
}

function getNameLengthParity(nickname) {
  return Array.from(nickname).length % 2
}

function getDigitSumParity(fiveDigitNumber) {
  if (!/^\d{5}$/.test(fiveDigitNumber)) {
    throw new Error('The value must contain exactly five digits.')
  }

  const digitSum = Array.from(fiveDigitNumber).reduce((sum, digit) => sum + Number(digit), 0)
  return getParity(digitSum)
}

function getLivingPreferenceParity(householdPreference) {
  if (householdPreference === 'alone') return 1
  if (householdPreference === 'withOthers') return 0
  throw new Error('Choose a valid living preference.')
}

function getPetPreferenceParity(petPreference) {
  if (petPreference === 'dog') return 1
  if (petPreference === 'cat') return 0
  throw new Error('Choose dogs or cats.')
}

function getLandscapePreferenceParity(landscapePreference) {
  if (landscapePreference === 'sea') return 1
  if (landscapePreference === 'mountain') return 0
  throw new Error('Choose the sea or mountains.')
}

function choosePokemon(size, parity, usedIds, random, canFly = null) {
  const candidates = pokemonDatabase.filter((pokemon) => (
    (size === null || pokemon.size === size)
    && (parity === null || pokemon.id % 2 === parity)
    && (canFly === null || pokemon.canFly === canFly)
    && !usedIds.has(pokemon.id)
  ))

  if (candidates.length === 0) {
    throw new Error(`No unused Pokemon match the requested size, ID parity, and flight requirement.`)
  }

  const pokemon = candidates[Math.floor(random() * candidates.length)]
  usedIds.add(pokemon.id)
  return pokemon
}

function formatPokemon(pokemon) {
  return `${pokemon.name}, ${pokemon.pose}`
}

export function generatePokemonPrompt({
  nickname,
  fiveDigitNumber,
  petPreference,
  landscapePreference,
  householdPreference,
  gender,
  favoriteColor,
  timeOfDay,
  manualTeam,
  scene: selectedScene,
  atmosphere: selectedAtmosphere,
  championVariation = 'Random',
  locale = 'en',
  random = Math.random,
}) {
  const pronouns = pronounsByGender[gender]
  const lighting = lightingByColor[selectedAtmosphere || favoriteColor]
  const scene = sceneByTimeOfDay[selectedScene || timeOfDay]

  if (!pronouns || !lighting || !scene) {
    throw new Error('The selected gender, color, or time of day is not supported.')
  }

  const usedIds = new Set()
  let team

  if (manualTeam) {
    if (!Array.isArray(manualTeam) || manualTeam.length !== 6) {
      throw new Error('Manual team must contain exactly six Pokémon.')
    }

    team = manualTeam.map((selection) => {
      const pokemon = pokemonDatabase.find((entry) => entry.id === selection.id)
      if (!pokemon) {
        throw new Error('Manual team contains an unknown Pokémon.')
      }
      return pokemon
    })
  } else {
    team = [
      choosePokemon('large', getNameLengthParity(nickname), usedIds, random),
      choosePokemon('large', getDigitSumParity(fiveDigitNumber), usedIds, random),
      choosePokemon('medium', getPetPreferenceParity(petPreference), usedIds, random),
      choosePokemon('medium', getLandscapePreferenceParity(landscapePreference), usedIds, random),
      choosePokemon('small', getLivingPreferenceParity(householdPreference), usedIds, random),
    ]

    team.push(choosePokemon(null, null, usedIds, random, true))
  }

  const variation = championVariation === 'Random'
    ? championVariations[Math.floor(random() * championVariations.length)]
    : championVariations.find((entry) => entry.id === championVariation) || championVariations[0]
  const championDescription = locale === 'th' ? variation.th : variation.en

  return `Create an epic, ultra-detailed anime illustration of a ${pronouns.description} Pokémon Champion in the following pose: ${championDescription} Set within the ${scene}. The champion's facial features, skin tone, confident expression, and hairstyle should closely match the uploaded reference photo. Maintain a strong likeness to the reference image. The trainer's outfit should match the reference image. Use ${pronouns.subject.toLowerCase() === 'they' ? 'a gender-neutral' : pronouns.description} presentation.

ART STYLE: High-end modern Japanese anime key visual, clean crisp lineart, vibrant cel-shading with soft painterly gradients, cinematic anime movie poster aesthetic (inspired by modern Pokémon anime specials and ufotable/MAPPA lighting), dynamic composition.

POKÉMON TEAM PLACEMENT (replacing the original Pokémon around the throne):

- Top Left (behind the throne, towering): ${formatPokemon(team[0])}.
- Top Right (beside the throne): ${formatPokemon(team[1])}.
- Bottom Left (on the stone steps in front of the throne): ${formatPokemon(team[2])}.
- Bottom Right (on the stone steps): ${formatPokemon(team[3])}.
- Perched on the trainer's shoulder: ${formatPokemon(team[4])}.
- Hovering near the upper-left/mid-air beside the trainer: ${formatPokemon(team[5])}.

ENVIRONMENT & LIGHTING: ${scene}. ${lighting}, masterpiece quality, 8k resolution, sharp focus.

NEGATIVE PROMPT: 3D render, live-action, photorealistic skin texture, CGI, blurry face, extra limbs, bad anatomy, deformed hands, duplicate Pokémon, messy composition, distorted eyes, poorly drawn face, watermark, text artifacts.`
}
