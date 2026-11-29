/*
  Projects shown on /projects/.  Edit this file to add, remove or reorder projects;
  the page builds the grid and the detail view from it.

  Fields
    slug        URL id: /projects/#slug
    title, tagline (one line on the card), year, status ('live' | 'progress' | 'done')
    tags        filter groups: 'robotics' | 'ai' | 'web' | 'tools' | 'games'
    wide        true = takes half a row in the "All" view
    cover       card image (in media/)
    video       optional demo clip (muted, loops); plays on hover and in the detail view
    poster      optional still for the video in the detail view (defaults to cover)
    gallery     optional extra images: [{ src, alt }]
    caption     small text under the demo
    summary     1–3 paragraphs (array)
    highlights  bullets
    flow        "how it works" as a chain of steps
    stack       { group: [items] }
    learned     a short paragraph
    links       [{ label, href }]; private: true shows "Code available on request"
    note        optional footnote
*/
window.PROJECTS = [
  {
    slug: 'chessiq',
    title: 'ChessIQ',
    tagline: 'Find the chess mistakes you keep making.',
    year: 2026,
    status: 'live',
    kind: 'Full-stack web app',
    tags: ['web', 'ai'],
    wide: true,
    cover: 'media/chessiq-hero.jpg',
    video: 'media/chessiq.mp4',
    poster: 'media/chessiq.jpg',
    caption: 'A real report on the live site: overview, weaknesses and the study plan.',
    summary: [
      'Enter a Chess.com username. ChessIQ imports your recent games, has Stockfish grade every move, and shows the patterns behind your losses: weak openings, the phase you fall apart in, the tactics you miss, and how all of it trends over time.',
      'No login, just a username. The study plan at the end is built from positions where you went wrong.'
    ],
    highlights: [
      'Grades every move by how much winning chance it gave away (the way Lichess does it), not by raw centipawns, and scores your accuracy.',
      'Tags each mistake with what the opponent’s best reply exploits: a hung piece, an allowed fork, a back-rank mate, a missed mate, time trouble.',
      'Breaks results down by game phase, opening and color, month, opponent rating gap, hour of day and time control.',
      'Ranks your weaknesses and serves puzzles from your own games on a click-to-move board.',
      'Game review with an evaluation graph, move-by-move grades and the engine’s best move.'
    ],
    flow: ['Next.js static site', 'FastAPI on Render', 'Chess.com API', 'Stockfish worker pool', 'Postgres on Neon'],
    stack: {
      Frontend: ['Next.js 16', 'React 19', 'Tailwind 4', 'TanStack Query', 'Recharts', 'react-three-fiber'],
      Backend: ['Python 3.12', 'FastAPI', 'SQLModel', 'Alembic', 'python-chess', 'pandas', 'Stockfish'],
      Hosting: ['Docker', 'Render', 'Neon Postgres', 'GitHub Pages']
    },
    learned: 'I built ChessIQ to learn agentic development with Claude Code: writing specs, reviewing AI-written code, and shipping it to production with a real database, migrations, rate limits and a job queue.',
    links: [
      { label: 'Open ChessIQ', href: '/chessapp/' },
      { label: 'Demo report', href: '/chessapp/player/?u=gothamchess' },
      { label: 'GitHub', href: 'https://github.com/maxsr0/chessapp' }
    ]
  },
  {
    slug: 'vex-analyzer',
    title: 'VEX Match Analyzer',
    tagline: 'Chess-engine-style analysis for robotics matches.',
    year: 2026,
    status: 'progress',
    kind: 'ML + computer vision',
    tags: ['ai', 'robotics'],
    wide: true,
    cover: 'media/vex.jpg',
    video: 'media/vex.mp4',
    caption: 'The match viewer on a real Signature-event match at 2× speed: tracked robots, the top-down map, and red’s win chance moving as the match plays out.',
    summary: [
      'Feed it VEX Robotics match footage and it tracks every robot, works out the score second by second, and draws each alliance’s win probability over the match. Then it marks each robot’s moves the way a chess engine annotates a game: brilliant, good, dubious, blunder.',
      'It has been run on 249 matches from three events so far. The match viewer above is how I check that what it sees is right before trusting anything downstream.'
    ],
    highlights: [
      'Pre-match predictor trained on 114,834 matches and tested on 14,985 later ones: 67.6% accurate (log loss 0.604 against 0.693 for a coin flip).',
      'In-match win probability: 77–82% accurate across three events, scored on matches it never trained on.',
      'YOLO11 robot detector trained on frames I labeled by hand (mAP50 0.93), plus tracking that knows a robot can’t teleport: about 3,000 impossible jumps removed across 249 matches.',
      'Field calibration from the broadcast camera to a top-down map, so robot positions are in real field inches.',
      'Move ratings backed by a library of 5,132 real robot moves, so “a better move existed” only suggests things robots actually do.'
    ],
    flow: ['Match video', 'Split into matches', 'Detect + track robots', 'Top-down field map', 'Score + win probability', 'Rate every move'],
    stack: {
      ML: ['PyTorch', 'Ultralytics YOLO11', 'LightGBM', 'scikit-learn'],
      Vision: ['OpenCV', 'Homography calibration', 'Multi-object tracking'],
      Data: ['RobotEvents API', 'ffmpeg', 'yt-dlp', 'pandas'],
      App: ['FastAPI', 'JavaScript viewer']
    },
    learned: 'Measure before scaling up. The detector’s accuracy leveled off at a few hundred hand-labeled frames, so I stopped there and moved on, instead of labeling thousands on a guess.',
    links: [{ private: true }]
  },
  {
    slug: 'localcast',
    title: 'LocalCast',
    tagline: 'Cast to a Fire TV from any browser. No cloud, no accounts.',
    year: 2026,
    status: 'done',
    kind: 'Fire TV app',
    tags: ['tools'],
    cover: 'media/localcast.jpg',
    video: 'media/localcast.mp4',
    caption: 'Captured on a real Fire TV Stick 4K Max. Video: Big Buck Bunny (© Blender Foundation, CC BY 3.0).',
    summary: [
      'Install one app on the TV, then share your screen or play videos from any browser on the same Wi-Fi. Nothing to install on the sender, and nothing leaves your network.',
      'The TV app is both the web server and the WebRTC peer: your browser loads the sender page from the TV itself.'
    ],
    highlights: [
      'Screen share (a whole screen, one window or a tab) over WebRTC, with H.264 decoded in hardware on the TV.',
      'Play a video URL or HLS stream, or upload a file from a laptop or phone.',
      'Play, pause, seek and volume from any paired device. The TV remote works too.',
      'Pairing with a 6-digit code, with remembered devices you can forget from the TV.',
      'LAN only: host candidates, no STUN or TURN. The TV makes its own HTTPS certificate so browsers allow screen capture.'
    ],
    flow: ['Browser opens the TV’s page', 'Pair over WebSocket', 'WebRTC offer / answer', 'Video straight over the LAN'],
    stack: {
      TV: ['Kotlin', 'Android / Fire OS', 'Ktor server', 'WebRTC', 'Media3 ExoPlayer', 'Coroutines'],
      Sender: ['HTML', 'JavaScript', 'getDisplayMedia', 'WebSockets'],
      Network: ['Self-signed HTTPS', 'mDNS', 'QR pairing (ZXing)']
    },
    learned: 'Browser security rules shape everything. Screen capture needs a secure origin, so a LAN-only app ends up running its own HTTPS server and certificate on a TV stick.',
    links: [{ private: true }]
  },
  {
    slug: 'path-planner',
    title: 'PRISM Path Planner',
    tagline: 'Draw a path on the field, get a trajectory the robot can follow.',
    year: 2026,
    status: 'done',
    kind: 'Desktop app',
    tags: ['robotics', 'tools'],
    cover: 'media/pathplanner.jpg',
    gallery: [{ src: 'media/pathplanner-light.jpg', alt: 'Path Planner in the light theme' }],
    caption: 'The planner on the 2027 Override field, colored by planned speed.',
    summary: [
      'A desktop path planner for VEX robotics, built for my team, PRISM. Draw a path on the real game field and it becomes a time-stamped, velocity-profiled trajectory (position, heading, speed and turn rate at every point), ready for a Ramsete-style follower on the robot.',
      'The animated hero on my homepage runs a small version of it.'
    ],
    highlights: [
      'The real field, full screen: VURC or V5RC Override, a grid, or your own image.',
      'Click to add waypoints, drag to move, drag a handle to set the heading. Full undo and redo.',
      'Reverse driving and speed caps per segment. The robot stops wherever it changes direction.',
      'The path is colored by speed, with a speed-vs-time graph underneath and real-time playback.',
      'Exports a .bin for the SD card or a .hpp to compile into the robot program.'
    ],
    flow: ['Waypoints', 'Hermite spline', 'Curvature speed limits', 'Accel / decel passes', 'Export to firmware'],
    stack: {
      App: ['Python', 'PySide6 (Qt)', 'NumPy'],
      Testing: ['pytest', 'pytest-qt'],
      Robot: ['C++ firmware', 'Ramsete follower']
    },
    learned: 'Keep the math away from the UI. The spline and profiler are pure functions with tests, so the Qt layer could change a lot without breaking the trajectories the robot depends on.',
    links: [
      { label: 'GitHub', href: 'https://github.com/maxsr0/path-planner' },
      { label: 'Mini version on my homepage', href: '/#top' }
    ]
  },
  {
    slug: 'prism-robotics',
    title: 'Prism Robotics',
    tagline: 'A VEX U team I co-founded. I lead software, the website and fundraising.',
    year: 2026,
    status: 'progress',
    kind: 'Team + website',
    tags: ['robotics', 'web'],
    cover: 'media/prism.jpg',
    video: 'media/prism.mp4',
    caption: 'prismrobotics.org, the team website I designed and built.',
    summary: [
      'I co-founded Prism Robotics, a VEX U team of three students from UC and UK, in June 2026 so I could keep competing in college. I lead the software, the website and the fundraising.',
      'We’re mid-season, so the robot, its code and our electronics stay private for now. The public side of the team is the website.'
    ],
    highlights: [
      'Designed and built prismrobotics.org: the team, our outreach, and sponsorship.',
      'Set up sponsorship tiers from $100 to $10,000+ and run the fundraising that pays for parts and travel.',
      'Prism Robotics is a registered 501(c)(3) non-profit.',
      'Lead the team’s software. The PRISM Path Planner on this page is one piece of it.',
      'Outreach: mentoring middle school teams and volunteering as referees and judges at local events.'
    ],
    flow: ['Website', 'Sponsors', 'Parts + travel', 'Competition'],
    stack: {
      Website: ['React', 'Vite'],
      Robot: ['C++', 'PROS']
    },
    learned: 'Running a team is a software project too: planning, documentation and getting other people able to work on the code matter as much as the code.',
    links: [{ label: 'prismrobotics.org', href: 'https://prismrobotics.org' }]
  },
  {
    slug: 'sudoku-trainer',
    title: 'Sudoku Trainer',
    tagline: 'Hints that name the pattern instead of filling in the number.',
    year: 2026,
    status: 'progress',
    kind: 'Web app',
    tags: ['web', 'games'],
    cover: 'media/sudoku.jpg',
    video: 'media/sudoku.mp4',
    caption: 'Pressing Hint: technique, then where, then which cells, then the move.',
    summary: [
      'A web app for getting better at Sudoku. When you’re stuck, it tells you which pattern unlocks the next move, then where it is if you ask, instead of just filling in a number.',
      'The solving engine is written by hand. It knows 11 techniques and also grades and generates puzzles.'
    ],
    highlights: [
      'Hints in steps: technique, then where, then the cells, then the move, which you can apply.',
      '11 techniques, from singles up to X-Wing, Y-Wing and Swordfish.',
      'Generates Easy to Expert puzzles, or paste your own (checked for a unique solution).',
      'Check, Fill notes, undo and redo, and a full keyboard layout.'
    ],
    flow: ['Board + candidates', 'Try each technique', 'Explain the step', 'Apply the move'],
    stack: {
      App: ['React 19', 'TypeScript', 'Vite'],
      Testing: ['Vitest']
    },
    learned: 'Writing a solver that explains itself is harder than writing one that just solves. Every technique has to report why, not only what.',
    links: [{ private: true }]
  },
  {
    slug: 'desk-panel',
    title: 'Desk Panel',
    tagline: 'An old iPad that approves Claude Code and runs my PC.',
    year: 2026,
    status: 'done',
    kind: 'iPad web app',
    tags: ['tools'],
    cover: 'media/deskpanel-home.jpg',
    video: 'media/deskpanel.mp4',
    poster: 'media/deskpanel.jpg',
    caption: 'The real panel at iPad size: Home, Mission Control, a force-push approval taking over the screen, the Deck of modes, and live PC stats. Session names are demo data.',
    summary: [
      'An iPad (5th gen, Safari) web app that sits next to my monitor and controls the PC: Claude Code approvals, app launching, modes, media and per-app volume, a Pomodoro timer, OBS clips, and an ambient screen while the PC sleeps.',
      'A small Python server on the PC serves the dashboard and talks to Claude Code through hooks.'
    ],
    highlights: [
      'Claude Code permission prompts take over the iPad with Allow and Deny. Risky commands go red and need a hold to allow.',
      'Six modes (Game, Study, Robotics…) and a grid of shortcuts, including Goodnight, which closes apps, locks the PC and dims the iPad.',
      'Master and per-app volume, media keys, Discord mute and OBS replay clips.',
      'Live CPU, GPU and RAM graphs with temperatures.',
      'An ambient clock while the PC sleeps that wakes back up on its own.'
    ],
    flow: ['Claude Code hook', 'Python server on the PC', 'Wi-Fi', 'iPad Home Screen app'],
    stack: {
      Server: ['Python', 'pycaw', 'OBS WebSocket', 'Windows APIs'],
      Panel: ['HTML', 'CSS', 'JavaScript', 'Safari Home Screen app'],
      Integrations: ['Claude Code hooks', 'Discord', 'OBS']
    },
    learned: 'Designing for one specific device is freeing. Building for an iPad on iPadOS 16 meant big touch targets, no frameworks, and testing on the real thing.',
    links: [{ private: true }]
  },
  {
    slug: 'pool-trainer',
    title: 'Pool Shot Trainer',
    tagline: 'A phone on a tripod watches my table and an old laptop shows the best shot while I play.',
    year: 2026,
    status: 'done',
    kind: 'Computer vision + web app',
    tags: ['ai', 'games', 'web'],
    cover: 'media/pool.jpg',
    video: 'media/pool.mp4',
    caption: 'A replay of a real game on my table: what the tripod phone captured and the balls it found (left), and the laptop screen picking the next shot (right), from 14 balls down to 2.',
    summary: [
      'I set my phone on a tripod beside the table, open the web page and start streaming. When the balls stop moving, it captures a frame, finds every ball, works out which number each one is, and places them on a digital table. An old laptop on the same Wi-Fi follows along and shows the best shot while I play: where to aim, which pocket, and how likely I am to make it.',
      'No overhead mount: the camera looks across the table from the side, so the hard part is turning a low, angled view into accurate positions in inches.'
    ],
    highlights: [
      'Live camera from the phone’s browser, with motion-gated auto-capture: it waits until the balls stop, so a player or cue in the frame doesn’t confuse it.',
      'Calibrates from one photo of the empty table, solving the camera’s pose so a side-on view becomes a top-down table.',
      'Finds balls even from a low angle where one ball hides behind another, then numbers them by color and stripe. Numbers I fix by hand stick to that ball until it moves.',
      'Shot engine: ghost-ball aiming, blocked-path checks, throw compensation and optional banks, scored with an error model that turns aim spread into a make probability.',
      'Learns my game: compares the table before and after each shot to log what I tried and whether it dropped, then adjusts its make chances to my real record.'
    ],
    flow: ['Phone on tripod', 'Auto-capture when still', 'Find + number balls', 'Laptop: best shot', 'Log the result'],
    stack: {
      Vision: ['Python', 'FastAPI', 'OpenCV', 'NumPy', 'SciPy'],
      Engine: ['TypeScript', 'Canvas', 'Vite'],
      Devices: ['getUserMedia (phone camera)', 'HTTPS on the LAN', 'Shared live table']
    },
    learned: 'Build the brain before the eyes. I got the shot geometry right with balls placed by hand first, so when detection went wrong I knew the problem was the camera, not the math.',
    links: [{ private: true }]
  },
  {
    slug: 'play-nine',
    title: 'Play Nine Bots',
    tagline: 'Bots for a golf card game, and simulations to find what actually wins.',
    year: 2026,
    status: 'progress',
    kind: 'Game AI research',
    tags: ['ai', 'games'],
    wide: true,
    cover: 'media/playnine.jpg',
    video: 'media/playnine.mp4',
    gallery: [{ src: 'media/playnine-results.jpg', alt: 'Chart: strokes per game gained against the greedy bot. Monte Carlo with 200 worlds +30.8, 100 worlds +27.2, greedy with pairing hope +11.7, 40 worlds +10.8, own-score-only −14, 10 worlds −25.2.' }],
    caption: 'Playing a hole against the bot in the web UI, with hints on. The second image is the bot ladder from my results.',
    summary: [
      'My own implementation of the golf card game Play Nine, built to answer one question: what is optimal play? It has a rules engine, a ladder of bots from random up to Monte Carlo search, a simulator that pits them against each other over thousands of games, and a web UI to play the best one.',
      'The research setup is the point. Every head-to-head plays identical deals with seats rotated, so luck cancels out, and every result is a paired margin with a 95% confidence interval. If the interval crosses zero, I don’t count it.'
    ],
    highlights: [
      'Monte Carlo search beats a strong greedy bot by 30.8 ± 3.1 strokes a game (81% wins) at about 34 ms a move, fast enough to play in the browser. It samples 200 possible hidden hands and plays each a few turns ahead.',
      'Sample count beats cleverness: going from 40 to 100 sampled worlds nearly tripled the edge, while a smarter “only deviate when confident” version got weaker. With only 10 worlds, noise makes it lose to greedy by 25 strokes.',
      'Play the opponent, not your cards: a Monte Carlo bot that only minimizes its own score loses to greedy by 14 strokes. Defensive discarding alone is worth 11.6 ± 0.7 strokes a game.',
      'Human takeaways: spread your tee-off flips across columns (about 6.5 strokes), and keep a high face-up card a little longer while its partner is still hidden (+11.7 for the greedy bot).',
      'Ideas that failed are logged too: “play to win” instead of margin didn’t help and stalled on the last hole. A cheating oracle that sees every card wins by 190 strokes, which measures how much hidden information is worth.',
      'Scales to 4–5 player tables once playouts are measured in rounds of the whole table instead of turns.'
    ],
    flow: ['Rules engine', 'Bot ladder', 'Paired tournaments', '95% confidence intervals', 'Strategy findings', 'Best bot in the browser'],
    stack: {
      Engine: ['TypeScript', 'Node 24'],
      Web: ['React 19', 'Vite'],
      Quality: ['Vitest', 'ESLint', 'Prettier']
    },
    learned: 'Run the experiment before you trust the intuition. One tee-off that looked clearly bad turned out to be a quirk of how the bot flipped cards, not a real weakness.',
    note: 'Play Nine is a trademark of Play Nine LLC. This is a non-commercial hobby project.',
    links: [{ private: true }]
  },
  {
    slug: 'clip-sorter',
    title: 'Clip Sorter',
    tagline: 'OBS replays, renamed and sorted by game automatically.',
    year: 2026,
    status: 'done',
    kind: 'Desktop tool',
    tags: ['tools'],
    wide: true,
    cover: 'media/clipsorter-grid.jpg',
    video: 'media/clipsorter.mp4',
    poster: 'media/clipsorter.jpg',
    caption: 'My real library of 841 clips: browsing, filtering to Rocket League, then opening a clip and marking a trim.',
    summary: [
      'Save a replay in OBS and it gets sorted automatically: renamed to “Valorant - 2026-11-27 14-30.mp4” and moved into a folder for that game. A small app lets me watch, trim, tag, favorite, export and delete clips.'
    ],
    highlights: [
      'Works out which game was on screen during the clip from a 7-day timeline of the focused window, so alt-tabbing to Discord before saving doesn’t matter.',
      'Recognizes games from a built-in list, then your Steam and Epic libraries, then the program’s own name.',
      'Frame-exact trims on the GPU (NVENC), with the untrimmed original kept in Trash.',
      'One-click exports sized for Discord, and copy-the-file so Ctrl+V attaches it.'
    ],
    flow: ['OBS saves a replay', 'Which game had focus?', 'Rename + move', 'Trim, tag, share'],
    stack: {
      Server: ['Python', 'FFmpeg (NVENC)', 'Windows APIs'],
      App: ['HTML', 'CSS', 'JavaScript'],
      Integrations: ['OBS', 'Steam', 'Epic']
    },
    learned: 'The useful version of “detect the game” is a timeline, not a snapshot. Checking only the moment of saving would be wrong whenever I alt-tab before hitting the hotkey.',
    links: [{ private: true }]
  }
];

window.PROJECT_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'robotics', label: 'Robotics' },
  { id: 'ai', label: 'AI & data' },
  { id: 'web', label: 'Web apps' },
  { id: 'tools', label: 'Tools' },
  { id: 'games', label: 'Games' }
];
