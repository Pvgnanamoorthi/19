import { ArrowUpRight } from 'lucide-react';
import FadeIn from '../components/FadeIn';

//const DECOR_BASE = '/images';
const DECOR_BASE = `${import.meta.env.BASE_URL}images`;
const CAKE_LOGO = `${DECOR_BASE}/cakeslicesort-logo.png`;
const JR_AGENT_LOGO = `${DECOR_BASE}/jr-agent-logo.png`;


export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32"
      style={{ backgroundColor: '#0C0C0C' }}
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="hero-heading font-black uppercase leading-none tracking-tight text-center mb-16 sm:mb-20 md:mb-28"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Experience
        </h2>
      </FadeIn>



      <FadeIn
              delay={0.15}
              x={80}
              y={0}
              duration={0.9}
              className="absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] pointer-events-none select-none"
            >
              <img src={`${DECOR_BASE}/group.png`} alt="" className="w-[120px] sm:w-[160px] md:w-[210px]" />
            </FadeIn>


            <FadeIn
                    delay={0.25}
                    x={-80}
                    y={0}
                    duration={0.9}
                    className="absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[5%] pointer-events-none select-none"
                  >
                    <img src={`${DECOR_BASE}/object.png`} alt="" className="w-[100px] sm:w-[140px] md:w-[180px]" />
                  </FadeIn>

      

      <div className="max-w-5xl mx-auto">
        {/* Experience entry */}

        {/* Experience 1 */}

        <FadeIn delay={0.1}>
          <div
            className="py-8 sm:py-10 md:py-12"
            style={{
              borderTop: '1px solid rgba(215, 226, 234, 0.15)',
              borderBottom: '1px solid rgba(215, 226, 234, 0.15)',
            }}
          >
            <p
              className="font-light uppercase tracking-widest text-xs sm:text-sm"
              style={{ color: '#D7E2EA', opacity: 0.6 }}
            >
              UNITY DEVELOPER / GAME DESIGNER
            </p>
            <h3
              className="font-medium uppercase mt-2 sm:mt-3"
              style={{ color: '#D7E2EA', fontSize: 'clamp(1.4rem, 3.2vw, 2.6rem)' }}
            >
              CDC IT SOLUTIONS Pvt Ltd
            </h3>
            <p
              className="font-light leading-relaxed max-w-2xl mt-3 sm:mt-4"
              style={{ color: '#D7E2EA', opacity: 0.6, fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}
            >
              Designing and developing interactive game experiences from concept to completion. 
              My work spans gameplay development, game design, systems development, 
              and creating engaging player experiences across story-driven and puzzle games.
            </p>
            <div className="mt-6 sm:mt-8 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
              <div
                className="rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-4"
                style={{
                  border: '1px solid rgba(215, 226, 234, 0.15)',
                  backgroundColor: 'rgba(215, 226, 234, 0.03)',
                }}
              >
                <div>
                  <div className="flex items-center gap-3 sm:gap-4">
                    <img
                      src={CAKE_LOGO}
                      alt="CakeSliceSort game logo"
                      className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl object-cover flex-shrink-0"
                      style={{ border: '1px solid rgba(215, 226, 234, 0.2)' }}
                    />
                    <div className="min-w-0">
                      <p
                        className="uppercase tracking-widest text-[0.65rem] sm:text-xs"
                        style={{ color: '#D7E2EA', opacity: 0.55 }}
                      >
                        Lead Game Designer &amp; Developer
                      </p>
                      <h4
                        className="font-medium uppercase mt-1.5 text-base sm:text-lg"
                        style={{ color: '#D7E2EA' }}
                      >
                        CakeSliceSort / Mia &amp; Max : CakeSort
                      </h4>
                    </div>
                  </div>
                  <p
                    className="font-light leading-relaxed mt-3 text-xs sm:text-sm"
                    style={{ color: '#D7E2EA', opacity: 0.65 }}
                  >
                    Worked as Lead Game Designer and Developer on CakeSliceSort for Android and Mia &amp; Max : CakeSort for App Store.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2.5 pt-1">
                  <a
                    href="https://play.google.com/store/apps/details?id=com.SashaGames.CakeSliceSort&pcampaignid=web_share"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#D7E2EA]/40 px-4 py-1.5 text-[0.7rem] sm:text-xs uppercase tracking-widest text-[#D7E2EA] hover:bg-[#D7E2EA]/10 hover:border-[#D7E2EA] transition-colors duration-200"
                  >
                    Android &middot; CakeSliceSort
                    <ArrowUpRight size={13} />
                  </a>
                  <a
                    href="https://apps.apple.com/in/app/mia-max-cake-sort/id6803856545"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#D7E2EA]/40 px-4 py-1.5 text-[0.7rem] sm:text-xs uppercase tracking-widest text-[#D7E2EA] hover:bg-[#D7E2EA]/10 hover:border-[#D7E2EA] transition-colors duration-200"
                  >
                    App Store &middot; Mia &amp; Max : CakeSort
                    <ArrowUpRight size={13} />
                  </a>
                </div>
              </div>

              <div
                className="rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-4"
                style={{
                  border: '1px solid rgba(215, 226, 234, 0.15)',
                  backgroundColor: 'rgba(215, 226, 234, 0.03)',
                }}
              >
                <div>
                  <div className="flex items-center gap-3 sm:gap-4">
                    <img
                      src={JR_AGENT_LOGO}
                      alt="Jr Agent Family Mission game logo"
                      className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl object-cover flex-shrink-0"
                      style={{ border: '1px solid rgba(215, 226, 234, 0.2)' }}
                    />
                    <div className="min-w-0">
                      <p
                        className="uppercase tracking-widest text-[0.65rem] sm:text-xs"
                        style={{ color: '#D7E2EA', opacity: 0.55 }}
                      >
                        Game Developer
                      </p>
                      <h4
                        className="font-medium uppercase mt-1.5 text-base sm:text-lg"
                        style={{ color: '#D7E2EA' }}
                      >
                        Jr Agent Family Mission Game
                      </h4>
                    </div>
                  </div>
                  <p
                    className="font-light leading-relaxed mt-3 text-xs sm:text-sm"
                    style={{ color: '#D7E2EA', opacity: 0.65 }}
                  >
                    A story-driven game featuring Grandpa&apos;s funny game and puzzles left for his grandchildren during summer holiday. Worked as the Game Developer for the entire game.
                  </p>
                </div>
                <div className="pt-1">
                  <span
                    className="inline-flex items-center rounded-full border border-[#D7E2EA]/25 px-4 py-1.5 text-[0.65rem] sm:text-xs uppercase tracking-widest"
                    style={{ color: '#D7E2EA', opacity: 0.7 }}
                  >
                    In Closed Testing &middot; Live Soon on iOS &amp; Android
                  </span>
                </div>
              </div>
            </div>
            <p
              className="uppercase tracking-widest mt-5 sm:mt-6 text-[0.65rem] sm:text-xs leading-relaxed"
              style={{ color: '#D7E2EA', opacity: 0.45 }}
            >
              UNITY &middot; C# · GAME DEVELOPMENT · GAME DESIGN · GAME SYSTEMS · UI/UX · MOBILE GAMES · INTERACTIVE EXPERIENCES
            </p>
          </div>
        </FadeIn>

        {/* Experience 2 */}

        <FadeIn delay={0.1}>
          <div
            className="py-8 sm:py-10 md:py-12"
            style={{
              borderTop: '1px solid rgba(215, 226, 234, 0.15)',
              borderBottom: '1px solid rgba(215, 226, 234, 0.15)',
            }}
          >
            <p
              className="font-light uppercase tracking-widest text-xs sm:text-sm"
              style={{ color: '#D7E2EA', opacity: 0.6 }}
            >
              UNITY GAME DEVELOPER
            </p>
            <h3
              className="font-medium uppercase mt-2 sm:mt-3"
              style={{ color: '#D7E2EA', fontSize: 'clamp(1.4rem, 3.2vw, 2.6rem)' }}
            >
              sarvotam solutions
            </h3>
            <p
              className="font-light leading-relaxed max-w-2xl mt-3 sm:mt-4"
              style={{ color: '#D7E2EA', opacity: 0.6, fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}
            >
              Worked at Sarvotam Solutions as a Unity Game Developer, contributing to the development of mobile games across different genres. 
              My role involved Unity development, gameplay implementation, game design, level design, audio integration, and visual presentation.
              
            </p>
            <p
              className="uppercase tracking-widest mt-5 sm:mt-6 text-[0.65rem] sm:text-xs leading-relaxed"
              style={{ color: '#D7E2EA', opacity: 0.45 }}
            >
              UNITY · C# · GAME DEVELOPMENT · GAME DESIGN · LEVEL DESIGN · AUDIO · LIGHTING · MOBILE GAMING

            </p>
          </div>
        </FadeIn>

        {/* Experience 3 */}

        <FadeIn delay={0.1}>
          <div
            className="py-8 sm:py-10 md:py-12"
            style={{
              borderTop: '1px solid rgba(215, 226, 234, 0.15)',
              borderBottom: '1px solid rgba(215, 226, 234, 0.15)',
            }}
          >
            <p
              className="font-light uppercase tracking-widest text-xs sm:text-sm"
              style={{ color: '#D7E2EA', opacity: 0.6 }}
            >
              ASSOCIATE GAME DEVELOPER
            </p>
            <h3
              className="font-medium uppercase mt-2 sm:mt-3"
              style={{ color: '#D7E2EA', fontSize: 'clamp(1.4rem, 3.2vw, 2.6rem)' }}
            >
              Emergio Games Pvt Ltd
            </h3>
            <p
              className="font-light leading-relaxed max-w-2xl mt-3 sm:mt-4"
              style={{ color: '#D7E2EA', opacity: 0.6, fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}
            >
              Worked at Emergio Game Pvt Ltd as an Associate Game Developer, gaining hands-on experience in Unity game development 
              through building and experimenting with multiple gameplay prototypes. I worked across different game concepts and mechanics, 
              focusing on understanding gameplay systems, prototyping, and implementing core features.
              <p>
                During this experience, I created projects including Site Sprint, XO Clash, Rapid Fire, Forest Drive, and a multiplayer game using Unity Netcode, 
                strengthening my foundation in gameplay programming, game mechanics, and multiplayer development.
              </p>
              
            </p>
            <p
              className="uppercase tracking-widest mt-5 sm:mt-6 text-[0.65rem] sm:text-xs leading-relaxed"
              style={{ color: '#D7E2EA', opacity: 0.45 }}
            >
              UNITY · C# · GAME DEVELOPMENT · PROTOTYPING · GAMEPLAY SYSTEMS · UNITY NETCODE · MULTIPLAYER DEVELOPMENT

            </p>
          </div>
        </FadeIn>




        {/* Education — intentionally secondary */}
        <FadeIn delay={0.2}>
          <div
            className="py-6 sm:py-8 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 sm:gap-6"
            style={{ borderBottom: '1px solid rgba(215, 226, 234, 0.15)' }}
          >
            <div>
              <p
                className="uppercase tracking-widest text-[0.65rem] sm:text-xs"
                style={{ color: '#D7E2EA', opacity: 0.4 }}
              >
                Education
              </p>
              <p
                className="font-medium uppercase mt-1 text-sm sm:text-base"
                style={{ color: '#D7E2EA', opacity: 0.85 }}
              >
                St. Joseph's Institute of Technology
              </p>
            </div>
            <p className="font-light text-xs sm:text-sm" style={{ color: '#D7E2EA', opacity: 0.5 }}>
              Bachelor of Technology &mdash; Artificial Intelligence & Data Science
              &middot; Chennai
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
