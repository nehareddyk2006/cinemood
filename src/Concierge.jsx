import { useState, useRef, useEffect } from "react"
import { motion } from "framer-motion"

const TMDB_KEY = import.meta.env.VITE_TMDB_KEY
const GROQ_KEY = import.meta.env.VITE_GROQ_API_KEY

// 🌙 MOODS
const moods = [
  {
    title: "emotionally destroyed",
    image:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "late night overthinking",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "romantic delusion",
    image:
      "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "existential",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "healing slowly",
    image:
      "https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "chaotic energy",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop",
  },
]

// 🎬 GENRES
const genres = [
  { title: "Thriller", icon: "◈" },
  { title: "Sci-Fi", icon: "⬡" },
  { title: "Romance", icon: "♡" },
  { title: "Horror", icon: "✢" },
  { title: "Anime", icon: "✦" },
  { title: "Drama", icon: "◉" },
  { title: "Action", icon: "⚔" },
  { title: "Comedy", icon: "☻" },
]

// 🌍 LANGUAGES
const languages = [
  { title: "English", icon: "A" },
  { title: "Hindi", icon: "अ" },
  { title: "Telugu", icon: "అ" },
  { title: "Korean", icon: "가" },
  { title: "Japanese", icon: "あ" },
]

// 📺 OTT
const otts = [
  {
    title: "Netflix",
    logo:
      "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg",
  },
  {
    title: "Prime Video",
    logo:
      "https://upload.wikimedia.org/wikipedia/commons/f/f1/Prime_Video.png",
  },
  {
    title: "Crunchyroll",
    logo:
      "https://upload.wikimedia.org/wikipedia/commons/0/08/Crunchyroll_Logo.png",
  },
  {
    title: "Disney+ Hotstar",
    logo:
      "https://upload.wikimedia.org/wikipedia/commons/1/1e/Disney%2B_Hotstar_logo.svg",
  },
]

// 🎞 FORMAT
const formats = [
  {
    title: "Movies",
    icon: "◍",
  },
  {
    title: "Series",
    icon: "◈",
  },
]

// 🕰 ERA
const eras = [
  "latest obsessions",
  "modern masterpieces",
  "timeless classics",
  "forgotten gems",
]

export default function Concierge() {

  const [answers, setAnswers] = useState({
    mood: "",
    genre: "",
    language: "",
    ott: "",
    era: "",
    format: "",
  })

  const [movieInput, setMovieInput] = useState("")
  const [movieSuggestions, setMovieSuggestions] = useState([])
  const [selectedMovies, setSelectedMovies] = useState([])

  const [loading, setLoading] = useState(false)
  const [recommendations, setRecommendations] = useState([])

  const genreRef = useRef(null)
  const languageRef = useRef(null)
  const ottRef = useRef(null)
  const formatRef = useRef(null)
  const eraRef = useRef(null)
  const movieRef = useRef(null)
  const resultRef = useRef(null)
  useEffect(() => {

  window.scrollTo(0, 0)

}, [])

  // ✨ STYLE
  const selectedStyle =
    "border border-yellow-400/70 bg-white/[0.08] backdrop-blur-3xl shadow-[0_0_60px_rgba(250,204,21,0.20)]"

  const defaultStyle =
    "border border-yellow-300/10 bg-black/40"

  // 🔥 AUTO SCROLL
  const smoothScroll = (ref) => {
    ref.current?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    })
  }

  // 🔎 SEARCH MOVIES
  const searchMovies = async (query) => {

    setMovieInput(query)

    if (!query) {
      setMovieSuggestions([])
      return
    }

    const res = await fetch(
      `https://api.themoviedb.org/3/search/multi?api_key=${TMDB_KEY}&query=${query}`
    )

    const data = await res.json()

    setMovieSuggestions(data.results?.slice(0, 5) || [])

  }

  // 🎬 GENERATE
  const generateRecommendations = async () => {

    setLoading(true)

    const prompt = `
You are CINEMAMOOD,
an emotionally intelligent cinematic concierge.

The user's emotional state:
${answers.mood}

Preferred genre:
${answers.genre}

Preferred language:
${answers.language}

Preferred OTT platform:
${answers.ott}

Preferred era:
${answers.era}

Preferred format:
${answers.format}

The user also loves these titles:
${selectedMovies.map((m) => m.title || m.name).join(", ")}

IMPORTANT:
The provided favorite titles are the PRIMARY cinematic taste signal.

You MUST:
1. include some of the user's own favorite titles if they strongly match the current emotional state
2. THEN recommend additional emotionally and aesthetically similar works

Infer:
- cinematic pacing
- emotional tone
- visual style
- storytelling style
- atmosphere
- psychological themes

Prioritize:
- emotional resonance
- thematic similarity
- visual atmosphere
- cinematic continuity

Recommend 6 total titles.

Mix:
- user's own favorites
- emotionally similar discoveries
- hidden gems
- critically acclaimed works

Return ONLY titles separated by commas.
`

    try {

      const groqRes = await fetch(
        "https://api.groq.com/openai/v1/chat/completions",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${GROQ_KEY}`,
          },
          body: JSON.stringify({
            model: "llama-3.3-70b-versatile",
            messages: [
              {
                role: "user",
                content: prompt,
              },
            ],
          }),
        }
      )

      const groqData = await groqRes.json()

      const text =
        groqData.choices[0].message.content

      const titles = text
        .split(",")
        .map((t) => t.trim())
        .slice(0, 6)

      const finalMovies = await Promise.all(

        titles.map(async (title) => {

          const res = await fetch(
            `https://api.themoviedb.org/3/search/multi?api_key=${TMDB_KEY}&query=${encodeURIComponent(title)}`
          )

          const data = await res.json()

          return data.results?.[0]

        })

      )

      setRecommendations(finalMovies.filter(Boolean))

      setLoading(false)

      setTimeout(() => {
        resultRef.current?.scrollIntoView({
          behavior: "smooth",
        })
      }, 400)

    } catch (err) {

      console.log(err)

      setLoading(false)

    }

  }

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden relative">

      {/* 🌌 BG */}
      <div className="absolute inset-0 overflow-hidden">

        <div className="absolute top-[-300px] left-[-200px] w-[900px] h-[900px] bg-yellow-400/10 blur-[220px] rounded-full" />

        <div className="absolute bottom-[-300px] right-[-200px] w-[900px] h-[900px] bg-yellow-500/10 blur-[240px] rounded-full" />

      </div>

      {/* HEADER */}
      <div className="relative z-30 flex justify-between items-center px-8 md:px-16 py-8">

        <h1 className="text-yellow-400 uppercase tracking-[0.3em] text-sm">
          CINEMAMOOD
        </h1>

        <div className="text-yellow-400 text-sm">
          CINEMA CONCIERGE
        </div>

      </div>

      {/* MAIN */}
      <div className="relative z-20 px-6 md:px-16 pb-32">

        {/* HERO */}
        <div className="max-w-[1300px]">

          <p className="text-yellow-400 uppercase tracking-[0.3em] text-xs">
            GOOD EVENING.
          </p>

          <h1
            className="
              mt-8
              text-[3rem]
              md:text-[6rem]
              leading-none
              uppercase
              font-black
            "
          >
            WHAT KIND OF NIGHT ARE WE SURVIVING?
          </h1>

        </div>

        {/* 🌙 MOODS */}
        <section className="mt-24">

          <h2 className="text-yellow-400 uppercase tracking-[0.3em] text-sm">
            HOW ARE YOU FEELING?
          </h2>

          <div className="grid md:grid-cols-3 gap-6 mt-8">

            {moods.map((mood) => (

              <motion.div
                key={mood.title}
                whileHover={{
                  scale: 1.03,
                  y: -4,
                }}
                onClick={() => {

                  setAnswers({
                    ...answers,
                    mood: mood.title,
                  })

                  smoothScroll(genreRef)

                }}
                className={`
                  group
                  relative
                  h-[240px]
                  rounded-[34px]
                  overflow-hidden
                  cursor-pointer
                  transition-all
                  duration-500

                  ${
                    answers.mood === mood.title
                      ? selectedStyle
                      : defaultStyle
                  }
                `}
              >

                <img
                  src={mood.image}
                  className="
                    absolute
                    inset-0
                    w-full
                    h-full
                    object-cover
                    grayscale
                    brightness-[0.72]
                    transition-all
                    duration-700
                    group-hover:grayscale-0
                    group-hover:scale-105
                  "
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

                <div className="absolute bottom-6 left-6">

                  <h2 className="text-3xl uppercase font-black">
                    {mood.title}
                  </h2>

                </div>

              </motion.div>

            ))}

          </div>

        </section>

        {/* 🎬 GENRES */}
        <section
          ref={genreRef}
          className="mt-32"
        >

          <h2 className="text-yellow-400 uppercase tracking-[0.3em] text-sm">
            WHAT KIND OF CINEMA HITS RIGHT?
          </h2>

          <div className="grid md:grid-cols-4 gap-6 mt-8">

            {genres.map((genre) => (

              <motion.div
                key={genre.title}
                whileHover={{
                  scale: 1.03,
                  y: -4,
                }}
                onClick={() => {

                  setAnswers({
                    ...answers,
                    genre: genre.title,
                  })

                  smoothScroll(languageRef)

                }}
                className={`
                  rounded-[30px]
                  p-10
                  cursor-pointer
                  flex
                  flex-col
                  items-center
                  justify-center
                  text-center
                  min-h-[220px]
                  transition-all
                  duration-500

                  ${
                    answers.genre === genre.title
                      ? selectedStyle
                      : defaultStyle
                  }
                `}
              >

                <div className="text-5xl text-yellow-200 font-black">
                  {genre.icon}
                </div>

                <h2 className="mt-6 text-2xl uppercase font-black">
                  {genre.title}
                </h2>

              </motion.div>

            ))}

          </div>

        </section>

        {/* 🌍 LANGUAGES */}
        <section
          ref={languageRef}
          className="mt-32"
        >

          <h2 className="text-yellow-400 uppercase tracking-[0.3em] text-sm">
            ANY LANGUAGE PREFERENCES?
          </h2>

          <div className="grid md:grid-cols-3 gap-6 mt-8">

            {languages.map((lang) => (

              <motion.div
                key={lang.title}
                whileHover={{
                  scale: 1.03,
                  y: -4,
                }}
                onClick={() => {

                  setAnswers({
                    ...answers,
                    language: lang.title,
                  })

                  smoothScroll(ottRef)

                }}
                className={`
                  rounded-[30px]
                  p-10
                  cursor-pointer
                  flex
                  flex-col
                  items-center
                  justify-center
                  text-center
                  min-h-[240px]
                  transition-all
                  duration-500

                  ${
                    answers.language === lang.title
                      ? selectedStyle
                      : defaultStyle
                  }
                `}
              >

                <div className="text-[5rem] text-yellow-200 font-black">
                  {lang.icon}
                </div>

                <h2 className="mt-6 text-3xl uppercase font-black">
                  {lang.title}
                </h2>

              </motion.div>

            ))}

          </div>

        </section>

        {/* 📺 OTT */}
        <section
          ref={ottRef}
          className="mt-32"
        >

          <h2 className="text-yellow-400 uppercase tracking-[0.3em] text-sm">
            WHERE ARE WE WATCHING?
          </h2>

          <div className="grid md:grid-cols-2 gap-6 mt-8">

            {otts.map((ott) => (

              <motion.div
                key={ott.title}
                whileHover={{
                  scale: 1.03,
                  y: -4,
                }}
                onClick={() => {

                  setAnswers({
                    ...answers,
                    ott: ott.title,
                  })

                  smoothScroll(formatRef)

                }}
                className={`
                  rounded-[34px]
                  h-[180px]
                  flex
                  items-center
                  justify-center
                  cursor-pointer
                  transition-all
                  duration-500

                  ${
                    answers.ott === ott.title
                      ? selectedStyle
                      : defaultStyle
                  }
                `}
              >

                <img
                  src={ott.logo}
                  className="max-w-[180px] max-h-[60px] object-contain"
                />

              </motion.div>

            ))}

          </div>

        </section>

        {/* 🎞 FORMAT */}
        <section
          ref={formatRef}
          className="mt-32"
        >

          <h2 className="text-yellow-400 uppercase tracking-[0.3em] text-sm">
            WHAT ARE WE DIVING INTO?
          </h2>

          <div className="grid md:grid-cols-2 gap-6 mt-8">

            {formats.map((format) => (

              <motion.div
                key={format.title}
                whileHover={{
                  scale: 1.03,
                  y: -4,
                }}
                onClick={() => {

                  setAnswers({
                    ...answers,
                    format: format.title,
                  })

                  smoothScroll(eraRef)

                }}
                className={`
                  rounded-[34px]
                  p-10
                  cursor-pointer
                  flex
                  items-center
                  gap-6
                  transition-all
                  duration-500

                  ${
                    answers.format === format.title
                      ? selectedStyle
                      : defaultStyle
                  }
                `}
              >

                <div className="text-5xl text-yellow-200">
                  {format.icon}
                </div>

                <h2 className="text-3xl uppercase font-black">
                  {format.title}
                </h2>

              </motion.div>

            ))}

          </div>

        </section>

        {/* 🕰 ERA */}
        <section
          ref={eraRef}
          className="mt-32"
        >

          <h2 className="text-yellow-400 uppercase tracking-[0.3em] text-sm">
            WHAT ERA ARE WE ESCAPING INTO?
          </h2>

          <div className="grid md:grid-cols-2 gap-6 mt-8">

            {eras.map((era) => (

              <motion.div
                key={era}
                whileHover={{
                  scale: 1.03,
                  y: -4,
                }}
                onClick={() => {

                  setAnswers({
                    ...answers,
                    era,
                  })

                  smoothScroll(movieRef)

                }}
                className={`
                  rounded-[34px]
                  p-10
                  cursor-pointer
                  transition-all
                  duration-500

                  ${
                    answers.era === era
                      ? selectedStyle
                      : defaultStyle
                  }
                `}
              >

                <h2 className="text-3xl uppercase font-black">
                  {era}
                </h2>

              </motion.div>

            ))}

          </div>

        </section>

        {/* 🎥 MOVIES IN MIND */}
        <section
          ref={movieRef}
          className="mt-32"
        >

          <h2 className="text-yellow-400 uppercase tracking-[0.3em] text-sm">
            ANY MOVIES OR SERIES IN YOUR MIND?
          </h2>

          {/* INPUT */}
          <div
            className="
              mt-8
              rounded-[28px]
              border
              border-yellow-300/10
              bg-black/40
              backdrop-blur-2xl
              p-5
            "
          >

            <input
              value={movieInput}
              onChange={(e) => searchMovies(e.target.value)}
              placeholder="search movies, series..."
              className="
                w-full
                bg-transparent
                outline-none
                text-white
                text-lg
              "
            />

          </div>

          {/* SEARCH RESULTS */}
          <div className="grid md:grid-cols-5 gap-4 mt-8">

            {movieSuggestions.map((movie) => (

              <motion.div
                key={movie.id}
                whileHover={{
                  scale: 1.03,
                  y: -4,
                }}
                onClick={() => {

                  setSelectedMovies([
                    ...selectedMovies,
                    movie,
                  ])

                  setMovieInput("")
                  setMovieSuggestions([])

                }}
                className="
                  group
                  relative
                  h-[280px]
                  rounded-[24px]
                  overflow-hidden
                  cursor-pointer
                  border
                  border-yellow-300/10
                "
              >

                <img
                  src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                  className="
                    absolute
                    inset-0
                    w-full
                    h-full
                    object-cover
                    grayscale
                    brightness-[0.72]
                    transition-all
                    duration-700
                    group-hover:grayscale-0
                  "
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />

                <div className="absolute bottom-4 left-4 right-4">

                  <h2 className="text-sm uppercase font-black">
                    {movie.title || movie.name}
                  </h2>

                </div>

              </motion.div>

            ))}

          </div>

          {/* SELECTED */}
          {selectedMovies.length > 0 && (

            <div className="grid md:grid-cols-6 gap-4 mt-8">

              {selectedMovies.map((movie) => (

                <div
                  key={movie.id}
                  className="
                    relative
                    h-[220px]
                    rounded-[24px]
                    overflow-hidden
                    border
                    border-yellow-300/10
                  "
                >

                  <img
                    src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                    className="
                      absolute
                      inset-0
                      w-full
                      h-full
                      object-cover
                    "
                  />

                </div>

              ))}

            </div>

          )}

        </section>

        {/* 🎬 GENERATE */}
        <div className="flex justify-center mt-24">

          <motion.button
            whileHover={{
              scale: 1.03,
              x: 8,
            }}
            whileTap={{
              scale: 0.97,
            }}
            onClick={generateRecommendations}
            className="
              rounded-full
              bg-yellow-400
              text-black
              px-14
              py-6
              uppercase
              font-black
              tracking-[0.24em]
              shadow-[0_0_60px_rgba(250,204,21,0.35)]
            "
          >
            {loading
              ? "ANALYZING YOUR CINEMATIC SOUL..."
              : "LET’S WATCH THIS"}
          </motion.button>

        </div>

        {/* 🎥 RESULTS */}
        {recommendations.length > 0 && (

          <section
            ref={resultRef}
            className="mt-32"
          >

            <p className="text-yellow-400 uppercase tracking-[0.3em] text-xs">
              CINEMAMOOD CONCIERGE
            </p>

            <h1
              className="
                mt-6
                text-[3rem]
                md:text-[5rem]
                uppercase
                font-black
                leading-none
              "
            >
              THESE FILMS UNDERSTAND YOU TONIGHT.
            </h1>

            <div className="grid md:grid-cols-2 gap-8 mt-16">

              {recommendations.map((movie) => (

                <motion.div
                  key={movie.id}
                  whileHover={{
                    scale: 1.02,
                    y: -4,
                  }}
                  className="
                    group
                    relative
                    h-[420px]
                    rounded-[40px]
                    overflow-hidden
                    border
                    border-yellow-300/10
                    bg-black/40
                    backdrop-blur-xl
                  "
                >

                  <img
                    src={`https://image.tmdb.org/t/p/original${movie.backdrop_path || movie.poster_path}`}
                    className="
                      absolute
                      inset-0
                      w-full
                      h-full
                      object-cover
                      brightness-[0.72]
                      transition-transform
                      duration-700
                      group-hover:scale-105
                    "
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

                  <div className="absolute bottom-8 left-8 right-8">

                    <h2
                      className="
                        text-4xl
                        uppercase
                        font-black
                        leading-none
                        text-yellow-400
                      "
                    >
                      {movie.title || movie.name}
                    </h2>

                    <p className="mt-5 text-gray-300 leading-relaxed">
                      {movie.overview?.slice(0, 180)}...
                    </p>

                  </div>

                </motion.div>

              ))}

            </div>

          </section>

        )}

      </div>

    </div>
  )
}