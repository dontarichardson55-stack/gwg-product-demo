import { WorkerPuck } from "./LandingGuides";
import { HERO_CREW } from "../../data/landingGuides";

/** Size and spot for each hero puck, in the same order as `HERO_CREW`. */
const HERO_PUCKS = [
  { className: "gx2-hb-worker--a", size: 44 },
  { className: "gx2-hb-worker--b", size: 40 },
  { className: "gx2-hb-worker--c", size: 42 },
] as const;

/**
 * Soft forest-and-galaxy art behind the hero introduction.
 *
 * It sits behind the headline, lead and crew card as a pale backdrop so the
 * intro stays easy to read. A forest wilderness and its treehouse city sit
 * low on the right, next to the canopy, the rope bridge and the fern glade,
 * while the Pyxis Galaxy turns above them. Three Wild Worker faces sit low on
 * the right too, and all copy counts stay the same because every mark here is
 * decorative.
 */
export function HeroBackdrop() {
  return (
    <>
    <div className="gx2-hero__backdrop" aria-hidden="true">
      <svg
        className="gx2-hero__backdrop-art"
        viewBox="0 0 1440 560"
        preserveAspectRatio="xMaxYMax slice"
        focusable="false"
      >
        <defs>
          <linearGradient id="gx2-hb-sky" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fffaf0" />
            <stop offset="0.5" stopColor="#e8f4ec" />
            <stop offset="1" stopColor="#c9e7df" />
          </linearGradient>
          <radialGradient id="gx2-hb-glow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#ffe9b0" stopOpacity="0.85" />
            <stop offset="1" stopColor="#ffe9b0" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="gx2-hb-ridge" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#a8d5c3" />
            <stop offset="1" stopColor="#cfe9de" />
          </linearGradient>
          <linearGradient id="gx2-hb-ridge2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#6fb09b" />
            <stop offset="1" stopColor="#9cccb8" />
          </linearGradient>
          <linearGradient id="gx2-hb-bark" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#9c7a5a" />
            <stop offset="1" stopColor="#7b5d44" />
          </linearGradient>
        </defs>

        <rect width="1440" height="560" fill="url(#gx2-hb-sky)" />
        <circle cx="1160" cy="120" r="240" fill="url(#gx2-hb-glow)" />

        {/* dotted galaxy orbits */}
        <g fill="none" stroke="#17233d" strokeOpacity="0.16" strokeDasharray="2 9">
          <ellipse cx="1040" cy="268" rx="368" ry="182" />
          <ellipse cx="1040" cy="268" rx="252" ry="124" />
          <circle cx="1040" cy="268" r="72" />
        </g>

        {/* stars */}
        <g fill="#17233d" fillOpacity="0.24">
          <path d="M704 78 L706 86 L714 88 L706 90 L704 98 L702 90 L694 88 L702 86 Z" />
          <path d="M852 58 L854 65 L861 67 L854 69 L852 76 L850 69 L843 67 L850 65 Z" />
          <path d="M948 112 L950 119 L957 121 L950 123 L948 130 L946 123 L939 121 L946 119 Z" />
          <path d="M1244 60 L1246 67 L1253 69 L1246 71 L1244 78 L1242 71 L1235 69 L1242 67 Z" />
          <path d="M1352 158 L1354 164 L1360 166 L1354 168 L1352 174 L1350 168 L1344 166 L1350 164 Z" />
          <path d="M1010 42 L1012 47 L1017 49 L1012 51 L1010 56 L1008 51 L1003 49 L1008 47 Z" />
        </g>
        <g fill="#b9871c" fillOpacity="0.5">
          <circle cx="778" cy="142" r="2.4" />
          <circle cx="900" cy="84" r="2" />
          <circle cx="1120" cy="52" r="2.4" />
          <circle cx="1302" cy="104" r="2" />
          <circle cx="1402" cy="62" r="2.4" />
          <circle cx="986" cy="156" r="1.8" />
        </g>

        {/* ringed planet and crescent moon */}
        <g transform="translate(1244 136) rotate(-18)">
          <ellipse cx="0" cy="0" rx="68" ry="19" fill="none" stroke="#15786f" strokeOpacity="0.45" strokeWidth="5" />
          <circle r="36" fill="#efbf3e" />
          <circle cx="-12" cy="-9" r="4.6" fill="#17233d" fillOpacity="0.5" />
          <circle cx="11" cy="8" r="6.4" fill="#17233d" fillOpacity="0.32" />
          <circle cx="-3" cy="15" r="3" fill="#17233d" fillOpacity="0.28" />
        </g>
        <path
          d="M1338 200 A32 32 0 1 0 1368 252 A25 25 0 1 1 1338 200 Z"
          fill="#fffdf6"
          fillOpacity="0.9"
          stroke="#17233d"
          strokeOpacity="0.22"
        />

        {/* clouds */}
        <g fill="#fffdf8" fillOpacity="0.85">
          <ellipse cx="872" cy="122" rx="62" ry="19" />
          <ellipse cx="902" cy="104" rx="40" ry="16" />
          <ellipse cx="838" cy="110" rx="30" ry="12" />
          <ellipse cx="1186" cy="84" rx="48" ry="14" />
          <ellipse cx="1210" cy="72" rx="30" ry="11" />
        </g>

        {/* far forest ridges with a pale treehouse line */}
        <path
          d="M480 420 C 560 388 640 402 720 392 C 800 382 860 356 940 364 C 1020 372 1080 396 1160 386 C 1240 376 1310 352 1380 362 C 1410 366 1430 372 1440 374 L1440 560 L480 560 Z"
          fill="#d3e8dc"
          opacity="0.85"
        />
        <g fill="#bfdccf">
          <circle cx="610" cy="398" r="26" />
          <circle cx="650" cy="404" r="20" />
          <circle cx="766" cy="384" r="24" />
          <circle cx="900" cy="362" r="28" />
          <circle cx="944" cy="372" r="20" />
          <circle cx="1104" cy="390" r="26" />
          <circle cx="1262" cy="370" r="24" />
          <circle cx="1316" cy="360" r="28" />
          <circle cx="1392" cy="368" r="22" />
        </g>
        {/* distant treehouse silhouettes along the ridge */}
        <g fill="#b3d4c6">
          <path d="M594 388 h26 v18 h-26 z M588 388 l19 -20 l19 20 z" />
          <path d="M716 380 h22 v16 h-22 z M711 380 l16 -18 l16 18 z" />
          <path d="M856 352 h28 v20 h-28 z M849 352 l21 -22 l21 22 z" />
          <path d="M1004 372 h22 v16 h-22 z M999 372 l16 -18 l16 18 z" />
          <path d="M1198 374 h26 v18 h-26 z M1192 374 l19 -20 l19 20 z" />
          <path d="M1346 342 h30 v22 h-30 z M1338 342 l23 -24 l23 24 z" />
        </g>
        {/* tiny rope bridges between the far trees */}
        <g fill="none" stroke="#b3d4c6" strokeWidth="2.4" strokeLinecap="round">
          <path d="M642 392 Q 682 404 716 386" />
          <path d="M884 362 Q 950 380 1004 376" />
          <path d="M1224 382 Q 1280 396 1338 358" />
        </g>

        {/* mid forest ridge, trunks and canopy */}
        <path
          d="M0 448 C 160 418 320 436 500 444 C 680 452 820 410 1010 418 C 1200 426 1320 448 1440 436 L1440 560 L0 560 Z"
          fill="url(#gx2-hb-ridge)"
          fillOpacity="0.8"
        />

        {/* giant trunks of the treehouse city */}
        <g fill="url(#gx2-hb-bark)" stroke="#17233d" strokeOpacity="0.28" strokeWidth="2">
          <path d="M1034 456 C 1038 380 1036 300 1040 222 L1062 222 C 1062 300 1066 380 1074 456 Z" />
          <path d="M1196 460 C 1200 392 1198 320 1202 252 L1222 252 C 1222 320 1226 392 1234 460 Z" />
          <path d="M1348 452 C 1350 380 1350 300 1352 214 L1378 214 C 1378 300 1380 380 1388 452 Z" />
          <path d="M726 452 C 728 410 728 372 730 334 L744 334 C 744 372 746 410 752 452 Z" opacity="0.8" />
        </g>
        {/* canopy clusters over the trunks */}
        <g opacity="0.92">
          <circle cx="1020" cy="214" r="34" fill="#5f9f8a" />
          <circle cx="1060" cy="196" r="40" fill="#74b19a" />
          <circle cx="1096" cy="218" r="30" fill="#4b8c7c" />
          <circle cx="1050" cy="184" r="18" fill="#9ccdb4" opacity="0.8" />
          <circle cx="1180" cy="244" r="32" fill="#5f9f8a" />
          <circle cx="1218" cy="228" r="36" fill="#74b19a" />
          <circle cx="1252" cy="252" r="26" fill="#4b8c7c" />
          <circle cx="1206" cy="216" r="15" fill="#9ccdb4" opacity="0.8" />
          <circle cx="1340" cy="220" r="36" fill="#5f9f8a" />
          <circle cx="1388" cy="202" r="42" fill="#74b19a" />
          <circle cx="1424" cy="228" r="32" fill="#4b8c7c" />
          <circle cx="1372" cy="188" r="18" fill="#9ccdb4" opacity="0.8" />
          <circle cx="712" cy="326" r="28" fill="#6ea893" />
          <circle cx="748" cy="314" r="30" fill="#8ec2a9" />
          <circle cx="790" cy="336" r="24" fill="#5f9f8a" />
          <circle cx="738" cy="302" r="13" fill="#b6dec2" opacity="0.8" />
          <circle cx="596" cy="360" r="24" fill="#8ec2a9" />
          <circle cx="630" cy="374" r="20" fill="#6ea893" />
        </g>

        {/* treehouse city: hall, lookout, library, glasshouse, hanging lofts */}
        <g stroke="#17233d" strokeOpacity="0.34" strokeWidth="2" strokeLinejoin="round">
          {/* grand hall on the first giant tree */}
          <rect x="994" y="350" width="86" height="48" rx="3" fill="#f3dfba" />
          <path d="M984 350 L1026 300 L1078 300 L1108 350 Z" fill="#4f8f7c" />
          <path d="M1026 300 L1078 300 L1072 290 L1030 290 Z" fill="#3fa79c" />
          <circle cx="1042" cy="326" r="11" fill="#f8e3ac" />
          <rect x="1008" y="366" width="16" height="22" rx="6" fill="#f8e3ac" />
          <rect x="1054" y="366" width="16" height="20" rx="7" fill="#7a5a43" />
          <path d="M1078 398 L1106 414 L1106 398 Z" fill="#b9885a" />
          <path d="M994 398 H1086" stroke="#b9885a" strokeWidth="5" />
          <path d="M1108 390 h30 v8 h-30 z" fill="#b9885a" />
          <path d="M1112 390 v-16 M1124 390 v-16 M1134 390 v-16" />

          {/* lookout tree */}
          <rect x="1188" y="330" width="54" height="34" rx="3" fill="#efd3a2" />
          <path d="M1182 330 L1215 296 L1248 330 Z" fill="#3fa79c" />
          <path d="M1186 334 h60" stroke="#b9885a" strokeWidth="5" />
          <path d="M1184 334 v-18 M1246 334 v-18" />
          <path d="M1180 318 C 1200 304 1230 304 1250 318 C 1232 324 1198 324 1180 318 Z" fill="#f7e7c4" />
          <circle cx="1222" cy="312" r="5" fill="#fff3c4" />
          <path d="M1222 332 L1248 316 L1250 320 L1224 336 Z" fill="#e8b84a" />

          {/* library tower */}
          <rect x="1320" y="340" width="62" height="54" rx="4" fill="#f2dab0" />
          <path d="M1310 340 L1322 324 H1378 L1390 340 Z" fill="#a1563f" />
          <path d="M1322 324 L1332 310 H1368 L1378 324 Z" fill="#b7674c" />
          <path d="M1310 340 H1390 M1322 324 H1378" fill="none" />
          <path d="M1326 332 H1374 M1332 318 H1368" stroke="#d98e6e" strokeWidth="2" strokeOpacity="0.55" fill="none" />
          <rect x="1332" y="356" width="18" height="24" rx="8" fill="#f8e3ac" />
          <rect x="1356" y="354" width="20" height="28" rx="3" fill="#bfe2dc" />
          <path d="M1366 354 v28 M1356 368 h20" />
          <path d="M1322 404 v-16 M1336 404 v-16 M1352 404 v-16 M1368 404 v-16 M1382 404 v-16" />
          <path d="M1316 392 h70" stroke="#b9885a" strokeWidth="5" />
          <path d="M1350 310 v-12" />
          <path d="M1350 298 l9 3 l-9 3 Z" fill="#efbf3e" />

          {/* glasshouse on the right */}
          <rect x="1404" y="356" width="34" height="36" rx="3" fill="#c6e7e1" fillOpacity="0.9" />
          <path d="M1400 356 C 1410 336 1432 336 1442 356 Z" fill="#3fa79c" />
          <path d="M1414 356 v36 M1428 356 v36 M1404 372 h34" />
          <path d="M1410 390 c 2 -12 8 -16 14 -10 c -4 6 -8 8 -10 12 Z" fill="#4f9a86" stroke="none" />

          {/* hanging lofts */}
          <path d="M1120 300 v-34 M1150 304 v-38" fill="none" stroke="#8a6a4a" strokeWidth="2.4" />
          <rect x="1112" y="300" width="46" height="34" rx="3" fill="#f2dab0" />
          <path d="M1106 300 L1135 274 L1164 300 Z" fill="#8a7bc8" />
          <circle cx="1142" cy="318" r="8" fill="#f8e3ac" />
          <path d="M1262 280 v-28 M1294 282 v-30" fill="none" stroke="#8a6a4a" strokeWidth="2.4" />
          <rect x="1254" y="282" width="48" height="34" rx="3" fill="#f6e3bc" />
          <path d="M1248 282 L1278 258 L1308 282 Z" fill="#e8835e" />
          <circle cx="1286" cy="300" r="8" fill="#f8e3ac" />
        </g>
        {/* rope bridges and lanterns */}
        <g fill="none" stroke="#8a6a4a" strokeWidth="2.2" strokeLinecap="round">
          <path d="M1086 384 Q 1134 404 1188 356" />
          <path d="M1086 370 Q 1134 390 1188 342" />
          <path d="M1246 350 Q 1280 366 1318 356" strokeOpacity="0.8" />
          <path d="M1392 356 Q 1400 360 1404 360" strokeOpacity="0.6" />
        </g>
        <g fill="#efbf3e">
          <circle cx="1118" cy="378" r="5" />
          <circle cx="1154" cy="384" r="5" />
          <circle cx="1000" cy="362" r="4.4" />
          <circle cx="1310" cy="354" r="4.4" />
          <circle cx="1372" cy="398" r="4.4" />
          <circle cx="1280" cy="332" r="4" />
        </g>
        <g fill="#efbf3e" opacity="0.25">
          <circle cx="1118" cy="378" r="13" />
          <circle cx="1154" cy="384" r="13" />
          <circle cx="1000" cy="362" r="12" />
          <circle cx="1310" cy="354" r="12" />
        </g>

        {/* near forest slope, ferns and the woodland trail */}
        <path
          d="M0 500 C 200 468 420 494 640 486 C 860 478 1060 448 1240 462 C 1340 470 1400 480 1440 484 L1440 560 L0 560 Z"
          fill="url(#gx2-hb-ridge2)"
          fillOpacity="0.78"
        />
        <path
          d="M1180 560 C 1230 536 1300 520 1440 508 L1440 560 Z"
          fill="#f7edda"
          fillOpacity="0.8"
        />
        <path
          d="M1220 556 C 1280 536 1350 526 1430 518"
          fill="none"
          stroke="#e3d1b2"
          strokeWidth="2.4"
          strokeDasharray="2 10"
          strokeLinecap="round"
        />
        {/* foreground ferns */}
        <g fill="none" strokeLinecap="round">
          <path d="M968 544 C 958 528 962 514 972 504 M980 546 C 984 528 978 512 988 500 M998 546 C 1004 532 1010 522 1022 516" stroke="#3f7f6e" strokeWidth="3" opacity="0.7" />
          <path d="M1266 548 C 1258 534 1262 522 1270 512 M1278 550 C 1282 534 1278 520 1286 508 M1294 550 C 1300 536 1306 528 1316 522" stroke="#3f7f6e" strokeWidth="3" opacity="0.7" />
          <path d="M840 548 C 834 536 836 526 844 518 M850 550 C 854 538 852 526 858 516" stroke="#5a9a8a" strokeWidth="3" opacity="0.6" />
        </g>
        <g fill="#8ec2a9" opacity="0.75">
          <ellipse cx="996" cy="524" rx="12" ry="5" transform="rotate(-28 996 524)" />
          <ellipse cx="1292" cy="530" rx="12" ry="5" transform="rotate(24 1292 530)" />
          <ellipse cx="1372" cy="492" rx="11" ry="4.6" transform="rotate(-18 1372 492)" />
        </g>
      </svg>
      <span className="gx2-hero__backdrop-veil" />
    </div>
    {HERO_CREW.map((id, index) => {
      const puck = HERO_PUCKS[index % HERO_PUCKS.length]!;
      return (
        <span key={id} className={`gx2-hb-worker ${puck.className}`} aria-hidden="true">
          <WorkerPuck id={id} size={puck.size} />
        </span>
      );
    })}
    </>
  );
}
