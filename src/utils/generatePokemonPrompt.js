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

function choosePokemon(size, parity, usedIds, random) {
  const candidates = pokemonDatabase.filter((pokemon) => (
    (size === null || pokemon.size === size)
    && (parity === null || pokemon.id % 2 === parity)
    && !usedIds.has(pokemon.id)
  ))

  if (candidates.length === 0) {
    throw new Error(`No unused ${size} Pokemon match the requested ID parity.`)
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

    team.push(choosePokemon(null, null, usedIds, random))
  }

  return `Create an epic, ultra-detailed anime illustration of a ${pronouns.description} Pokémon Champion sitting confidently on an ancient weathered stone throne with a carved Poké Ball emblem, set within the ${scene}. The champion's facial features, skin tone, confident expression, and hairstyle should closely match the uploaded reference photo. Maintain a strong likeness to the reference image. The trainer's outfit should match the reference image. ${pronouns.subject} ${pronouns.verb} in a relaxed, commanding champion pose—leaning slightly forward with one hand raised near ${pronouns.possessive} temple/forehead and the other resting on the stone armrest.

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
