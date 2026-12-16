import { pokemonDatabase } from '../data/pokemon.js'

const lightingByColor = {
  Red: 'Dramatic golden-hour sunlight breaking through clouds, warm rim lighting on the characters, volumetric light rays, crisp anime shadows, high contrast',
  Blue: 'Crisp cold blue mountain lighting with swirling snow particles, sharp cool rim lights, subtle atmospheric mist, clean anime cel-shaded contrast',
  Green: 'Bright sunbeams piercing clearing storm clouds, fresh vibrant colors, sparkling air particles, crisp dynamic anime lighting, uplifting mood',
  Yellow: 'Serene silver moonlight with deep indigo night sky, glowing aura and skill highlights from Pokémon, soft cool rim light, mystical anime mood',
  Black: 'Deep crimson and amber sunset sky, dramatic long shadows, fiery orange rim light along edges, moody cinematic anime atmosphere, rich contrast',
  Purple: 'Vibrant magenta and cyan neon accents cutting through moody dark shadows, sleek rim highlights, modern anime key visual lighting, bold contrast',
}

const sceneByTimeOfDay = {
  Morning: 'grand Pokémon League champion hall',
  Afternoon: 'ancient desert temple',
  Evening: 'futuristic stadium roof',
  Night: 'snowy mountain peak',
}

const pronounsByGender = {
  Male: { description: 'male', subject: 'He', verb: 'sits', possessive: 'his' },
  Female: { description: 'female', subject: 'She', verb: 'sits', possessive: 'her' },
  Other: { description: 'gay', subject: 'They', verb: 'sit', possessive: 'their' },
}

function getParity(value) {
  return value % 2
}

function getNameLengthParity(name) {
  return Array.from(name).length % 2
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
  firstName,
  lastName,
  day,
  month,
  year,
  gender,
  favoriteColor,
  timeOfDay,
  manualPokemon,
  random = Math.random,
}) {
  const pronouns = pronounsByGender[gender]
  const lighting = lightingByColor[favoriteColor]
  const scene = sceneByTimeOfDay[timeOfDay]

  if (!pronouns || !lighting || !scene) {
    throw new Error('The selected gender, color, or time of day is not supported.')
  }

  const usedIds = new Set()
  const team = [
    choosePokemon('large', getNameLengthParity(firstName), usedIds, random),
    choosePokemon('large', getNameLengthParity(lastName), usedIds, random),
    choosePokemon('medium', getParity(Number(day)), usedIds, random),
    choosePokemon('medium', getParity(Number(month)), usedIds, random),
    choosePokemon('small', getParity(Number(String(year).slice(-1))), usedIds, random),
  ]

  const validManualPokemon = manualPokemon
    && pokemonDatabase.find((pokemon) => pokemon.id === manualPokemon.id)
  const sixthPokemon = validManualPokemon && !usedIds.has(validManualPokemon.id)
    ? validManualPokemon
    : choosePokemon(null, null, usedIds, random)
  usedIds.add(sixthPokemon.id)
  team.push(sixthPokemon)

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
