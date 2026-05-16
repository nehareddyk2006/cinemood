import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { useNavigate } from "react-router-dom"

const API_KEY = import.meta.env.VITE_TMDB_KEY

// 🎧 WHOOSH AUDIO
const whooshAudio = new Audio("/whoosh.mp3")
whooshAudio.preload = "auto"

let audioUnlocked = false

export default function GetStarted() {

  const navigate = useNavigate()

  const [movies, setMovies] = useState([])

  // 🎬 FETCH WEEKLY TRENDING MOVIES + SERIES
  useEffect(() => {

    window.scrollTo(0, 0)

    // 🔓 AUDIO UNLOCK
    if (!audioUnlocked) {

      whooshAudio.volume = 0

      whooshAudio.play()
        .then(() => {

          whooshAudio.pause()

          whooshAudio.currentTime = 0

          audioUnlocked = true

        })
        .catch(() => {})

    }

    fetch(
      `https://api.themoviedb.org/3/trending/all/week?api_key=${API_KEY}`
    )
      .then((res) => res.json())
      .then((data) => {
        setMovies(data.results?.slice(0, 7) || [])
      })

  }, [])

  return (
    <motion.div
      initial={{
        opacity: 0,
        scaleX: 1.2,
        filter: "blur(20px)",
      }}
      animate={{
        opacity: 1,
        scaleX: 1,
        filter: "blur(0px)",
      }}
      transition={{
        duration: 1,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="
        relative
        min-h-screen
        overflow-hidden
        bg-black
        text-white
      "
    >

      {/* 🌌 BACKGROUND */}
      <div className="absolute inset-0 overflow-hidden">

        <div className="absolute top-[-300px] left-[-200px] w-[900px] h-[900px] rounded-full bg-yellow-400/10 blur-[220px]" />

        <div className="absolute bottom-[-400px] right-[-200px] w-[1000px] h-[1000px] rounded-full bg-yellow-500/10 blur-[260px]" />

      </div>

      {/* 🎞 NOISE */}
      <div className="absolute inset-0 opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

      {/* TOP BAR */}
      <div className="absolute top-0 left-0 z-50 w-full flex justify-between items-center px-8 md:px-16 py-8">

        <h1 className="text-yellow-400 uppercase tracking-[0.3em] text-sm">
          CINEMAMOOD
        </h1>

        <p className="text-yellow-300/70 uppercase tracking-[0.2em] text-xs">
          TOP WEEKLY
        </p>

      </div>

      {/* ✨ HERO */}
      <div className="relative z-20 flex flex-col items-center pt-28">

        <motion.h1
          initial={{
            opacity: 0,
            y: 40,
            filter: "blur(10px)",
          }}
          animate={{
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
          }}
          transition={{
            duration: 1,
          }}
          className="
            text-center
            text-[4rem]
            sm:text-[5rem]
            md:text-[7rem]
            lg:text-[8rem]
            leading-none
            uppercase
            font-black
            text-white
          "
          style={{
            fontFamily:
              "Impact, Haettenschweiler, 'Arial Narrow Bold', sans-serif",
          }}
        >
          ENTER THE
          <br />
          MOVIEVERSE
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            delay: 0.4,
            duration: 1,
          }}
          className="
            mt-6
            text-yellow-100/70
            text-lg
            md:text-2xl
          "
          style={{
            fontFamily: "'Comic Sans MS', cursive",
          }}
        >
          this week’s cinematic obsession.
        </motion.p>

      </div>

      {/* 🎬 WEEKLY MOVIES / SERIES */}
      <div
        className="
          relative
          z-30
          mt-24
          flex
          flex-col
          gap-14
          px-6
          md:px-16
        "
      >

        {movies.map((movie, i) => {

          const fromLeft = i % 2 === 0

          return (
            <motion.div
              key={movie.id}

              // 🏎 DASH REVEAL
              initial={{
                opacity: 0,
                x: fromLeft ? -700 : 700,
                skewX: fromLeft ? -18 : 18,
                scale: 0.92,
                filter: "blur(18px)",
              }}

              whileInView={{
                opacity: 1,
                x: 0,
                skewX: 0,
                scale: 1,
                filter: "blur(0px)",
              }}

              transition={{
                duration: 1,
                delay: i * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}

              viewport={{
                once: true,
                amount: 0.4,
              }}

              className={`
                flex
                ${fromLeft ? "justify-start" : "justify-end"}
              `}
            >

              {/* 🎬 CARD */}
              <motion.div

                // 🎧 WHOOSH SOUND
                onMouseEnter={() => {

                  whooshAudio.pause()

                  whooshAudio.currentTime = 0

                  whooshAudio.volume = 0.12

                  whooshAudio.play().catch(() => {})

                }}

                whileHover={{
                  scale: 1.03,
                  x: fromLeft ? 12 : -12,
                }}

                transition={{
                  duration: 0.35,
                }}

                className="
                  group
                  relative
                  w-full
                  max-w-[950px]
                  h-[300px]
                  rounded-[42px]
                  overflow-hidden
                  border
                  border-yellow-300/20
                  bg-black/40
                  backdrop-blur-2xl
                  shadow-[0_0_80px_rgba(250,204,21,0.10)]
                "
              >

                {/* IMAGE */}
                <img
                  src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
                  className="
                    absolute
                    inset-0
                    w-full
                    h-full
                    object-cover
                    brightness-[0.78]
                    contrast-125
                    saturate-[1.2]
                    transition-transform
                    duration-700
                    group-hover:scale-105
                  "
                />

                {/* OVERLAY */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/60 to-black/25" />

                {/* GOLDEN HUE */}
                <div className="absolute inset-0 bg-yellow-400/5 mix-blend-screen" />

                {/* CONTENT */}
                <div
                  className="
                    relative
                    z-10
                    h-full
                    flex
                    flex-col
                    justify-end
                    p-8
                  "
                >

                  <p className="text-yellow-400 uppercase tracking-[0.3em] text-xs">
                    WEEKLY TRENDING
                  </p>

                  <h2
                    className="
                      mt-3
                      text-3xl
                      md:text-5xl
                      uppercase
                      font-black
                      leading-none
                      text-white
                    "
                    style={{
                      fontFamily:
                        "Impact, Haettenschweiler, 'Arial Narrow Bold', sans-serif",
                    }}
                  >
                    {movie.title || movie.name}
                  </h2>

                  {/* DESCRIPTION */}
                  <div
                    className="
                      mt-5
                      max-w-[620px]
                      opacity-0
                      translate-y-4
                      group-hover:opacity-100
                      group-hover:translate-y-0
                      transition-all
                      duration-500
                    "
                  >

                    <p
                      className="
                        text-gray-300
                        text-sm
                        md:text-base
                        leading-relaxed
                      "
                    >
                      {movie.overview?.slice(0, 180)}...
                    </p>

                  </div>

                </div>

                {/* 🏎 DASH STREAK */}
                <div
                  className={`
                    absolute
                    top-0
                    ${fromLeft ? "left-[-30%]" : "right-[-30%]"}
                    h-full
                    w-[220px]
                    bg-yellow-200/20
                    blur-3xl
                    rotate-12
                  `}
                />

                {/* GOLD BORDER GLOW */}
                <div className="absolute inset-0 border border-yellow-300/10 rounded-[42px]" />

              </motion.div>

            </motion.div>
          )
        })}

      </div>

      {/* 🤖 AI CONCIERGE */}
      <motion.div
        initial={{
          opacity: 0,
          y: 80,
          filter: "blur(12px)",
        }}
        animate={{
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
        }}
        transition={{
          delay: 1,
          duration: 1,
        }}
        className="
          relative
          z-40
          mx-auto
          mt-24
          mb-24
          w-[92%]
          max-w-[1100px]
          rounded-[40px]
          border
          border-white/10
          bg-black/40
          backdrop-blur-2xl
          p-8
          md:p-14
        "
      >

        <p className="text-yellow-400 uppercase tracking-[0.3em] text-xs">
          CINEMA CONCIERGE
        </p>

        <div className="mt-8 grid md:grid-cols-2 gap-14 items-center">

          {/* LEFT */}
          <div>

            <h2
              className="
                text-3xl
                md:text-6xl
                uppercase
                font-black
                leading-tight
              "
              style={{
                fontFamily:
                  "Impact, Haettenschweiler, 'Arial Narrow Bold', sans-serif",
              }}
            >
              LET THE
              <br />
              CINEMA
              <br />
              READ YOU.
            </h2>

            <p className="mt-8 text-gray-400 text-lg leading-relaxed max-w-lg">

              An AI-driven cinematic oracle that understands
              your mood, aesthetic, emotional chaos and movie taste.

            </p>

          </div>

          {/* RIGHT */}
          <div className="flex flex-col items-start md:items-end">

            <div
              className="
                rounded-[28px]
                border
                border-white/10
                bg-white/[0.03]
                backdrop-blur-xl
                px-8
                py-6
                text-gray-400
                text-lg
                max-w-[500px]
              "
            >
              something emotionally devastating but visually beautiful...
            </div>

            {/* CTA */}
            <motion.button
              onClick={() => {
                navigate("/concierge")
              }}
              whileHover={{
                scale: 1.05,
                x: 10,
              }}
              whileTap={{
                scale: 0.96,
              }}
              className="
                group
                relative
                overflow-hidden
                mt-8
                rounded-full
                bg-yellow-400
                px-12
                py-5
                text-black
                uppercase
                font-black
                tracking-[0.24em]
                text-sm
                shadow-[0_0_70px_rgba(250,204,21,0.35)]
              "
              style={{
                fontFamily:
                  "Impact, Haettenschweiler, 'Arial Narrow Bold', sans-serif",
              }}
            >

              {/* STREAK */}
              <div
                className="
                  absolute
                  top-0
                  left-[-120%]
                  h-full
                  w-[140px]
                  bg-white/30
                  blur-2xl
                  rotate-12
                  group-hover:left-[120%]
                  transition-all
                  duration-700
                "
              />

              {/* PULSE */}
              <div
                className="
                  absolute
                  inset-0
                  opacity-0
                  group-hover:opacity-100
                  transition-opacity
                  duration-300
                  bg-gradient-to-r
                  from-yellow-300
                  via-yellow-200
                  to-yellow-400
                "
              />

              <div className="relative z-10 flex items-center gap-4">

                REVEAL THE CONCIERGE

                <span
                  className="
                    text-xl
                    transition-transform
                    duration-300
                    group-hover:translate-x-3
                  "
                >
                  →
                </span>

              </div>

            </motion.button>

          </div>

        </div>

      </motion.div>

    </motion.div>
  )
}