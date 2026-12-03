# Thư viện style cho cảnh `page`

99 style làm phim bằng code của [lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar), dùng làm **tham khảo** khi viết một trang
`pages/<tên>/index.html` cho cảnh `"style": "page"`.

- Bản sao tham khảo trên máy: `E:\DU AN\Video\lemo-opuscar\styles\<slug>\` — đọc `STYLE.md` (luật của style) và `demo/` (mã mẫu).
- `STYLE.md` và các file `.md` của lemo theo giấy phép **CC BY-NC 4.0**: chỉ đọc để học, không chép vào repo này. Mã (`.js`, `.html`) là MIT: được chép/chuyển thể, ghi nguồn trong NOTICE.
- Demo của lemo dùng chữ Anh/Trung, ảnh và bản đồ bên thứ ba: **không đưa thẳng vào clip của bệnh viện**. Viết trang mới theo luật của style, chữ tiếng Việt (font BVP), ảnh của bệnh viện.
- `Mascot Screencast` (living-screencast) bị loại: vẽ lại nhân vật Clawd và giao diện Claude, có giấy phép riêng.
- ★ = hợp với video bệnh viện (giải thích, tập huấn, số liệu, y khoa). Công nghệ: Canvas/HTML chạy nhẹ; three.js/WebGL cần GPU (máy có Intel UHD 730).

| # | slug | Style | Nhóm | Dùng cho | Công nghệ | |
|---|---|---|---|---|---|---|
| 1 | `caption-news` | Caption News | Edit & Documentary | Social news, Report explainers, Data shorts | Canvas/HTML | ★ |
| 2 | `newsreel` | 1920s Newsreel | Edit & Documentary | History stories, Fads & eras, Anniversaries | Canvas/HTML |  |
| 3 | `countdown` | Live Countdown Split-screen | Edit & Documentary | Launches, Countdowns, Live events | three.js |  |
| 4 | `city-symphony` | City Symphony | Edit & Documentary | City films, Music montages, Openers | Canvas/HTML |  |
| 5 | `visual-investigation` | Visual Investigation | Edit & Documentary | Reconstructions, Fact-checks, Incident reports | three.js |  |
| 6 | `kino-montage` | Constructivist Montage | Edit & Documentary | Industry histories, Milestones, Collective effort | three.js |  |
| 7 | `telestrator` | Sports Telestrator | Edit & Documentary | Sports analysis, Match recaps, Coaching | three.js |  |
| 8 | `news-package` | Broadcast News Package | Edit & Documentary | News round-ups, Bulletins, Market updates | Canvas/HTML | ★ |
| 9 | `crayon-book` | Crayon Picture Book | Painting & Illustration | Picture books, Bedtime stories, Kids' learning | WebGL |  |
| 10 | `watercolor` | Watercolor Brush | Painting & Illustration | Nature documentary, Travel, Science explainers | Canvas/HTML | ★ |
| 11 | `impasto` | Impasto Oil Painting | Painting & Illustration | Music videos, Art & culture, Emotional ads | Canvas/HTML |  |
| 12 | `urban-sketch` | Urban Sketch · Pen & Wash | Painting & Illustration | City & travel, Architecture, Lifestyle brands | Canvas/HTML |  |
| 13 | `colored-pencil` | Colored-Pencil Science Illustration | Painting & Illustration | Natural-science cutaways, Picture-book explainers, Hidden structures and processes | three.js | ★ |
| 14 | `one-line` | One-line Drawing | Sketch & Board | Brand stories, Life milestones, Minimal ads | Canvas/HTML |  |
| 15 | `whiteboard` | Whiteboard Explainer | Sketch & Board | Explainers, Online courses, Science | Canvas/HTML | ★ |
| 16 | `chalkboard` | Chalkboard | Sketch & Board | Word origins, Myth-busting, Lessons | Canvas/HTML | ★ |
| 17 | `sketchnote` | Sketchnote | Sketch & Board | Lecture notes, Science explainers, One-page summaries | three.js | ★ |
| 18 | `stick-explainer` | Stick-figure Explainer | Sketch & Board | Science explainers, Networks & social ideas, Data comparisons | three.js | ★ |
| 19 | `ipad-sketch` | Tablet Sketch Explainer | Sketch & Board | Food & drink explainers, Craft and how-to, Lifestyle science | Canvas/HTML | ★ |
| 20 | `marker-paper` | Marker on Paper | Sketch & Board | Worked problems, Science explainers, Lessons | Canvas/HTML | ★ |
| 21 | `ink-wash` | Chinese Ink Wash | Traditional Crafts | Wuxia, Cultural brands, Poetry | Canvas/HTML |  |
| 22 | `shadow-puppet` | Shadow Puppetry | Traditional Crafts | Myths & folklore, Heritage, Festivals | WebGL |  |
| 23 | `ukiyoe` | Ukiyo-e | Traditional Crafts | Travel, Japanese culture, Poetry | Canvas/HTML |  |
| 24 | `papercut-red` | Red Paper-cut | Traditional Crafts | Lunar New Year, Festive greetings, Folk tales | Canvas/HTML |  |
| 25 | `paper-lantern` | Paper-cut Lightbox | Traditional Crafts | Journeys and travel, Farewells and anniversaries, Places and their stories | three.js |  |
| 26 | `stained-glass` | Stained Glass | Traditional Crafts | Legends, Heritage, Holiday stories | Canvas/HTML |  |
| 27 | `gilded-illumination` | Gilded Illumination | Traditional Crafts | Fables and picture-book stories, Holiday and festival shorts, Brand and origin stories | Canvas/HTML |  |
| 28 | `risograph` | Risograph Print | Print & Printmaking | Indie brands, Zines, Lifestyle | Canvas/HTML |  |
| 29 | `halftone-dossier` | Halftone Dossier | Print & Printmaking | Humour, Pet content, Social shorts | Canvas/HTML |  |
| 30 | `woodcut` | Woodcut Print | Print & Printmaking | Folk tales, Craft brands, Book trailers | Canvas/HTML |  |
| 31 | `engraving` | Copperplate Engraving | Print & Printmaking | Museum labels, Science explainers, Brand heritage | Canvas/HTML |  |
| 32 | `silkscreen-poster` | Silkscreen Travel Poster | Print & Printmaking | Destination guides, Tourism, Event posters | Canvas/HTML |  |
| 33 | `printed-long-take` | Scratchboard Long Take | Print & Printmaking | Journeys, Wildlife, Landscapes | three.js |  |
| 34 | `pop-art` | Pop Art | Print & Printmaking | Everyday-object explainers, Brand and product posters, Small data stories | Canvas/HTML |  |
| 35 | `vintage-collage` | Vintage Engraving Collage | Print & Printmaking | The history of an object, Magazine-style explainers on ideas and society, Archive and collecting stories | three.js |  |
| 36 | `swiss-motion` | Swiss Motion Graphics | Graphic & Type | Brand identity, Events, Design education | Canvas/HTML | ★ |
| 37 | `spy-titles` | 60s Spy Title Sequence | Graphic & Type | Title sequences, Event openers, Trailers | Canvas/HTML |  |
| 38 | `art-deco` | Art Deco | Graphic & Type | Luxury & hospitality, Galas, Invitations | Canvas/HTML |  |
| 39 | `pictogram-motion` | Pictogram Motion | Graphic & Type | Public services and city stories, Brand and event identity films, Explainers told through signs and objects | Canvas/HTML | ★ |
| 40 | `bauhaus-shapes` | Bauhaus Shapes | Graphic & Type | Finance and economics explainers, Mechanisms and principles, Titles and chapter cards | three.js |  |
| 41 | `flat-space-explainer` | Scale Zoom Explainer | Graphic & Type | Science explainers, Scale and size, Classroom | three.js | ★ |
| 42 | `text-flash-cuts` | Text Flash Cuts | Graphic & Type | Suspense & drama trailers, Title sequences, Manifesto films | Canvas/HTML |  |
| 43 | `silhouette-rhythm` | Silhouette Rhythm | Graphic & Type | Music videos, Sports and team films, Nature and festival openers | Canvas/HTML |  |
| 44 | `blueprint` | Blueprint | Line Diagrams | Engineering, Hardware launches, Tech explainers | Canvas/HTML | ★ |
| 45 | `iso-infographic` | Isometric Infographic | Line Diagrams | Process explainers, Supply chains, Annual reports | Canvas/HTML | ★ |
| 46 | `teardown` | Exploded Teardown | Line Diagrams | Hardware launches, Product pages, Spec explainers | three.js | ★ |
| 47 | `hardcore-info` | Line-Art Cutaway | Line Diagrams | Hardware explainers, Product engineering, Science education | three.js | ★ |
| 48 | `precise-mechanism` | Color-Coded Mechanism | Line Diagrams | How machines work, Product and engineering explainers, Science teaching | three.js | ★ |
| 49 | `instruction-manual` | Instruction Manual Art | Line Diagrams | Assembly and set-up guides, Safety instructions, Product onboarding | Canvas/HTML | ★ |
| 50 | `pen-plotter` | Pen Plotter | Line Diagrams | Maps and terrain, Measurements and records, Generative and data drawings | three.js |  |
| 51 | `assembly-line-diagram` | Assembly-Line Diagram | Line Diagrams | How a process works, Biology and medicine, Supply chains and pipelines | Canvas/HTML | ★ |
| 52 | `rubber-hose` | 1930s Rubber Hose Cartoon | Cartoons | Food & drink, Retro ads, Kids | Canvas/HTML |  |
| 53 | `cel-anime-80s` | 80s Cel Anime | Cartoons | Music videos, Game trailers, Nostalgia | Canvas/HTML |  |
| 54 | `scifi-toon` | Sci-Fi Sitcom Toon | Cartoons | Comedy, Tech brands, Social shorts | Canvas/HTML |  |
| 55 | `midcentury-toon` | Mid-century Cartoon | Cartoons | Set-up guides, Help centres, How-to | Canvas/HTML |  |
| 56 | `comic-history` | Comic History Cartoon | Cartoons | Territorial changes in history, Light explainers on geopolitics, Market share and turf-war stories | three.js |  |
| 57 | `manga-panels` | Manga Panels | Cartoons | Music videos, Product launches, Anime openings | Canvas/HTML |  |
| 58 | `pixel-rpg` | 16-bit Pixel RPG | Games | Game trailers, Recaps, Nostalgia | Canvas/HTML |  |
| 59 | `hd-2d` | 2.5D Pixel Art | Games | Game trailers, Fantasy, Story films | three.js |  |
| 60 | `microgame` | Microgame Frenzy | Games | Game trailers, Onboarding, Social shorts | Canvas/HTML |  |
| 61 | `game-show` | Rhythm Game Show | Games | Tech timelines, Year in review, Variety shows | three.js |  |
| 62 | `ascii-crt` | CRT ASCII Terminal | Film & Tape | Developer tools, Sci-fi, Tech brands | Canvas/HTML |  |
| 63 | `silent-film` | 1920s Silent Film | Film & Tape | Comedy, Retro brands, Silent storytelling | Canvas/HTML |  |
| 64 | `backrooms` | Liminal Found Footage | Film & Tape | Horror, Mystery & ARG, Game teasers | three.js |  |
| 65 | `scratch-film` | Scratch Film | Film & Tape | Things that happen in the dark, One mark to a whole system, Small adventures told in light and shadow | Canvas/HTML |  |
| 66 | `double-exposure` | Double Exposure | Film & Tape | Brand and city films, Documentary and series openings, Music video intros | WebGL |  |
| 67 | `dark-keynote` | Dark Tech Keynote | Screens & Interfaces | Product launches, SaaS, Keynotes | Canvas/HTML | ★ |
| 68 | `living-screencast` | Mascot Screencast | Screens & Interfaces | Product tutorials, Feature launches, Onboarding | Canvas/HTML | loại |
| 69 | `hologram-hud` | Sci-fi Hologram HUD | Screens & Interfaces | Spec walkthroughs, Launch videos, Trade shows | Canvas/HTML | ★ |
| 70 | `desktop-flythrough` | Tabletop App Flythrough | Screens & Interfaces | App explainers, Workflows, Products | three.js |  |
| 71 | `spreadsheet` | Spreadsheet Film | Screens & Interfaces | Data literacy, Finance & costs, Analytics explainers | Canvas/HTML | ★ |
| 72 | `one-bit-dither` | 1-bit Dither | Screens & Interfaces | History told through a chain of media, Printing, scanning and signals, Night scenes and space | three.js |  |
| 73 | `circuit-board` | Circuit Board | Light & Lines | Energy, Supply chains, Devices | Canvas/HTML | ★ |
| 74 | `firefly-pointillism` | Firefly Pointillism | Light & Lines | Picture-book stories, Many becoming one, Night and nature lyric | Canvas/HTML |  |
| 75 | `flow-field` | Flow-field Wind Lines | Light & Lines | Storms, monsoons and other weather, Ocean currents and river floods, Any flow measured against a threshold | Canvas/HTML |  |
| 76 | `oscilloscope-math` | Oscilloscope Math | Light & Lines | Maths and physics lessons, Signals and electronics, Science explainers | Canvas/HTML |  |
| 77 | `neon-tubes` | Neon Tubes | Light & Lines | Shop openings and mascot stories, Nightlife and city-pop music videos, City and festival night idents | WebGL |  |
| 78 | `brick-toy` | Brick Toy | 3D & Miniature | Toys & kids, Product builds, Space | three.js |  |
| 79 | `paper-popup` | Paper Pop-up Book | 3D & Miniature | Children's books, Game trailers, Story films | three.js | ★ |
| 80 | `tilt-shift` | Tilt-Shift Miniature | 3D & Miniature | City promos, Real estate, Transport | three.js |  |
| 81 | `lowpoly-island` | Low-poly Isometric Island | 3D & Miniature | Game trailers, World building, Calm content | three.js |  |
| 82 | `glass-product` | Glass Product Render | 3D & Miniature | Product launches, Consumer tech, Beauty | three.js |  |
| 83 | `memphis-diorama` | Memphis Diorama | 3D & Miniature | Web heroes, Ambient loops, Seasons | three.js |  |
| 84 | `isometric-picture-book` | Isometric People Scene | 3D & Miniature | Everyday rules, Queues, Comparisons | Canvas/HTML | ★ |
| 85 | `crayon-world` | Crayon World 3D | 3D & Miniature | Short stories, Tributes, Journeys | three.js |  |
| 86 | `satellite-briefing` | Satellite Briefing | Instruments & Evidence | Climate, News explainers, Geography | Canvas/HTML |  |
| 87 | `briefing-board` | Engineering Briefing Board | Instruments & Evidence | Engineering, Option comparisons, Briefings | Canvas/HTML | ★ |
| 88 | `lidar-survey` | LiDAR Survey | Instruments & Evidence | Heritage, Environment, Site surveys | three.js |  |
| 89 | `microscope` | Under the Microscope | Instruments & Evidence | Biomedicine, Materials science, Skincare science | Canvas/HTML | ★ |
| 90 | `archive-lighttable` | Archive Light Table | Instruments & Evidence | Brand history, Archive stories, Museums | Canvas/HTML |  |
| 91 | `security-xray` | Security X-ray | Instruments & Evidence | Airport and customs screening, Parcel and cargo inspection, Product internals | three.js | ★ |
| 92 | `dark-documentary` | Radar Sweep Documentary | Instruments & Evidence | History of science and engineering, Archaeology, sites and reconstructions, Astronomy, deep space and survey | three.js |  |
| 93 | `thermal-camera` | Thermal Camera | Instruments & Evidence | Building and energy inspection, Wildlife at night, Machines and electrics | three.js | ★ |
| 94 | `dataviz` | Data Storytelling | Data & Maps | Data journalism, Reports, Climate & science | Canvas/HTML | ★ |
| 95 | `white-model` | Projection-Mapped Model | Data & Maps | Urban planning, Exhibitions, City data | three.js |  |
| 96 | `data-physical` | Data Physicalization | Data & Maps | Annual reports, Investor decks, Energy data | three.js | ★ |
| 97 | `transit-map` | Transit Map | Data & Maps | Transport, Growth over time, Networks | WebGL | ★ |
| 98 | `map-explainer` | 3D Map Explainer | Data & Maps | News and geopolitics, Energy, trade and shipping, Rivers, borders and terrain | three.js |  |
| 99 | `pip-simulation` | Blob Simulation | Data & Maps | Evolution and natural selection, Game theory and agent-based models, Epidemics, queues and markets | three.js | ★ |
| 999 | `_template` | My Style | Graphic & Type | Use one, Use two, Use three | Canvas/HTML |  |
