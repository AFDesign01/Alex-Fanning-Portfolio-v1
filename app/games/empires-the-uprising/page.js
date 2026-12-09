import { SiteHeader, SiteFooter } from '../../components';

export const metadata = {
  title: 'Empires The Uprising — Alex Fanning',
  description: 'Game design work in progress by Alex Fanning: character sheets, 3D models and environment concepts for Empires The Uprising.',
  robots: { index: false },
};

// WORK IN PROGRESS. Real artwork is shown with <Art>. Dashed <Slot> boxes and
// [bracketed] text are still placeholders for assets and copy to come.

const ART = '/games/empires';

function Art({ src, alt, caption, w, h }) {
  return (
    <figure className="art">
      <a href={src} target="_blank" rel="noopener noreferrer" aria-label={`${alt} (open full size)`}>
        <img src={src} alt={alt} width={w} height={h} loading="lazy" />
      </a>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

function Slot({ kind = 'IMAGE', title, spec, note, ratio = '16/9', src }) {
  if (src) {
    return (
      <figure className="slot">
        <div className="slotDone" style={{ aspectRatio: ratio }}><img src={src} alt={title} /></div>
        {note && <figcaption>{note}</figcaption>}
      </figure>
    );
  }
  return (
    <figure className="slot">
      <div className={`slotBox ${kind === 'VIDEO' ? 'isVideo' : ''}`} style={{ aspectRatio: ratio }}>
        <span className="slotKind">{kind}</span>
        {kind === 'VIDEO' && <span className="slotPlay" aria-hidden="true">▶</span>}
        <strong>{title}</strong>
        <span className="slotSpec">{spec}</span>
      </div>
      {note && <figcaption>{note}</figcaption>}
    </figure>
  );
}

const facts = [
  ['GENRE', '[e.g. Action RPG]'],
  ['PLATFORM', '[e.g. PC]'],
  ['3D', 'Blender'],
  ['MY ROLE', '[e.g. Game & character designer]'],
  ['TEAM', '[Solo / team size]'],
  ['STATUS', 'In development'],
];

function Head({ n, title }) {
  return (
    <div className="gameSectionHead">
      <span className="stepNum">{n}</span>
      <h2>{title}</h2>
    </div>
  );
}

const checklist = {
  'got it': [
    'Game logo, black and white',
    'Arthur helmet sheet',
    'Arthur 3D model with textures',
    'Julia hood and helmet sheet',
    'Megatower environment turnaround',
  ],
  'still to gather': [
    'Key art / title screen (1920 × 1080)',
    'Trailer or showreel (60–90 sec, MP4, 1080p)',
    'Gameplay clip (15–30 sec, MP4)',
    'Gameplay loop diagram',
    'Level layout sketch + finished level screenshot',
    'HUD screenshot + menu screens or icon set',
    'Early sketches or playtest notes',
  ],
  'text to write': [
    'Genre, platform, role, team',
    'Elevator pitch (2–3 sentences)',
    'Who Arthur and Julia are',
    'What the Megatower is in the world',
    'Core loop in 3–5 steps',
    'What you learned / what is next',
  ],
};

export default function EmpiresPage() {
  return (
    <main className="site gamePage" style={{ '--c': '#2b2620', '--on': '#f3efe7' }}>
      <SiteHeader back={{ href: '/#games', label: '← BACK TO GAMES' }} />

      <section className="caseBand">
        <div className="shell">
          <div className="caseTags">
            <span className="pill">GAME DESIGN</span>
            <span className="pill ghost">IN DEVELOPMENT</span>
          </div>
          <h1 className="gameLogo"><img src={`${ART}/logo-white.webp`} alt="Empires The Uprising" width="1400" height="474" /></h1>
          <p className="caseIntro">[Short intro: one or two sentences that sum up the game and your role in it.]</p>
          <dl className="caseFacts">
            {facts.map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <section className="shell gameHero">
        <Art
          src={`${ART}/arthur-model-textures.webp`} w={2400} h={973}
          alt="Arthur, a 3D game model in bone and steel armour with a green crystal crest, shown front, side, back and three-quarter with his war hammer"
          caption="Arthur: game model with textures, progress 1. 3.0 m to the top of the helmet, hammer 2.15 m. Rendered in Blender."
        />
      </section>

      <section className="shell gameSection">
        <Head n="01" title="THE CONCEPT" />
        <p className="placeholderText">[One or two short paragraphs: the elevator pitch. What is Empires The Uprising, who is it for, and what makes it different? Finish with the one-line hook.]</p>
        <div className="slotGrid">
          <Slot title="Key art / title screen" spec="1920 × 1080 PNG or JPG" note="The single best image of the game." />
          <Slot kind="VIDEO" title="Trailer / showreel" spec="60–90 sec · MP4 · 1080p" note="A short trailer or turntable reel is the first thing a studio will watch." />
        </div>
      </section>

      <section className="shell gameSection">
        <Head n="02" title="CHARACTERS" />
        <p className="placeholderText">[Who are Arthur and Julia? Their role in the story, and the idea behind each design: shapes, materials, what the silhouette should say.]</p>
        <div className="artStack">
          <Art
            src={`${ART}/arthur-helmet-sheet.webp`} w={2400} h={783}
            alt="Arthur's helmet and fur mantle in front, three-quarter, side and back views, with a glowing green crystal crest and horns"
            caption="Arthur: helmet and mantle, front, three-quarter, side and back."
          />
          <Art
            src={`${ART}/julia-hood-sheet.webp`} w={1800} h={999}
            alt="Julia's hooded scale-mail helmet in front, three-quarter and side views"
            caption="Julia: the captain's visor in the hood, front, three-quarter and side."
          />
        </div>
      </section>

      <section className="shell gameSection">
        <Head n="03" title="ENVIRONMENT" />
        <p className="placeholderText">[What is the Megatower, and where does it sit in the world? Explain the story the ruin tells: why it is sheared, stripped and overgrown.]</p>
        <Art
          src={`${ART}/megatower-turnaround.webp`} w={2400} h={794}
          alt="The Megatower, a ruined 176 metre tower overgrown with trees, shown front, left, back and right with height markers"
          caption="Megatower turnaround: 176 m, front, left side, back and right side."
        />
      </section>

      <section className="shell gameSection">
        <Head n="04" title="GAMEPLAY & LEVELS" />
        <p className="placeholderText">[What the player does minute to minute, and one level or area walked through: the goal, the route and one design decision.]</p>
        <div className="slotGrid">
          <Slot title="Gameplay loop diagram" spec="1600 × 900" />
          <Slot kind="VIDEO" title="Gameplay clip" spec="15–30 sec · MP4 · 1080p" />
          <Slot title="Level layout / blockout" spec="1600 × 900" />
        </div>
      </section>

      <section className="shell gameSection">
        <Head n="05" title="UI, HUD & BRANDING" />
        <p className="placeholderText">[This is where your graphic design background shines. Explain the logo, and show the HUD, menus and icons: readability, hierarchy, colour.]</p>
        <div className="slotGrid">
          <Slot src={`${ART}/logo-black.webp`} title="Empires The Uprising logo" note="Game logo, black on light." />
          <Slot title="In-game HUD screenshot" spec="1920 × 1080" />
          <Slot title="Menu screens / icon set" spec="1920 × 1080" />
        </div>
      </section>

      <section className="shell gameSection">
        <Head n="06" title="TOOLS & WHAT'S NEXT" />
        <p className="placeholderText">[Software used (Blender so far), what you have learned, and what comes next for the project.]</p>
      </section>

      <section className="gatherList">
        <div className="shell">
          <p className="kicker">FOR ALEX · REMOVE BEFORE LAUNCH</p>
          <h2>WHAT TO <span>GATHER</span></h2>
          <div className="gatherCols">
            {Object.entries(checklist).map(([k, items]) => (
              <div key={k}>
                <h3>{k.toUpperCase()}</h3>
                <ul>{items.map((i) => <li key={i}>{i}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
