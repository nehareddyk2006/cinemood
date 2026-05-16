import { useEffect, useState, useRef } from "react"
import { motion } from "framer-motion"
import { useNavigate } from "react-router-dom"

const API_KEY = import.meta.env.VITE_TMDB_KEY

// 🎧 SINGLE GLOBAL AUDIO INSTANCE
const transitionAudio = new Audio("/hello-brother.mp3")
let hasPlayedTransition = false

export default function App() {

  const navigate = useNavigate()

  const [movies, setMovies] = useState([])
  const [rotation, setRotation] = useState(0)

  // 🔒 PREVENT DOUBLE TRANSITION
  const [transitioning, setTransitioning] = useState(false)

  // 🔒 HARD AUDIO LOCK
  const audioLock = useRef(false)

  // 🎬 FETCH MOVIES
  useEffect(() => {
    fetch(
      `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`
    )
      .then((res) => res.json())
      .then((data) => setMovies(data.results || []))
  }, [])

  // 🌀 STABLE AUTO ROTATION
  useEffect(() => {
    const interval = setInterval(() => {
      setRotation((prev) => prev + 0.22)
    }, 30)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="bg-black text-white overflow-x-hidden min-h-screen">

      {/* 🌑 HERO */}
      <section
        className="
          relative
          bg-black
          overflow-hidden
          flex
          flex-col
          items-center
          pt-14
        "
      >

        {/* AMBIENT GLOWS */}
        <div className="absolute top-[-250px] left-[-100px] w-[900px] h-[900px] bg-yellow-400/5 blur-[220px] rounded-full" />

        <div className="absolute bottom-[-200px] right-[-100px] w-[900px] h-[900px] bg-yellow-500/5 blur-[240px] rounded-full" />

        {/* TITLE */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-20 text-center"
        >

          <h1
            className="
              text-[5rem]
              md:text-[8rem]
              uppercase
              font-black
              tracking-[0.14em]
              text-yellow-400
              leading-none
              drop-shadow-[0_0_40px_rgba(250,204,21,0.25)]
            "
            style={{
              fontFamily:
                "Impact, Haettenschweiler, 'Arial Narrow Bold', sans-serif",
            }}
          >
            CINEMAMOOD
          </h1>

          <p
            className="
              mt-4
              text-lg
              text-yellow-100/70
              tracking-wide
            "
            style={{
              fontFamily: "'Comic Sans MS', cursive",
            }}
          >
            your toxic trait has a watchlist 🎞
          </p>

        </motion.div>

        {/* 🌀 3D ORBIT */}
        <div
          className="
            relative
            w-full
            h-[760px]
            flex
            items-center
            justify-center
            -mt-8
          "
          style={{
            perspective: "2600px",
          }}
        >

          {/* ROTATING PARENT */}
          <div
            className="relative w-[900px] h-[900px]"
            style={{
              transformStyle: "preserve-3d",
              transform: `rotateY(${rotation}deg)`,
            }}
          >

            {movies.slice(0, 12).map((movie, i) => {
              const angle = (360 / 12) * i

              return (
                <div
                  key={movie.id}
                  className="
                    absolute
                    top-1/2
                    left-1/2
                    w-[220px]
                    h-[330px]
                    rounded-[30px]
                    overflow-hidden
                    border
                    border-yellow-300/20
                    bg-black/40
                    backdrop-blur-xl
                    shadow-[0_0_40px_rgba(255,210,80,0.16)]
                  "
                  style={{
                    transform: `
                      translate(-50%, -50%)
                      rotateY(${angle}deg)
                      translateZ(620px)
                    `,
                    transformStyle: "preserve-3d",
                  }}
                >

                  {/* FRONT */}
                  <div
                    className="
                      absolute
                      inset-0
                      rounded-[30px]
                      overflow-hidden
                    "
                    style={{
                      backfaceVisibility: "hidden",
                    }}
                  >

                    <img
                      src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                      className="
                        w-full
                        h-full
                        object-cover
                      "
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/20 to-transparent" />

                    <div className="absolute inset-0 bg-yellow-300/5 mix-blend-screen" />

                    <div className="absolute bottom-0 left-0 w-full p-5">

                      <h2 className="text-yellow-300 font-black uppercase text-sm tracking-wider">
                        {movie.title}
                      </h2>

                      <p className="text-xs text-gray-300 mt-2">
                        ⭐ {movie.vote_average}
                      </p>

                    </div>

                  </div>

                  {/* BACK */}
                  <div
                    className="
                      absolute
                      inset-0
                      rounded-[30px]
                      overflow-hidden
                      bg-black
                      flex
                      items-center
                      justify-center
                      text-center
                      p-6
                    "
                    style={{
                      transform: "rotateY(180deg)",
                      backfaceVisibility: "hidden",
                    }}
                  >

                    <div className="absolute w-[220px] h-[220px] bg-yellow-400/10 blur-[100px] rounded-full" />

                    <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/10 via-black to-black" />

                    <div className="absolute inset-0 border border-yellow-300/10 rounded-[30px]" />

                    <div className="relative z-10">

                      <h2
                        className="
                          text-yellow-300
                          text-3xl
                          font-black
                          uppercase
                          tracking-[0.22em]
                        "
                        style={{
                          fontFamily:
                            "Impact, Haettenschweiler, 'Arial Narrow Bold', sans-serif",
                        }}
                      >
                        CINEMAMOOD
                      </h2>

                      <p className="text-gray-400 text-sm mt-5 leading-relaxed">
                        mood driven cinematic recommendations
                      </p>

                    </div>

                  </div>

                </div>
              )
            })}

          </div>

        </div>

      </section>

      {/* 🎭 FEATURES */}
      <section className="px-8 md:px-20 pb-32 space-y-28 -mt-6">

        {/* 🎭 MOOD */}
        <motion.div
          initial={{
            opacity: 0,
            x: -300,
            skewX: -12,
            filter: "blur(12px)",
          }}
          whileInView={{
            opacity: 1,
            x: 0,
            skewX: 0,
            filter: "blur(0px)",
          }}
          transition={{
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-16 items-center"
        >

          <div>

            <p className="text-yellow-400 uppercase tracking-[0.3em] text-sm">
              emotional engine
            </p>

            <h2
              className="text-5xl md:text-7xl uppercase font-black mt-4"
              style={{
                fontFamily:
                  "Impact, Haettenschweiler, 'Arial Narrow Bold', sans-serif",
              }}
            >
              MOOD
            </h2>

            <p className="text-gray-400 mt-6 text-lg leading-relaxed max-w-lg">
              emotionally destroyed? healing? delusional?
              recommendations adapt to your emotional state.
            </p>

          </div>

          <motion.div
            whileHover={{
              scale: 1.02,
              rotate: -1,
            }}
            className="
              rounded-3xl
              overflow-hidden
              border
              border-white/10
              relative
            "
          >

            <div className="absolute inset-0 bg-yellow-400/5 mix-blend-screen pointer-events-none" />

            <img
              src="https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg"
              className="h-[460px] w-full object-cover"
            />

          </motion.div>

        </motion.div>

        {/* ⏳ TIME */}
        <motion.div
          initial={{
            opacity: 0,
            x: 300,
            skewX: 12,
            filter: "blur(12px)",
          }}
          whileInView={{
            opacity: 1,
            x: 0,
            skewX: 0,
            filter: "blur(0px)",
          }}
          transition={{
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-16 items-center"
        >

          <motion.div
            whileHover={{
              scale: 1.02,
              rotate: 1,
            }}
            className="
              order-2 md:order-1
              rounded-3xl
              overflow-hidden
              border
              border-white/10
              relative
            "
          >

            <div className="absolute inset-0 bg-yellow-400/5 mix-blend-screen pointer-events-none" />

            <img
              src="https://image.tmdb.org/t/p/original/fTrQsdMS2MUw00RnzH0r3JWHhts.jpg"
              className="h-[460px] w-full object-cover"
            />

          </motion.div>

          <div className="order-1 md:order-2">

            <p className="text-yellow-400 uppercase tracking-[0.3em] text-sm">
              watch duration
            </p>

            <h2
              className="text-5xl md:text-7xl uppercase font-black mt-4"
              style={{
                fontFamily:
                  "Impact, Haettenschweiler, 'Arial Narrow Bold', sans-serif",
              }}
            >
              TIME
            </h2>

            <p className="text-gray-400 mt-6 text-lg leading-relaxed max-w-lg">
              only got 90 minutes? all night existential spiral?
              recommendations adapt to your available time.
            </p>

          </div>

        </motion.div>

        {/* ⭐ RATINGS */}
        <motion.div
          initial={{
            opacity: 0,
            x: -300,
            skewX: -12,
            filter: "blur(12px)",
          }}
          whileInView={{
            opacity: 1,
            x: 0,
            skewX: 0,
            filter: "blur(0px)",
          }}
          transition={{
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-16 items-center"
        >

          <div>

            <p className="text-yellow-400 uppercase tracking-[0.3em] text-sm">
              critic vs chaos
            </p>

            <h2
              className="text-5xl md:text-7xl uppercase font-black mt-4"
              style={{
                fontFamily:
                  "Impact, Haettenschweiler, 'Arial Narrow Bold', sans-serif",
              }}
            >
              RATINGS
            </h2>

            <p className="text-gray-400 mt-6 text-lg leading-relaxed max-w-lg">
              cult classics, elite cinema, audience chaos.
              discover films through cinematic reputation and vibe.
            </p>

          </div>

          <motion.div
            whileHover={{
              scale: 1.02,
              rotate: -1,
            }}
            className="
              rounded-3xl
              overflow-hidden
              border
              border-white/10
              relative
            "
          >

            <div className="absolute inset-0 bg-yellow-400/5 mix-blend-screen pointer-events-none" />

            <img
              src="https://image.tmdb.org/t/p/original/8UlWHLMpgZm9bx6QYh0NFoq67TZ.jpg"
              className="h-[460px] w-full object-cover"
            />

          </motion.div>

        </motion.div>

        {/* 🏎 GET STARTED */}
        <motion.div
          initial={{
            opacity: 0,
            x: -400,
            skewX: -18,
            filter: "blur(18px)",
          }}
          whileInView={{
            opacity: 1,
            x: 0,
            skewX: 0,
            filter: "blur(0px)",
          }}
          transition={{
            duration: 0.9,
            ease: [0.22, 1, 0.36, 1],
          }}
          viewport={{ once: true }}
          className="flex justify-center pt-14"
        >

          <motion.button
            onPointerDown={() => {

              // 🚫 BLOCK DOUBLE TRIGGER
              if (hasPlayedTransition) return

hasPlayedTransition = true

              setTransitioning(true)

              // 🎧 RESET AUDIO
              transitionAudio.pause()

              transitionAudio.currentTime = 0

              transitionAudio.volume = 0

              transitionAudio.play()

              let volume = 0

              // 🎬 FADE IN
              const fadeIn = setInterval(() => {

                volume += 0.05

                if (volume >= 0.75) {

                  volume = 0.75

                  clearInterval(fadeIn)

                }

                transitionAudio.volume = volume

              }, 80)

              // 🎬 FADE OUT
              setTimeout(() => {

                const fadeOut = setInterval(() => {

                  volume -= 0.05

                  if (volume <= 0) {

                    volume = 0

                    clearInterval(fadeOut)

                    transitionAudio.pause()

                  }

                  transitionAudio.volume = volume

                }, 80)

              }, 700)

              // 🚀 NAVIGATION
              setTimeout(() => {
hasPlayedTransition = false
                navigate("/get-started")

              }, 1300)

            }}
            whileHover={{
              scale: 1.04,
              x: 18,
            }}
            whileTap={{
              scale: 0.96,
            }}
            className={`
              group
              relative
              overflow-hidden
              px-12
              py-5
              rounded-full
              bg-yellow-400
              text-black
              uppercase
              font-black
              tracking-[0.24em]
              text-sm
              shadow-[0_0_60px_rgba(250,204,21,0.35)]

              ${transitioning
                ? "pointer-events-none opacity-80"
                : ""
              }
            `}
            style={{
              fontFamily:
                "Impact, Haettenschweiler, 'Arial Narrow Bold', sans-serif",
            }}
          >

            {/* RACING STREAK */}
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

            {/* BACKGROUND PULSE */}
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

              GET STARTED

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

        </motion.div>

      </section>

    </div>
  )
}