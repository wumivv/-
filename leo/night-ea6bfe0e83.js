(function(){
var sheet=document.createElement("style");
sheet.textContent=":root {\n  color-scheme: dark;\n  --gold: #f5dfae;\n  --green: #084534;\n}\n* {\n  box-sizing: border-box;\n}\nhtml,\nbody,\n#experience {\n  width: 100%;\n  height: 100%;\n  margin: 0;\n  overflow: hidden;\n}\nbody {\n  background: #050911;\n  color: #fff3d9;\n  font-family: 'Songti SC', STSong, Georgia, serif;\n}\nbutton,\na {\n  font: inherit;\n  color: inherit;\n  text-decoration: none;\n  touch-action: manipulation;\n  cursor: pointer;\n}\nbutton:focus-visible,\na:focus-visible {\n  outline: 2px solid #ffdd9a;\n  outline-offset: 4px;\n}\n[hidden] {\n  display: none !important;\n}\n#view,\n#valley,\n#cabin,\n#foyer,\n#drift,\n.shade,\n#loading,\n#painting,\n#field,\n#art {\n  position: absolute;\n  inset: 0;\n}\n#view {\n  touch-action: none;\n}\n#view canvas,\n#drift {\n  width: 100%;\n  height: 100%;\n  display: block;\n}\n#drift,\n.shade {\n  pointer-events: none;\n}\n#valley {\n  background: #081633;\n  transform-origin: 75% 60%;\n  will-change: transform;\n}\n.lantern,\n.hearth {\n  position: absolute;\n  inset: 0;\n  pointer-events: none;\n  mix-blend-mode: screen;\n  animation: ember 1.2s alternate infinite;\n}\n.lantern {\n  background: radial-gradient(circle at 31% 67%, #ffa42a85, transparent 18%);\n}\n#cabin {\n  overflow: hidden;\n  background: #291612;\n}\n#painting {\n  --room: none;\n  --door-w: 23.2%;\n  --door-h: 47.7%;\n  --door-x: 38.74%;\n  --door-y: 19.25%;\n  --focus: 50.34% 43.1%;\n  width: max(100vw, 150dvh);\n  height: max(100dvh, 66.667vw);\n  margin: auto;\n  inset: -100vmax;\n  transform-origin: var(--focus);\n  background: var(--room) center / 100% 100%;\n  will-change: transform;\n}\n.hearth {\n  background:\n    radial-gradient(ellipse 16% 23% at 11% 59%, #ff7417cf, transparent),\n    radial-gradient(ellipse 13% 35% at 84% 44%, #ffc94636, transparent);\n}\n#wardrobe {\n  position: absolute;\n  left: var(--door-x);\n  top: var(--door-y);\n  width: var(--door-w);\n  height: var(--door-h);\n  perspective: 135vh;\n}\n.wing,\n.snow-world,\n#closet,\n.crack,\n.front,\n.hall,\n#door {\n  position: absolute;\n  inset: 0;\n}\n.snow-world {\n  width: 100%;\n  height: 100%;\n  background: #152846;\n}\n#wardrobe::after {\n  content: '';\n  position: absolute;\n  pointer-events: none;\n  inset: 0 47.1%;\n  background: linear-gradient(\n    90deg,\n    #42231db0,\n    #683522 27%,\n    #572015 39%,\n    #2c110d 48%,\n    #170806 54%,\n    #894021 63%,\n    #552618 80%,\n    #402117aa\n  );\n  box-shadow: 0 0 5px 2px #4b22189c;\n  opacity: 0;\n  transition: opacity 1.1s ease-out;\n}\n:is([data-scene='look'], [data-scene='enter'], [data-scene='greet'], [data-scene='play'], [data-scene='chase'], [data-scene='escapeStar']) #wardrobe::after {\n  opacity: 1;\n}\n[data-scene='portal'] #wardrobe::after {\n  display: none;\n}\n.wing {\n  width: 50.15%;\n  background-image: var(--room);\n  background-size: 860% 209.65%;\n  backface-visibility: hidden;\n}\n.left {\n  background-position: 43.82% 36.8%;\n  transform-origin: left center;\n}\n.right {\n  left: auto;\n  background-position: 56.96% 36.8%;\n  transform-origin: right center;\n}\n#door,\n#closet {\n  width: 100%;\n  height: 100%;\n  border: 0;\n  background: transparent;\n  z-index: 1;\n}\n.crack {\n  left: 49.65%;\n  width: 0.8%;\n  background: #dbf4ff;\n  filter: blur(1.2px);\n  box-shadow:\n    0 0 14px 3px #94dcff,\n    0 0 48px 10px #cee5ff77;\n  animation: leak 2s ease-in-out alternate infinite;\n}\n@keyframes leak {\n  from {\n    opacity: 0.28;\n  }\n  to {\n    opacity: 0.75;\n  }\n}\n@keyframes ember {\n  0% {\n    opacity: 0.34;\n  }\n  20% {\n    opacity: 0.52;\n  }\n  35% {\n    opacity: 0.45;\n  }\n  64% {\n    opacity: 0.66;\n  }\n  82% {\n    opacity: 0.39;\n  }\n  100% {\n    opacity: 0.69;\n  }\n}\n@media (max-aspect-ratio: 10/11) {\n  #painting {\n    --room: none;\n    --door-w: 27.35%;\n    --door-h: 31.15%;\n    --door-x: 37.25%;\n    --door-y: 32.32%;\n    --focus: 50.93% 47.9%;\n    width: clamp(100vw, 66.667dvh, 126vw);\n    height: max(100dvh, 150vw);\n  }\n  .wing {\n    background-size: 729% 321%;\n  }\n  .left {\n    background-position: 43.15% 46.94%;\n  }\n  .right {\n    background-position: 59% 46.94%;\n  }\n  .hearth {\n    background:\n      radial-gradient(ellipse 18% 15% at 11% 58%, #ff8822d1, transparent),\n      radial-gradient(ellipse 13% 25% at 87% 49%, #ffc94638, transparent);\n  }\n  #valley {\n    background-position: 39% 45%;\n  }\n  .lantern {\n    background: radial-gradient(ellipse 22% 17% at 24% 67%, #ff9c2964, transparent);\n  }\n}\n#foyer {\n  --strip: clamp(119px, 18dvh, 181px);\n  overflow: hidden;\n  background: radial-gradient(ellipse at 53% 54%, #0e5b46, #073e32);\n}\n#field {\n  bottom: var(--strip);\n}\n#art {\n  inset: -100vmax;\n  margin: auto;\n  width: min(100vw, calc((100dvh - var(--strip)) * 0.81761));\n  aspect-ratio: 1040/1272;\n  height: auto;\n  background: var(--red-door) center/100% 100%;\n  transform-origin: 59.48% 61.61%;\n  mask-image:\n    linear-gradient(90deg, transparent, black 14% 86%, transparent),\n    linear-gradient(transparent, black 10% 90%, transparent);\n  mask-composite: intersect;\n}\n#oak {\n  position: absolute;\n  left: 53.6%;\n  top: 53.38%;\n  width: 11.7%;\n  height: 16.8%;\n  perspective: calc(28vh);\n  transform-style: preserve-3d;\n}\n.front,\n.hall,\n#door {\n  border-radius: 50% 50% 0 0 / 29% 29% 0 0;\n}\n.front {\n  background: var(--red-door) 60.7% 64.16%/854.7% 595.24%;\n  transform-origin: right;\n  backface-visibility: hidden;\n}\n.hall {\n  background:#593627;\n  box-shadow: 0 0 6px #fdc24982;\n  animation: warm 3.7s ease-in-out infinite alternate;\n}\n@keyframes warm {\n  to {\n    box-shadow: 0 0 12px 2px #f9b64b88;\n  }\n}\n#paper {\n  position: absolute;\n  inset: auto 0 0;\n  height: var(--strip);\n  display: flex;\n  gap: 4px;\n  align-items: center;\n  justify-content: center;\n  flex-direction: column;\n  background: #fffefc;\n  color: #124a3d;\n  transition:\n    opacity 0.4s,\n    transform 0.65s;\n}\n.script {\n  position: relative;\n  width: min(90vw, calc(var(--strip) * 3.84));\n}\n.script img {\n  display: block;\n  width: 100%;\n  mix-blend-mode: multiply;\n  animation: write 2.4s steps(28, end) both;\n}\n.script:after {\n  content: '✧';\n  position: absolute;\n  top: 24%;\n  font-size: 22px;\n  color: #dda449;\n  text-shadow: 0 0 10px #ebb46f;\n  animation: spark 2.4s both;\n}\n#voice {\n  font-family: \"PingFang SC\", \"Microsoft YaHei\", sans-serif;\n  font-size: clamp(13px, 3.15vw, 17px);\n  min-height: 1.8em;\n  letter-spacing: 0.04em;\n  line-height: 1.65;\n  text-align: center;\n  position: absolute; left: 55%; bottom: calc(100% + 10dvh); transform: translateX(-50%); width: min(90vw, 32em); color: rgba(255, 255, 255, .86); pointer-events: none;\n}\n@keyframes write {\n  from {\n    clip-path: inset(0 100% 0 0);\n  }\n  to {\n    clip-path: inset(0);\n  }\n}\n@keyframes spark {\n  0% {\n    left: 1%;\n    opacity: 0;\n  }\n  10%,\n  82% {\n    opacity: 0.87;\n  }\n  100% {\n    left: 99%;\n    opacity: 0;\n  }\n}\n[data-scene]:not([data-scene='invite']) #paper {\n  transform: translateY(100%);\n  opacity: 0;\n}\nheader,\nfooter {\n  position: absolute;\n  right: max(4vw, 16px);\n  z-index: 3;\n  pointer-events: none;\n  display: flex;\n  gap: 12px;\n}\nheader {\n  top: max(18px, env(safe-area-inset-top));\n}\nfooter {\n  bottom: max(15px, env(safe-area-inset-bottom));\n}\n[data-scene='invite'] footer {\n  top: max(18px, env(safe-area-inset-top));\n  right: auto;\n  left: max(4vw, 16px);\n  bottom: auto;\n}\nheader button,\nfooter button,\nfooter a,\n#actions button {\n  pointer-events: auto;\n  border: 1px solid #f8dfa55c;\n  border-radius: 30px;\n  backdrop-filter: blur(12px);\n  background: #09142370;\n  padding: 8px 16px;\n  font:\n    14px/1.5 'Songti SC',\n    Georgia,\n    serif;\n  letter-spacing: 0.07em;\n  transition: background 0.3s;\n}\n[data-scene='invite'] header button,\n[data-scene='invite'] footer a {\n  background: #082b2452;\n  border-color: #efe7cb41;\n}\n#actions button:hover,\nheader button:hover,\nfooter a:hover,\nfooter button:hover {\n  background: #6e583695;\n}\n#copy {\n  position: absolute;\n  left: 50%;\n  bottom: max(7vh, 50px);\n  width: min(92vw, 800px);\n  transform: translateX(-50%);\n  text-align: center;\n  pointer-events: none;\n  text-shadow:\n    0 2px 6px #020811,\n    0 0 17px #020611;\n}\n#title {\n  font-size: clamp(24px, 3.2vw, 54px);\n  letter-spacing: 0.04em;\n  font-weight: 400;\n  margin: 0.2em 0;\n}\n#story {\n  font-size: clamp(17px, 1.5vw, 23px);\n  line-height: 1.7;\n  margin: 0.5em 0 0.85em;\n  white-space: pre-line;\n  text-wrap: balance;\n}\n#actions {\n  display: flex;\n  justify-content: center;\n  gap: 10px;\n  flex-wrap: wrap;\n}\n#actions button {\n  padding: 10px 26px;\n  font-size: 16px;\n  color: #ffeac0;\n  background: #0c1427ac;\n  border-color: #e1be82af;\n  letter-spacing: 0.1em;\n  min-height: 44px;\n}\n#story:empty,\n#title:empty,\n#actions:empty {\n  display: none;\n}\n#loading {\n  z-index: 8;\n  display: grid;\n  place-content: center;\n  justify-items: center;\n  gap: 19px;\n  background: #0b4033;\n  color: var(--gold);\n}\nprogress {\n  height: 3px;\n  width: 185px;\n  accent-color: var(--gold);\n}\n.shade {\n  background: linear-gradient(transparent 60%, #030611c9);\n  opacity: 0;\n  transition: opacity 0.75s;\n}\n:is(\n    [data-scene='room'],\n    [data-scene='quest'],\n    [data-scene='letter'],\n    [data-scene='lake'],\n    [data-scene='near']\n  )\n  .shade {\n  opacity: 1;\n}\n[data-scene='globe'] #title {\n  font-style: italic;\n}\n[data-scene='globe'] #actions button {\n  padding: 9px 16px;\n  font-size: 15px;\n}\n[data-scene='globe'] #copy {\n  bottom: max(8vh, 59px);\n}\n[data-scene='invite'] #copy {\n  bottom: calc(clamp(119px, 18dvh, 181px) + 3.5vh);\n}\n[data-scene='invite'] #actions button {\n  background: #09292080;\n  border-color: #e6dea04f;\n  font-size: 14px;\n  padding: 7px 15px;\n}\n[data-scene='near'] #copy {\n  bottom: 5.6vh;\n}\n@media (min-aspect-ratio: 6/5) {\n  [data-scene='globe'] #copy {\n    left: 7vw;\n    width: 35vw;\n    bottom: 29%;\n    text-align: left;\n    transform: none;\n  }\n  [data-scene='globe'] #actions {\n    justify-content: flex-start;\n  }\n  [data-scene='globe'] #title {\n    font-size: clamp(38px, 4.2vw, 86px);\n  }\n}\n@media (max-height: 520px) {\n  #foyer {\n    --strip: 95px;\n  }\n  #copy,\n  [data-scene='globe'] #copy {\n    bottom: 5vh;\n  }\n  #story {\n    font-size: 15px;\n    margin: 0.3em;\n  }\n  [data-scene='invite'] #copy {\n    bottom: 104px;\n  }\n  [data-scene='globe'] #actions {\n    gap: 6px;\n  }\n  [data-scene='globe'] #actions button {\n    font-size: 13px;\n    padding: 6px 13px;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  * {\n    animation-duration: 0.01s !important;\n    transition-duration: 0.01s !important;\n  }\n}\n[data-scene='lake'] #view {\n  cursor: pointer;\n}\n[data-scene='globe'] #view {\n  cursor: grab;\n}\n[data-scene='globe'] #view:active {\n  cursor: grabbing;\n}\n[data-scene='flight'] #view {\n  animation: arrive 10.2s ease-in-out both;\n}\n@keyframes arrive {\n  0%,\n  86% {\n    filter: none;\n  }\n  99%,\n  100% {\n    filter: brightness(1.6) blur(5px);\n  }\n}\n[data-scene='lake'] #view {\n  animation: land 1.1s ease-out both;\n}\n@keyframes land {\n  from {\n    filter: brightness(1.42) blur(4px);\n  }\n  to {\n    filter: none;\n  }\n}\n\n/* Small controls sit in the margins of the paper illustration. */\nheader #sound,\nfooter #create {\n  color: #f8e7c1;\n  background: none;\n  border-color: transparent;\n  padding: 10px;\n  line-height: 1;\n  width: 44px;\n  height: 44px;\n  display: grid;\n  place-items: center;\n  opacity: 0.83;\n  transition:\n    opacity 0.3s,\n    border-color 0.3s,\n    background 0.3s;\n}\n#sound svg,\n#create svg {\n  fill: none;\n  stroke: currentColor;\n  stroke-width: 1.35;\n  stroke-linecap: round;\n  stroke-linejoin: round;\n  width: 21px;\n  height: 21px;\n}\n#sound[aria-pressed='true'] .mute {\n  display: none;\n}\n#sound:hover,\n#create:hover {\n  opacity: 1;\n  border-color: #f1cc8e58;\n  background: #032b233d;\n}\nheader {\n  right: max(2.3vw, 14px);\n}\n[data-scene='invite'] footer {\n  left: max(2.3vw, 14px);\n}\n#field {\n  background: radial-gradient(ellipse at 55% 66%, #0a5b46, #074535 85%);\n  filter: saturate(1.15);\n}\n#foyer {\n  --strip: clamp(115px, 18.5dvh, 198px);\n  background: #064837;\n}\n#art {\n  width: min(110vw, calc((100dvh - var(--strip)) * 0.945));\n  max-height: none;\n}\n#oak {\n  perspective: 34vh;\n}\n.front {\n  background: none;\n  overflow: hidden;\n  box-shadow: inset 0 0 2px #26000a;\n}\n.front svg {\n  display: block;\n  width: 100%;\n  height: 100%;\n}\n.hall {\n  box-shadow: 0 0 8px #e7aa4b74;\n}\n#oak:before {\n  content: '';\n  position: absolute;\n  inset: 99% -32% -17%;\n  background: radial-gradient(ellipse at top, #ffc7669e, transparent 62%);\n  animation: ember 3.4s ease-in-out alternate infinite;\n}\n#door {\n  inset: -13%;\n  width: 126%;\n  height: 126%;\n}\n[data-scene='invite'] #door:hover {\n  box-shadow: inset 0 0 18px #ffcc6d2b;\n}\n#paper {\n  background: #fff;\n  gap: 1px;\n}\n#voice {\n  font-size: clamp(12px, 3vw, 15px);\n  letter-spacing: 0.08em;\n  opacity: 0.82;\n  min-height: 1.9em;\n}\n.script {\n  width: min(92vw, calc(var(--strip) * 4.08));\n}\n.script img {\n  animation: write 2.55s cubic-bezier(0.32, 0.12, 0.42, 0.95) both;\n  filter: contrast(1.1);\n}\n#actions button,\nfooter #skip {\n  background: #08151e73;\n  backdrop-filter: blur(8px);\n  border-color: #f8d59c69;\n  color: #ffefd0;\n}\n[data-scene='invite'] #actions button,\n[data-scene='globe'] #actions button:not(:first-child) {\n  color: #f9e7c4;\n  background: none;\n  backdrop-filter: none;\n  border: 0;\n  padding: 8px 12px;\n  position: relative;\n}\n[data-scene='invite'] #actions button:after,\n[data-scene='globe'] #actions button:not(:first-child):after {\n  content: '';\n  position: absolute;\n  bottom: 3px;\n  height: 1px;\n  left: 10px;\n  right: 10px;\n  background: #ffdf955e;\n  transform: scaleX(0.54);\n  transition: transform 0.3s;\n}\n[data-scene='invite'] #actions button:hover:after,\n[data-scene='globe'] #actions button:hover:after {\n  transform: scaleX(1);\n}\n[data-scene='invite'] #actions {\n  gap: 18px;\n}\n[data-scene='globe'] #actions {\n  gap: 12px;\n}\n[data-scene='globe'] #actions button:first-child {\n  padding: 8px 21px;\n}\n#story {\n  font-weight: 400;\n  letter-spacing: 0.055em;\n  text-shadow:\n    0 1px 8px #0d0e14,\n    0 1px 2px #010410;\n}\n[data-scene='globe'] #story {\n  font-size: clamp(14px, 1.3vw, 20px);\n  line-height: 2;\n  margin-bottom: 1.25em;\n  letter-spacing: 0.09em;\n  color: #ecddc3;\n}\n[data-scene='globe'] #title {\n  letter-spacing: -0.025em;\n  color: #ffebbf;\n}\n@media (max-width: 540px) {\n  [data-scene='globe'] #title {\n    font-size: clamp(30px, 9.35vw, 46px);\n  }\n  [data-scene='globe'] #actions {\n    gap: 7px;\n  }\n}\n@media (max-height: 520px) {\n  #foyer {\n    --strip: 92px;\n  }\n  #voice {\n    min-height: 1.6em;\n    font-size: 12px;\n  }\n  [data-scene='globe'] #story {\n    margin: 6px 0;\n    font-size: 13px;\n  }\n  [data-scene='globe'] #title {\n    font-size: 32px;\n  }\n}\n/* Amber light, with quieter shadows at the edge of the room. */\n#cabin:after,\n#valley:after {\n  content: '';\n  position: absolute;\n  inset: 0;\n  pointer-events: none;\n  background:\n    radial-gradient(ellipse at center, transparent 35%, #00171633 85%, #03161470),\n    linear-gradient(130deg, #0e2c261a, transparent 43%, #160c2015);\n}\n#painting,\n#valley {\n  filter: saturate(0.88);\n}\n#voice {\n  padding-bottom: env(safe-area-inset-bottom);\n}\n@media (max-width: 420px) {\n  #voice {\n    letter-spacing: 0.03em;\n  }\n  [data-scene='globe'] #copy {\n    bottom: max(4.2vh, 34px);\n  }\n  [data-scene='globe'] #actions button {\n    font-size: 14px;\n  }\n  [data-scene='globe'] footer {\n    bottom: auto;\n    top: max(18px, env(safe-area-inset-top));\n    left: 14px;\n    right: auto;\n  }\n}\n\n#valley {\n  width: 100%;\n  height: 100%;\n  background: #081633;\n  filter: none;\n}\n[data-scene='flight'] #view {\n  animation: none;\n}\n[data-scene='flurry'] .shade {\n  opacity: 0.82;\n}\n[data-scene='quest'] #copy {\n  bottom: max(3.6vh, 23px);\n}\n[data-scene='quest'] #story {\n  font-size: clamp(15px, 1.36vw, 22px);\n  line-height: 1.63;\n  margin-bottom: 0.68em;\n}\n[data-scene='lake'] #copy {\n  bottom: max(4vh, 30px);\n}\n[data-scene='lake'] #actions button {\n  box-shadow:\n    0 0 22px #ffbf521a,\n    inset 0 0 14px #ffce6421;\n}\n[data-scene='flight'] .shade {\n  opacity: 0.32;\n}\n@media (max-height: 520px) {\n  [data-scene='quest'] #copy,\n  [data-scene='lake'] #copy {\n    bottom: 8px;\n  }\n  [data-scene='quest'] #story {\n    font-size: 13px;\n    margin: 0;\n  }\n  [data-scene='quest'] #actions button {\n    padding: 5px 18px;\n    font-size: 14px;\n    min-height: 36px;\n  }\n}\n[data-scene=\"invite\"] #oak .front { animation: doorHint 12s ease-in-out 2.4s infinite; }\n@keyframes doorHint { 0%, 10%, 30%, 50%, 100% { filter: brightness(1); } 20%, 40% { filter: brightness(1.45) drop-shadow(0 0 10px #ffe19c); } }\n@media (prefers-reduced-motion: reduce) { [data-scene=\"invite\"] #oak .front { animation: none; } }\n#paper .script img { animation: inkBloom 3.6s ease-out both; }\n#paper .script::after { display: none; }\n@keyframes inkBloom { 0% { opacity: 0; filter: blur(2px); } 55% { opacity: .65; filter: blur(.7px); } 100% { opacity: 1; filter: blur(0); } }\n@media (prefers-reduced-motion: reduce) { #paper .script img { animation: none; } }\n#paper .script svg { display: block; width: 100%; height: auto; mix-blend-mode: multiply; }\n.ink-pen { stroke-dasharray: 1; stroke-dashoffset: 1; animation: traceInk 8s linear forwards; }\n.ink-finish { opacity: 0; animation: inkFinish .8s ease-out 7.6s forwards; }\n@keyframes traceInk { to { stroke-dashoffset: 0; } }\n@keyframes inkFinish { to { opacity: 1; } }\n@media (prefers-reduced-motion: reduce) { .ink-pen { animation: none; stroke-dashoffset: 0; } .ink-finish { animation: none; opacity: 1; } }\n.ink-pen { animation-duration: 3.6s; } .ink-finish { animation-duration: .5s; animation-delay: 3.3s; }\n#art { transition: translate 1.8s ease; }\n[data-scene=\"invite\"] #art { translate: 14vw 2vh; }\n[data-scene=\"invite\"] #voice { left: 64%; width: min(70vw, 22em); }\n#art::before { content: \"\"; position: absolute; left: 51%; top: 50%; width: 17%; height: 23%; background: linear-gradient(to bottom, rgba(255,225,156,.24), rgba(255,222,148,.08) 65%, transparent); clip-path: polygon(48% 0, 52% 0, 100% 100%, 0 100%); filter: blur(7px); pointer-events: none; }\n#art::after { content: \"\"; position: absolute; left: 59.45%; top: 50%; transform: translate(-50%, -50%); width: 1.6%; aspect-ratio: 1.4; border-radius: 50%; background: #fff1c7; box-shadow: 0 0 7px 3px rgba(255,218,145,.5); pointer-events: none; }\n@media (prefers-reduced-motion: reduce) { #art { transition: none; } }\n/* 旅途胶片：以原场景为素材，保留触摸滑动和键盘按钮。 */\n.reel-overlay { position: fixed; inset: 0; z-index: 9999; display: grid; place-items: center; padding: 18px; box-sizing: border-box; background: rgba(3, 15, 28, .82); backdrop-filter: blur(10px); color: #f9f0dc; animation: reel-arrive .6s ease both; }\n.reel-panel { position: relative; box-sizing: border-box; width: min(800px, 100%); max-height: calc(100dvh - 36px); overflow: auto; padding: clamp(22px, 4vw, 42px); border: 1px solid rgba(234, 222, 193, .35); border-radius: 16px; background: linear-gradient(145deg, #182e3b, #0b1c2b); box-shadow: 0 20px 70px #0009; text-align: center; }\n.reel-panel h2 { margin: 6px 0; font: 400 clamp(24px, 5vw, 36px)/1.2 Georgia, serif; letter-spacing: .12em; }\n.reel-kicker { margin: 0; font: 11px/1.4 Georgia, serif; letter-spacing: .28em; color: #dbcaa6; }\n.reel-note { margin: 8px 0 20px; font-size: 13px; color: #d3d8d4; }\n.reel-close, .reel-nav button { border: 1px solid #e7d8b777; border-radius: 50%; background: transparent; color: #f6ebd6; cursor: pointer; width: 38px; height: 38px; font-size: 20px; }\n.reel-close { position: absolute; right: 14px; top: 14px; }\n.reel-strip { display: flex; gap: 12px; overflow-x: auto; overscroll-behavior-inline: contain; scroll-snap-type: x mandatory; padding: 21px 14px; background: repeating-linear-gradient(90deg, #d7c8a3 0 10px, transparent 10px 22px) top/100% 6px repeat-x, repeating-linear-gradient(90deg, #d7c8a3 0 10px, transparent 10px 22px) bottom/100% 6px repeat-x, #111a21; scrollbar-color: #b8a885 #17242d; }\n.reel-strip figure { flex: 0 0 min(68vw, 290px); margin: 0; padding: 7px 7px 11px; box-sizing: border-box; scroll-snap-align: center; background: #e5ddc7; color: #4b4a42; box-shadow: 0 5px 18px #0006; }\n.reel-strip img { display: block; width: 100%; height: clamp(145px, 27vh, 230px); object-fit: cover; }\n.reel-strip figcaption { padding-top: 9px; font: 12px/1.3 Georgia, serif; letter-spacing: .14em; }\n.reel-nav { display: flex; justify-content: center; align-items: center; gap: 22px; margin-top: 16px; font-size: 12px; color: #d5d7ce; letter-spacing: .1em; }\n.reel-overlay button:focus-visible, .reel-strip:focus-visible { outline: 2px solid #f4d996; outline-offset: 3px; }\n@keyframes reel-arrive { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }\n@media (prefers-reduced-motion: reduce) { .reel-overlay { animation: none; } }\n/* 一颗星唤回其余星光 */\n#quest-star { position: absolute; z-index: 40; left: 50%; top: 55%; transform: translate(-50%, -50%); width: 48px; height: 48px; padding: 0; border: 0; border-radius: 50%; color: #fff3c4; background: radial-gradient(circle, #fff9d9aa, #e5b66a44 35%, transparent 72%); font-size: 25px; cursor: pointer; text-shadow: 0 0 9px #ffeab6, 0 0 24px #eec57b; animation: quest-glow 3s ease-in-out infinite; }\n#quest-star:focus-visible { outline: 2px solid #fff3c4; outline-offset: 3px; }\n@keyframes quest-glow { 0%, 100% { opacity: .78; filter: brightness(.9); } 50% { opacity: 1; filter: brightness(1.35); } }\n.star-burst { position: absolute; inset: 0; z-index: 39; pointer-events: none; overflow: hidden; }\n.star-burst i { position: absolute; left: 50%; top: 55%; color: #ffefc0; font: normal 22px/1 Georgia, serif; text-shadow: 0 0 8px #fff4cf, 0 0 22px #f4c975; animation: star-fly 3s ease-out both; }\n.star-burst i:nth-child(1) { --x: -32vw; --y: -28vh; }\n.star-burst i:nth-child(2) { --x: -22vw; --y: -37vh; animation-delay: .1s; }\n.star-burst i:nth-child(3) { --x: -10vw; --y: -30vh; animation-delay: .18s; }\n.star-burst i:nth-child(4) { --x: 0vw; --y: -40vh; animation-delay: .06s; }\n.star-burst i:nth-child(5) { --x: 12vw; --y: -32vh; animation-delay: .15s; }\n.star-burst i:nth-child(6) { --x: 23vw; --y: -39vh; animation-delay: .24s; }\n.star-burst i:nth-child(7) { --x: 32vw; --y: -25vh; animation-delay: .12s; }\n@keyframes star-fly { 0% { opacity: 0; transform: translate(-50%, -50%) scale(.25); } 20% { opacity: 1; } 75% { opacity: .95; } 100% { opacity: 0; transform: translate(calc(-50% + var(--x)), calc(-50% + var(--y))) scale(.65); } }\n@media (prefers-reduced-motion: reduce) { #quest-star, .star-burst i { animation: none; } .star-burst { display: none; } }#quest-star {top:65.6%;color:transparent;background:transparent;text-shadow:none;animation:none;}\n\n/* Marginal controls leave the illustration unobstructed. */\n:is(header button,footer a,footer #skip,#actions button) {border:0;box-shadow:none;background:transparent;backdrop-filter:none}\nfooter #skip {font-size:12px;letter-spacing:.16em;color:#efe4cfbc;text-shadow:0 1px 5px #000;padding-inline:8px}\n#copy #actions button {font-size:15px;position:relative;letter-spacing:.14em;padding:8px 14px;color:#ffedc8;text-shadow:0 1px 6px #10080a;border:0;border-radius:0;background:transparent;box-shadow:none}\n#copy #actions button:after {content:'';height:1px;background:linear-gradient(90deg,transparent,#ddc18b,transparent);position:absolute;bottom:4px;left:2%;right:2%;transition:transform .35s}\n#copy #actions button:hover:after {transform:scaleX(1.16)}\n#story {font-size:clamp(15px,1.32vw,21px);letter-spacing:.09em;color:#fff5e4}\n#experience:is([data-scene='greet'],[data-scene='play'],[data-scene='chase'],[data-scene='escapeStar'],[data-scene='look']) .shade {opacity:.88;background:linear-gradient(transparent 68%,#130908c2)}\n#experience[data-scene='globe'] #actions {gap:2px}\n#experience[data-scene='globe'] #actions button {font-size:clamp(13px,1.02vw,16px);padding-inline:8px;letter-spacing:.05em}\n#experience[data-scene='globe'] #title {font-family:Georgia,'Times New Roman',serif;line-height:1.14;letter-spacing:-.035em}\n#experience[data-scene='globe'] #story {font-size:clamp(13px,1.1vw,18px);color:#ded4c4}\n@media(min-aspect-ratio:6/5){\n #experience[data-scene='globe'] #copy {left:6%;width:38%;bottom:37%}\n #experience[data-scene='globe'] #title {font-size:4.08vw}\n}\n@media(max-aspect-ratio:6/5){\n #experience[data-scene='globe'] #copy {bottom:max(3.3dvh,env(safe-area-inset-bottom));width:95%}\n #experience[data-scene='globe'] #story {margin-bottom:.3em}\n #experience[data-scene='globe'] #actions button {padding-inline:6px;font-size:12px}\n}\n.reel-panel {border:0;background:transparent;box-shadow:none}\n.reel-overlay {background:radial-gradient(ellipse,#152731e0,#01060af5)}\n.reel-strip {scrollbar-width:none;box-shadow:0 18px 55px #0204098c}\n#paper {background:linear-gradient(175deg,#f6efe0,#fffcf4 58%,#f6f0e4)}\n#paper .script {mix-blend-mode:multiply}\n#art::before {opacity:.34}\n#art::after {box-shadow:0 0 9px 3px #ffd68857,0 0 29px 8px #ffb64a5e}\n#theatre,#touch{position:absolute;inset:0;width:100%;height:100%;border:0;background:transparent;padding:0;display:block}\n#field{cursor:pointer}\n#touch:focus-visible{outline:1px solid #efd89c77;outline-offset:-6px}\n#experience.in-paper #copy{bottom:max(3vh,env(safe-area-inset-bottom));width:min(90%,760px)}\n#experience.in-paper #story{font:400 clamp(16px,1.48vw,23px)/1.8 'Songti SC',STSong,'Noto Serif CJK SC',serif;margin:0 auto .2em;letter-spacing:.065em;max-width:26em}\n#experience.in-paper .shade{opacity:1;background:linear-gradient(transparent 67%,#07080caa)}\n#experience.in-paper:is([data-scene=\"play\"],[data-scene=\"look\"],[data-scene=\"flight\"],[data-scene=\"miss\"],[data-scene=\"portal\"],[data-scene=\"petals\"]) .shade{opacity:0}\n#experience.in-paper #actions button{font-size:clamp(15px,1.36vw,19px);letter-spacing:.26em;color:#fff1d4}\n.in-paper #actions button:before{content:'✦';display:inline-block;font-size:.68em;padding-right:.7em;color:#ffe4a7;animation:lightmark 2s ease-in-out infinite alternate}\n@keyframes lightmark{from{opacity:.5}to{opacity:1;filter:drop-shadow(0 0 4px #fff1bf)}}\n@media(max-aspect-ratio:4/5){\n #experience.in-paper #copy{bottom:max(10dvh,env(safe-area-inset-bottom))}\n #experience.in-paper #story{max-width:14.5em;text-wrap:balance}\n #experience.in-paper .shade{background:linear-gradient(#05091880,transparent 18% 74%,#05091780)}\n}\n@media(max-height:480px){#experience.in-paper #copy{bottom:6px}#experience.in-paper #story{font-size:14px}}\n#experience[data-scene=\"invite\"] #copy {top:max(14px,env(safe-area-inset-top));bottom:auto;width:auto}\n#experience[data-scene=\"invite\"] #actions button{border:0;background:none;font-size:13px;letter-spacing:2px;padding:8px 12px;color:#f4e4c4}\n#experience[data-scene=\"invite\"] #actions{gap:3px}\n#experience.running:not([data-scene=\"globe\"]) #actions,#experience.running #skip{display:none}\n#experience.running:not([data-scene=\"globe\"]) #touch{pointer-events:none}\n#experience.running #voice{opacity:0}\n#experience.running #story{padding:.35em 1em;text-shadow:0 1px 7px #000,0 0 14px #000}\n@media(max-width:540px){#experience[data-scene=\"invite\"] #copy{width:65%;top:12px}}\n.reel-strip figcaption{white-space:normal;max-width:48ch;overflow-wrap:anywhere;line-height:1.65}\n@keyframes lamplight{0%,100%{filter:brightness(1)}45%{filter:brightness(1.35) drop-shadow(0 0 8px #ffcd80)}}\n#experience:is([data-scene=near],[data-scene=invite]) #oak .front{animation:lamplight 2.4s ease-in-out infinite}\n#experience.in-paper #story{font-family:'Songti SC','STSong',serif;text-shadow:0 1px 4px #170900,0 0 14px #1b0800,0 0 18px #1b0800}\n#experience.in-paper #actions button{padding-block:10px}\n#experience.in-paper #copy{bottom:max(2.6dvh,env(safe-area-inset-bottom))}\n@media (prefers-reduced-motion:reduce){#experience:is([data-scene=near],[data-scene=invite]) #oak .front{animation:none}}\n\n#experience[data-scene='invite'] #sound.wakeup::after{content:'轻触画面开启音乐';font-family:'Songti SC',serif;position:absolute;font-size:12px;letter-spacing:.1em;top:100%;width:max-content;right:0;color:#ffecc2}\n#experience[data-scene=\"magic\"] #copy{bottom:max(1.5dvh,env(safe-area-inset-bottom));width:96%}\n#experience[data-scene=\"magic\"] #story{font-size:clamp(13px,1.23vw,19px);line-height:1.4;margin:0;padding:0;text-shadow:0 1px 4px #020622}\n@media(max-height:410px){#experience[data-scene=\"magic\"] #story{font-size:12px}}\n#hideWords{width:44px;height:44px;padding:10px;color:#fff0d1;opacity:.83}\n#hideWords svg{width:23px;height:23px;fill:none;stroke:currentColor;stroke-width:1.35;stroke-linecap:round}\n#hideWords[aria-pressed=false] .slash{display:none}\n#hideWords:hover,#hideWords:focus-visible{opacity:1;outline:1px solid #fff5d488}\n#experience[data-scene=globe] #copy{transition:opacity .36s,visibility .36s}\n#experience[data-scene=globe].quiet #copy,#experience[data-scene=globe].quiet footer{opacity:0!important;visibility:hidden;pointer-events:none}\n#name-star{position:absolute;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;padding:0;border:0;background:none;z-index:2;cursor:text;touch-action:manipulation}\n#name-star:focus-visible{outline:1px solid #ffdc85;outline-offset:4px}\n#engrave{color:#ffedce;background:none;border:none;max-width:96vw;overflow:visible;padding:0;margin:auto auto}\n#engrave::backdrop{background:rgba(22,8,5,.71);backdrop-filter:blur(8px)}\n#engrave h2{font:400 18px/1.6 'Songti SC',STSong,serif;letter-spacing:.16em;text-align:center;margin:0 auto .6em}\n.gold-token{position:relative;width:min(84vw,52dvh,332px);aspect-ratio:1;margin:auto}\n.gold-token canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}\n#engrave-input{position:absolute;left:23%;top:53%;width:54%;height:19%;transform:translateY(-50%);color:#522819;caret-color:#762718;border:0;background:none;outline:0;border-bottom:1px solid #9956177c;border-radius:0;text-align:center;font:italic 600 26px 'Kaiti SC',KaiTi,Georgia,serif;letter-spacing:0;padding:0}\n#engrave-input::placeholder{color:#835628b0}\n.engrave-keys{display:flex;justify-content:center;gap:32px}\n.engrave-keys button{font:400 16px/1.55 'Songti SC',STSong,serif;color:#ffedcf;letter-spacing:.16em;background:none;border:none;border-bottom:1px solid #e6c07985;padding:9px 6px}\n#engrave button:first-child{color:#d1bb9e}\n/* Keep the pickup hint off the star in shallow and portrait frames. */\n@media (max-aspect-ratio: 11/10) {\n  #experience.in-paper[data-scene=gift] #copy {bottom:32%}\n}\n@media (min-aspect-ratio: 11/10) and (max-height:490px), (min-aspect-ratio: 21/10) {\n  #experience.in-paper[data-scene=gift] #copy {bottom:47%}\n}\n#experience.in-paper[data-scene=gift] #actions button{text-shadow:0 1px 3px #160904,0 0 10px #160904}\n.letter-dialog,\n.composer {\n  --gold: #d5b77d;\n  --ink: #2c403a;\n  --fir: #204d42;\n  --ivory: #f4ecd9;\n  --accent: #785028;\n  font-family: 'Songti SC', 'STSong', 'Noto Serif CJK SC', Georgia, serif;\n}\n.letter-dialog {\n  position: fixed;\n  inset: 0;\n  width: 100%;\n  height: 100%;\n  height: 100dvh;\n  max-width: none;\n  max-height: none;\n  box-sizing: border-box;\n  border: 0;\n  margin: 0;\n  padding: 0;\n  background: transparent;\n  color: var(--ivory);\n  overflow: hidden;\n  z-index: 1000;\n}\n.letter-dialog::backdrop {\n  background: rgba(3, 10, 15, 0.67);\n  backdrop-filter: blur(4px);\n  animation: letter-receive 0.8s ease;\n}\n@keyframes letter-receive {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n.letter-stage {\n  width: 100%;\n  height: 100%;\n  display: grid;\n  place-items: center;\n  perspective: 1100px;\n}\n.letter-dialog button,\n.composer button,\n.composer a,\n.composer input,\n.composer select,\n.composer textarea {\n  font: inherit;\n}\n.letter-dialog button,\n.composer button {\n  cursor: pointer;\n}\n.letter-dialog :focus-visible,\n.composer :focus-visible {\n  outline: 2px solid #af843e;\n  outline-offset: 4px;\n}\n.letter-envelope {\n  width: min(74vw, 450px);\n  aspect-ratio: 1.62;\n  position: absolute;\n  filter: drop-shadow(0 20px 25px #02090c8c);\n  animation: envelope-hover 4s ease-in-out infinite alternate;\n}\n@keyframes envelope-hover {\n  to {\n    transform: translateY(-7px) rotate(0.7deg);\n  }\n}\n.envelope-inside,\n.envelope-face,\n.envelope-flap {\n  position: absolute;\n  inset: 0;\n  border: 1px solid #a38b5c;\n  box-sizing: border-box;\n  background: #d8c9a7;\n}\n.envelope-face {\n  background:\n    linear-gradient(32deg, transparent 49.6%, #ac976e 49.9%, #f6ebd1 50.15%, transparent 50.6%) left/50.3%\n      100% no-repeat,\n    linear-gradient(-32deg, transparent 49.6%, #ac976e 49.9%, #f6ebd1 50.15%, transparent 50.6%) right/50.3%\n      100% no-repeat,\n    linear-gradient(120deg, #e0d1ae, #f9efd7 52%, #e1d0ac);\n  clip-path: polygon(0 0, 50% 54%, 100% 0, 100% 100%, 0 100%);\n}\n.envelope-flap {\n  transform-origin: 50% 0;\n  clip-path: polygon(0 0, 100% 0, 50% 59%);\n  background: linear-gradient(176deg, #faf2df, #d5c29c 64%, #a58c61);\n  transition: transform 0.65s 0.25s ease-in-out;\n}\n.envelope-address {\n  position: absolute;\n  inset: auto 10% 14%;\n  text-align: center;\n  font-size: clamp(15px, 3vw, 21px);\n  letter-spacing: 0.16em;\n  color: #66563e;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.wax-seal {\n  position: absolute;\n  left: 50%;\n  top: 53%;\n  transform: translate(-50%, -50%) rotate(-8deg);\n  width: clamp(53px, 11vw, 73px);\n  aspect-ratio: 1;\n  border: 2px solid #8a3b31;\n  border-radius: 45% 52% 44% 49%;\n  background: radial-gradient(ellipse at 30% 20%, #ad5d49, #7c302c 62%, #4c2424);\n  color: #ebca8e;\n  font:\n    32px Georgia,\n    serif !important;\n  text-shadow: 1px 2px #54231f;\n  box-shadow:\n    inset 0 0 0 4px #913f31,\n    inset 0 0 0 6px #b6694b,\n    1px 4px 4px #5b38245c;\n  transition:\n    filter 0.3s,\n    opacity 0.35s,\n    transform 0.35s;\n}\n.wax-seal:hover {\n  filter: brightness(1.15);\n}\n.letter-hint,\n.letter-close {\n  position: absolute;\n  bottom: max(7%, env(safe-area-inset-bottom));\n  margin: 0;\n  letter-spacing: 0.13em;\n  font-size: 15px;\n}\n.letter-hint {\n  color: #f8ebcd;\n  pointer-events: none;\n}\n.letter-close,\n.composer .button,\n.composer .secondary,\n.composer .preview-toggle {\n  background: #182a30ec;\n  border: 1px solid #a48b5f;\n  color: #f2e8d4;\n  border-radius: 24px;\n  padding: 0.7em 1.6em;\n  line-height: 1.4;\n}\n.letter-close:hover,\n.composer .button:hover {\n  background: #30443d;\n}\n.letter-sheet {\n  position: relative;\n  box-sizing: border-box;\n  width: min(85vw, 490px);\n  height: min(66dvh, 620px);\n  display: flex;\n  flex-direction: column;\n  min-height: 0;\n  color: var(--ink);\n  --paper: #f5eedd;\n  --paper2: #ebe1c9;\n  --ink: #2f453b;\n  --accent: #967540;\n  box-shadow: 0 18px 50px #070d1452;\n  background:\n    repeating-linear-gradient(6deg, transparent 0 3px, #7b674908 4px, transparent 5px),\n    radial-gradient(ellipse at 28% 24%, var(--paper), var(--paper2));\n  padding: clamp(26px, 6vw, 48px);\n  border: 1px solid #c9b88d;\n  text-align: left;\n  isolation: isolate;\n}\n.letter-sheet::after {\n  content: '';\n  position: absolute;\n  inset: 10px;\n  border: 1px solid #ae936157;\n  outline: 1px solid #b39c713b;\n  outline-offset: 3px;\n  pointer-events: none;\n}\n.paper-champagne {\n  --paper: #fff6df;\n  --paper2: #efdfbc;\n  --ink: #624629;\n  --accent: #947136;\n}\n.paper-rose {\n  --paper: #f9eee5;\n  --paper2: #eadacb;\n  --ink: #643f40;\n  --accent: #996561;\n}\n.letter-head {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  color: var(--accent);\n  flex: none;\n  margin-bottom: clamp(12px, 3vh, 28px);\n}\n.letter-rule {\n  height: 1px;\n  flex: 1;\n  background: currentColor;\n  opacity: 0.4;\n}\n.letter-sprig {\n  font:\n    italic 32px/1 Georgia,\n    serif;\n}\n.letter-dateline {\n  font:\n    italic 14px/1.4 Georgia,\n    serif;\n  letter-spacing: 0.06em;\n}\n.letter-scroll {\n  position: relative;\n  min-height: 0;\n  overflow: auto;\n  overscroll-behavior: contain;\n  scrollbar-width: thin;\n  scrollbar-color: #bdaf8a transparent;\n  padding-right: 6px;\n}\n.letter-to {\n  font-size: clamp(20px, 4vw, 29px);\n  font-weight: 500;\n  line-height: 1.4;\n  letter-spacing: 0.05em;\n  margin: 0 0 1em;\n  color: var(--ink);\n  overflow-wrap: anywhere;\n}\n.letter-message,\n.letter-sign {\n  white-space: pre-wrap;\n  overflow-wrap: anywhere;\n  font-size: clamp(15px, 2.4vw, 17px);\n  line-height: 1.9;\n  letter-spacing: 0.04em;\n}\n.letter-sign {\n  text-align: right;\n  margin-top: 1.8em;\n  color: var(--accent);\n}\n.letter-photo {\n  display: block;\n  width: calc(100% - 20px);\n  height: auto;\n  margin: 24px auto 10px;\n  box-sizing: border-box;\n  border: 7px solid #fdf9ed;\n  box-shadow: 0 2px 8px #4536223b;\n  transform: rotate(-1deg);\n}\n.letter-voice {\n  display: block;\n  width: 100%;\n  margin: 18px 0 5px;\n}\n.letter-dialog .letter-sheet {\n  pointer-events: none;\n  visibility: hidden;\n  opacity: 0;\n  transform: translateY(35%) scale(0.4) rotateX(22deg);\n  transform-origin: center bottom;\n  transition:\n    transform 0.9s 0.42s cubic-bezier(0.18, 0.72, 0.22, 1),\n    opacity 0.65s 0.46s,\n    visibility 0s 0.44s;\n}\n.letter-dialog.is-opening .letter-sheet {\n  pointer-events: auto;\n  visibility: visible;\n  opacity: 1;\n  transform: translateY(-3%) scale(1);\n}\n.letter-dialog.is-opening .envelope-flap {\n  transform: rotateX(175deg);\n}\n.letter-dialog.is-opening .wax-seal {\n  opacity: 0;\n  transform: translate(-44%, -20%) rotate(12deg) scale(0.92);\n  clip-path: polygon(0 0, 88% 0, 46% 52%, 55% 58%, 29% 100%, 0 100%);\n}\n.letter-dialog.is-opening .letter-envelope {\n  animation: none;\n  opacity: 0;\n  transition: opacity 0.65s 0.85s;\n}\n.letter-dialog.is-folding .letter-sheet {\n  transform: translateY(22%) scale(0.48) rotateX(30deg);\n  opacity: 0;\n  transition:\n    transform 0.65s,\n    opacity 0.65s;\n}\n.letter-dialog.is-folding .letter-envelope {\n  opacity: 1;\n  transition: opacity 0.6s;\n}\n.letter-dialog.is-folding .envelope-flap {\n  transform: rotateX(0);\n  transition-delay: 0.3s;\n}\n.letter-dialog.is-folding .letter-close {\n  display: none;\n}\n.composer {\n  margin: 0;\n  color: #eadfc8;\n  background: radial-gradient(ellipse at 22% 26%, #183137, #0d1e28 38%, #080f19 85%);\n  min-height: 100vh;\n  color-scheme: dark;\n}\n.compose-layout {\n  min-height: 100svh;\n  box-sizing: border-box;\n  max-width: 1280px;\n  margin: auto;\n  padding: clamp(24px, 5vw, 68px);\n  display: grid;\n  grid-template-columns: minmax(290px, 1fr) minmax(330px, 1fr);\n  gap: clamp(40px, 8vw, 130px);\n  align-items: center;\n}\n.compose-copy {\n  max-width: 550px;\n}\n.compose-copy h1 {\n  font-size: clamp(31px, 4.2vw, 62px);\n  font-family: Georgia, 'Songti SC', serif;\n  font-weight: 400;\n  letter-spacing: 0.025em;\n  margin: 0.2em 0 0.35em;\n  text-wrap: balance;\n}\n.compose-copy .introline {\n  color: #c4cbc5;\n  line-height: 1.7;\n  margin: 0 0 24px;\n}\n.composer form {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 16px;\n}\n.composer label {\n  display: grid;\n  gap: 7px;\n  align-content: start;\n  color: #dbcfae;\n  font-size: 14px;\n  letter-spacing: 0.05em;\n}\n.composer .full,\n.composer details {\n  grid-column: 1/-1;\n}\n.composer input,\n.composer select,\n.composer textarea {\n  box-sizing: border-box;\n  width: 100%;\n  min-width: 0;\n  color: #f5eedf;\n  background: #14252c;\n  border: 1px solid #465550;\n  border-radius: 4px;\n  padding: 10px 12px;\n  font-size: 16px;\n}\n.composer input[type='file'] {\n  font: 13px/1.55 system-ui;\n  padding: 8px;\n}\n.composer input::file-selector-button {\n  background: #31423e;\n  color: #f4e7ce;\n  border: 0;\n  padding: 3px 7px;\n  margin-right: 7px;\n  border-radius: 2px;\n}\n.composer input::placeholder,\n.composer textarea::placeholder {\n  color: #97a5a0;\n}\n.composer textarea {\n  min-height: 120px;\n  resize: vertical;\n}\n.composer details {\n  border-block: 1px solid #56605b8c;\n  padding: 12px 0;\n}\n.composer summary {\n  cursor: pointer;\n  font-size: 15px;\n  color: #dfd1ac;\n}\n.compose-options {\n  padding-top: 14px;\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 13px;\n}\n.compose-actions,\n.share-actions {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  flex-wrap: wrap;\n}\n.composer .button {\n  background: #ded0ab;\n  color: #1f302c;\n  border-color: #ded0ab;\n}\n.composer .button:hover {\n  background: #f1e5c4;\n}\n.composer .button:disabled {\n  opacity: 0.55;\n}\n.composer .secondary,\n.composer .preview-toggle {\n  padding: 0.55em 1em;\n  background: transparent;\n  font-size: 14px;\n}\n.composer .preview-toggle {\n  display: none;\n}\n.compose-error,\n.compose-status {\n  font-size: 14px;\n  line-height: 1.65;\n}\n.compose-error {\n  color: #ffc9ae;\n}\n.compose-status {\n  color: #d1c4a3;\n}\n.compose-preview {\n  position: sticky;\n  top: 30px;\n  align-self: center;\n  display: grid;\n  place-items: center;\n}\n.compose-preview .letter-sheet {\n  width: min(100%, 460px);\n  height: min(67vh, 625px);\n  transform: rotate(1.25deg);\n}\n.compose-preview-caption {\n  margin: 19px 0 0;\n  color: #c8bc9d;\n  font-size: 14px;\n  letter-spacing: 0.18em;\n}\n.composer .share-output {\n  margin-top: 18px;\n  display: grid;\n  gap: 10px;\n}\n.composer .share-output[hidden],\n.composer [hidden] {\n  display: none;\n}\n.composer .share-output a {\n  color: #eddfba;\n  text-underline-offset: 4px;\n  font-size: 14px;\n}\n.composer .share-link {\n  height: 74px;\n  min-height: 74px;\n  font-size: 13px;\n  word-break: break-all;\n}\n@media (max-width: 760px) {\n  .compose-layout {\n    grid-template-columns: 1fr;\n    max-width: 560px;\n    gap: 25px;\n  }\n  .composer .preview-toggle {\n    display: inline-block;\n  }\n  .compose-preview {\n    display: none;\n    position: static;\n  }\n  .compose-layout.mobile-preview .compose-preview {\n    display: grid;\n  }\n  .compose-copy h1 {\n    font-size: 36px;\n  }\n  .compose-options {\n    grid-template-columns: 1fr;\n  }\n  .compose-preview .letter-sheet {\n    width: 100%;\n    transform: none;\n  }\n  .compose-preview-caption {\n    margin-bottom: 20px;\n  }\n}\n@media (max-height: 500px) {\n  .letter-dialog .letter-sheet {\n    height: 73dvh;\n  }\n  .letter-stage .letter-close,\n  .letter-stage .letter-hint {\n    bottom: 2%;\n  }\n  .letter-envelope {\n    max-width: 47vh;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .letter-dialog *,\n  .letter-dialog::backdrop {\n    animation: none !important;\n    transition: none !important;\n  }\n}\n#preview-host {\n  width: 100%;\n  display: grid;\n  place-items: center;\n}\n\n/* The envelope and letter are two sides of the same winter stationery. */\n.letter-envelope {\n  width: min(82vw, 478px);\n  filter: drop-shadow(0 22px 36px #02091299);\n}\n.envelope-inside {\n  background: repeating-linear-gradient(45deg, #d6aa63 0 5px, #ebcf98 5px 7px);\n}\n.envelope-face {\n  background:\n    linear-gradient(32deg, transparent 49.5%, #121a1a 49.8%, #b8975b 50%, transparent 50.4%) left/50.3% 100%\n      no-repeat,\n    linear-gradient(-32deg, transparent 49.5%, #121a1a 49.8%, #b8975b 50%, transparent 50.4%) right/50.3%\n      100% no-repeat,\n    radial-gradient(ellipse at 50% 100%, #164e44, #052e2b);\n  border-color: #b19057;\n}\n.envelope-flap {\n  background: linear-gradient(176deg, #145145, #04372e 64%);\n  border-color: #6b7750;\n}\n.envelope-flap:after {\n  content: '';\n  position: absolute;\n  inset: 0;\n  background:\n    linear-gradient(35deg, transparent 49.6%, #dfc18a9e 49.8%, transparent 50.2%) left/50% 91% no-repeat,\n    linear-gradient(-35deg, transparent 49.6%, #dfc18a9e 49.8%, transparent 50.2%) right/50% 91% no-repeat;\n}\n.envelope-address {\n  color: #f7dfb1;\n  font-size: clamp(16px, 3.8vw, 22px);\n  bottom: 12%;\n}\n.wax-seal {\n  display: grid;\n  place-items: center;\n  background: radial-gradient(ellipse at 35% 16%, #cb442c, #921b1d 59%, #681920);\n  border-color: #a83820;\n  box-shadow:\n    inset 0 0 0 4px #ac2c20,\n    inset 1px 1px 2px 6px #ed8656,\n    1px 5px 7px #050a09a8;\n}\n.wax-seal svg {\n  width: 90%;\n  color: #ffe3a0;\n  filter: drop-shadow(0 1px 1px #651011);\n}\n.letter-sheet {\n  width: min(91vw, 530px);\n  height: min(74dvh, 680px);\n  padding: clamp(26px, 6.8vw, 49px);\n  padding-top: clamp(24px, 4.8vh, 39px);\n  padding-bottom: clamp(39px, 6vh, 52px);\n  box-shadow:\n    0 14px 40px #050e1766,\n    0 2px 0 #917b4c;\n  border: 1px solid #b29460;\n}\n.paper-pine {\n  --paper: #fffdf3;\n  --paper2: #f6efdc;\n  --ink: #153e37;\n  --accent: #9b402b;\n}\n.letter-sheet::after {\n  inset: 12px;\n  outline: none;\n  border: 1px solid #ad823c70;\n  border-radius: 2px;\n  z-index: -1;\n}\n.letter-art {\n  inset: 0;\n  position: absolute;\n  pointer-events: none;\n  z-index: 1;\n}\n.bough {\n  position: absolute;\n  top: 0;\n  left: 0;\n  width: 27%;\n  max-height: 15%;\n}\n.bough + .bough {\n  top: auto;\n  left: auto;\n  bottom: 0;\n  right: 0;\n  transform: rotate(180deg);\n  width: 22%;\n}\n.letter-head {\n  height: clamp(39px, 7.8dvh, 68px);\n  margin: 0 0 14px;\n  gap: 0;\n  justify-content: center;\n  position: relative;\n}\n.postage {\n  position: absolute;\n  width: 25%;\n  right: -4%;\n  top: -20%;\n  max-height: 125%;\n}\n.letter-dateline {\n  font-size: clamp(11px, 2.8vw, 14px);\n  font-variant-numeric: oldstyle-nums;\n  letter-spacing: 0.065em;\n  position: relative;\n  top: 6%;\n  color: #8c6b43;\n}\n.letter-sprig,\n.letter-rule {\n  display: none;\n}\n.letter-scroll {\n  padding-right: 4px;\n  scrollbar-width: thin;\n  outline: none !important;\n}\n.letter-to,\n.letter-message,\n.letter-sign {\n  font-family: 'Kaiti SC', STKaiti, KaiTi, 'Songti SC', serif;\n}\n.letter-to {\n  font-size: clamp(21px, 4.4vw, 28px);\n  color: var(--ink);\n  letter-spacing: 0.07em;\n  margin-bottom: 0.73em;\n}\n.letter-message {\n  font-size: clamp(15px, 3.8vw, 18px);\n  line-height: 1.89;\n  letter-spacing: 0.05em;\n}\n.letter-sign {\n  padding-right: 11%;\n  font-size: clamp(17px, 4.1vw, 21px);\n  margin-top: 1.1em;\n}\n.letter-sign:before {\n  content: '—  ';\n  color: #c49452;\n}\n.letter-close {\n  bottom: max(3.2%, env(safe-area-inset-bottom));\n  background: #092b29c9;\n  padding: 0.55em 1.55em;\n  border-color: #dfbe83ad;\n}\n@media (max-height: 550px) {\n  .letter-head {\n    height: 28px;\n  }\n  .letter-sheet {\n    padding-top: 19px;\n    padding-bottom: 25px;\n  }\n  .letter-envelope {\n    max-width: 51vh;\n  }\n}\n.letter-envelope{cursor:pointer;animation:deliver 1.32s cubic-bezier(.21,.6,.14,1) both,envelope-hover 4s 1.33s ease-in-out infinite alternate}\n@keyframes deliver{\n 0%{transform:translate(-5vw,-17vh) scale(.04) rotate(-34deg);opacity:0}\n 32%{transform:translate(13vw,-6vh) scale(.34) rotate(18deg);opacity:1}\n 72%{transform:translate(-3vw,1vh) scale(.9) rotate(-7deg)}\n 100%{transform:translate(0,0) scale(1) rotate(0)}\n}\n.letter-dialog::backdrop{background:rgba(2,10,21,.42);backdrop-filter:blur(3px)}\n.letter-envelope .envelope-face{background:\nlinear-gradient(32deg,transparent 49.5%,#8d6e4e 49.9%,#fff5dc 50.4%,transparent 51%) left/50.2% 100% no-repeat,\nlinear-gradient(-32deg,transparent 49.5%,#8d6e4e 49.9%,#fff5dc 50.4%,transparent 51%) right/50.2% 100% no-repeat,\nvar(--fibres,none),linear-gradient(120deg,#d6b795,#ffefd3 48%,#dfc79f);border-color:#c6a278}\n.letter-envelope .envelope-flap{background:var(--fibres,none),linear-gradient(#fff2d7,#ebcfa7);border-color:#c6a278}\n.letter-envelope .envelope-address{color:#614834}\n@media(prefers-reduced-motion:reduce){.letter-envelope{animation:none}}\n.letter-message{font-size:clamp(15px,2.1vw,16px);line-height:1.9}\n.letter-to{font-size:clamp(19px,3vw,24px)}\n.letter-sign{font-size:17px}\n.letter-envelope .wax-seal{width:clamp(32px,8.6%,45px);box-shadow: inset 0 0 0 2px #ac2c20,inset 1px 1px 2px 3px #ed8656,1px 3px 5px #050a09a8;padding:0}\n#filmList>div{display:flex;align-items:center;gap:.45rem;margin:.7rem 0}\n#filmList img{width:48px;height:48px;object-fit:cover;border-radius:4px}\n#filmList input{min-width:0;flex:1}\n#filmList button{cursor:pointer;padding:5px;background:transparent;color:inherit;border:1px solid #baa16a80}\n#filmList button:disabled{opacity:.35}\n@keyframes waxglint{0%,100%{filter:brightness(1)}55%{filter:brightness(1.45) drop-shadow(0 0 8px #ffd585)}}\n.letter-dialog:not(.is-opening) .wax-seal,.letter-close{animation:waxglint 2.3s ease-in-out infinite}\n.composer .parcel-preview{align-items:center;grid-template-columns:minmax(112px,39%) minmax(0,1fr);gap:16px;cursor:text;padding:5px 0}\n.composer .parcel-preview canvas{display:block;width:100%;cursor:pointer}\n.parcel-preview span{display:grid;gap:7px;min-width:0}\n.parcel-preview small{font-size:12px;line-height:1.6;color:#bdc4b6}\n@media(max-width:490px){.composer .parcel-preview{grid-template-columns:37% minmax(0,1fr);gap:10px}.parcel-preview small{font-size:11px}}\n\n#lite-note{position:fixed;inset:0;background:radial-gradient(ellipse at 42% 29%,#155249,#072f2b 67%,#05211f);z-index:2000;color:#f6dfaf;display:flex;flex-direction:column;justify-content:center;align-items:center;font-family:Georgia,\"Songti SC\",STSong,serif;text-align:center}\n#lite-note h2{font-size:21px;letter-spacing:2px;font-weight:400;margin:16px 0 24px}\n#lite-note p{margin:0 0 1em;line-height:1.8;font-size:15px}\n#lite-note summary,#lite-note button,#gate button{font:inherit;color:#ffedc9;text-decoration:underline;text-underline-offset:6px;background:none;border:0;cursor:pointer;padding:12px}\n#lite-note details[open]{width:min(90vw,610px);padding:0}\n#lite-note details[open] summary{display:none}\n#lite-note article{font:16px/1.95 \"Songti SC\",STSong,serif;overflow:auto;text-align:left;background:#f8eed8;color:#382e28;max-height:67vh;max-height:67dvh;padding:24px;white-space:pre-line;border-radius:6px;overscroll-behavior:contain;-webkit-overflow-scrolling:touch}\n#lite-note article strong{font-weight:500;display:block;color:#973327;margin-bottom:10px}\n#gate{position:fixed;inset:0;z-index:980;background:#04191588;color:#fff1d1;display:grid;align-content:center;justify-items:center;gap:12px;font:15px/1.8 \"Songti SC\",STSong,serif;text-shadow:0 1px 6px #111;backdrop-filter:blur(6px)}\n#gate progress{width:175px;accent-color:#ffe4a0}\n#lite-note[hidden],#gate[hidden],#reconnect[hidden],#rescue[hidden],#create[hidden]{display:none!important}\n#lite-note.opened p,#lite-note.opened h2{display:none}\n#lite-note.opened #reconnect{display:none}\n#lite-note:not(.opened) #resume-note{display:none}\n#lite-note:not(.retry) #reconnect{display:none}\n#lite-note:not(.opened) details:not([open]){animation:later .2s 4s both}\n@keyframes later{from{opacity:0}to{opacity:1}}\n";
document.head.appendChild(sheet);
document.body.insertAdjacentHTML('beforeend',"\n    <main id=\"experience\" data-scene=\"invite\">\n      <div id=\"view\" aria-label=\"圣诞夜的三维场景\"></div>\n      <canvas id=\"theatre\" aria-hidden=\"true\" hidden></canvas>\n      <button id=\"touch\" type=\"button\" hidden></button>\n      <button id=\"name-star\" aria-label=\"在星牌上写名字\" type=\"button\" hidden></button>\n      <dialog id=\"engrave\" aria-labelledby=\"engrave-title\">\n        <form method=\"dialog\">\n          <h2 id=\"engrave-title\">在星星上写下名字</h2>\n          <div class=\"gold-token\"><canvas id=\"engrave-art\" width=\"640\" height=\"640\"></canvas><input aria-label=\"星牌名字\" id=\"engrave-input\" maxlength=\"16\" placeholder=\"写名字\" autocomplete=\"off\" spellcheck=\"false\"></div>\n          <div class=\"engrave-keys\"><button value=\"cancel\" type=\"button\" id=\"unwrite\">取消</button><button value=\"save\" type=\"submit\">写好了</button></div>\n        </form>\n      </dialog>\n      <div id=\"foyer\">\n        <div id=\"field\">\n          <div id=\"art\">\n            <div id=\"oak\">\n              <div class=\"hall\"></div>\n              <div class=\"front\">\n                <svg aria-hidden=\"true\" viewBox=\"0 0 120 210\" preserveAspectRatio=\"none\">\n                  <defs>\n                    <radialGradient id=\"lacquer\" cx=\".45\" cy=\".42\" r=\".74\">\n                      <stop stop-color=\"#ae2636\" />\n                      <stop offset=\".72\" stop-color=\"#8d1125\" />\n                      <stop offset=\"1\" stop-color=\"#520d1b\" />\n                    </radialGradient>\n                    <radialGradient id=\"knob\" cx=\".36\" cy=\".25\" r=\".77\">\n                      <stop stop-color=\"#fff5c5\" />\n                      <stop offset=\".54\" stop-color=\"#eab85f\" />\n                      <stop offset=\".9\" stop-color=\"#91502b\" />\n                      <stop offset=\"1\" stop-color=\"#db9755\" />\n                    </radialGradient>\n                    <linearGradient id=\"light\" x2=\".94\" y2=\".23\">\n                      <stop stop-color=\"#49030a\" stop-opacity=\".5\" />\n                      <stop offset=\".74\" stop-color=\"#ffbd93\" stop-opacity=\".08\" />\n                      <stop offset=\"1\" stop-color=\"#c97c6f\" stop-opacity=\"0\" />\n                    </linearGradient>\n                  </defs>\n                  <rect width=\"120\" height=\"210\" fill=\"url(#lacquer)\" />\n                  <rect width=\"120\" height=\"210\" fill=\"url(#light)\" />\n                  <g fill=\"none\" stroke=\"#d46955\" stroke-width=\".8\">\n                    <path d=\"M13 141 V64a47 47 0 0 1 94 0 V141 Z M13 151H107V195H13Z\" opacity=\".48\" />\n                    <path\n                      d=\"M12 142 V64a48 48 0 0 1 96 0 V142 Z M12 150H108V196H12Z\"\n                      stroke=\"#540919\"\n                      opacity=\".74\"\n                    />\n                  </g>\n                  <path d=\"M60 51 Q60 58 66 59 Q60 60 60 67 Q60 60 54 59 Q60 58 60 51\" fill=\"#fdcf79\" />\n                  <circle cx=\"60\" cy=\"59\" r=\"1.65\" fill=\"#a83227\" />\n                  <circle cx=\"20\" cy=\"133\" r=\"5.2\" fill=\"#4f0312\" opacity=\".71\" />\n                  <circle cx=\"20\" cy=\"131.5\" r=\"4.5\" fill=\"url(#knob)\" />\n                </svg>\n              </div>\n              <button aria-label=\"走近红门\" id=\"door\"></button>\n            </div>\n          </div>\n        </div>\n        <div id=\"paper\">\n          <div class=\"script\"><svg viewBox=\"0 0 940 166\" role=\"img\" aria-label=\"Lang may yer lum reek.\"><defs><mask id=\"ink-mask\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"940\" height=\"166\"><path class=\"ink-pen\" d=\"M123 26 C87 15 65 28 75 48 C79 58 91 63 104 65 C123 63 158 17 176 18 C192 19 173 48 151 66 C115 98 85 113 53 113 C32 114 25 110 28 104 C33 95 51 93 66 97 C92 103 118 121 137 117 C144 116 150 113 158 110 L142 91 C150 78 165 73 171 78 C175 84 161 99 151 100 C142 101 145 91 153 84 L172 77 C165 88 159 100 165 101 C171 102 180 94 186 86 L178 100 C187 89 195 77 202 77 C211 76 196 95 194 100 C202 103 210 87 217 79 C224 73 229 76 228 80 C223 90 216 98 220 101 C225 103 234 95 241 86 L244 78 C235 74 224 84 222 95 C221 103 228 104 238 96 C243 91 248 83 251 78 C245 92 237 110 228 124 C217 141 206 156 196 158 C183 161 188 151 198 141 C210 129 233 112 271 82 L286 100 C293 91 301 77 307 77 C314 76 305 92 299 100 C308 96 317 77 324 77 C332 76 320 94 317 100 C326 97 337 77 344 77 C352 76 341 95 340 100 C347 103 354 96 360 89 L375 78 C365 74 352 85 352 95 C351 104 360 104 370 95 C375 89 378 82 380 78 C373 90 366 100 372 101 C378 102 385 94 392 85 L392 78 C392 88 383 98 389 100 C396 100 404 91 412 80 C405 95 397 115 386 129 C376 143 366 154 359 151 C353 149 363 137 375 128 C388 118 411 103 427 87 L453 78 C447 89 443 99 447 101 C454 101 463 91 472 79 C465 97 456 116 446 130 C437 145 426 154 420 150 C414 146 424 135 437 126 C453 115 471 101 487 88 L487 94 C501 91 509 83 507 79 C505 73 492 82 487 94 C484 103 493 105 504 98 L504 99 C515 92 523 82 526 77 C530 74 531 81 528 84 C537 81 541 80 543 81 C540 90 530 98 535 101 C542 102 551 95 559 87 L596 91 C611 70 630 21 657 20 C670 20 635 65 616 83 C602 96 594 103 599 102 C606 103 615 94 622 85 L636 78 C629 89 622 99 627 101 C634 102 644 91 652 79 C644 94 641 101 646 101 C651 102 660 93 667 84 L667 100 C676 91 684 76 691 77 C698 77 690 93 684 100 C693 95 703 76 710 77 C718 76 708 95 704 100 C713 95 724 76 731 77 C737 78 729 94 727 101 C734 103 742 94 751 86 L751 100 C760 92 767 82 770 77 C774 74 777 79 773 84 C780 82 788 80 790 81 C785 90 779 99 783 101 C788 103 797 95 803 90 L803 94 C816 90 824 82 822 78 C819 75 808 82 805 91 C801 102 808 105 818 99 C824 96 830 91 834 85 L834 94 C847 90 855 82 853 78 C850 74 838 82 835 92 C832 102 838 105 848 99 L851 98 C865 76 886 22 908 24 C920 24 895 57 875 77 C865 87 858 95 855 101 L872 84 C881 79 887 77 892 78 C893 83 880 90 873 91 C879 91 881 102 886 102 C892 102 898 97 905 91 L905 99 L906 99\" pathLength=\"1\" fill=\"none\" stroke=\"white\" stroke-width=\"24\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect class=\"ink-finish\" width=\"940\" height=\"166\" fill=\"white\"/></mask></defs><image id=\"lettering\" width=\"940\" height=\"166\" mask=\"url(#ink-mask)\"/></svg></div>\n                    <span id=\"voice\"></span>\n        </div>\n      </div>\n      <canvas id=\"drift\" aria-hidden=\"true\"></canvas>\n      <div class=\"shade\"></div>\n      <div id=\"loading\" role=\"status\">正在点亮冬夜<progress max=\"100\" value=\"8\"></progress></div>\n      <header>\n        <button id=\"hideWords\" type=\"button\" hidden aria-label=\"隐藏文字\" title=\"隐藏文字\" aria-pressed=\"false\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M2 12Q12 -2 22 12Q12 26 2 12Z\"/><circle cx=\"12\" cy=\"12\" r=\"3.3\"/><path class=\"slash\" d=\"M3 3L21 21\"/></svg></button>\n        <button id=\"sound\" type=\"button\" aria-label=\"切换声音\" aria-pressed=\"false\" title=\"开启声音\">\n          <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\">\n            <path d=\"M9 17V6l11-2v11M9 9l11-2\" />\n            <ellipse cx=\"6\" cy=\"17.7\" rx=\"3\" ry=\"2.4\" />\n            <ellipse cx=\"17\" cy=\"15.7\" rx=\"3\" ry=\"2.4\" />\n            <path class=\"mute\" d=\"M3 3l18 18\" />\n          </svg>\n        </button>\n      </header>\n      <section id=\"copy\" aria-live=\"polite\">\n        <h1 id=\"title\"></h1>\n        <p id=\"story\"></p>\n        <div id=\"actions\"></div>\n      </section>\n      <footer>\n        <button id=\"skip\" hidden>跳过过场</button\n        ><a href=\"?edit\" id=\"create\" aria-label=\"写一封信\" title=\"写一封信\"\n          ><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\">\n            <path d=\"M2 6h20v13H2z M2 6l10 8L22 6M2 19l7-7m6 0 7 7\" /></svg\n        ></a>\n      </footer>\n    </main>\n    ");
window.__winterArt={"door":"data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAASABIAAD/4QBMRXhpZgAATU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAA6ABAAMAAAABAAEAAKACAAQAAAABAAAEEKADAAQAAAABAAAE+AAAAAD/7QA4UGhvdG9zaG9wIDMuMAA4QklNBAQAAAAAAAA4QklNBCUAAAAAABDUHYzZjwCyBOmACZjs+EJ+/8AAEQgE+AQQAwEiAAIRAQMRAf/EAB8AAAEFAQEBAQEBAAAAAAAAAAABAgMEBQYHCAkKC//EALUQAAIBAwMCBAMFBQQEAAABfQECAwAEEQUSITFBBhNRYQcicRQygZGhCCNCscEVUtHwJDNicoIJChYXGBkaJSYnKCkqNDU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6g4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2drh4uPk5ebn6Onq8fLz9PX29/j5+v/EAB8BAAMBAQEBAQEBAQEAAAAAAAABAgMEBQYHCAkKC//EALURAAIBAgQEAwQHBQQEAAECdwABAgMRBAUhMQYSQVEHYXETIjKBCBRCkaGxwQkjM1LwFWJy0QoWJDThJfEXGBkaJicoKSo1Njc4OTpDREVGR0hJSlNUVVZXWFlaY2RlZmdoaWpzdHV2d3h5eoKDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uLj5OXm5+jp6vLz9PX29/j5+v/bAEMAAQEBAQEBAgEBAgICAgICAwICAgIDBAMDAwMDBAUEBAQEBAQFBQUFBQUFBQYGBgYGBgcHBwcHCAgICAgICAgICP/bAEMBAQEBAgICAwICAwgGBQYICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICP/dAAQAQf/aAAwDAQACEQMRAD8A/mEC46d+lH1pAamHAI6nrmuuZ/Dt3uxucjjsaUZPPYUvcgemMVGc8rU2HuSggDj14pzZAqKpOtbIhxG85zn/AD+dIFPIP1qTaO1LtxwPpTLGgdxUoPOQenWmcjJ5phLY+Y9aDOaJ9y5pMBhgdqh6EKOe9SgfKc+vrQCWuopOabnAytOyRx2oIzyeKAk7oAcnLUpJ7VHh+386VCxOBzQQWGwFGOn1py5JJoHv3pWyAQBQS7EisB61KXGOT+FVMMDTxuLYbigiUCcH1/ClY44zUJ3c0vXk/rQRYepYjj+dNyQSTTsAd6afu5pXBDTluB0pRgYFMBb5qUH5Tu65oYmWAwJwe3vRux8vqKjXOc08d89qTiMTAxTf9rvTz8y0vAOfShITYqnccNUgAHA70IM/NS45zVGUtyXIPBqQFV+WoSwzg/8A66OeeazehJODnOKQkg4P+f1pgBxTh0561VxND1bqKQE4xTVPOetPGOecU0xkBU7vlpyqPx9qm2ZOPypxAXpQA1WODnjmrBJPHpTeKU9cUXJbF3YXioweozzSk4HHXNJkt7UmRa4v3RgZ/wA/jTRnbx1px3ZwfzoYEA0lIgYflGB685pckkY6Cjvk96eF7AfrScQJt3XdRubPHQ+9KU45547/AP66aFPcVT3IcRpXr7c08bgOOaAuTkc04AjrUOJdxSxP8qj5GT6Gnk9qbt28jvUvUSiIH9aa2M4FO9VFBX061XKJ+QmD0HTNSgHP15pBxmlxzx/Or5SXKzJ8EfKKGBIxTTz0pWBC1MkD8iMgjhqhPU4qcqT1pADk043G3bQgCkE+ooVSCc1Y2etKy56dM9asyD7q/LUYJzxTiSoxTDkjjigaHg8EZp4JK498fSow2Bx+dGefSlcpoVvkOB+FRFcdPWpdp+91pcf40m9BKVhPmAwPrVlTxz3qPjIqQjBJHPapgPmI2CsSB2NQkYOPepSvy9frUe0lsf5NEolJknTj8qsAgjjt71Wfnn8KBnHXFTbuQ12LDZAwO9Z7k4I/Opi2GyD0qJs9admhEK56L/OpWYjp2poI69MUcg80rGqdxO2fXpTV2k9afznGO/rQEJ56VXLoURHqRTVTB+tW9mOfeg+9JrqJz6DUG04HpTmJVcGlNIwyOeMUkgbsRkA4z9KcmVbrQQB/Omn72ec1Sj3GK7ZO0f8A6qaeRkfjTiSOfUUi7cHNU9DW+gzIHXr2pvFKc9etLjnFS13E11I+B+FRnJztqUgZI9ajKnoOn1qmi7jAvzYz9KkB2n5akIzgjtSkfNlqSixjANuW9silGeQPTNPOelRlsH5fpVWATdx+nNITnjPamnJzSMSKhsB5Y7eKjPBphc/dPFJux8v61ZTH5B49KUHtQfb/APXTWGBx+VAWY1sZJ/KoC3GDQ27Oc0AEAjr6imaqwNu3ZFGMNx608Zx81L0FAMOaTI6A00A45PJqPk/40GfKOLfmDSPy2aaQaWQFj8tAkiNs5+n4Uu7d0J6UFWB6UzJHbp/nFFje49mIqs4bP41ZwSP1qMrwSaAi7EA3L155p4bGc9R0oI52j603OOn50nqXJ3FOTUTDDYBqUsR2/Cm7RnGaYRXciOCcZphU9vWpTwf5UpDA+1BpcibcG47U1/XvUzLxmmMCQT1oG2NGCuCelDEHj06U1jxgCgjHWgp7AfTNITk0hJycCmsM8j/P60BFCscZGe1MPy4xmn8dfw/zzTMHPTHNTctM/9D+YNMZPqenpVjcVX73fGAcUwr0A7daiz8xz3rukfw64lhlIXcvft/jSHHB9R3pFbavNNCZyBknFSpAohxnb604EAYNMDYHJ79hmgY3E007jZOvPFSYGKgXrjNWAyngU0JyF69ahYc9M1IBik9cVSJkNwC2enpUuPl5qHIycmpM5GBTYrD8Z4/KgjPSnKeeR096RvmyRxikQBXjJNKMJwv40mDtxnpxRyPvUATrhj1+tSEA81EpJOBUgbrmgzaHAYpoBDYHalBznb+tOwMfUUrkbERJbJxRmpiuR82MVEwAbjpSWonIaDmnDnOaTjqT3p+ABg+tPlAFUNzg04gEfpQGIGacWwaYCA+nGKaeMnrn0o4YGhT8uKCZEhwaO1J1OKkIP3e3vQLmuIMg4JqTp1pMfMPTvUny96GO1xQAKZ1H0NDAg80hYZApNmTWpOpyf/r09tp4FIo/iHSpWwRx+VDEMAXH1zQcbePzpMZHNSKMDBoQrjAflyetSDJX5qUKB8w+mKdt49qBjQ2SRTwDnGOaQJzz9MVJgCk2ZzGYHf6GgDjGfpUpAIw1NGNwA5qbkJ2Ajn1pSBSkYJIpu7PI/GqQMUqBk4qHJz0/WrJPGAaZt2/MKTYhw4HtTzzwfSmAcYzS5POKSdgYEAcUmedzdPrS8d6aSSMGqiyG0wIHam4b1xQRmpCAMYz70nEsBz1/E0/YBxTMDPyfjmpMnH0pq5Mtg2AfjSYAGTTh6/pRtGCO/XNU3YwaHhR1NOAoXIWnjnrSkMjKkA+360bTmpvmHWkxn5elFwK/8f8ASpCu7nt2qRgCaDxkGpcwuU26/So+TwvrVl07imbONwpOYBtHb6fjTtq9x9KTb8vB4zTiwxgU76gKAMcflSHqeaUnHI47UpGBkelUMYMjr61ID3qPBI4qTPIobC4h6E96j9+9S5/v0h+98tCdybiAZ4PSm7f4j36VIBtpp6Z/Kk4lJkbKAc1CcggjipmHPX6VGecmnYExuAPeg5xnrT9uen60YLcDt60mzRbjMdTU4UdKjP3fxqYEdqT10LbGMMDHXmmNgHofzqQ7un5VGxOcMaTSQk7hlS3pUbED35xRuHUetB681V+wONw4780Mg6ilJyKaTjihjTI2bnIpMelPYqetG3nrxQzRSG4O7b/WkGe1Sgc5brSspGc/hTLRXYZPHWkyQc/1qfbtGWphGRkUiWtQAHP+NKo45HtSLgHJpdzHOaYWYrEHg/TNV2wDjtSucZHtTCx7UxqIrnv+lRZyeDTsZbI69MU1lIBpPuURHPWheelBzg0gXI4ouNImweaDnGB+dHIHzGnH1plK5XYZ4qP7vXvVkKME8/So2HcUFSZIB3oKE803dgECnkgnctBncjIwM01l+XipWz931zSYBGBQVzEIT1PXj/PNOwAMCg5IA9CcUHODjrQVF9CMjd0/KmnaRj8KczcU1hjn1oNEhjDa3BpCMj5f1pnck5poJX+lBXKOIBXHpULcYPapeBz396jJ2+9AJgp4zSYIye9NGRyelPyNtAmxuAB83Wk68fnQSoG0UjEn7xHFBoIfU0jEY4H51G7MKbvY0DFPGe5pCTnNN3DGR60E55FBokN3DrThkf8A16TAPFSYPc/rQaWGHH0pDnIpxAFNJG4DPekJM//R/mKC4Xvj2PNJjbkgA5BHIzVjI6fhShf4friu9o/h+5XXhsjt680x2+bJIwM9OKlbjK96r/xYx+BqHoApPysy8j1/yabkHk1ID1zjngj2phVo8ZHDcqT3FPmI3Hrg8nrU2cHC9cUzA5oB+bI9KtMmS7ljOV/SmkZHB6U3IC/0oGc8Ggdu4P8AKRgUnJ+b8KcemaAMrjNMlyJE+UeualGRkHpUaqen61IO4NIQmwdCaXbkAAmn8/w81IB6mgyc2R08DAO6nY9etOK557GkxuehGMg4zTxz7UbQPwoBJBB4oS0MpMQ5JweKYTg804grx+lM5PH9aYWEzzQWzimkZP40H86ClG5JnP59aOSc80xSCcA1Io/rQSKrAcCpO/4UBQDxTjyfw6UAxCScYqTofWmDgc8e9KG5496DFolyO/4U/du6/wA6gU5yD271IDn71ANWHcY5NINv8Xr1pSQ2BS9+RUia6kwY7cdj3p24ZJFQ8nHbnpS55xTEyUnnBPbNSRgA5J4qqW5/maljbOaZnOJdG3t37U5guM96gDnGfwqXceo+tZy3J5RBj86cCOg/Oo29f0pVPBJ4qUriaJWIP8qacDgcevNMDnv+dOznOa0UQHtgZzUY5bGPpT8fLnOaT3xinYQ8ED5c/jQRk9aRQc81MQOVHTvQwIGXk80mMDGakcc5H5Uwgjk0JGcgwRzSE4OKeRnimFepFDZMWHIOakyQM4poVjwTU23HWi5XON6Hd+FP4PDUhUk80rDacHmpciGxnU8VN8pGKgHJI/LmrIwBUuYNDWwBwaN+Bmh/u4zmoicnbxS52FiZWznNSlyeBVdc5zUmeSKcmmDHHcB/Kl5HPemnPfn8aGJCkA9alu5IjBSMk1G2OlKcn8aaVYjJ+lANCMDnK9O9OAGN1KPkGeuabuwTn8KqIJEo560E4pgJA460ZIU7vwzTbKGbsk9qOhzRml56UNgSZyMt+FIOPr/KogxI+lO560uYbRKWBGSai6r9KjIxz1pw96rm0JHBfWoyMH1NO35460cBj/KlfzHYUDHJoPAzSFwDg01WH17Yp8xSiNb1HrTwMLtHJpuOeT9KVhkZBph11HHgVEdw596mGMU3HBNOw7kG4nNNI3fe/wA/rUwXjnik24xjpS5e40xgAUYofDdac2Ac9aiJ/P61TDUTPFKORwe9OGDyOKNue1Kw0x3P/wBejmpAMfLio/XFDLTG4Jzn6UzaBy1Sggc1Gx6kUXKUmI3ynjnFQuQfrTxknFRnuKGzSw3PzdKeGyeah3Erk0mdvOaSeoybI6d801sAY700vn8utNJGcUxpCbe1J8ynFOA659acFBBJoC4wY6+gp/B4NJ0696cCBzQNMTjHp7Uxl7mp/lHU/hUZ56d6ZJH0OT+NGV65zSMGHPXPWkUdTj6UDHrjr60wHGc04DHI/KoTg/dPNFxqL2EY8ClLYIprHnimgY5I+tBqkLnj8f8APem8g084xim4BzigZHtAOc0w8dOe9SOo6UwAD8eKRSAjPJ61CVJyG7VYAxwPpSMo2kU0KSKmOmKOCcDpU+zHWo+hJoENJIHI9hTGGD1pzbuvU0wgk4P480x3Izu5B70YB5Y1Jhj+FLtHpQbkHHP8qjOd2enpVg4+6OPeoiOKLlJicnkU4jb3604L156/rSEY569hQ2bA55BB5qHOWHsaVunrUeQPmHrSE0f/0v5ityhsH6VIzevFQKcncBTupIzjjvXez+GeUccYP86jAw3XHJ5P+FNOduDwD/SoznOT61EmapWJDgEj9aehjA2sOv5g0ADb0wBn6/iajUMcn3qBXsTtlCBxyO3oab90ZHrUyyAoIpD8m7PHUE8Ej8O3emTIIZTGGDj+Fh0I/wA9u1aRCcdLoXHb1pCeopCM9TTgM1dyHqOOSMjt70q5zk9KVQQuD+dPoJAMQ3XjvTlGCMUzntUiKfvUCuWVOeKbyQSO3+fWlXmnfLt4qWZSiBOBzzQNwPWmgnJIFPIyc0yGKcfeo7cH8KXHIHemHO7K9fSmKwuMtupmAck/zpxBAwv40jHK8UDIyNvB5ppp5JPtzQwBPyjpQNsb0X3pykmmjr0p6oRQImXHWpwoz/U1CM54qfJOKLkOQ04NMwMccZqcpnGO9JtA5bt0oBW6FfbtbipgDu603HJNPAzyeMUDaFI2nIpOO3en57N34FRgFeP61E0ZXJlXuacwyuO9MXGTg9u9WU27TSWxEiDbj+VC5Ud6skfLmmYycsarnRm5ArZ61LuI4BpnI696DnqKT1Ex27I+bnFPyM/NUfbg09QTx6nvRyiHjGSc9adjHA6ZoAwNtOAyOeKonfYXaCKCGzwetNGcY9aUZAANMB4wOTUi+ntzUezJ+tSYOeDTM2xwUAZ96jZATmn4OcDmlAYVEmIj2gUYGMU5lPJ/Skxzg9ahPW4rjTipgQ3+Oaj5I+lOAAIHtRJgyTnPNIQOp57daTOPvc0jHDbhzUgJnB9T0qTnqetQMxP1pwcjpxSEgIzlqZgk/L+NP4zzTlH40xgnpUuBtz1PemBSTT8Nk57UhMVl29TTDjP0prtnioye57UwsSEjdyee9OLAECodxJzTCQn9aGVYlbkmmE00kj3puc9aLisSFyppSx5yfb6VAzE8mlBwME/jVN22G0LuwfpkCpsg4I61XGOtLuB+b9KUpXKUbk/bPpTuCvvTB0/+vTgTtOP50iGDKV49aawwMjmnFtw/nSkHkn6CgCvtPBXg809l2nPU09lwaYTgYH50AMY4J+lNLc4WnnqQe4qPGGzQtDSI/rkt6U4NgEjpUTHjIFPBI5qtwcSdSD1zz0oK7c+lIBleaeBk8enNX1MyIrk5PvQQQAG7dKcMk4oYntTtrctSIzzxjNR7cklRUvBOe9Nyc+1FjS4BR3oCjkijljx+dBA6j8qZNgY8/So2PGe1KxwCKj5YkEVLHFCEkttBprLg8dKnC859aXZzihlIrFdoprDjJqZ1PrQUz1qRymVWU01uvFSlSOfemlcjCnnNMCDB6HpTerYqUjI+lMIGapm6Y5R78U8jjg03BBzUqggbuv1pg9QIBXmo24GRSHdnmmEMGw34UrgMLZ6UpkYDI+lIV7L+NIVBHBobAcCeSacrAf41DjB46U7djpRcCUnHzHpUBOASevrTmOOM9aZlSSO9CKSuMbA4pwJHDelAT1pST26d6ZrcazHO0Hg0zHOKlbioyPlz3oBMQ+pqMnJwKlPtTNuO1AxQBtyKjY/3Twe9OcKOpqLHHWlbUY8gnPb1FNZR0FO+/wBaMEc/pTArkMadj/61Svtx7+1RkHFABjqaTGB9OnNSAZU9zTSMUFwZVY/eB/nTQCRT5B82KYBjGeOTQaICvY9KQ9Mk8dKcRg565qNhjpQa7kTEc49KrbiWFSsSTzx7U0jkZoLP/9P+YvaFODUgUZ4/zmkC85PfNSONvQ/lXfI/htMjEaknLAYBIBzyfT61A5z2A7E/41YH3M5J9R2xTZduSFbOehrKSNCKMlk2ZwN278aeDzxwM0wMeR3BIqZumc5x1IpCktA2jGOvUCrJYgngYYAFeo4/z1pqruGaVs4+X1/Sq7CjMryJtHmqcjoc9R7Ef1pgbk5+lPGdxK9f0+lN24O4Db6qf6e1aEXJMHI/z+FOAyST9MU2NldAyEMD0KnI/SrAU8k+tBD0BVA/E1YVMZqNcAc/hUuQo/rRczciRcA0hXAPvQgw1Lu7LSb0FYYRj5h2p2c0pORjsaaQ2ML/ADpogUknjBHXmmgY470o4/8A100jngcnjNMBzgUwg5we9PJwMenX/OaTORzSGLtGc0pQkZqReFyak/2hQxEPljHNM2kdqnUjmnEHqaZMnYhCk1OvWlUA/nTn4xg9aWxnKVxRTjge9N5xyaCQBkimIYy5zj8qcCQdpFO6kkd6QMM49aTYXFxkUhXHWn4zyafg/wAXfpUSkyWNC/lU6jHIHSmjgc1KhyOaLkN6DOefp0ppzVgcc9aZs4z71LMxvPcd6CDk81LjIwTSHHpWnKO4iqOn6VMAC3PNM54/SnLnPWqMpj9u04qTHHT8KTvUwxjH4UGdysn0pRznNTbVx/Wo8jJ9uKAD2/CnnJBaoixIOKUOMHNTIbRJuB7Gn42nJGc9aiJzwo496QFgMe9ZCJXOOOlRYxzSlsjNIG5xSGkSY4yD14pc4yc+1I2c/L6U08Lz3NAhWbHzDv2qJvvZH5U8qetIR2x+FK+ohpBOKkUfKd1SKMYFDL2xn9KaYDSMg455qQcEAfnSqnG7pQCRQRJhtIOF5pecZpeAdo6+tMbgcdD2oHyEMh6qahy33v0NStkcnvxSKpHB70FjeCMZqLOCR+FTkc4IphUcZ/GmhkRPXnHHNNB4xT2QA0oUnn8KRTQmM96Ta3X86lC4GPwp2CF5+maBKRAcdc0nJ4qcpRgCgbfYF6Y9KXOOnNHQZFMyfzoFa+pMW5yB7U48rz1qBSWbg4qcHOM9qYhpJxx3qPIBx1pTk8A8/wCfemoM9R0qhpCBe5/CmFcdeverSgnrTGT5j60hEOeMGnYwaCnJU0pUEYPNFwuPXjvUpGORzUBK/lUgOBn1qtWgH8n2ph4yx9cUFmxzTQMD8cUJsGJgZ3UvU7T+VHU4NPx/9eqUhpjCueaTHYU/IA469qQ98/pVsSZBgA9OlIE3ctxUpbgkUinPNI0THp976U7Bxn9KZk9M07JByKBtDSoU8c1C3JOKmOAf881EQB0pNg0VTxkVGODg1YcY/Gogvc81JQ3BIyaVk+XipSM9acOAF56UNstTKhyOtSc7MdKm+RvlNMY4JI6etPoaXIsYPce1BC9P1pHbPPTFNBzzURdhjiMc+tRuuB8ppxYk47d6axwMdO1WwGsAeQajcAdDmnHpx+PvTcZ4zz3pWsytBmOpo2fNkH8KkOA2BRnnPSrDYiAwSDTz1JqTAbJFNZSo5oHcrtx3pp96mZcniojwcZoLTAA5oIYGn5PU88UMMrweelBRAeRk0ijHOKXGGpgyW69KTAcF+XOe9DZydtLsJzjt/nrQCEJU5pJ2Cwwdc0YIPrTyMjjoaQk9aopEYyATmmEc5/SnZPIqPcSf0oKsDck+tMbnin4w3J696b1z7frTYR3uRA85/CkYc4p4zjj1phbj3pHRuiFwKrE/MB71O5BGB61DgDBB70MtLsf/1P5jyQp3d+1DDvn61Gc/xdaaeGw1eg2fw60Tbjg5GeKaTlR69D9O1R5yM1JuXG18hQOoHNS31Guwi7ghUcLn9amjfZyPTH+RUUfzNtJA44J4qUHjb0x61L3Gyyqryo5A5B9jnNNKg8UqNxtUDcTjP9P/AK9IcFvlz6YPWklrYxZG68cdKUkrhmGcVIVJPNL7CqtYVzr/AB7411v4j+Krnxn4jFkLy8EQm/s61js4P3MSwpthiARTsRc4+8ck8muPCgDjsaWPK5XqCehqQx8Fkzjv/wDX/wAalW0SIrzlOTnJ3bGgMB8w60vIHrTiPl+btRjqDVcvYzbFAGNp/OpBk8CouvrUo5zjiqSJYuzPJ6UrbeopQMj6Um3C9P8A69MjmIj6j/PtTgPX9KTrletL0GDQWITSZp+AO/HejdzkfSkZ7j1Rep/OpDkjI6ZqMAnApx54pWByFxTkLbjnimEZ6GmAZOeR7VVhJFrKgZznNJvXoKhBboakHHPrQS/MeQGpQAB+FPwCKApJ470EtkTAHjOSelKBg/yp+3PHP404oc/LzmlykuQBmxipOe+aYBgE96lUBqhxM2xo4988VYBAXOfaoFXtVlRke1NxBscgB60ELk804ADjvTCAO/PpVJEO9xCVH0pmSSO/tSEcU5BjmhImUh+QTj8Kk2he9Q4O7d17VMMAetDZmx3GOTxU4OR1qNR/FzTs4XPIqHPsAm9c8/So8Zb5KdtJ5zS7Pej2gkxpBzjqaTac469jUoQEAZ5pSOoFS5XHcZtbHP4YppGBknqaft4wOtGMEd+3NSBCMIxAFPXG6l2nd070FD0oGOAxk+tO4JyOc8UwBi2fT9aXOSD74NDEIRjkVIB379Kac4ORThnBPPNKxnJEoAFIwx83emgEcUuCeCKZV7CYyeOlOPA5pO+4fSnYP5UEyYzpnOc0pyVHfNI2D1PNAHagpysQ4Oefwp+3HSplQ55pWUAYFAOViFkyQGpBGTnNTMCRnHPSlC4Hzc5p3KGeWucjk44pvlp25qY+gFIvApBdkJUg7jTdv456VZK8c/lUZQkknigVyIjjA7mmEZ45zUuM8H86aExnmgbYwrkED6U1Rn5R9Kk5xnv0qMhgePpTBMUKqt/9epyAFBH41AMd+tO+bP0pvUjmGNgk4p65B2mkwG+vpUgAHvSuWS4XORTWweRSYJ9hmmuD1pANYA/NUeM/d6Up9felVTkk0DI9ozmpRxn6cUBQR83FKNoGT64phYaRyMjtSHHXvmnuDnj9aZjJOKpNWCwpOTlqB8i803jqaGyRk0c3QGrgcdqac5wPxpDuPbFJyx2/rVtisOOApagDGB60oX19e9J1PJqikxAPTvSlscUn3uD2pGAPNFhykDFcZFMYk089MCmMoFJotDGIx79qaAM4HWmklj9KOc59KRdiU4HygU1gRzQSoOSeaRwx9TTFYZjJxjnNKwAHPToaVR3JNJjPy46mkap+ZFgFsnn0qMqQOcjmrW3nAprLng0ynIgJBOe9Jxin7MDOaQgjjFDJkyIqM5H5019vbp/hU2Pkyar85/lRcUCU+o+lBQnAPelCjGT2pxQjnvTNCELj61IVLcUoXvmg5DcUNjZBjnCDrxUDjc3POBVlgfXHvUTLu4HWkVHcjAYDd/Ok6nk1YK4GPw+tQsAOaZfMRZ5wc0AgnHHFPbI59aTpzQUKcHkfTFAznIHtyaQ9cH6UmOQf0pNAOwmOOp9KjZl7dakPr+VRuMZJ/KmgIGJDY9ahxzt6VPjnPJpmwD/69NBcD8q8Uw4Zs9u9OPPJ4pAMdOlDY0iM45YelVzuINWjk/MBxTNobjig6IlLAxzxUT5P3avMB1HP+elQshOD056UPU1gz//V/mNZeOetN25PHNOxlsH/AD7UoDcgfSvQsfw3KQ3Gcnv6UqNyUbuMYpxUBuh9xSlQW+YEcYpMVyMEq3lr0J7/AI/lU2d3PTb196FTB3E9OvrSkLu5/CpaG5McuWBNaGFlUsxAYAde+OPzNUEHy8j2qaNyrbl6jpmld7GchSAenpTfm7U9/wC9wAc8A9PWoge/4VdiHIeBkVMrFfu9eeai6DHvSgtnApLuRIsABhkcHuv+FJtVhz+FJ+FBy5PrzzQQxygE5NSAYH9ah6cjmngkk5qiHceeuaRiBweRR0HzUZAzxmggiIH3sU/ad2P8/SkbOST+VOTOKDVvQcVowBQOOtMbIHrzxQZis4HbrTS+T+lNLb8nv0pgyOKCkrk4ORz9KfjJGeT7UwYYc81Mg70iXGw0YyAc1PjAx605RkU8ITnPPvQRJjcbTkjNSqPyxSBeOefaptvOB+NO5i7jcA5I70vy59D60oIJ47Ubcn5hSYhvy54p/uOKiwd2AOe1Sg5phYVR+XepQvYdB3pg6EeowKeBwMUCYuOCw9f8ioWyenfipWIHA/8A11AxPbqeKCYxsGNw5OO1Sd8mo25GD604Ak8UmiXEkOQcY71IBjgf59qRfQ1KRt+7+VKRAqtnP5YpS2M8ZqMfNx3qQtt+UVm9xpDgAoFPHGSe/fFR4xz61L1JY9qkmUezEC/Pz2pOckY604g9uaU5wD6UMZARjOO1P4249KTGWJXv0zQoPRuR+VFzNuzD60hBFSkZXNNJAouU2yLqM984oTnilIyee9PQANx0pC5WPVSR+mKcFA478ipcjGe4qPaCNwzRYl6bhtIOR+dD8E469zTuc0Et/DimSkKEBGPekOQcGgZPNIykjPeghxdyIgbsClXHCn8aaM9PWlU5YfXrUs0SbLQA6jrSOB/D1NIvJye/SlY/rVGtiIKF4qSThc+2KZnn1phPBB9KAsO+UZz1pg3n8+lNABHvUgBHHWgGicHnj0x/9ao2yRx+tP8AkA/SkG3GW60xPdFfb/D3POaACc4GTTmx+PSk5+7jnpTew27Bs79h1pjICPxqcDA+bPNR4XGc/gakLkDL/EO9KFxwe/YdqecdR+FICc5pticeooUn27Gn7OmfxoBO7mpTkdKQ7jWTHAqNlblvzqcA9u9N+YNgdOlBLlYrSJxgZz6U7aeh9Km2+nrzQeR+lBRDwRimEZOBU56ZGen6UwjpjjjvQaKQzcSNoHtUe0gcHrxUxGOGpu3nJoIbIiMHPWm4Yt7d6kbaBjue1NZeeKdx2E2c9evSlEeGFAznd71YXrnrT5nsIi8sj73WoyvzZP5VZb1PeoiCxq4bDIcZJHTtmk2kGpcc4btRhc57dKsGyMLimOO1WMgD+dNO3I7ikxqVisIxgmk2YGef8aufL1X/AD7VHsHTr9aLFc5XCg/eGeMUu3nFSqByBzSlcDjn3ouWmRnaBz+NR98jp0qU88f5/Go+nNAC4KtzSHBIox3z/k09TlcjntRYZF5fJFDKEHrUhwPx6VA3XNA0BAYZPaoiq9x0oYEjA6e1GQQQfpTNXEGCgfyppbg8UwNgilbrxnFA0hc4AXrTiu7jpTFAYfN+FScA570rDIevy4BpdoXp+tSlQDk96jORQwE2rnJPtULBeh60pJH+e9NOW69c07lJEWMtlqcVz/KnEYNB6evvQNu4wLgHd3phDAcgmpWAxnmkDg8GgtLrch5BJNBHrT2OevU1EwYj5e9BQwjjNRkfKSetTkdOOKaRjO78MUwWhAcAdKb0G0j61MR60w5PTrQNDTx078UwqQeafnd0601gxzjrQax2G7RmosAuD79KkyDkj6VGAS3PrTaLR//W/mV25XcMmm7cdetIOm0H8qXB616B/DDGbjv2+vBqfbuTA5P61ERjnFOB2ncvagCXaGJKg4ximBCWIAJPUAU8ng9QetRScjg/iKhu4XJNpYc8fSnLgjPpUattHv8A5/zmpjgDjnPt1qTOUewBs5GOv6H1qLkMQRSkdx2/zinYym4dF659P89KHK4MDkkKPzqQHbUS89Pwp/XIq0jOW5IOT83X0qdPeqyc5NSgnqR7VREnYmwOaYcbqTOc+9OT/wDVQRbqOIBGP1oIz8uaNrAfLz9PejaevNBLGkZXrmnc5AH40u30FLt7mkwFHOTUTIBz+lSDHT+dLnrjk0wKxQnp60u1u3HapwoA6c+1KVIGPWgfNcYoOOfxqXGTijaAeTS4Lc+lAm7k8fX8O1TgfhUAyDnFPJOST09KRHKSqBmnd8+vWmjgeue1Ifu4oIkTj06UjgdAfrUOSM/0qULzmmS0A9SPakA5wOtPwTnAoVMHJpXEAXPfmpMH7uKYMsTmpC2BTE2RSLx75pmDkcZqYAYP86aVx8yn2peRk5CqvJyM5pQig05QG4PHFP246UxNscq7vzqYgDNVlYhsVMWOKylcTQ0DOTT0X0qP5uamXK9Px96m4m7DwBktSAA5x3NN68ClPGMDGaGJO4qgkEUcAcc0jH1H1NJgjk/SkNvqIRu6VJgZzjrxTRkc08+/HvQJSAhR+PFRsexH0qQDK5PWmsM85oYXuhmM9qkC7eaUcjjr0pe2D16UAKDx74pcYyO1NU4GcUbgPzoTM5eYHJB9CaUZAxjvikJBPHbtSEseV+lMSRMoB4zTSAKAf4sU5jlaGaONyuFzyacFxy1KDkcUA8ZFIIod0GDz/wDWpMGl+lBPcdKC2MJA5FNwMZ9eKdkYJWjrkn0pszbe43q3H0FOZcAY/Gmn2+tOPJ5pBZseCB157UmOcntTN2AV/Kn9VANBdhmcnPb1p464H50uQO3tTc9OPai5Mn2He1Jg9qU9/wAuKd/D9O1A0iuU5PYUw4BwKnPXB71GRgnHIoKHADsakzzz9KjUY+UfjT88HFAh4yeOlOABBGahyc5FP3AAgdaBkuFI44xUZjUnPrTGPU/ypGbJoEKaiYDOfwpc5OBxTSc//qpjFZR1qJuOc8CpGPTjNRsfyz6UjOWrsM6t0p4wTk/lTCMdPXpSnOM/5FMaTDo3PQ1YVsZFU/mJyaevKk9KZpYn6nHSmcA5BpoJ5wM0hyRk9R2p3toTIDy2KaeBtxTipLdMUrgHj0q01YZGMk0Y5x+FLj1607vgd6TkRfUf254/X/CoyON3rUjLkYqM+gqzQUqc5Hek28HJwabnmmliD0oG/IcRx7ioSMnBHNJkg4HWl3Y/PrQUlcTnBAGaTGeBSNnd8p60Y+Un0pplJD+celQuvynNScnk5NMY5HSpbLSKxBAyaUA9MfjTwOT39qXB/pRY15iLYCT/AEpSPlPFKTt5P6UOcjjimSmJg4z/ACpCvQg/hSDdnvzRkgY5zmkXYd0HHWonGflzTyD0z1qJlP49KXMUlcj5yVHc0FcDOfwqRU65oKnGB9KqwiAnAy1HOPrSkH60Y9P1oGR9OT3o28mkOaVjg5HNBshpBH3hS4wM96Tk9fypv/6qLjH8beB9aZx0P0peeRj8qRgB057UAMbpgDrUeBz9Ke3ythaQZwWNADOoAxTG4zjntUpxjnqajbgYNMtMgkBXBWojkHjqalYHPPNRtyfTHFPmNEz/1/5jMhQTzUinI/zzVXdtJxyKmjY4z616LP4XLSjfndSkBOaXuP8AOakIA6jmpZE2QncOnQ9PanBQVP0oyDkevSpMDAPOR1FS2Z3Y5cdQFyBjBHFIykEBc+mB1NMRcDJzknA+nfNPc5Xn8DTcdDVablUq7BmXgDrmpYwyc4GPfv14pu3JHH+fSp40GCuR7D1qbX1JkyQhj1Of7ufQdqjJB5PeplG3oARjBzRKFznqD1IGKtszZCud2RU+MckdabwR0p6n5uaZnK4rJ37UoXJyOnSl5c4b8KXBzQSx4ODxU2CDk/SoVG0n3qYAkZx0oExOF4/CjaCacQSefpTTuxwKXMhDV+bg0pUDmjAAyevShhxQgAFC4V2CKSAzsCQqk4LEDJIA5OMn0Ga+nfj5+yT8Sf2dPDHhvxf42utJntvEkBe1WwuBM3mrukYKAM+UIDC5Z9p3SbMZRq+ZU+VxIhIIIKsOoIOQR7g12/iT4g+OfF9ja6b4n1jUr+C0iEMUNzdTSI2Jppw8qs7CWXzLiU+a4L4YjOABXNVhUc4OMrJb+Z6mDrYWNGrGtTbk17rT2fW/c4cdyBTh1+b8qQDJx69qkVMcGuo8XmH4POelIc9v/wBdSBTnkUoHOBUkggHb0xQq8nPapCu5eOKUHrgHHrTG2RleDilVWB46U4ccHvS7cdKleYmyUjIxS8bs9jxUQb5smpsg49aozkxdmBxTSMDJ7U8g9Mc5puOD70xPYYUyOPrTgBjAoZTgA01vl6fTFIgk2jbnv0pc85HHqKjBxwOamUKDkmhu2oDQMnFOzhiD+VJgcn3qUDJxWcpdCZeQDH3qf97pmlCLyaft4BHUdqgzYBdoJbtwKXgDLU8Bf8aaUBzmnYFcQbWqvIpY4qcDC8daay84pDjqR844+lTopI5//VTNvZafyF4pjSJdvzdqacZyPyqN2bj8qaBngc0uUlkhxTiBg7hSAA8/gc0ucCg0j3I2ywxUXQYNSFQBzTc88/SgiW4vTkdakHI9KaRgfjSDIJJ9aCuQkHoe4oJ46UmM8inHAwDTZVhnv2NL2/nSjg5bilG3bz+lIEgYADj/APXUDHccc1OTnmggZO7rQZuZCSCAT9KTIGe9PbIPAz9Kjx6+tA7X1FUAZbtilJxwevaombn2p/VgQc0GhIAAfenFT3pwxjPekJA60CY0nHANKenvnpSAAHd60/aeooM4saMBvmoJ/wDrUpGSSeBSYOCaDS+gOc43Co/daUlu/WkH60yUtbgPfqfSnHjg0wjOCPypd/OOooY+dCkYXIpjAnml/hyetITkZGc0ihpLFcUwbs4p2M8c0uPT8qbQhMY5P0p4XnI+lO7EflTR8ox3qRNagwGP0phGetOHPFKSMbh+VUUQlST9Kcc4p+CeTTXGG47cUAhgA708oCCcUnDcipCMLnNUn3Kk0RHC85/CnkknOOfaomYEY60ZOSAD+NQybDyAc01lBJNIWO7HekYcbufSqUgDaM4PNPwOGHNR9DnmkOaakZNajyQF470wkn+VJ2xRVxdzRIa2Rzj6U3cxocZ+vpTCcjNUVFaj2A27uv0qMgdTnFPBwOOajJJyR+VBtYM+nX3pRwPWosMxz+FPUnlaVgsLxt5/MU3AI60pX+Hp6Uu3PT/9dKwxvyjgg1E/P3c+lS8ioiN3FPmHcjIyeakwKYOc5HXipgoDfhQCYznJ/lTCCWzUrAdqixlvmpIuLFbgZb9KYUBwacQCMigZJ59KLGkV0HBVGcdfWon5PepXx/SmkAjOfaqAqMuCaRge/en8csf1pAMrg/hQAhCYwBTMBeB3pcAUwgr93mg0QzHHNNwQcCpSMrjvUZGOtAucMnH86XAHal6cetR8YyO3rQaJi8MvP0pjdd3Y0p/L1prjdzTGMLEHI7U3AJz1zTjkjBpmDgjvSHcYxzxUPf1zxUxwB6mmDaCCe5oLi7H/0P5iAoK/XvUife2mnBCePSpUi7mvRbP4YlJXHoMtg8YqZs9ajUHccipCcnPt2pWMqg1sDoKeCP4vSm+uaBlDuHapcSVIQ5VvWp9vOT+VJs4/DmnoBtO4444yKbJZE43AcD5eBgdsmnAj8emalVDu6dP84p8qDO5Qdv8An/PvUpalSegzBLEMeTz0/Slj3DHAx05pu0E5I7VL0IQHPHX1ptkCMgRgOoIyD6ex96TAIA9akLYVh69fw/wqBlZGx19D2NLmJ5ScjjmnYBHHWokyetTBfxzViashQOpIzUwHqcUxQR96nt97jnikzMTk8CgAk803qSe3pTgT0HWlFWATaSCPwpSPlx+lKMj1qUorcY607EuQxFDEDpxU2zJx6UgTPPpxU65Jxx6GghzZCsRHzd6ft5yOe1SnB46UAikQMIPelKHOakAJ5bk9KUL+n5VTQrkRDdfzpwyR05pVGcingAc1NgbGlQVyeozUZU96nYA03IPFTBdSeYYBjt9akUc5PJp+ADn8KkAGcfrUttGbepGAQMnqaTBHUZp7ccGmnOefzrRKw27g4wMk1Ds7k+1SnueaibIG6nYkULgnmjJB4wadgYyOtIq4yKzbYEiccGpuRzUGORmpgOTmp6C2LCj5e5qUAHLVCreuakyemKRk0KeelJ700sBxg0842g+tUnYQwjHU0vHWkOcEnpSHOc9u1SNRuPGM5/OlKgnPrUJXk+9PI4H60MTi0DAcH04xUbcHinkgr/KovegGPUHtUv8As1DuOcU8E9O9ADto6mhlVRkU/afWhsDigu2mpAwIJ204ZOCeO1BGBn35p3OTRcltjwpJ4PTpTygHJ71CGz0pST70ri1EINNJBO0UZxkntSZ7mmguwBwPegHucEmhskYPWkVeDmmwQvQkfhmmEHGDUhXOMZFDDHI/GkaXIinr9P8A61Jt/CpQO/WlIye1BYgBxijjGOuetOIzwKQABuOmKCJMAODnmpwPlx7VEiHOBxUwBBz2oM72G7Rt/Wmn2Bqfjv370w/MMDtQFyrtIPNKRzgfnU+AcZ/GoSmWLc0BcaF6GhgVp23+fFSAdhxQIq7c9+lHyg/NVgqo5HPNQspyScUGqYnCmg9c0wnBxQcjrzQNxJic+1MOSOacoyOakA4wOKB2ICMDDUnJ6fyqfaD+VNVMcn86psYgHHNIy8+9SYHWjHc1IiuE2tn8KeQ2DntTl5zmmkY5PU9qBTkQEdCKF+9k9alIB68elIy4G4c1V9LAhr56jrTcEjrTzweaaxxke1SMQqBSMAPzoJI6UuCw3fhTQNDCOM/hSkfKW96cFGNw/KkK5GK2GQH5juP0pDnpUhAPHpT8AgGmVsMKgjGMUwqQMkVZ29SKjPA70DuQlQCKYB1zVggGowueKBt2IwMc09jkcfjinY5xj/69NcDqKGWmJxy3rTCv8J70EYGTz6im57n9KQWDGOP1/wAilHHWo2JJ29hSH1BoSGLJgZ281A3vk5pSzHj1pmecAUy4PUeOBjrUmc9PSmLuzxxTiBgkClcpy1Ick+3NBzt59eadwRgetJnP3aZSGleCajIOOfrVhVyMf5NG05xUyYytsyOaeFGfwp5jycEcUpjZV4600x3ICOScYqIoenv1qwwOOfxqEBsc8+lMq4wpgYHNQuCHKirZ96jIAP8ASmClZEBXHPNNYEDBp5J54pOdpB5pFJsjwfzphGGPepAeOfwprrzkelBZXcY+YdfSoiScE+tSn1NREE8+tBSu9D//0f5lguPmUdanVflqFQw4AOB3qXaw+Yd+1egfwjJEuCB71HtKsR3NSoCwz+FSrFn60ENkGzJwfoKdtycmpimW49KVgoXmkNsqDg5/AirAVs57fzo27hkCnJt5DcDP60MBwQ4+vWrShTw/TofWoBnlcZz61JgnOOopOJHMRuhUcj6VTZ8ffOPSrxO8e3b29qqtFjO4HNTLQFMdlvLx6nv2qwgjc7Jc45wVHIPPOP5iq5QhR05/SnqCoz6UrdiebqSCModjjBHanjjAIzVlQHjIkzkDah7Kc8g/54qDlZCpGCOoq9RMkGAT3zRswSR2pwUscj8Ke6/NnH/16dySsRjlelGMcHrUjKSSRTOh5oYEi9MEVYAycf5zVUZ/PvT84Hy80zOUSYEDpT8g5FVgSe341JuCj+tJmZZRg2acoHb6VXHI5GKmUccZpgSgDGfWm/XNIBleaOAOuaBMMZyF/OpQFPJ4qAbgfrTtpHPWpb6GLJygz/SmEYzTlODzzSZO3FQnoCZLjC8UmQR9KjGaFODjFK4iUAHk01h8tPyDx1pjEHkdO9VKXYCNhxyOvFNwSMYqYqGOVprIcke3+RUXE2RKoJ4znpTuhyeaXaMGnqOMtQ2O4/HOfwp+0g0gAHPXNC55H61DZMiQLnjuKkxxzTVGBnHXqKk3AnBFUhLUiI3Ng07IHBoI5yOlGARkUEuOwjDIwDzRS47/AKUhwOKZegjL2NSYJGaTdj73PanYApMTSepCQ2D+VRketSHOTTMEHdQTvoAwAKn7Et1qBsk56e1PB3D8aBSZYIYgCoyvP6e1KNx5FOwemM+9Am7ibT1NOCDB/IU/gcH6UcAfpQFxPLUc0rL8uTwPapDyuBUZ54P5UkIhkAJIpMcZxUzJkH+dG3NMCIqeo6UjL0zUwBOQRx6UzG85PTtQAoVTRhRn34ppyBg5oUZP0oHcQLycUm3JyOvSpc46c+9KTjlRQF2RlM/nUyoAcEdab7n0pc8ZoFYayY575p4BGTSDGTS4/wD10BYUtnjH+fypOgyRzT9vOPQUwj5cjr6UAIy5GKjbKk+9P6fjTTyp4oAix8u3mnDHc8U08CoiOeD+lAyX2H6UgCnJFN7EjB7c0455H6igexC4wcEflTQuTkelSMvO7qKXaAD+XH/6qDRMjUnt3qwDg4POar7WHapgP1psZIUHQ03YcZA/OnnB+UfnSPkfSkMTAHWm8/8A1qT7vXnNDDjI9aAEJ4weoppPGT+FK3XjmmE5xQA5QM8UuASc96Zhv1p5OWzigTGsB92o3XAINSHruNNcDr1oJ5SFzn6dKfgDHWhhkcfQVGMk8mmUx7AFueKawYn26UhJCnPUUfMB81FzPZiEDOfwp6jPJ6elGDk0mGHWhM0THgCg4bINKB3OacQo+71rXmGR7Mcd6UJ1yPpTMt1/Cps9qodyLYxqEjb09ask845qNlGCT3PSgFOxXKbiQaidTjgfhVrFNcLjnoKTNFPUp7cpk5zTDGAc1bYZ4/yahIJJbHTpQWVmUn65pduPmNSjk5709Vzndk9qUmMiwe/1qUYH1oKtjpSds0lcRDtUkimMOTU7LyNv44ppTLcZ/KquWpDOSQBUy/M2O2KiwRwPWnA9vwpmhNs6FaYyAgjuDUi59DTXyTnH/wBekgKzgZ4qJgMZNSsO7d6jIyMGmMiJ61GyfnUu1j25pjhgn04oGVzu5NL9RSYOee9Lg9aDZoQLgEkU1gCOMVLweD361HIF6D8MUDK7BmPTFQY5/GpmO0YqqGOfXmguKP/S/mfK9B+dO79KZu+bgE05Tz+legfweyzEq9amYj+GqwJHSpM/rxQTYcTxTG9xQTgfNzn0oIO2gFcQjHA/GlypJFRe1PAGM4oHYsqSy5bqOBgcYp5UsN5+6OCfr2qAZ7Uru2M/99f5xUN9SHcmzjKuB3IP+NTeUso3A/Mo4B6sB2HHUelZ7Ng+vHQ05WzweT6VDIRMkfzcYyc9RxSiIg7jwc4NXI0WRQ6r8wBL+/Xnp1p2xTyefXjrTSewmV/mxgZKnin+UJjx16bj39jmnBSMN2Ocj17c0rLtPAOOetUhqXQZgr8pyMcYp4JzS7A2VIIPUE+/r/n/AOsxsqMP27VZLY47eVwTTfLGc4zmnKcHnvUh+7kfhQCZAynoOaawbO4/SpsEDjg0NgnHegzk9RmARnvRznI59adtOMDrTtvBoIHKB061KQemahjII+f6VKTjpRcUthcgHFSbeAPzqMAhtx71YGeVNTLYydyIgA8UhznPWpwo246Um3IwajmJIueSfypf/wBVDLjk0ueeeRTv2AQ/5/wpQOfXFJuyM9qmwAM+2Khg0N9fpRnJwOPWgjIJpFXjJzSM1LWwqtjhfWnnAyT19qYFK9qUZ2nPXvTZbF2qRzS89e/SmBuM/hTjxwaVgVuhJ0pOQc460w8U7LA8fSgXKSdiD+dKMjrzTBgcUu7oDQHKSZ45pc8YHHrTRzx+FKAF5NBQ8kcnp70zHb0qQ5wGbp0NMc7cCglkWefXFPAzyM0wDPPvU67RQQ2N2gnBFOZecfyqXaCd1BIFBBWK5HFKABwKkIGcnp0p6qp5HFKw2xq5AIxTzwPXtTR1NAYYIH40xCgE/wBfwp/T0qNCcc9uKkoAKTrzQxHp3puMfdP1oAeScYpWXGAajLYPHSnZJHPXpQKw5gCDjI7dKiLHbgd6eQMfjTGByWpmjjoKeTj0ppXaPXPFOQ5p/sOaRIwpn/ChRwcU7jqaUHBP5UCFI5pjcDHBpTnqKUgZzTsBAMg5NWAwzz+VRYLZx60o4GfwpFNk69CfWhU2g00fMdppxDZ4oJZHtJ59Pakc5HFTHnhfoarP93rTaERsOajOCcAfjT2Oe350cd6QxxAx8vGKQrkAeppV5OKdt25OenSgb1GlcHaKQjsB0pTgfXrSkgrjHtTLgxuBjv6UpxnNNbhc+1GCRupAmP24H+elKThentSHA+uO1M3Ec4PpQaXE4zk/SlAyeOlAHOadtwfbFAmRFec0MAPrQV+bJ6dqd9aBsaB6GlVQOvUUBO9IBjk0CQr4xVbdxkflUpOT7DioJMnPtTCwhYHp1pnfOOaXB64oIPSkDQue45qVffn2qEA4/SpF4b/CgzadyTgnP4Uh5OT9KYxLHI9aUMSOPpQXGNh2O/4Uw5LfpSjjNPA5wKaY2iPof508DueKTuaPujP4VqmIccE49v5fhUTfnTyCeR1pgBIyKoEmGP4qjYENjrTwCuQelNI44NBadiJh1xTCCRipyu7j1pgUA+/pSZsmRquDnFO2ndx+NPwWyT68UDO6gdxm0EkdqayY+7361Ow/wNRsewH50rARFBSEYG6nH1pzA/w/jTsNFcrxn16cUwKQDnrmp24bcB7VE5IJplRkSA4A69KaT6/rScL1pDzj1oNLETfe6A0jAY4wakwSeOw61FjIwAfSgEhD701hng5PrUjKFXmmZzQMrFBnPpnNBUcip2XAOKZxmg1i3uRFe1QsPSp3wASO/FV3wOfQ0FlVsAc1XIOOnfFWZffvUQ5IyPagtM//0/5m8gYIoLEnJpobDZ7VKNoXNegfweSA8nFTLjFVxg84/GrCjIyOtBMth2MD2prDPA/GnDGePypwAG4kc1Dl3J5fMr4ySB7ipgOgNKVbGe9OAznPAqmrlsCMdKY7lfmXgjvUhw3FRkZbPP0pAyBlP31x6Y7irYXIBxx6+lQqFR9xGR3H9KvBCiF1J2N/TsfpUSM5Ilj/AHDmMnkg/d7D/GrgiMql4uoyWUDqPUf1HXv9M7ccknp0INWEcIQyZAB4PcemP6HvSsKTJjHjAToep/OmY35yCQKuOVdDInY/MvTr+Hf9DUJiJJxTuzFprUjxx5nLbu/0z1prbHXDHnHDH+tDBwgwOO2PxquwY5x2o5u5a7igEcNTiecevFAweG9OD6dfzpjZDYb04pqVzKaZNuzwelCqGOahBLEgVMPu+/arM2xxGST+FBGRjNIT27mmn5SQaE7jbHgAClLDoKZncvNPVR+dS3YGrk6LznrVnGTmo068fSp8A8dxWbZlMjI4wc+maaxwMU44VcjvUT+v6UiRpJzj61GMqcd6eByTRsOff+lA2Az6cVYVcHI5qELxUgBHOaAbJSBj5aXk5z6dKYMdfWlz1BoJsABzkc00oS2Tn6U8HGcVJnOPp1oGREY/lTccYp5U96AvNMSQgU/dp65HBFR55qZRzk/ypDG4/iA60BMDB/CpSMcfgKYxweBmgAAAB20dPvfhS/Sk7nd0PSi4D8HGfypCM9T0qMkkAfhUwGRk0EOQ3YAueeeKeOOaeqkjP6U5lwvHPtQRYYpIGPXpSHd0/H/PFKfvAUmGoEN2k/N+FPBP3Wo6/hSYIyT9KByYp+br1/pSkHpTOQcmlyaCSXgDFB64/GowwIIPWkUnNAEjE4x6dKa33SR60Fckg0Opxx+VADASOOtPDcc1HTcc5/KgZM7c803PFNBBNOxj3oGri5w2TUikqfbtURGT81OZsHpQIVtxJP4UZIOAPagZwW/SmAk8DnmgRN1OKkEat0qLG44UVOML60EuVhhXjpjFNKgHNObJP6U3ODt60FAPyoOW6Uh44PNIc/eH0oAU9KhOB9OeafuycCoyRyT0oGRHG3jmnA0mf4ccUzBGTQItLtzjrSkAdfXioUds8ipACVJ/Cgpoa3JyaaoPQ1IckemKNpPtQIYQ27bTfn6dulTMD65PSoXyOlA0HWkYcZBpy9/X0oZcDPXNBqxuMgd6fjPTtQF2tgUhHpmglq4u1duR19qTHNHTNJyox396AmOwaRl9aNxOD70h646igUtER7Tio2XIIP0qY5zwOnFJt3c/hVNkqViuVIyOvFPEYALH0qcKCOaUjv0pWNeYgKZwR0pCnbpU5QbSKiOcdM1JG+xH6gin455pQv8AhSlcnk1TNBpVd2efyoIA5B9qGHc/SmMxHQUgHDGM08BMdar5JG7/ACaTcadxWJTjlvWkPytj1ppJIwBimsCOtVFt6DGn3pBhuacRzmk24GK1AUrk5FM2sM4Galxnn0phU5znFIpMbgk49+aeRxxTdrA4x14o5XIPWmOTHMML9TioWxjb1p7kcEiouKDRDc5PHNPLA8f5/lUDHnNKWPU8fWkyrdRcbjgduKjKsfrSjOf880Z7j8qYegNjHNMwSQTQTg+tN3Nnig0lfoPC4PXrTcdx60hzjPWm8gcUDuOfGCBUa+9G7nnJphb+70oLRPsXGTVd+DjtTtx6Y4prjv60FwGN9z36VXZQDmrBHbioGx/n+VBoVWAPWq5GOMd6tMMjv1phXcentQNH/9T+ZZATmpyON1NAAG0VNtHHtXpN3P4PBcDjmp0XOcVGF5JFKCVP4VDQFhUxyKcSCKrgnoOtSc4pEyWh7P4e8HfCjUPg/wCIfF2v+Jn0/wAUWN3ax6N4d+zGYXtu7ATSbxjaQTjlvlwTtOa8W+cnnpT2zgd6CueBWdOnytu97/ga4jEqcYRjBKytpfXzfmMGWyakGD1/PFNp2Djb05rSTME7DhtJxipYzsJQ8q3Uf4e49aaFPf8ACmc57GoHzIuGIKOPmB6HHB6+1L5m042g8Y+bvUUchBCSklMkkDsT3HvUkigcn6gjuD6f54qCZsnjlMBzE2C6kfL1weuc/wAjWqlqZ1aSIDgZMf8AERzkqO49R1/CsjCIRu4A9ByP/wBVTJN5cm8Fs5yG7g/lwfehkcyZadHU7QTjnjt3zniq8sYOZADg9RitaOP7fH58eDJuIaIDBI55XjnPcdagliIYx/UHHqP89Km5DlYyHA7jGelQfKTt55/SrsoHTBK/z7VBtIPIxyeaq4m7ojEZUc4pwB61MrYBBAIPA45H0pjIAS3UdaaZlKPURUJ5x3qQrg01cnp37VNjccGtObsTJkLLzUigZx6VJtB4/CkZWU5HNTKRMUSquBkfhU2cjP4VWU9M96fu70rkSTuSHoai6g5pN2VzTMnbx1pWAfz0py/eyfwqDeTwakx3NICQcHB55pcEfKe/FMORye9KT370wFD44bqaXGTkVGwONw/DNPUN1pEN6omxuHy8U/Hp2pmdvSngnGfagsBg/wAqU7VOKaEPU9KXI+7+FAg2g8AdKkUZ4HNNIz0p+05wevtQDHMOwpGXHHel3ck0BS2T1NBDmMC9u/SpXUBMUKozk0hwxz60EXKpGORVjaduR+VNPAy1PQkcnvxQBKCCP0px6Y/OmqPWlPGRQVbzI3HORQG2k55NNLcYpC3P6UCdiUEY4qPcM5PPNQYKEk59KeCcfNQSSAjdk9KaxAOKaTg4PrxQx7j1xQMQEE8A1NjC5zUABXgU9cgHPegCYDPzN1prZGO/rTPek/8A1UCJMZyMUFQrevtUJJAP14p2W696AJcKp+vSjo+BUQ96lwQpzQAmedx70pXBGOnpTR6flTwoHWgYhB3Ypdpzx60Hdnd+f0pAWHI6UA0TJ96gk7sds4pofHJ70E5YigVhTjlfelyBURJJ3DnHWhSCaVx2Hrncd1Dgg4oCk9KDgNzRcRGRt5qNualfkcfjTCMgYFMZHnnAFPwCpoA6Z9akC4JxQIiHp1py7s46jNRncfrUvzD8aB2JgN1AA79qj+6SPalPApoQ4j+LHtUTDAz3zS5OPfNRHOcUhpCDrU4UjrUOBnP4cU8EgcelBq2S7Ofc0w7tx5/SnZ3DntxSsrY9e1AuYZtAGRTG6nmnE8Y9KaTkUClIYQB/9agDaO2aTDdvfOP5Uue+OtAtGxee9GMc9j2qRQQSTRtGdpoK5RQuBjvQQNvFO9/wprsMYNBRERjk/wCfao92CcDmlZsjODUfIz3zQRIXGDk04jJz39KFbmkcjtzQEV5jscdqjI46daTJH48YpwO0EH1p3NAaJM8UxkGenepe+R6UnOM4oAiIP3h+lR9Tzz2qc7QwC00qCc4pqRm5diMjjnrSFecVLS4QD36VpfQp+oigemKds5xQMg00kg07BK44rn8KhZcjNSNyOT+VQtknK0kOIxgDUDcdalbj5l/GozjPPNNs6UxAAuR1pCFPPWmtwTj8aQtxgUIAYg801iNp4pxYE+1NYeh/woHYbxjJqTbuBPemsgP1px+UcfjTL5hJFGMdDVYjB557cVM25jUJ3HHoOtJscUNAyM1JtXlcYpcYbaKaTkc/gady7PqRuMYJ6ZoYcZH607cAcY6VGWHRqDWA1sZyB2qJl9KkYkcGouSN34Ggoay85/A1AM7sD1qYnuahx82RnnmgEj//1f5oAuTnmrBA281WA5xn8Kk57dq9A/gxxYucHjtTwNx3U0KTn8qlC/LgUFX6C7QTjFO29/emgHGc1J14/MUGMg5CnPSl2ZH/ANaou+B+VPxg4/KgQbcnHPvT+2B1pApJz60o9P8AJpNXKvYDzx0puD0Hr1p5xj196eAehHWpcRNibfzxxUqMVXyn5XOfcH1HvRg5H60bOcGhpsfNoSyqw+ZeQchT2OP8/hUSu0bNjPK4OOMj0Panxny2yw3DuvTP49vrUnklV8xeQSQfY+/4d6zkrGbe5ft5XjA2ghSM4Ix68j39625TFfR7pGVZs43ngPjON/of9rv3rmkzFjdz1H/6qtCTcAE7nHI/Kk4kykWZYCj+VcBlIzuGMMOvP/1+hrPMLEll9Tx/kVtRncuJiWXoCp+Ydehx+hqK4s5YgDwUcEBh3HPB9DSvY55TMRQSNh98DtT1OOQOh496nMRz936H86fs45AGOtMbmVwo6jgj+GnA561O8fJ2jmoW+9yee5NA3G4vHelGGNV2zkqKfHlVPer3IasSHjPHtVeRmz0qz1XPTnmomXJwKGrENjAccj6YpQMnB70m0809UY1LZPMhwGBz/wDro2kZHTNTbQR0/GlZflPftSHfoRYJ460FSKkAKH1zTSGJ+lAyUDIp+AAD07U3+H+tSnBGDQK1yNl5I/GlGcAn6U4DsaUY9OlAxefTvim4xljTj8z8UY5Pegm4DPOPpmpQTgH8KaBgcCncgY/Wgz5mKQCTTQdvNDDBPekJ4x6UCFY9/XrSZzx6U1uP6Ui8ZBoEP2jr60ucf4UvXrTmAwcfSgBy9KcelRAnnj8KcDnJ/SgBr47dahzjr9KJCxbAzSL6EfnTKi7Cn73HPFPKgjJ65pQoPA607aMnP0pA9WJtUnIpgQFjUhTAz+FOA7Y7UE2IiBnI4pcAjJ4pxIx070jBR/Sgqw0nPahRk4pSMDJ705hnDLxQSIy/N9acE7mnYzzUm3HJoAiKg9KbjOc8e1TsBgn8qZtB696AGBMmpCMD1NJjHUc0mODzzQAg6beuabjtnp2pRtJx0NJgqM++KB2FOGanZAH6UwDv74pp4NAIeTj8etKMdRUZyRxRnH580A9ywhAywP4UhbHPrUYIB6UrMKEFgIBbj8qccCoc4OakJwN1AhQvJPrQcYyBSKSc9qXHpxQBGQDx+lPHC859qZgA4FGSvPviguJKwz1poBY5/DFNOS39akKjFMgjYHrTSOTjpQRkdaQA+9CYDtufyNIDgegpxPy/jimkd/0oKJBjOR+VP425/SoEyCSe9SL3FOTuSHy7itR8AnFSMOcjHvTSoPHpUgRgjHFKgA607AAGKAvOOooAkBBXNLwelGFA9qjJ/wD1UFasUkhcdzULkrwevSpMEtj8qY65XcaZXLoR4zzTtu0Fj6VFyB+ORTiCeKfKQx+OCy1CWwSOpqRh8vy0wgHnHTrSHexH0IODTyO5p4XOSfpQByePWgq9kO5PQcU1sg45pecZzTm+XknpQTJkJI70EnHFKcZzSBSVzz9DQwSuNGQM0Yxk59qCNg/SkPJxVxkaqIhOWx2oDbeD+dNPA75zTenWrJae4898dKdtA/LGKaOBg0EkjIoYrsbIoAI/Cq5HGfwqznjkc1XYcng00aqViNsYpuFJx7U4J1z+FBXjB+nFFjWMrkWBjmnnPYcUeWc9KdjPAoKIiM9OlIc+lTFSOcdajdSOvNKw0MGRx1pjqM5z1qXHNRv7j/61M0SEbaDnvUZpT3HX0NM2n/GgsaeTxR94ZPanFR2pzDHB70ylKxAQW5/Co2ByAB/9epGBJ9AKb060inIhZcDcfWmt1BAPWrGB/FUBwDj3oBSP/9b+aE4BpwHf1qHdgDvTt7EV6Fz+D2TjHfj2qUEEHFQFgTxTs+lOxDiSjAPNPBw3NVt2RjtTw3Y0iXBkmOfXOadtyMH1pynNPC9vT1oM27CYP58UFfm469KkA554pwU9h1oGMAwcfrUoXnPtSn0I+tL+lAMULhcilDDOR16UKDnHakPXjrSJaEz1A9amRinzL+vT8RUGcfWhmYilLVEz2LCku3yAE8kp+fT/AA7U9D/d5P6ZqnznP5GrSPuyrnBP8R6fj/jWbE5GhC6lMZ5xV1ZmRugYEFWVuQRzwfb9ay1ypwOw59/f3q2rMenGOlS0cznYnkgDKWtz3O6LqwHqD3H6+tVwg3fP156VMzYXKcHPB9D/AI04SR3BzOdr/wB/HB6/eH9aCbldkzwOgHFVnjGc1p+UCSoGSQcFTwcen+eKrSRsAD2OePXFMfMZoXnntmnj34qVhgnI59aULk9vfNCG+5EF+Uk+vFP254/OpNg7U7AP3uKpzujCTI9h6inBQBz+VOAycVJjA3GoCNxRggimspAJ7dKUAYGOKFJ6HpzQakIDA8804AHgU89cihQME0CSGY64pzEEd6TnGBQwyfpQMcWwopwIxg9+9RjHpT8Zbkdu1BEhTw2B9KUEAlvwqMkdaceaCWT843e/NPbIOB6VGpyRUr/doJSGEHgUmFUnNJ70rKAPegZGxBbA/ChQSfm7UuP8KdgY60xEhAA57UD7xOKXbxTgMNkUhDSARxSEHFSlQD83Q03GMigCJlJPFAXB46/SnFf4qbuJPNO4Eirzz+NSlQenriq+ecDmpxnBPpzSAUKM05lBODTBkfN3pMllPXmmAwopJxTAh/iqVOWOPSpFXOc0guVto/pTlHPt6U9h1UUKmT7UCaHKB3pX4OR+NIRzk00tnt1oGNPpSAMBzS4Jp2Gx7U2gEJJz+VBXApmTnn6UbiOD3NICMg5yR7U4AH7tPPf+VA5OadwEXr/Sm7fmNSY9Ka2V/GkAg+Xn0pMqfrTgO59KTHHFBSFbAXBpjfMOKM7uT0pQN35UFEYzuJNTAdxzTNpzUgGRTIHbT19aawz/AFp56AU1unFIRGSvA9KTGQT69KcFx1708AgYNNIq2gmQvykUp5XNIx2jHWmpjqe/GKbJF2Dbx+FM5BwPpU4prBakq5GOpz2FKArDJ9e9Jhc9aaflz60xtdx2QOgp7DIz6dKj65AqQcDNBL3EIy2R+VK4ZqlQZGRS7RgigCsAw4p4wBxUpUAc1DzntikIaxxleaQ4I3Higkbicc0rAnkdKBoMZOaDnHSgKVxgUH5femaSRERkUFQeT1p54OOtNwADTbuRyikbeKaVI4A6/wAqUjAye9I2QKdrM0shCFAzTd55z0phOe1AzjNSRJC45x36U/aF69aYMnj3pW5wBzSHyjvlHzU5umD+lQEcc9fShiQNvfpQJwsK4JORzUfzZwR7VJgnrR16dfegpMgYEjdTMfMRUzDINJwOlaRkUNPOG75xTWfnbT+cfN0qJjzzwOatA0OHzDLZz0occYNIAR3pSOcUxRRCyjPNBHFLtByO9O6nkdsVTRdxhBxuPHGDShcEZpSWz+n+eKUehxUlRkDpke9JtAXJFS7SRng0wjPtQapkD5C59ahKnmrvGcdfSoWjAJJP0oKjIrFCBTSO9WNpz09qj5BoNGyIADJ7UgJIIPWnnDD2pGTd6igaISA1QkY561YODzUZQY479KCkyJjiqxzu/GpGYjIIqBzgDFBXW5//1/5nmHAz3zUIyoJ9atFR3qJkZcMehzyK9A/g8XJHTvUwGeaiB296kAHfnigA4HAFSY284pSowDQCQ2D0pkt3J06ZHWpwD9feqq8VYUkn5ulIxJBj+Gn7cYIyaYB1479acCR0oCw8kE5PehQG49qAO5qTApMiTsIi8daUpkc04AYx/SjIA/pRcmUhh6YxTWQ5+X6U5uRx3/pTV7mkSKFyO9KqY4PNSfeyRxmgA/jUNg2OjZgp7jPT/D0q8Gzkg5HU+o+v+NUgCP5VIAR83vik2YS3LYYEbaGQffBH4d6gDhuDwTxnt+NSFSvB9fzqbWIsSpM8XAAYZJ2t0z0596kGJANnLEkbe569O34VROSeT+NPU84ouOxKykZIyOx/ColTGRj9Kk3kjDc579/rmnkEcx/MAPxx9KTAQg4wO/cUnDE+nenCbC/jzSHaTkZ/GgiUQIGc05uhqMguTjtSbieDn8KZViQjGOaXHGKbu52j/wCtSEjHSkAfwnPWm+xzzUhGcCo8cnNNjHgDHXP0pwXI+vpUeD2+mKVWBbApXES7QoHqaZjGSe/FN5Of0ppLHnvQRMU4PQVIv9Ki5Ay9SgYO6gmRKpIPSlPLkfjSAbjxTyNxJX8aYmRNzwPWpCMe+e9N9SPXinDPNNBYQrt5/SjJ9OtIWGcmjcSfpQ2Fixs+Xd0pWHNMLMeKQN83PXpmkIf9480pQ8k0A9h1pSOgoAr4Y89KGTnipipJ47etOKjHPX1pg3YgA28L1xThuA5NOxj/AOtSYO7PFAw5/nSgZ5pBuHoc+lL047+1IQ/C4yBjmgtyQaRRkmlY4OV+lADX5OVpcdh9aauc5HWnD+JjQArEEc9emKiJJ4pTyf8ACmnKjJoAeDjkCkyTn0qMM3PcU75iD+nrTTAjzk/jT2IHI/CmEYNNJ7im3qBKfmHFOwKhBweOc1JjI9TUgPH504qMdelR8Ag96lA7nvQBEQS34UYH07GpNpOSabg0Mq5Ecg4FScfSgDbz7VGRwT2NANEpCjn06UzIycnNMBGcGngAgEfjQSIOTkVJgGkA28igDgg0ALgE805go56mmg8Z6Uu3HXoapDGMM9utR/xDHrTiWzgcmmggcN9RRcLE3ApDkfepuGYZpx5pMRGBnpTcFSc81LgAY96Y/ox60hjehz7U9GGDmkZcDHenBQcGgbJl4A96k9wKjUZBzin5O3PegkjPB9aY3r0pxOTzSumBz0xTSGyox2kipRyny0hTJOaQD/8AXSBMcBnBNIe+evrTiQoyetMIyNxqkxsaCfvU0Lz1zSgcYPc07GfypCYrc4A+lRuDjFSjB6daTaevWm2XdlE7t3t0qXaP6VKQMYpdvAzSJb6Ee0cEdqYDzuxUzdNw9eaZjJx7U+UtMjKEE80oAIzzTiDyRzinYPUfhSFJjdo6nrRgcnGPanBOcnNK2Dx3qWHN2I24+Y0xl2/d/WpHIPFRMc9apF2EYZGB3pjL82MZp+Qw3GmHjp1rVDAqMZxj2pjdDT8knBz+FN+6cDJ7VdwSGZIOQMU857mgHnacGmkqOOtLmuDQpxnilUDPrRgH+VLnAyBg0Gi8h+Bj0qNsY9qjZmB555pC2e1JamiF6Hr9DQVJWjAA+YdPSl3YXNMYzAIyTTCmODSkjrTd2cn0oCzI2CoemaTae/f/ADikPzMd35Urkg4PINBpEiKqBz1qBuW6dPSpHJAx19KhIY9PpQWVX5zmo9o6fTr/ACqy1V2zn/gXFBoj/9D+abGTtbv1pUVRkHkf5/zmnYUjrmhs8Feld7P4NTuMeDYAwyR2PakK54HWpo2O0q3Kk8j/AD3pxTZ83UHoaXMKXkMG0/8A16cMnkVBv2jHuaFbB4OaoXK7Fvae3POT7U9cDnP0psZ7g1PtBACge+KCGhQO34+1KaDgjDUqjA9vWgQ9VJHPUdKf83fk+lCjA5/SnBjkr+tJrsRJDgR9R7UMABzznp+FIBn+tNPI4/Ok4kW1GnBBA4pqhT0/GnNk5FMGfSnckeMk/SrA7e+ar4ODUwBOF4x2pMy20JCwPA6mpTuxzgVEFBO0e4qQfKee/eokiZET5IOKlEj7QB09PWnFQeKjA+bH50pSuCJMBh/Mf4UuzBLH6YI7UikdRU+/C8/Nx3qLiIAp5HNM+cH3qcc5wKQrjgUpFXIjLk/MMnsR1H404NxuBBx1HeoHBAJA70IOgppkOZbAAG7nPenHJ+amo20/MM1YwjrgEDPY0NkyRFjnApA2M5/CpnTAO4800gN26frS5hJkO4jpye9XtM03UtY1GHSdGt57u6upFgtra2jaWWWVztVI0UFmZjgAAZJ6VVAG3jp3NXrG7vNOu4tR06ae3uIJFmguLeRopY5EOVZHQhlYHkEEEGlJ6aGiaur7DbmzuLOeSzvI3imido5YpFKujoSGVlPIYEYIPIIqkyE4z9OPStCaaaeVri5d5JJHLySOSzMzEkszHkkk5JJJJqqwwQvpVGXNroRgEHJ47CnbcHNOJHTHJppyBz0HpTLaG7R279qfgf5FC8c9qXGF65oIlGwdMcdqkYbhlfWmjoM80E7TkflTBrqTImRjt607YCST+FRh+x/DFAY45zQiGgKDB96jKkEevpU+NuCOaV0By1U4AM+bHvTFBJyaecgZ/lTQrDnrmpAlRSW/lipMHPvTI8gmlDbSc/n9aQmSEAH2pjcjFICTwT3oYkcDr7UCauIfbnjpUZBA56ZxT2bt360gyB+NA0MzUgxkN+BpmOcU4D5CKBjwoHNOYA5FMwdvJ96TPGOtO1gZHjue5qztJHSkZcDBp3zbc5/Chshz7ETqADzUDAkZPB96snjrURyzYIpFxmmQAsMgDmpF3Mf6Uu1s7qACDxTGw27icelMCD3NTcnJA7UiqMe9N9jLmdyAEgcD2pkZIbnpmrbJgYIqLHoKaiV7REgAJIqQLgfjQinG7H4/0qRR1zzxUsSmQOefw6U0YJG7pUpAPB/Go2HzY7GkXcUhcGotpNSYAyD+FIvJxQFxvlEVOqLjDmkUMOvfvUgAPfFBMmRsoIJP5VFirGex+lRMFPPT2p3BSI87jnoKfj5QfWpFUL1/ShgQMY602VcrDIyR1700tmpyvGaZsI6+tIrm6Ag/h9amKrwV55pNnPFByTjmkSxrjgmoSpI5qfH6mmnuBTQxoyRk/QU/nb/WmDpjvU2RtyefanYGhQuPvVIQueKaDnn9DTxypptCItqtyM0AbTmpMZy3Sk6HFKwXI2j+bpQY8jAFOck8/hUbNk4zSaJQ11BUYquAW6dqsPyQF5zUeCV9waGyiI5zz29PWpNo6j8aAn978qlK5X3ouMYSV+6OD0prOR147U/GPwqGQAnH40DiB6c0Y/WonJFLkk5HcUWKlHqO4p4HALcdhUZGTnPTqKXd2NVLUpjyAQTzyajLNyB2pMsfw7UE459amxEkOLZBI/CoxktkUZAGB0o3YPT8KLiitRrnj3qMYPXr/n9amKg8+vFMZQTk8Ggu43Py5/CmYGN3Y9aeeMCmE7WxWkX2LAAqM1GxzzSg88dPSnOBt4+tWBEBj5j69KeBjijHr6U4qfr9KSQXExnpSEZ4P40f7XTnpQDnmi5fQiyc7Rz703jJBqcKO/50jHPQCmkUpkRG0lTRxt28j60rDd05+lNxx8xqfQrmAY5PWomVycjp7VJ2pD0wKoojxvJJ4Hc01hkGn4JHHHrTWJOR+FBcCqwwef8A9VRsW6Dg+3pVgjjnkmo9vUmg0RXIxxVVzg/U1dIPQ/XNVmUg7vfpQxn/0f5r1UDgUmTginDPf8KjYlc5rvaP4GTAK3IB6U8MQc8e+elMHqfTGRTsEtgd6TRSInjA+bqO9Q7juya0cbAUbPPUfT1qvJEpORnHoetK7NLdx8Z3AgirEeO1Qx4xnH4VYGMcU1IxnckBDff69j/jS8/dx35zSAjGKUH+H9alyszK44HJ+XualAGOKibOB6eoqQckU7CuSH5hkcE9qTj7tLkE80uOfXtTsKUhjLtGOv0/pTWUDnn3qfd/COaP9kUyeYiwATu69qcq44zmkO0nmjlTgd6ViJbk45+btSnrj1oUnHOMU8j36UXM2hrEqOee1NIyc569RUh44NBAzuFZAJjjnpTgecY/Cl2Y5PFO6DHepaBsTp09KkHAyefT/wDXTdpJ4/Grl/YX2mPFFewTwmaFbmETxtGZIZM7JU3fejbBww4ODg8Vm7Xsykm7lBgCcDp6d6YQAfxpzlm6U4daexGw3AOW/Sl7A0oKMfbvShR17dqpMV76EwbHJ5p2VI4GKiHHNOB2nmnZBbuSiPblT09qXJDc96ASp2+tPDL1Pf0pOJDGMQRjPI5pjDuTkmgjnAqMhw2KG+wJDx1y36Um7g4+tJmkJ4+tJX6mlx4OcA9KVgAetRZJGfSl65HqKszluOyc7felVh3pq5AwfSnYJqmNt9x3A59fWkDY+U80nGOeaUdcmhEF9QoFKFGDnmq6tgAU4SMGwcVbJaJCgGeaCoHXv6VEGLZLflTxg9KzYRuLjaB6Uz7xIanHPNMJI9O1IUrgAFbIoB2k9zSbfT1pVXGc02yLsXGASO9IOgNMORx1o3cYpFtMeoweTmnAADmo/r17VKG9fxpi2EOFGOtKu1eQPrTc5YsfWhXw2B0oaEmycANzQBg4bnimLkjPpxinBSfWkSxwUdG5xTPl6CpQ3Uim7cHNAIjC8GoyBjPepyPSk2YJPb3ppl8xVG4Dg1Kq/NmnbMmgZU05SuQ2O77T19aTywGyf8//AF6UHnnr3p+R0/HNF+42xMbQR29qaTgZoyC1IRwfSkxNDCckZ70MARznrxTcuenIoOQPXmlYa01Edc8j/wDXSAn7y+tPKZzzkUigDn86ENSHE4GaXBHWmsHORTgTjmgtbahn0pDtxz2pSSBmjqcY+lMLDhzx+VOJwCO9Rsdo4HSmhh1NIEmP2qWHrRjnnqKFJ+8aM8n86BiYzyad7UnvSEnrmmLmtqNIBz/Sm7eA1OYEjj600jauTzQyhDgNg+9OHzcDj1ppyR+FPAyMHtQh3HBgcgZpVUk57nvTVzux681Khwee9U2TcUg9D0FIR82BTiVHTvULMcE0J6koVuvHSouSSoHen7ucH86QsAT9Kls05dBcbcHtTPvZ7d6N2Tg/WnLzlc4FFxWGDk1JkJx7UhGQDQ2d3HpQymtBjFSc9jUDDsvpSscEgU0ZHPbpSuJDCPl+ahRjnHUVIOpp4C//AFqdy1djNoztFNZRyPepSAORURySavTcckAC8momNPJwQT0HpULNjnn0qWSldBu9qcGByxzntUJ27uCaVc96TK2JmOBjHNRsOee3pTsHG8nmmsC2TSKGYyCfypSozlqVmI6UhOcg8GtX5DsMbrgd6UpxxQeKAWOTVAOKnrxTSCBtH1pSe3frTOQ2W9aG7ADKP8abnsTSsw2+lRlgenSkykSYOPwpGz2/KkDEnjp3prHPehlRQuR1HFKAGGT+RqPJJx2o3j3popx6i7VHJqM4B5oZn25700nHNFy7DXfGV6+4qHdkd8ipcEKd2OlQk8A980yoCZII4pobr70/cW/rURPpxxQVcDgjB4qFlwAT1qTJHvTDnI9zSbLSP//S/mvzgZ/SjaGYhvwJ/rTWO7n9aVgT7e1egfwON2sDg1Lg5LccDp601WX+P8+v5+1TOMHb1qWxDQ42kEc9c+lBGR169fegnY2QeopB1JAIqZIpNi8DkcinqcHH403vzU2zdyo5HOP60nK5EoMkwuMZwaTp17/59aXaVG7rxTDy2f8AIqTJolGQCVPUYP096l6g449v8KZgCkYjHr9KLlX6DywQ+tS7wevrVZSGGH7dD/jTlJ6N1FNMxmrkoOWpc/MevvUZb5vl/OnBjg+taeZFwx19PWlOWGaQE45/KpOO1UK44MQAB61IOvFRrndzUoPeokIMnHyjNPUcZ689Kao4yvGKNx7VEthMk6At79KC245oU9c0nGfxqSJO+h73+zh4V0vxx8Qj4Z1fw1q/ieO4sZmjttCnitry3khxKssclwRbgMEMTCZgrK5wdwGft79qX4SfDm38J6T4q8Gzad8Q/sHw6sod/hOV7Sx0rCyBL+7hleS7ZN2828US/ZlWFyz4avyvtNTv7ASxWM80STII7iOKRkSZFO4LKqkB1DDIDAgHkc13/jT4teL/ABrLpM93KLSTSPDtr4YhmsGMUsllaQtAFeRdrBZI2KyRg7COxya8rE4GpOrGUJWS6f138mvO59lkue4XD4SpRq0ryfWy79NLaed/Kx5uI8JjOTTQOMU5RhfagjJ44+tenLc+M8iLsR3NSgjFNIzRtJPOaEhk/Pc0oqMbic9qd82MZqi2SliCHobgYFNJ9aaSd3XOaDAccDlaNxPzGmsccClPAoGnYRiM4H1pjHK8UHkn6UmwnjNBbTH4J4PSlJA5zTAW+7T+q/NQQxeM5HWheAff9KeEUdOKQgjmmxtCGmtn0pwBbikpEtkgJAye39akDZJqFeOv409W5x2p3AmDACn+471D79O9JuK0XI5epYJA781Fwxwx70zcME1IvJzSLJRxyO1RuTy1KAxXj1pxAIwapsRDjnApcAfnjFTBMDI4pmMtnvSYudEeOcCpFOetIVIOR60u7k8Y96bVgYlOxz1xQDn5qX61LISsxRwM5x7VNx92ouB1Gc08nHSgU0AwufTtQc5yOfrRwAc0ikigkkJ/KmDgZ79qbk4J9aU5AAoGK5x0pcfNx6U7O5akGccUCIyM5A60EY46VNtI5pkpwMj6Uyr6FcgA/Kfelb09e9Icg+ntQT6elFyRCo7dqOM7e9OA9fr60rcnPpSAiA+bP5+1P25PWn5P500AkfTpTHbS4bFzjPIppX5cnr6U/nBYDHNG/aSKQXI/anbRke9N7cfWnA4GWoLchrgkYFIEByWp5+VsinnAIA79aClIixjg8UnGakPP4004xQJSExTcjvzSsQB0zSKPm9M96Akh3Q9aQlRwfWpAuc7v8/zpjKAMfjTZKdtCN6Z0BY8U9+ODz70wjsfriixsmSDnHJBp/U4JqDJHQ0pkbGRQxMmzkdelMYg9PyqsZsZPP0oDMDupCUCYc8j/APVTtpOc/hSKSDgd6kLAZ/OgdxmNxyaC21s1ICB/OkPIPGR6UyebUYSTx0p3JGO/rUZOTT8cHv70imVinPWm4+bHbpVljg1XLkZxQUhy8EjFOzhcioyxHX8qUsFFBcY2HEHO4du1QlvSnBsDHXnNITzmnccmMbn5T0qIgLz2pzMck+9Jt3YyeKQkiJlPIzSqMcA048kk0cYplS2HkYFMIGdpPFSggjpUZAzwaQrgABg/pTSACXNBJ6Ue5oGM5I5PepQoGSTzUY5H0PFPJ/GqTBMXaDyD2qJ8DPFWACOetRnPOatrUZVyG49P6UzAJwfSpWUD6mo23dTU9DWIrDGCKQ8YzTWY4z3pQ3PzU2OOwnGcE4pCBjNBOTkmkYkDPWmpIoDjbz07YppUnoetOJzxj8KY5IyOeelNAMwMcmomAPI/DFOY8GoiSpqi43Fz1AFBXHXj0pNx79euaN2OvOaC+UgcEDj1puSCDUrgDr+lJjvSaKuf/9P+a/K4welPPt1quW/hP4VIjYGD2r0D+BrDlAzkduasIUOFkyF6ZHJX/H6VWB560jHB61Iyw8f5dQfX3qFycZPPNTRSAfKxJBPIH9PekmXHKnKk8H/PelJgPBGA6n5vT0qXark88df8+9UDuXJqQSnPzEnA6n/PWsyrl9gGAYY9scf5NQq25sHOSaaJB0I6jj0/nVoL9oBJYBh0Y8Zx2Pp9adzKUGxcEDJ5qNm4pNzAlJAQR1FNZipwfx9qTZnYcxGOavabaQajfR2l1dwWMbbg11ch2jjAUkbhGGc5IAGBwSM8ZNUMfLmlVjv3KfxqWJOzu0O2naM8d8elSKeaCDj5jUmTnmr5jBgnqKeoJHNJsxnPepVOR7e1arUBQCF5p20/TvSngg9qUkls/pSYhhJxkHikxjgUHnJPHNKeOc1Kjcmw4dcin/w5bvUanFIx3j+lLlIashp4JxzUWcc809uBlqauAc++aTj1EmWQ3tTm5+96UwZHI4waf1Huahlc1xAR0Pen5xnPNAUA5zSED7v1zRYSFXHOKftJ5NNOR0xTwcHNMTbADmjaOc/hTzkt9KdjBzmgkrAgU8HJ/nikcYPFRgkN14oAnKA/MtQMWHP5VLnjrTCQSQ3SgpyHdfm9qUqcgfjSDjj8aepweefWmJoaeOpzSknjPPpT+eWHrSFsDn60gADjK8GnKnPFQliDjtT0YkkfjQSWRGuMGkZcfKPWnr92mEcnmgY0io9vHOetSdBzSj5T6k0ESlYb5e0E1IDt4NAAz1pwGB83c0ApaDgB/U1JGpJOKRRg81KDtoYr72E4AwfwpjDOD+HFTbs8CmHpwaSIICCvTpTGxjnipdvY005z6incaYmPSmg5+UilIHU/Sot2DgevWg0RLn9DT8sTz+dRlRu3ZpxY44/SkRJWHquTkHpUwA43VXDYPPX0qbzOMnrSbMxzKpGfSk2hRnr3pQx6ilz61QxBjGR68CnKwIx271Eec88UbsYwaYE28dKYcDioy+femMd3JpFK47IzknpTlHOag3EcU8PyTSuIczAH371IOQMVCxzzUmRjimAcHOaVfYfrSM20Zx9KaWG4ZoKvoSsAvX0qsxxyP51KXJPH5VFgevegkad2cCn9RkUmMZ3Gl3cbaAsBHapulQF1PNOLnt2oKt2HnDY+tI2OTn8PpSAjaSaYXxg9RmguKFpwGeTxTSecnkVJjuPTtQDYwkYwppmQRxSN0/pUZJ600yHDqOYMTTSpHzUcmkJzwe1U5XHF23Dvj8qU/L1oI28U8rkepqbmhCy5P4c00cirPlilK7eB2oSHzEK8/ezUgwPm7dqawGOfxppzjFIRKWx1/GpQwHXoapsM8k9qUswHBpj5NC0QM1EGIBA7VEHYgljQW4yKEShXPBOahbbjHbvT+mSfyqMnPNBUXYRjk01hzS4xx2ppY5wPWkW5aDl7+tP2k/j0qMkhsingkYJoIGsnzEZpuOak3ZzilKnAA5oNkQHaMqaZ0NTsvB45qLacFveixMn0Fw3I/Omn0pxPUng0gDUGY0A4prlsYxxU3A4HJoZeMk/UUFyloRcgD9aAWA3DsaUIRkUwkdBVxVxKI/eetNdu3ryaXI71EW5LDnirZokITzx0phOen0p2T0FIT+VK1i0RMcH8aZ9KceRTCCRgUrmyEB4OP1p4Ixg/zpoBySKVgSoAHTrVAP3E5b07VEc8GnDPBHfrTTkrzxzVAkQPgjNMLZPFOKk8nv1oIAGD+dBs12GZYg/zpxXncfSmgE85470nJGBQCuOONuSe9RnB5Pr0pfY9BTMkMD70C5T/1P5q1XPOaX5SahDZ4FTjI5r0D+CpRsL2xQFOetS4yDg07AIyvFJogZxjFIHIYnrxyD0P1qQoScg9KQ88KKLXATYGXeDkdSvdf/re9NKZJYDp2p6h0O7PTpVjaJOEwp9OgP096zcR3K4YgbBnHJ61dUDGRgjHr/T2qqQFY7qbvdDsP1I9aloT1NIDdDsbacE7X6soIP5j2/KqkqvA/ltggjIYHIIPcH/JoWZScE7R274P0Bq9H5fl7ZFyCxJGf69ifWkxTtYoDOMk59qevPfvVySyKqZ7UPJGBlmx9zr97HTHr0qhhlPP49v60GLLqkMMH86eBkZHQVVV2xk9ulWN+SAOBSbMJRJgp+vpmnZwD/Ko2bP3adlScjg+laKZNh+4LgUMdpphbBINIz7+TTvpoJ6CsSTnpSqCTk/hTOWqUHP8qnmMuYXFB459qGyaRuTVcwOVxrKWHPpRjgMKkyCBjp3FIRk56+lTKRVluSLjoaUHDfSjGBnvStlunSpFIAc80j5HQ1J0GBUYG7qaBxfcD/PpUqqcDnOaTaSuacMgY/KgUhy9SSTk0/3qMghuKHOCRmmyGKQM5aq+zBz+NP4xQpIB5zSAftG35ahcc5qcnBA/GkcfxVQEK+gqUrxuJoCgfd79am46HkCkwZHggZHftTCc81YI/iqMgdTSYER5HNPHPfBHelJH4YpQmT/n/GkS2ORyfoKXcOoqFmO7K8etKCCSO3WmMmHzdKkHPPSoh0DGnOfT8aCJDskYxS8bqYpwMj60/GW3UA1YfnPPcVYDY69xVcjHGaeWzwKCCbApob+HoKTzOKT5iT70WEIeR1poGCSD7UrAAe9Ql+aAJG64qE4U5/yKmJ3cmkILcn1oaK5gAyeDS7cjA4o4zx+NPbg4Y8dqQm7kZBA9KXnrSkcZpRgAFetMQ4HkAU/djg8VHjbzT2wRQAEjHH5VEw3DINSEgHBPUVHnB9gaAGZzyO39KQ56598VIMLn8xTTnrSYXHbRSgAE457070PT6UwthuRTRW4p2g46ZpMEHApzdM08ZPPtSZLI8HHJpnOM+lTN05GT6U0gfw0NgMzkEijjrikwvPrRkA4PQ0x3H89T+VBTcfQf596jYjOG70iSEDigtRJCNvame/rTyxI5ppO0etBVhhOM5+tRE54FSMOOfwqPnOKaBD9/8qnDccfWqhODz0NTKxAz71XN5DsSscg4qHHUN69f84qUk4zTWx3qWwZGxAb5aftB+cnBqPgnmnDceKEiJIUgDnv6U8AEZPFCrn60vX+oosO1upIPu+9MLdTSM2Oh+lNYkjjinYmKISSTQTjpSnJ6U8qdvFI2diI5xTNpHJqYYzhqNpyRSC5HjAPv3qPnntVhgQME0xlHRqBEJ4qTAPzetAGM009fYUFOOlxGAA9TmownzEt+NPJ9KZuzmgH5htJOT0pMHdzUw5UgUmPTseaZIwjPAP0pc45FPOMblpMHOP1pDbEbOcUwDA5p5LD8KaRxuNAhg5JJp6gDr2qIYGDUhI6+tA2P2gDNNJ9aDgDmkJGQTQJDSSVOfwqHHfp6VZIzxTJFBpplMrjPOaCAOB6VIwIPBqNiAM96vRmqIaUtTs4HuTmjIPzGm5C6jMDHHrUJ4BHrVon5cfjUDYIyKaRopsb1GaQ5zSFuMdzS7iTknPpVA77gQenTFRkE5zxUpOBweaacY+tJmkWyNhzgU0rxuNS5qM5z83Ipl3IyD3pNvPBx9KeT3qMnByelBST2ImyehxUROSF98045yQDURJBH1oNUf//V/mlVsZFToTkVBg5x3qYNkZz7V6B/Bsi0vIOBSMO+ahVj61MvPFFjFgTnkUbeQD35pfmzg9KcVJ+boaLkpEqgHj0pT8x/SmDpTj6n1pMT3EZt6kPk4+63cf4j2qFlZfvd+QeufepH5OBTVLLlf4SOQf8APB96lxuWOjB6+vT/ADmryMoyCAQVwOvB7kc96qgKRuB4547ipd2FwBz9aylFkSZpwSmKYNbOyttP3Djg549D/umrosba+2GHbFOWKkM2I3Jzjk/cb1z8vpisEFui+vr1/WrIvJOsh3DkAkdueOv86TRm5+Q2e1mgkaG4Uoyk5Uj3P+c9KhGc8/T/ADzWtHfu8IguVDxjO1D/AA5/unqv06e1QyWauDJaMZF+8VIw69ecDqPcflS2JeuxUXJGKdtOc9qcoGN2afsC8ZyD6USZnJkZGcluvY5phqQj5Tu/L/OaQYBwemKq5DHLnG41JgHkflTACuaCSoLetMzlEkPOTRjvTAT1PpQp5yfyp2IJV+ZsHsKeVCndUeTRkg880ilImAxk07BxntUaEkc+tSkADrSE5DHx60IB/FSMccYpaARMF+bJp3vUYyMN+lPycmgTFpADyD0pSeMd6a+egpgRugI4PGaYoIHPQVIT/DSHJNIGIPWpcZ696btxzT8HqfSi4NWHAL0pSQOKYxxzmm59KDN33JTkrRjcPpUYbnGSe9BY5wenrQU1c29B1OLQdcs9aktLPUFtLqK5NjqCGS1uBEwbypkVlLRvja4BBIJAIqtrOpDV9WutWW2tbMXNzJcC0sUMdvAJGLeXChZisaZwoLEgDGTVBsBfwpmW28daViuZ8vJfQiP971pVPOWPHanbc96UgEcjFFhChs/dP4UuQelRHjgfnSoMmmJonXrUvtUaHmrIOe1BE0MPAwaQ+9OYnbn36U3AINO5HL1F7Zpygrz3NNJGMmgtk8UhIdzyO9MKHG4/4/1pw4XIPPWn5+XOetDKtoQDlt3b0qQn/wDVSe1JjAJoZI4k9R/+qjPem55oIz/h6UASbcDn/P601cnp2p6/d21L0HPfvQDGYHOe9I/TjpUwwBkVG5HJoEmQ5A6fjTh0570zPU0u/AxQMecDihyM81G5I96A2fxpJkcrHgtzjmk74egZHI45qVjk4HWmWQsc8ijcSM+nWiTnp60Dg0ALnHPelIA70wHsRT8jJJOaADBwSaY3Xn8akYcGoyff8aZpHuQu5B47UKQT81DEck96j5HPrSKvcm38n0FAYk8fjTQGwc0vJHP50A5ChwaaQQcHvTsc5NPHrQTFshKflUm0DjNPwaQjrmgtsPu80pxjNNJ7fjQRjmgyYwrk5/Gjbu49ualzxgevWo2znBqubSxcWxwAxgHpUuAq7qiAwcmpCeeOlFxyIyQODQQMGnHkZphJycdqd0JpDCNuaXoACevWjJJyegpCccnkVbGPUcZFShQPvVAhA79alLeprJobQm0A7qQjcMUm7nmkB54ORSGJspkigZNP3DBH1qN2ODQBGQg5/KmDGcmg8daQYyeetAyRmzkDpSHKkc1GD82PSpiN/JptiHKBQVGMelJnsKMk85/CkNK43oDupj4PLdKGYEZ/OoixDHigqSFO0HJNMx+eacWB+bFM3YOaBpEpGTkfjThk9fWolYk1Njn+lMUogeDSEY/OnMRzTSw7UMlMiIIOR6VCc4P1p7sx74qJm29PrVwNwxjheTSYwcnvzTyduOOtIVwcmrYCO38PfvVaQDOAanJ6momyc4/OhKwEDKT05z3pRgdfzqVwNvB5qvkjmkzWJKwDU/aMDA/D/JqPoNwpd5yD0oLJGUIMetQE546ClLlmpj5yR2qgEKEggduf881Bhh+NWR0xxTZAD0IouXyu5T2YPWoip3fjVhyM1C2cgn1pM1P/1v5qhxSE4+Uc1GXYU/IyW7GvQP4JkSZGdwqypwOKp7mPQ8Gp0LD8KCScKD8x45o5J5NDZxzxTfqaUmKxMDkU8dKi3AcdO+aeDxkc8UCauPYHdjrTWAJxjp2p3PUemKCM1LM5J9SMKAeKt7lfJbIOPvDv9R/WoMKV461Lt+UVDdybjipXAYZDd88VJ8+TtPB6+9MQ7fx/WrMab/lTr6H+lQ+4mx3ytgngDjApELI29SQQcqVPfnofWlY44PvkVCQxBIP596VxcyRplYZ4w0oG5izean3j67l6H68GoZYXQFsho843ryO/X0PrmqqylOfzz369atxyyRuZEOG9Qe3p7j2NS2xuSZEwOAR9D/nNNKHOBWwsdpcEmQ+UcE5QZXPuvUe5H5VXurKe2QSSD5Xztccqce4qm+5gzPIx1J+lRklR7ZpWfbkfpUbFfrVJiYpbtUoIIyO1RAdj1FSDHX3obI5STaM/rS5BbPvSL61IACCDQTIUADNOHp1pg4Jx0qbgAMelMkNuQT+VIw44705Tjg/hQefmPSkAqhgOv4UK2RTh05NLjNADTtyD39aQHJyPrinMpIz+dKq9adguMC5BzSZ53VIRg1Hghf6UgAE+vXpSFiab3wOtO65UUDbHEZGKXGBj8aQHPHakJ/hP4UCEHJ4GOKaSeh6+tPDcbTSqmOTTYDTuz1pGyCSO9S85pAMnikAiZIp5U9qBk1Jg529qAIDGAfw5pAOCo61Z2LUG3LUEt6kig4HrU65K4FRqSMEfjUgPB3UEtMGGBilxgetDN27U0segNBPKxTyetIQQcUA8gL25oblsjtQSSY4GPypGPGPTpRuBHNKxzzQA0AnqaQqCcGkZifmpwOAVb60AMIOOOKkVe9NK5Bwe9TrgDDUE6iog7VKFGPz5qPO3kU3ccYoMxCwHWjO4ZqKRSCSDQX4Ge1BfTQQrgVG3HLdKlYhs89KjIFBSYg68U8deKFBH17VIF7nr1osDdhh4J6mpc/xGmEj9aRjkY96LCkNYsx/GkJ70jHnBpVPagqw7n73ek6e1KzHdx+FI3B55oAec8c571Ge+OOaUHByaDyp3fhQPmI8Ke9JhV6880cZyetNYhm4ouXdDjkdT16UBu4qMknj0p6ggZ9+aCWywFH171KEzjFRDrxU27HGaBCnpxxTWAal3cY7ZpCTjH40CuQvxwBQATzmnc55600jDfWgp9wHFI4APPennO3BpuAev0osJDCfX8qUdMUzaVfJ/z/OnFjuO7v0xzVtF6gTxmmZJTPenE8UgJ5FJbD6DWPGCevWjBHvigqWyT+FAOMkVXMJPoKqBh6dakIzz6UgyeO9KX+bk1Llcp3GsCajb5eM08tnpTGJxk9KkoaTgZpG557YzTCWpDkqeaAEK8c9Ka2eMU9i2MHpTPmORmgYmMEk1MOepprAADrmkIPUUDtceSBnb+lMzjk0zOSaezUCasRE5ckdKCCaUt8uRSdMd6Lg2MfPB7VGDxzVhlJ/mKjxwMdaCoskUALUoyec9Ohpg4ODT34q+hcloGMg5/Wq5bk5OfQ1JIeOagc/3TSRmkDkH61HjP+FK3yn3NRt/erU2JGI+71PWkkPvxSE45buKQgE/KaRLQp4+9URB6g49acSKYSAMe9NDTGuAOnvmoSpz8pqQt8xB/OmDOfpTKuOztHrTSc9PxFBwcEcU1geoPNKxqu4hABJpfvfKeopMY5J96efU96YLcYCEzSEjPFKdgz1pp470Gi7kRAIJqByThBU5Jx6VFkDr60D5mf/X/mkNHPSlIx8o60HI9q9A/g1xuOQfNzVtVLLk1DFjA3Va3HFBnIdjjBpg6/1p+ccU3nPBpMkM7enekDcjHrSkAnHQUMoUZzQ0JFhT2p27NVVJzgmnhs/4Vm1YiS1LZYDgn6U49Peol+fmnnBHFNIwmx3bHepd5Ix0qEMQcmpQuD8xqmZEwZmPzcj60rKpJKnjr9PwpoPbPApjZBwOtQ46DQHg8VOh4IHQ85qAnOd2TnvUgbadqHNQBYLODlTkVLHcSwNvjbB79wQfUHg1XLcBRxUZ6nniplsN6FqVraUK5Xyyc5KcqeuPl7e+D+FVmgdSZAQyjqy9B16jqKapycdj0oJeNg6th1OQR1GKi9hKSe6A4IyD06GlBP3jxT1lRuJAD3yOD/n8KnWJGz5bcdlfhv8AD9atsHB7oYMD8qeAMYFKUK8MCCPX+YpS2M9qaZhNO43Hc96k6A+naq7Nk4FKXP8A+qm2HIWN3y8dfSogTjmotx2k+9O3kkUCaLIwfwqQHseKqgkEkfWpskkmgRP8oByetICcfzpiv2P4UZ6igSRI+DiopBxlee1JuGaaWJ4/WgNRoBHJ/CncjJ/WmklzSlskgmgY8dc+2cU1sA59aaPU/hQTkgn86AJAOKeMBefrULEk4A4qXk8A5oEPJx+NPAxx1pgOR9KfuGSKASFwASfWk4I+tL16UEHPBoKGEAt1ow2cn86cOKeMjp3oMpgvrnpQ2GPPelHqeB3pSBzz2oJiyNhjj9aRsk8jtSE/xZ/GkHT0oBseCRSg7Tz/AJ/nUZOSNv5UM2DgfhQDQ/JLcdKdnseai3dzUo+brxQyRrcCjkZOetPxxlaVVzQJjlxgH9KUMdp3cU0ZHPXFPPI6UAg5P3qMY5zRzjNBJP8AhSsMjbkk+lNK8Z/P/OaftANNYHG0UyX2EUAkkmpBxw1MC5+uMVId1BdtBGB3ZHpSFmJ9qd6Y9eadgHP50ESEPrUDg/1qTBU59aXA79aCiAf3v0qTGTk0rfe4pQDnHqKTQBk54FBbI4FIcn8O9MJ6g/nTsJinPTvURJydv405WJz6+tB9aVhXGj3pSBkdxSjnn9KkbGOP50y2QhADmnYwCo70pBU8n3o5JPP5VNxJWHYJXAp4ORkHn1pudp+akJJFM0Wo/IOA3FPOe/FRjkZPWnhucfjQZilR3+tRkdfXNSu2Bz9ahY8bs9aEjWMVuLuHTNHqRzUZ607Oc4phYG561F0HFPZsDpUWflPPWnfoNrQfgZzS8L0qAuw+7QHP3jVLzAexzwtAyo5phyDnvSZY5JolboJbkxYYJHU1EetNJypPeg7sZHpUFCsSOlKCQKZhh396XnrQMTBYmmFscGpT0pNoH3qpMBDzyOpFNA654p+ADTsjGM++aloBoBHB7/zqNg38VTnGM1GefYdaBpsgKnd6d6dz0pWU53Z47UwtgZA+tA5Jjsg0jYJxTCcfN69aaT1/nQRYeSMHBphwOh/Go2YDp3pwPPPagpEu49fzpxfc/FIBgY/GkOCOOtUpGjTG4yaaSO9LuOcim7uoNHMK3YawPXr2zUTbutSde9MP3fxpps0GMSOfzpSe4poPBz3oTnj3/wA960G0B55J/CmMc8VKw61CwAPX3xTEkB65NIfl57UhPPy0Z4/yKDRQGk//AKqjJ/OnkZ5H55oOM/zpMqKGqWycdKVuvPHvSgYByfypjNmk1cqwA454/wA/jSHrwab2pu7YOufxp2LaQxsnpUR5IxzzQzZ47ZzUW/5uOeaYkj//0P5rzAqj39acEBbmnjHfpTiGBwOQK9Bn8ENiYC5GO1O/hye1Oxn/ABpHztJzj2oJELc5H6U0nH+NBoCnqKQ2KAScD60pXqTTzkflTCTjJNBOoxsAU4bepo2kgGn7cc1KuJuxIG5z0zVjoKqjOMVZQgLnvSTMJoeNh4/Kpe+DUfIAI/GpgQx96tmLDBYemKGBXmlwAp9aCTjnHNKRkxmOeacy8Ej3pmBkmnE/Nh6yKgyPzGB2duw7VY25+YDr2HOKh4IJHapRkNu5NIscAMH17Upwe31NMaQkkt17GnE7SCpzUuImhCgB4/IUo3A5JzSr8xxinkYHHrVFE0dw0aFc5BPCnkfrTt0LjLArnspz+h/xqrhl+/S9RmkzFyfUkaPHMZDD64P5VBkqecg+hpxU45/GplZiCDzx0PPFK5asQEkDFS9R6VIoi46jr71Iy54TB9xQmK9yIIM4FP3FQQfwpCwxk8HpimEtjNUQ0TZG/wCtIzMOSah3gMQaU8ke3WgQ4DNKRjk9KYHPU0pLY4oZdtB2SpOO9Ko3HmmnnrUqdKCGNdecU0DI4qVhk5NI+MfyxTZCYDIHNAGDz+NNDHqfXtT9uCW60DVx4OB/WlyS2RxTQ3HNGec0hk5/HHtRn/P+TUYY/gKcGB6UxC9yalyCQ1R4OPr1pxwuRntSIkxzEAYJ+tRkHPsKTOOtNBIXI5oMx2ME+lI2CeDTuo+tG3HzUCuMK8ccUm3J+apNpPvQVO7K0XKbGhSDmrAcEfpUf+TQ3HA+tFyZIl2rnjvT9owQDUCn5uasgZH86DJ3uBUbfemDu3SpSRg56VHtYc0FRDHGc5xTlwSaaS2NtByRnpSNGMfBPFATIy1Keev6U7PHFMybHbVH49aQrg7ieKYGYY3evFIGJB55oLSZLtI5H1FIxBHvSZAPWlDEZ96RTFZcn6CmbdzVJyaXGDn2p3AhwR8p5zSH0FSOen0qu55ptGe+g5sNnFQEsM4PHpUg56c0jcfdpFpWGblH40+kOSQelOJJoHYbTwozzTSMDr9aceBkHNBLb6C7STigqCpIHQ0uc5bOKcnKnn3pWKG8HnrTehIBwetP/Q0n8XHPrTY0wA7ml3KDuP5Umep788Uw4B/WiwErHcCf0qCjJJ4pclTzQUmJgdTS9ScHFKqgjJp2OCfyoBMZwwx0qIrxipsgH5vpSFBnFNMbl0K2MfjS4+bHbrUpx3pOnNIcmRkdc9qbUrDjJNRkcUyIpi4znFDKQMj8KeRjlaGBI3f5/nRY1TGAetPKccVGcgfMcUm45wD2pMq1wb+XSkI5wTQMj1p23IBNBXJoJtAbI70FlH3qaSCeeKQjNBDQ/kdOmKjJbpS5HAOaQ4DcnpQNCAkjbTSMjmnZ+bJ7UEnGOwoLk9BuBjAqJlHrVjHy0wgHqenNNDv2K+0VMVBXNPVeD6DpinsD2xRYlIgJIbGaa3B5qQjHQ89c1Fgscj/P60riV7jSRnbSY43UHnijOTzQjSKBkz1PFRlf/rVICec0OCRgVskUV+Nwz+dB9enNOZefmpnPX1ody3awj4xuFRe9ObHY801hkc8VQuVkRPJJ6elIRuxzStgjI5ph4PJoGO3cYFB4+b8qco45P1pSvpU3LG4I6fjSE9SOlIQB9O1NZiPx6CltsUMZcgc8561E23pUzAnj8sVG6Z/rVoq5WNC5B/GnuDUO5g2PegI3P//R/m2ZTmnbudv60gztyfypPpxmvQP4HJRjrTTt7/UCm5YZz2pm5v8A61JgTFQTmpSMVFuGOfrTj8wBoZjJPqDYAqM9efp9Kfg9M4/Wk2gj3pN6CuM3bR1qRgVbYwPI6GiNMH5sEeh6Gva/jX43+GXj3WtLv/hf4Uj8I29po1vYX9pHKs4u7uHIa63BVI3j+E5I9TWPM+ZK2huqcXSnNzs1ay1u79umh4qCvCiphx0OcUzHJ471JjuK1fkcLbJVz1zTge545qINjg1IOuetF9SSckg9B0poIIOTSEhgWPHpSgr2o5bkuIHuPSmt161LtJH1/wA+tOOOlS2K5D933p/PX0HApu3jNKcnpwexNZsVxAWznB/CmsTnJ4xTwAo2/rTiueeTTNCVWUjJC5/vd8elOfkZPTsf896hOUzx2p6vg8DI6EHkGpT6AIecdqkIUrx9af8AIw+Xr3U/09aP9hgRS12IlG7GhcH60uOOPSpQrAHv7+lNI69B9aLBYhAGM5/CgsTx6U4j2o6g9qsTjZBvYA57djS7weMduuahycnmn7gBgUEpisOflPPvQcjrTSpHIqRflOVpMHIAg+8T74qVemPU8ik4HXmnR7ScAjPp9aPQaTFVRu46U4fKcUYKZDUgJ6+9Mh+Y/hsg1AOeCfxqYnI56+tQEkZHWgQoPOGqdB71AeoNTgletAxwG45P5U08ck5oLHr6Un3mxmgBSSTkdPapQVzkUxeRg/jUu3HGaCG1sKScYxUROfqOtSbsDH5Uz3J5oJluBBIOKf8AwjHWm8f/AFqf/D0/GggXAU7aeAD0NCHPJ7GlyACc0mKwh+UZ96YQQN2TTyQePxpj+gpjsO/hzimgcZHftRkjqc5oG4c/pQJkiIB836VOCM81WJ+XdnvS7iRxxigUo3LO4GnH7vFQhgBx+NHmH8KCXEDzn1ob7opMnP1pOo+lBTTYcA5qQgYxj3zUdG4ke1AnEQ9c56UwDDEj607kjHT0pQpHJoKbEVsZJpwOQSfSgDPFKPl/woaHclHHSlJ4Jpu7B46U1+lNARvz1NQHjOKe75FNyCuKGSNjyCD6inEhgaQDAI/KjO6kUMx1OeKAx7/nSleMfrQQe9AEg56mjGTx0oUZ6/rTwew9abQCZwxGKUcZBqMmpOOc0NDasOIINNxzlqlbgg1G3I61LYg/zmmEYPNDE4ApOQ3zUxoUjIOeMUDpzz3601jjIqPOOP50D5SQ4PNOBKjAqMHnJNPHJ4oEkIG9aUncOtKowPemHIJAoNNGxpOchunrRnrSMeMn8qA+aCwwCPpQQM80m4dvWnbgSarUhrqJkHIH5U1h3JppAU5605u/04pydwgiF3PQ+lMzu6/hUu0Hk01lz04qDQAe/wCdS42rnrUSjg4HSpFLflQacxE+SSe/pUeeakOeWPNMGO9CIk7kjLkcVFkDjOaDuximr93IoEBZs4pQSR6Ux2J70DcRyfyoKs7krHJ4NIMYNKAdtPOB15NNMGxoOW5pS2GyKYevNNzgdaGxJClsfnUbZHIpXPy8U1shetFjRIjbGc03J7CpMjt6UwHP50hvyELADrSbh2oKgHLUw8ZIq4u+gc3QDzwe/FQFmHy+h61Mcd/zqEg8hq0bGJ1OTQVAOetOGBgnmkY9SKZSIWGOlIcnnHFDHH3uTSbjjHak5WKsyUcDimltvfr1pwIwP5UH5s8/jS9Bt2I25PFRsC3Q9O9TFQD1prY3HB+lBSYwYzmmscY9+1KxJBNV2cg89qZSQSHA5qowKn1q5gHrUYA9M80y+Y//0v5uT146UkhAHNM39cH8KaW/GvQbP4JsSsflx7UgK5GR+FRk457UBs9KRJOvXJ6VJjaODz1NQg59sdqdnJyaZk30Y8HC596cSu7PXuKj55J454pVkboR0rJohsewDc9D1p+T09qQfP1605d33aErEiAYzin4G00pBI+lAwRmruQ49RODgChS2cCkIxwaUrnkGmhNdCTIFSZH8X4VW5BwOoqTLH1qW2SWN2c47dBTzg4C1CvXP51MAWOc4xWbCwjcDIpGyQBSnr/SlwOlIyuOCrjj8KPufd/HNSZBPpxSEMoI/E0mVzkWCAWz3z9alVTIAkYG7J6nr7D0prBQcL07GkAy2KVhqRIQPunjqKaJSo2/z5q0G3gCQ4AGM4/n61C8YA3ZGe3v9KG7ajb00FVlPQke1PZSOXBAqqGK5GKkjlZOhPvUmd9B5ywyDn1Hf/69QsSeKmZyV4HehiHJLDt95R/Md6oHLQqkEtk0seeMVL5ZCl+2eo/zxTMEHFNkk1Kcmo+V5HNM3cH3oQicnmmgkdaYvPXtzTwCCe4pOQ1cmVju60pZc4x+XFRAnPFKz556VVwJc8Fs1ASc4xTWPzEe1RgsD60CJ8np71IrHO00xD/eFOAG7ik2K47OelOABfNSBcg9KbtIG5v8/rQMlUKRubpTxyDUaE7if0pecccd6Zm4gfekzk7c0jHAyKQDJ3Hg0BykxG0UmcnCnimqx59fSpCpwdtBNu41dwPFHPrT8Y46nHPtQq4yaCRxIC7vamZK4HvUu3d/hTGySfyofkA3OWyaTcevvSYoPrQDF/2qdnI96Zk/QVIo4J/KgQ/qMio9zKKeOBz+NIU70xiAtkE+9OUjqKNuOTS4wMCkA08HI/Gl59acQuAaTAFACkEH1pwLY/Go9wHX8KRj/wDWppiaJgpGc96U46/garsxI3E9KUsTx6ikCRLkdO1NdmC0g4+9+dNLfiMU0LQYeeaaTmnsePT9aaTnmiwyNmOcD3pVxgfSjk9Kdjj+VDGOxngU/bkYbtSqvQntTmwKLARluelO4P8AhTSw60oYbsUAM2sORUmMjNITz/Ok3DbRuU5D944K0hUt+HOKiBA5z+FSBznJpNEiEbju9OaQrzk1KMNyxxTWBJ64oNN0V+TnvUZIPysfrUjbh09aZuz8w/KgtDlJyfSpVOeF9KiB649akDY5PalJg1ccSB97tTMg5VuvpTmIBz1z/SoDIueaEyUgPUjP0pzAY5+lRb8NnvT9/amWB447daAM8DoKaxPWn8EA9OOlUJ7CEYGRQTuOKBhRxzntTTg89D6VIRv1AZGC3ripMA/zqAtgZHT1qQSDPP8An3oKJCmfu/WmMMd+e9SA46c1G6ZBoEQkYbPY0mDgj3p+COPSmtz04oGkJgE5FIVA4JpRx9PWlPIwfrQWoERwuPU80oOCQDS/xZFA54JpNlNdRSRt+X1pSy4OKiyADk049ODmhENDGBxxSMSDxzinEEHB7c0cZqg2IeC2B0ob1NKcn2oC8e9FwuM2jOfak65NPwMHFNYhTzSHFMjbNR5z1qU8nPbrSEAnJPFaRRbQgUdT61GRhufepicHFQMSSQenrWhclYaQozg1C5yPxqU7t2fWmsNpwKGLYg3dT60vJXilxg/nkVIwyME0mikxnc4pqkknHNSHK9fSmY5O3OPWiw3LUGVvvGjAbkGnHJGCO/rSMCOD+FFgiyNh3FQEDJHr71ZyOc1E4wQD0qeY0uQHHeowcfL3zUpGMmoTkcj14qkUtz//0/5suudvWnYB60zg8g0/aw/nXoM/gcTqOfXkVIV9PSkxjJBoB7t1HNAMVfX0qVAWHJqEAnk/WpASGznp2oMGSkcADr1ph/z7U/5ixYGmkYqGK1yZAOcdRxUoGQCKgUjn09asL8gye5px2Mp7jkXOXNJx9Ke2evrzmoyOOD9aEu5I3vmnBfT60m5egp+cf4UNiYpXkMOaUgk+ntS/Mrcd+akwSd7VN+5nIREIBbPWpwoPJ+tKqjOfyp+eNpqJ7sblYhPTIpeBT2GBhOKYQu0kVO5FxpGO9IXbkZ/E01jgcd6act7d6GArBug7cmpdwJyBj2pil8/NxUowDkjNG5UnpoSKcjd7/dqwuAOmR3H51V4Bz79f/rVP5nzFc5Ht3peoXaEaEMN4IOeff8qiKgZA/OrStzmpJED8seT37H/PrQiLGfg7cZpc9v1qVkwSDnjtUbAAAtQ5EoIzk0/akh5+X/a7E/TtVfcU+X8jSGQ9QaZSLckDrw/Hoex+hqsy4J7YqSOYjg9/4TyKn2wuMg7COmeR+fal1H6FZVIyacR68VPggZI/HrTZFAOT3oZNyuSevQUZyCKa2R8rfUGjDAY7U0NgOeP1p2MZzz3pCQBjvT8YHvQhDl5GDUpB700KTy1SY5zTE43H/MTjtTs8YPNNDetAODnPA4ocQRIev9P8mkzkkUMTjPf2pAPmJJ7UCbJdnv8A5/Okbg809N23H+RTyozSuRzWIOFapFJIweopCQT9KaXyMgUwfcnGN1PUZPJ71FnuaQnHJoJJ3IB/WoyASW9aCSACaQ+3fmhCsIqgDrTGGM44qXkcH0pnBPNMBicn2qbOO1IoGeO9SHauT3oY9BrccjvzTsfLx1pwGfmFNz/D2pAlcMZ5HFGRnmng9cdqacUxNEefmIprtjijd8xx3700gjlu9IVxSMjPtnio8lvahiOo/SmAkjIPegYrOVGTShh+VNJGcGlJCnB9Ka3JkTb8jP6U3g8/jUSsTknpTxz+HND3GlYlAzz2xUbAZz60/wAwBRj/ACKjP3iR35+lFxiAk5xTwSD+mKT7vSlww+ehEuViQZ70hI/wpuWyVz+FKWO04qmxDAMCjOAP50h60Uix54+vWnkZGKjDAfWlJ28mkFhGAzSqDnBFByMZ9aQl16UhkxYDrz71CXPb60hfnj65pN3c0WC404OTmmAYyQalYZGR+VRMAOB1pmqd9AyGzx709TnrUG44IFPBByfzpDsSEjHfNU3GW5//AFVYycYXv1qHcM5/OgYija249qlByeaTaBkdM804AEcfjQEhQRikDZGBTsYUjuKY2Qcj/Jpkc1hx4ORQ2D83+frTM5GD9aPrQUSBAOfWkKgt8tNDHeM9B3pxYZ4/GkNEgx2oONpxUPH3jRucg4/OmAZBP60MOPbNRqGB5qXjp70htDOgxRznafzocZO7I4pjNnp3oLuwJBbaKdkBciowSOlKr5HvnikyW2BXIyaZggZAqYqCOvSoSzDgmhFKIHOfrSknOR0qNicAnpTh6fjTRaQmBgj64pTjODSgdz2pDnjP50NGbWo085AqNkPrUuSKY5O3BoLSIMdugpFxyO2aazMOT2ORSZJX6nNaRVihxLZO3tQFDAg0obH+elOYgDj8a0GRBcnp2pp59vSnAkd6aTjkml1ER+WOuaRuhxwafgnkd+aTYQOKY0R5z1p2OPSgn05xTSxU880AlckzgHPekwMZ600k9Xp27+Gk2XFETAqCRxjnNRMx6+tTOVAI7ng1XxgYXtyKm2poRnJGP1qL5i3XjNPJIBH8qql8YC+tLyRS8j//1P5tEXA/UVMAc5PGKiR+cfjTlbI9PSvQZ/A5OBxuOKgfIOMVNk9BURGevrSJV+pIoHWnY3Dk9TmhcDNSYyOnv/8AXouZMjAAPtRyTt/WnnHU9aM85OKXkIRAc/L1HNWRjqfrUA+9k8VOCQcHpimkZTeo8kjkc1GTz7UjHJ4PakUkfjTJJBzwKFHOP8imrx7ZqVM7sVEkJip3yeamOB90/WmgcE8e1A5FS3qBKpPSnjuR1qEHBqbOR3xSeopRuJyp4pp+7uP6U9WBqMMBUmckyNskcUoABANOPAz70ce3TrSe4RWohqRf7p6Gos5GB65pSc4HpRYrkJgQD6gd6lVgGDNVbcQcev61NuLZwPcD2phPYmUjBOR14HepSpHGMH3PH4VST1/OpleRSdjce/Sk0Qy8EDoVfIx0Pp1/T2qlOmxsAds/hT45/mKg4z3P+eKkMiuuCcgk/gfUf5xUW7GcjOOc7vSgLknb0qWSMqM5BXOAwpg4qk7mbuh6Kc5HIqwfn5bG709femg4PAIFT4C5ckkihyNOchyUOQPrSSSBhyOfUVLhj7g+naozFkH69BSfcdyvINo+XnNdf4c8DeKPF9jfX3hm1e7j06wn1K6aIMR5Ftt8zyyqlZJF3qfLU7iOccVxt0QiHPHy8H0PTNfu/wDA+5+Elp4e1S1+MyN4b1OX4e3N/f2/w9unkvUt7S6iivrzU7SANa2t7IgjEcsDF3i3kqCMV5eaY+VCmpRjc+r4V4fhj6so1J2SV+y69en6n4Pr/rGibG5GwwzyrehHUH2NWdoC5Hf+dfWv7WuhXGheL9H06LSfD2laXFo7f2L/AMIs/wBp0+6tjdS/6Qt3IftFy7nDNJcKkgyAF2gV8oOCOnavQw9b2kFO258/mWF+rV5Ub3t5W7Ea8rg08YHXqaYSetLkj5uvFbnG72HkMMAdcUu0dFqNXz8zdacuWPoBTIafUdu5xThyM/pTNwDE81KOCM9O5oZT8hTk/MDwKN/A5qQ4K4/KoWOTwP8AIpNEX0EZuc/jTlJHI5poUEkn0qVcAZOKZIpPHHpSZ4yevpSHg04+/ekwHg8bv50w8j5vXqKXGOM0zOeCenNAE3GKhA/iPryaUkkY7GkJwMH/APXQBKmRyvfnFPByQV5PeogSBlfxp4PYUxkx2k8H8Kaclv60Lgn6d6HYjAH40MadgDEcU1mzjP4VGWwOvNNL8etDIlcXZz/KlySOajLc5p27LfWkMYcZ+bvTW4Bp5A656dKTp2+tCAjYNjA6YzTTjr37085B2nnvmmg4bH4VSQC7SQDTgPSkCkcc/Q04HHNJoB1AXAJz1NLgE8dOtDGgBFBRt3rT15znpSYbOCfxp+3DZ7d6CXEYU/8Arf403BzipiOc9KULgZpDZCykDNN61OQcY61EQBxTGJSjH1+tOwAeO9GNv40gYAEdOccioj8w4qQ/KMD8qbtIOPWmAEbuVppOCM1KSR8q0xiCwBNIq1gJGCfU1Xbcev0qc8Uw8j8enWma6IrBQDkdqlB4579qBnOT3qTA6E0E8wwg43D8KR8Z3U8njJpBk+/ekRzsFyeuOKXOPpTVBJOaVumDxRcHK40nBLH8KaQSKd8x60Y4yPWmacozkGmEtz2qbGWwTTTnBx0oCLGlvT8aM849eaOCKYfmOOlIolPPFIyg9TS9uTSgkcmiwBjaPpxk1EzHpj8amZgxx/KoWBJwaaL3Q3O4Uh5OT/n3pz46nik780DtYbsD98cU9F4Bp+3uKcVJ/rUsSY0nHzU0nB2/nUgHGO3Wonxz6imaldsE47CmgnoOhoJABFOTHXvQMeM0p6/N+FGewpuQePxoIYjn5QT603Hf3qQKeg5pSMeh70BZlR3YGoejZH6VZcAcVEwx+VaxY0N9zwaaT6detKDnqDTcHnNMYc43CmgjHHen9RjP+fWkwM8dhVIAx8uP5UwHPHanhs89O9MyRlR+dDAXOOvbkU38KGIJzRjIoAj4zxz9abknDH1p23uTjJpmDn0qW7G0WSFuvFQsB0Bpy8Dj9aQsOdtMohaP5cDmqjqMgelWyxPbFVyctn34pjTsf//V/myC446YqUKSKUcZHpSqeSCK7z+BkLhgeDxQPU/596ATyWx7U/aAMii5EnroKBn8TVsDiqqEqeatE4+nU0k0ZO5DJ1GOOKjzuyM4p5LEEn8Kb0OD9aLjJByMt1/lTw3y4P41GrZ6/wD6qd7CmjOaHbVXPPsKNuT9KTpwfqKduJ5pkCkZ+b0FSIRnNMXPUin5/efr/wDXqJCZMq7h7+9ByBlvzpVwEzjrQ3A21mK4zdzTgWxxkUjKcc9KUE556ChgmOLc8d/50hDZzkYoJweRTRjr/KgVrsdyTz0xUeQOtOyefSmYIXIqbCSsSDvj/wDVR0xSKQeP8/WlYAcCmkUhSM5NPX5Dk+ueKReMqe9Kcke1BE7rckVQRuHQnkelSbkGeDz6VXViBgcelWIx5hIXG4A8ev046+1S2RYAuR6j9afhlGHwAabjC7h2/pTlLqSvrwQeeDUt2AcmMnb3GGz0P1FSG0BG+Mjj/lnnLHryPUe3Wo12qOc4/wA81YDgncueOff61PoJruQRoAc84z0pdzKOO9XZG85i0hw55yeAevXHT61Uf938sgKsOmf5/jVR1MJ3Q4H5MngjJBpy7nHyD/GoWJPAz9P61KqlCA3fmrauFm9itdRAr8vPY10Hgzxhr/guHU7TRDGsOraVc6PdxsCF8i7ZGkZdpBEmYwQST3z1rMcAkqw9w1RNBsG5Oeeo/rWcoxas1c66GKqUvepuzJr24luLqS8nZ5JZnMksrklpHIxuYnqcAD6AVUJ3HIz71FI2AQ1NQnqM1ozn5bkhI6DinKABlj0pgbdzgUHIHrzTLHAYGF+tOHTP50zrn2p4BIO3imKSEGAMHr2qcAck0wDJz6VIhFAOw45HWozntTzzxTCexoEkKCAcml2nO6ogc5NSISvWkTIcDx3pRg53Ucn5hTuFAI/GmyAXJXA6jpTSu3t3pw4H1oYHOKQDOvtzSHk5pcHFAHOKYAo7U9WYnFR80/5hlqAJC3OPypme5NJ1WmtwCPxpDuLu53UuAeV+tMPHTmnKdy4PFAmxu3BOenWjGV+Wpio70gUAEChmfN3IuSeKl2gDDUfdOPyNJnOD9aAb7CbSBSMi5DY/z61NjtSFWPA+tMcZdyHn/CgKc1Kq4yuO9DjHTtzQ2HN0I8gDHvS43HOaaQ27jv1pece2c0mXcdtOMmnAk01sYyD3pp4GM/WkBKPmOB29al25UVEG5qbIB+vSmRJ6jGx24qEkZJ71K+7v1qDGDz+tBaFyfvdqcfX8aaDjg/XNPOMcUFDcHORUgXK5/PNIAD14qQkKu0fWmIiPTH40w4Vsink96jcZ5FIE7CDkfjSYGNy8AVIFbGTSnA70BchYevHemMCRnvUxDct/nFR5I+XtQUmMYEfSkAPannjge/FIMUA4gFx16U1weo7VKRjpUecg560rC5RQcioSQOfSnEknJ49KQ8c9KZcRFbPI79akUkdeQKYMnrx3oOMZFMqw5wM4HTFO2gDdxmo+/NPxxxSGNPTpUbk5xU7HAxxUDjvjmgYzKg56Uu0nnNByR83FMAIztoNeUf1fn60mOSTTvSlOMUXG0ODDbz2604uVP16VCTnj8aRioPFJkchMcbfpVd2zk0pbj5frUbOxJIpotIjIG7B59akUYbj8KjyRkevXHFPXIHHqaBirx370q/ew1GCc/lTQ/GWoAmyV4XpnrSEEde/NIG49qj3Edexpg0NcDpj3qHGMnngU4nGTTWbjPc881fkJkZzjFMIGMnPNKxHTuc1FuK8Ad/8AParsUlckHXcOMUpAzzxTQ3rSncR8tMRG2M8UmD2pe1AyKTKS1JcJt4//AFUwnGUP4U09D2xSM4PJpbg42AruHPNRDg+/Y1IS3UfWkYfLzx3p+ZVrMjxnJzzSE807JXNREkcYxQVFkTMOc+uf/r1GcnH1/GpW5FJxwfXtSckUf//W/m4OcZGKAQ3XtUrLtNJgDhevevQP4EckC8nNTMgJx+gpo4bgZpSTuyOvpUsiQg7inE4x2NMAO7jtUmPalykjWJPtzTCNw47U9yo+U00cde5ppAO7ZNO46fWkCncfWl69O3p61RLQ8jOBnnqaeMjoPxqLLfiakHyjk0GJIq7hzUxXHGOKjTH3qlJLDFRN6AIOBjtUuecnj2pgAwT+VJkZ+YVHQViRiAck5ppXacnpTQdhzTmxjBpEuOouN386ZjNL93r+dLjLcimrFNkRTI5p4weD09TTtuQfx4o4Xk1JKiMxhjmnEYpD7CpOMUFobgjpT1JIIpmfm+brS5+Y5NBMmKF5HrUgBGSeaRVxy36U7HFJmTJEKyL83XPDD056/wCNKVIO185xn/69QEHt1qwvo+SP1H0/ziocRsaHZT8v4/jU4kB5frg8jjn1ppQKGKfMoON+MevrTG4yx6+n9alolF1IgQQhznkGpwqybYpgWAyOPvLnP3f8DWSJmQ/IeM/lWjFNuG3qBnjvj29qd7Da0uSS2jwDzB80fOHHAz7+hqmFfryADwa1Yp3Aba3fle2Oeo7irk1lFKR5eI2Iz5Z6N1+6T6+lNSMJprYwOh3OCf604D5CwOOeg/pT54HSRlkyCM5B7fhVVSVyo/Gr5SFLWw+VFbl+Gz1HT8RULx+XkDBGeGHSrK5dgoGTnA+vamDIBAzzkEe1Tc601bYgGCcDjvTiuKkKoOWG0gdV6fUjt+FIw3HCkH3qkQ9yOnRk/wBaCMdeTTGIHzdx1pky1RMzA8Dr3pFBzuJqDcRyKfnByO1AlIsMx6gVG7cY9ag8w9qk3EimN3SJR05FKVzx6U0DnJqYtk5pGTEB5x0oxnIPSjHGc0mQAf8AP407iY7JIwvNOP3uTj3pgOB6UNyeaQmxAfyzThy5ppGBjtQpx8x44oKuPI5yT3ppOaQmkI44oAfy2TmkZTkd6XI25HFPUcZ60CfcRR1X0p2OSfSlGFapFAIye9BlzDQASQacR6fpTGOTSFsHFAWb0HNjPH4VGFOcntUwI/XrQ6nqOKAuRIOcn1qfBB689ai6DK/lUm8DrQEnqDKc7unfFRnnjn1zQWYn09Kacjn9KRI4LkZ49qY4OMdOaU7l5H40xnyKZUXqMyQ2SKU89qaSeR+dHOaVzYmGO1TBiO3+fyqqSc5qXqM/5+tMVgLEjPvUZBYnsO1Scd/zpDQUmAAzkD86YMDOO1IWIOM0qgnrQK4/cucjvTj0z2qJto5HrSnJHt6GmCQreo70gG3imjc34U9jgbaQkx5xjHbrSMR+maQDHNIQcYFBTQhJPTv1qNxjINP6cfjUMmW57daBxVyP5iKkXOMj8RTNvO4GpOnHpQDFPoePao3Ixx3p7Z+93qI5IJNBd7iDBzxSFRjB4HrUhzjK0znGDQCHbRtweKCNtIGPf8KBnk/nSuVcaTgDHWnAkDbj6UnP4dqQnbkjrTsCRICy9elNYjGB9aiLHq3pSjOefSncuNxWTIxTCpxTyctQcdTzSZsmJ0HNISCcnilIz1FRHp8oxipYhxDD396iOccce9OJOMdPWmEhuDx3qhiFjnjmg5H8+aUgj5l60PgtnHFApOyEA3DPSnjIJOOMU3GeTSkknA7daBj88cc1ERgZznvT1pxGeTTQDG4GaiOMZPenswIximE+tFgI2GTg/WmlsHBGac/XOKaeR+NacyJ6kRYfe9OKbhS3NSYHakKYz/nFVc0vYaM54GKfww46e1JnPH605V7ChiZGQSdvp3pDnGBUgUYJ6UrDnn8DU8+oXKx7g/nTTgHPv+dPKBuKCoVdx61ZXQQ8HIo5PtSk9zj1pH6fWk2UugzAU5NNdDk8e9SdRkn6UhyBkmpuiyMx9/zqu3LZ9DVgnANQE5H407jSP//X/m8Yk4Bp68kk1V9/Spxz0r0D+AWh+ctn0p/B/CoxndxxTyADuNAh3X734U8jJ79M4qHsRmpA3AHXFJoQznBz60KoU596Qgnpzz+VTqAOaYDdvzcUpAY8cUYwcjpjjHaod/OaVyZJk+0kc9qcEH3h0qLPPJqRR19M0pOxi0WBxQTj6dqFIHA7Uzd1471MmQyUbupphfnpQWP3mozzzUoUZCnOMnilB3DmlHIyaaF/ShLU1sSqpIP6UuAp74pMHnFLkBfm6inFCHj86T+LnmgKQMinKATk0pJIl+QwrnLL1NJgKcN6VKQAcCoW9DUjsIAC1PwOh60mewH404HHWgbQ/AHFOxz7c0wHdTmbru/yaDOUQIwTTl457d6hOWXcKcTu4BpNGdyfJGQM4xj8Pep3SKcFoQsb5/1XX/vkn+VUdxJ+lKSwOMdetS3ZFxZKqceW3BBP4deMVKgYHk7ff+tILjdxMCccBx94Dn8x7VIyMoLKQyn+IduvHsfrUOJLLscuI+QvXrjkdehqR5VYlRnAAxnn8vas3zFBAGff0p+9kyGxzyB6e9CQJ3N9PImgeK8Hm5X93IDh1Iz90ng+m0/mKzn0yUK8tqfNRVJbaMOg5+8vUdOvINQrIjkBCcng54Hfp/8AXq21zPCV2hlZc7SDyvXoR/Kqk7bBK3VGH5x+5txjPI/H/wDXUquzDg8dausVm3GYDdknzFHHc8qP5jmoZoDAuHUBSciRDlT16Hp+BqWzPlfQiJYcDqQT/wDXpchj8w+v6/5xTtiY2g//AFutHl457U1LoJt7Ee1tu5D06A9RUDYJJJx6g9anKg7gTjnp3+tK6bQRnJ96tMtFMqeop4J6mgjb93Pv6fhRlj9Konl1AA546VIABjAP1pQo/iPNPYcfhQQ7geOlKX546VGTxml6e+f8+lBJMMHk9KkKgHJ6VECMdvrT88dalisNbIyKOFO72pSvYVL5YI2tRrYGRPKpxjgNnb6HHXHrjvUTN39OtfS/xd+M3w98e/C3wn4E8MeELXQ9T0GEx6jrkBjaW/O0Bi4VVC+c+Zm29GwpJGa+aHUbcGppSk43krM78fh6VKoo0qnOrJ3Sa1a1WvbYAxK5FKCc5qE88DjH+fSpV5+laM4ZslBycD61N04qIcjPTHepMd+uKVzNu5KMMcnrSDGevFNUjBz1ppAJz6UyLAxH3RmkI4+YHimhgOOtPOWXPf8Az7UGlrIVRip8g8elV/urnNN8wjkUGbJCOTSHnpTGfpT+T1oYNCgAj/GkPBwenalJppICn8qQASSelNIwOfrQPlHPU04cnjNEgQKAB9aY4AHHWpB06VEVI4qNbmqtYbk5qbPy5qMqe9OGRwRzWg+YcxCn3qNjg0hOOtJ1ODSbAB196duwM/nTRhTmgvhenFMYZOc/jSk5FNC9Mn3p5U5OOlAcwu3n2pcYPH4UmccetL70DsAUjrn3oYnv61JgZwMnjNH8OeKAbITycmoz7VMQW5I5pduPagCE8D2qM9RjqPWp2Genau7+HPw/k+JOvTaFDq2i6MYdOutQ+067c/ZYHFqhcxI+DmV+iL3NZzmormbOjDYadWcadNXb2RwBU9+DTWGTgHr1qRW4Bx1GagZicY4q7O5lAUE/d/Wh15zTx14ppQYz+NMpSI12jNOyeRQFwD2xzQfU/hQNsQ/KME+9QsxLZp785BoO0L+FAoqxGfWlGc4/WkC5OKkA2UFASVXmm7uxpzkHpQCMYxQVF6iE4b0qJvWnsO5qNhzmixSuR53DDcVGR1z+HFSMB196Q5z04oCSYpJqVc9D9ahC8ljT16c96CCUoRzTQueGx3oLHJzR2osai4wM9qRmAPNPVj0xUUgplDG29vXNRse1OYEcf5/rUBJzk00wAtnim80zqSRTwOOKLWBj8d6RlwOP8+9APNBDIT9apvUTYhHU46U77q03caeMkc9+lUCYAbsk04DIPpUYyBkU484x+NNoqxGTj734Uw4OVFS4/wARUbKeTnmhlJuxGybTk0vQYP1pdxzz2phJHPSmJJ9BDyMjAxTSzbfc07OfSmNkrzx3qWjVEbJxzTODwfWpGyp47VEWA6etS0Wrn//Q/m52YqQKAuelJ0Xn8KeMbeRXoNn8ADkUjJpGUnkVIMkbhUbZPHr0oEMx/BinjJzj8qQ9MilHBwp96AHjK9PxpxPbtUSsdxpwOTg0mhO4uWPQ/wCfyqLgnipOT9aYAScH1zQJskAIOTzUoJJ49KYpI+Y8+lSnrkdqmxm3ccOenHFPwMA1GCccU9TlfcVMkZtE204yOlRFecjvUuTj0pp3Ft1K5NhMnPSlJ/SgKeg60vtQ5FoTdjp+VIWOQx/GhuDnr60zaAc1bVhsm3HNSKcfL171F0py89KzbIe5L0NJxnGPpQAMbvSvafhj+z58UPjDoHiDxP4Bs7a6tPDVqLvU/Nu4YHVW5ACyMD9wPJuICbY3+bIAOFavCmuabsjqwmErV6ipUYOUuy8tzxgoF7+1MIyDT1aNxujIYdQykFSPUHuD60wqT06Vqc1+4gwoyOnpTzlh7nnmmZAOKQnHvQxSFLfLwMYpmfX86CcmkHHX86EZ2JPY45qwqjPWq6fLx+VPU4ORTsU7EyhSOfWmBzGd69v1FJvGSV9KiLZUg0rEFh5kkO8YRj6fd7/l/KlZ2yEkGGA4z3H+FU88VNGSmU4II6N0/D0NTKxW+5c4UZbGP8/5xTFmYMR78UxsMnyHp/D/AIHvTN+zJIHToR0qWhW7m2hSTrgrt7DBOM8n3p0Upt38yHknhkYAqRzkMCMEH/JrFjkPXOB0yauLPLGvl9QDkZHT6VMognY3vsemTxiQj7O53fMuWj7nlT8y9uRkD0qlc6fPEomxlDnDodyHr3HH4fpVQXCg7F45zk8jPP8Ak1cttQuIJfOhYgg7iOqt16jow+o5pJDbvuZhiK5I5yefb9PSjaSNp7e1axlhnZjIoRsk5QfLnk8r/h+VV5I5EVmCLIvd4zkDr17j8RVNdSHBsypFO4tgCowrKcmrxaMrzkemOf6U2SOLcV+8MdqcZMCMA5Ofx/xqNs0/GBuPQUh2k4TJpp3M2hnRqXIxinPg89zUJXHAH1q7kE4Y54HFTKO5496jQZ6VKMj5femJj2GTxx3pjNz8v41KcEYqIjjPSlYaG/ePOMU1jlePWlK8ZNIq44P1JpilIRlUDp+NN5U81KxxkDtzUDc4PrSuQth4Y9PU1KGIGPyquv69jUmO5/CpsUkTjk7qYx+Y46UZxwenrSDoaoT0IyCGyKkDnbgcc9aRuDxUW75sDp1pibuWC2cn2qE5HPamsT0/Sj7ynPGKBcpIp+bd+lTA9xx9aqg4yc1ICWHNK4OLJdwJpSAAc1GoJJ2/lT+M9OnegkACOTTgc8DijGfm9qANpyBRYBfpRgg0bhninAk8GmUmREHJ9RUZZutTd84/yaiI6kUCQh5H60nIXNOwQ3HWmsWA/HikVFiOeKaxJHApcHBJp45xtoLbBTkccUueOeKaevNKoY8Dt60MaHBdx6U8dOaTGTxUgwOelFxjwBimN02ijHBJJpCRgCmBHnDc0/jHNMJXJzTOp+agQr+v41CzZ4IHHqM/jUjdSRVc5yc0NGi10Jd2ck0hAJH60L6nt0pSByfSkS/IRTzz371JkHmo8bu3TrThgLn8aY0ri8DORTcK2QBS5wDtqM8cikrlJDSoPWl2gjP4UpxnI6insSMAY9aZZHwORTWOMfnTmYcj0qEsScsKBoUsAxJpGfaPqaYwJ4980jtzhu1BVtB54qNmOMj1pN5I/lSH5eCetA4DyuaacLxinLwcjtSPnpQaARkegpRgjioWY4JNODdj0oFYe/PB70YOf5VGWbOfSnMTu6e9AxWznHSnYOP5GoWOfmNOJLHjigB+zjmqxTr9e9T7/m5zTXGTihAUxwC1SLzyPTNEi4O0+n+e1NwAM+1W5AKF70pJJFRhs5/E1KGx83ai9wAsMHAoXGaYf580EHOTVWsgHng4NADbsgYoAJ5pQc5FDY+YacdvzpGADZUfWgnAphBzz+NUCEYAdajfBHP61L/tdqHHHP8AKmzRIrnJIx60jdqk2gDctQ5OcAVNy7Ebk7j/AEqszYOfxqaQY4JzUBGeT1PSlYuJ/9H+bzae9Sg9zwKj6ZzTgRtORXe1c/gAl4A+tN46HNLnv+VGG5/PihCGFQMn8aYF+bHSpehBoKk9vypJdhXI8FRgUvQ5NPC4GaUDPX8qoUmAH/1qXAzinDgUuOaDPzBRyQafz60gGeTTWb145pMkdkZwOtPGOnT1qozncetTIeOe3c1EwsW+T9KRhxk/WolkIJHWpiOP1qWxWAHbz39KTHU+tNXPX/IqQDgHNIbGkKooCqpye9PY9OOvemsDn9aLkcw7GVytSduKYvQ+g5qTKn29qRYE/wANdl4d+IHjzwlYXel+FdZ1LTbe+iaG7hsbiSBJFJVssqEAsNgALA4GV6MwPHqMnipOnT1qZQTVmjSlWlB80HZ+QxsLnPUkngev+elQkkDB61O2SDULAgUzJjWJHGDmgHq3504qSKQgjpTIkNwAfQUpwenNPRRjNOAHUUEuVxu3kgdKE6VIuQ2T6VEAc88YoJBec54+lN7f1o+6aeOecUAAUjBpccfyqTjHFIRSauMaoGf6VL0P7wbsDAz1x9aaOOaXOOKdiubsKFDHMbAdwrdfwPelM7AlWGCOvt61C/zAkVKhO3a4DAjoeo+h6iplG4pNCsSDnGM8D6VNBKy5UDPt/WozGh+aM4I7N/jTsFSQwK8d6mUSGzQaVflJ6KDjHHBz04qsJHVztbYBnBzg454Jx29O9Q5AAHXr/wDrquGYZ28GiWhEZdzfh+zyjF0gPo6fI3fr/CfxFSnTY5MmykDHtG3yv36A8N+B/CsVJ3KAHnaCBgevP41ZNwGUZB9/f3pWZpKpfoQzQSxMY5FKsM8MMVFnb8wq+L2c/I3zr2WT5h36Z5H4Gn4tHAwDG/fd8y9+4+YflRrsZyd9mZoJ5pm0irrwsmSMFcnLLyPxxTNqdvrzVEAihFyfWnkLz+dNI9DSle4+mKbdg5WISwGDTWOOtNOe5qMsM5z09aonlZNn1ppJHB9aQ8fN1BpjcnmgTjdjyRk+9R46ijOOf50EDPqe1JlAMgZbjmpQRjA7CmHpjqfSnBQuQaVguP6j29acAO//AOuoQCOMUEgHI/Knclq+5IWwD05qE8nPT2pOcknp2pKTYJJDgMn2604Yxt7etMIxS5Oeg4pNhYGG04oGc8Uv3hS4OD2/rSsUOjIB45Jqx25GKgUAcnipc4HJq0YyYoHfp/nrTW5bA/GpD97n0pCccj6UxCBQCSKXIC5PFI+V4HXrUZdjxikWo6EpGRSZPfimq2Wz2p7YNMlojYFciozk81Ix6j8qYTgZNDKgBA796XkE5+tNJxyaXO1fU+lSyx5XH3ulP2nPoCKaCTgGpOQCetMdxFXB4qUgqATyc01R3H1xUjHdwKLEOTRER6UwHdwenWpD1oC4yaaLb0Gkc8dMVG6gcmrR+7kCoj0waVyeZ9SvgAkGotmTnH1qwAN2aD0wPWi5qmRBcdOaf5ZOTinqBnBHNLkkY6f5+lMObcYygDaeB1qNgMZPFSFsZ/rTG4yD09KAT1IP5U4qenrScBcilG4EH8xQaDeR0oLYO5qQnkj3/Ko89moC44nLEuOtREc4x05odsdqRhnk0kUMJJOaMEtg9qeMA4pWXB3Dke1A7MrM/PHWg56051UHimd+KY+YkLEdaOpyaZ7Ypx/Krkgu0IyjduH5UzaMYqXk9abg1BadwPNDY3Zozg59KPp3oKGMoJ549qcAR1oPvTJGI4oAm3EcCjnBGKiBI9x6045x/SgBSAev51EwJ/ClGcntxUZY9Cc02VyjtmeRipCOT0AqMMentTgCRzTihMTaKTacZFLnbkMKXdx0pu5k5MQDOfelxnnoKXBAzTQc8dqL7lJMCqjOc81XZtw4qViSaibA56VcSiTHahlzURYlsDgYpWYmk0VruDZB5qufSpi3zfhURxjp+XapVzYgZckk1XKncMeoqyxwMf5FVyc89Mc1oXBn/9L+b4gkZpWI64x6imggkj0604jdk16B/AA5CucAcU5SDkfrTAu2nAHHH1oId+gpwFz+lLu4yKYRzn8aXkMaCeUXOB9e1Pyce9RBjnmnHn1oJQ5j6fjT16/yqLOOfagEHnGKlsRZK+vrUJHz4Ip/PU/hUwUEZNSpdxFcJ+NN24Jz0HWrJXC5Hf1phTsanmE5dBoUZ/X/AOvUwbkgdKUKBzS845pNjFHTAqRUzy1NXAGO3rUm75eelIi+uooXIwBTNpxnjrSl8HnpTySfmHWmybCbccY4oAAORTgc0zgNg0i3InBUDI4oJHFNU9iO9BbJ2mgocykjJ/MU3j0p5OOtCj5t3apsZyunoR4+b2pcYJAqTvn+dIflGVqhSuRbdpIFLzRnnI60AsCSaCBScrx2pr7j92nbivHFKc7SPxoAiKAsSacBg7acxzzRxQArcDIFKVAwfWkYrg4pT8xHTigBuDjPvTtoHJpwDZOad05xQBFsyT9akwAckU9V/wD1U4jdknqPagCEdD70quye+OxGRinCPuO/amnrzQJyHBo2HTBz26fl/wDXpwhP8OGxzuFR09WI56ZHapkjNtCFQpJbI47HpTlI7cetIXZvvc44oAOOoGT0P4/hTKsrEpIx8wzzkf5xSs7MdxIyfWojwCORUPfP4ihIzRYVivcg+tTPNnLSqGO0KCPlIx34GD75FVMncR7Uh3Ae9DK5i4qwt/q2x6BuD+fSkKNGMDqTjnjmqO/H9alEkhUqCcHt61KepSa2JnR1zvBGDzmocZO6lSQ5xgjsce9WHYN97HPGcf4YqrhKxAcbPTmjIPUCpDGPr9OtNKJnuMVPMjIYyKeBx9alEZPzYyPUc/5/KmBVbJz34qQAgYzz3xRzgN4GTimc7ueas5Z+Thv97/GneUhByrAgdR81VcT8iDIIyKhOAPrVzyD90EA9g3yn9arvG8Z2sCPr/jSbSI5JEB4XIpoBB5qwYt3I7dajMZVjxx60wcR5bvio2DCnFtw4p2AV9SP85qB7aCID345qcY59ulQ7WXlulPMn8R6Ur2He5IflFRkgDjmms6nJP5UwHK8fWrTJ5blsNxikHBwRmoVLY+lS5Oe1MTixXbnI7VAzcYFSEHPPSmtyMAUwYi54qbOQcmodwAw1IzLjFBNh59BTW67T+FP5zTHOBxQaRG57GnKQWyPwpmPWnnGc/lSsVYlU7T61Ju6YqDnOexp6nB6UkFiYbhTt+01CWIXPvSk5IP4807k8pMBkmjcO/wBab9aDjnFMpiBzyM/SmE5amdzin5HU0mNIQ8DcwpmTgVIfRvWm7cZUdfeiwDwwODTvqKYF+X5qlJ4zTAjdCW56VCcHO4fSpz6monByTQMgIU+1N6DI7U8oQfl7U3aSMig0ZE3I5HvUZHrz71MwzwaiIweP8/pQJO2g1TninEBRz60i9SP1p2ccsOOgNJmgwgDJ6e1QhmU7gSPcU456djzTSvcdKZcRXZWXng54I6fiKjztOD9RQxXb+tIvT296TZbS6jwR1poLZw3anFCRuj59u/8A9eo+mc/WhszsyfHUCkIIyTUQbggUpI6fqaLmtgLEinAg9fSoWkwD2xQSrYJz/wDXouBK5XbxTDt69aRj/DTGBAGeKYxxIIOOlS54H0qDjnNS5oAaWJyO1Jtp5X2/Wlzxk1XN0ErjQuDkU7np/Og9cUh/vUk7DAjvTSSOO1Ozn5h39aXIB+atL6EuNxChOT29KhboccVNn+LNNYggipkhkRPIxSMPl+anUMM/rTQyDGKY7EsR61KVznbULrk8U2zVC8npSYbd+tNYAdKQuAMHpTTHqNYdTiqj4HT1qzu9PwFV3XDAn1FUi0f/0/5vMnkYpy9f6UbcHmnbduSa9A/gEmVQeenNNJxz600NkZpGYjgiglrUMcY/GncCm9Bmnr1+bvSuRLYRVI7Z5p2NwPbtSBipNSgDH+fzpJ3MkyIKcc0gA3Z6VMOSTRtHb9KJOwCIMjn1qUnDZFR4wc9vSnc4yR9azbJuxxP86QE5IxmgD5stxTlX5iaQnEdg9+1KenFKAcVIACuPxouUncaW9aeuVHI60wJnmpgMD5qRk3qRfTrmnDk80rcHp+NBAzuFAXHA5HNJ26d6cMYyKCOTz+FAr3HgqcNSHnDDp6+lBIH0o244/Gg15hwwOetHJGelIACQQKGGD9eaGEmrCHr1oY8/yppOOg60uOfegzuCjPXj2pwC5pMcZpWwBg9fWgTFKc5/WlOQD3FAYlsGlOFzQCdhABzSAAnB4xyKeo54FBx170A2R8nJx9KeAc5PFIG7VLyc5ptksNuOT+FSY4/nTFznn/8AVU2wDB96RMnoRKCGOKkIAGadt+bFKwA/woJv3IuvWmMnenE4BJHemnnJPahkibRjp3608qP1owBn+tKetJoGg29m496HQDkelKhz74qQjAzQkOSK3QdaVjkZIB9eMU5iDyB1oJHUDrQyLsZjJIH4Zpuxuv69qe3AyKccnmgZVII+U+tOGefap25+ZufSl8tMZHB/OpfkNEAzj8alHPPtTgoHP4VIq5yBxVJkVGRjOMt+VTfMORz65ppGPeng4PFJxIUmMAQ9ePcVJ5a9QRjGR60YAbBxzSnAznmlZIrn7kW1gCx9aj3tjp35qU7gODUTN61aM3boKJJI84YjjFTJeTKV3HIByAw3D8jxVdyMd6BjHIpNGsJtGjHcRqreZEjE87gCpHXpg47+lSeZp7clZYxznaRJzz0Bwf1rKMjA8D60EkAgcg1lbqbc19zTe0s5CPJmUAgn94pGOvHGc/hSf2XdfejCyLzgxMG6Z7Dn9KzlyBkVMsjxjdnBHI9ahicYvcikym5XBGOuRjH51FuA+X8vrXTeH/FGpeHdctdctktbiW0lE0cOpW8d7bORkYkgnVo5E5+6wI6HrWcyWsgLeXgesZOfxByP5URkX7GPLdPUydmR7ipQmRgVe+yQO37mTHf94MfqMipBYuvC4b3TnNa86IcWijsI4NPOPuj8atNCR8rgg579RURQAmq50Z2fUgxz7UrZI24/KnEAA5GKQrwcn3zUSqdh2Kzdc45o2849amKbjn07UhXBJpe0L5BFX5c/5FDL1BqRSdpJ70zDdcYpqo+ouTqNZT0GKUjbjPrU7IMZFNKEDJBo5wsQ4zkinjrkVIqAcn0phJ54x60OVwcRc/KQOuaXBByT70zGBkU7Gc7vShSJJF6GnEE8fWo87cD86N+OfWqvpoS1rcQphsU/acA0p9vzpm4mqTKQN93+VKDkZNIMgZpdw6DtTLaAU0sRz+PNNZiOSaU9fmoJsKTlh6U3IyRwM0cnpUeST/jQNIU5B4puCDgdOeaeBk49acQMfSgcX0Im54x+P1pj4xmpG6GkO3HNAcuhWdM9KTGMjtjmpmGDxSbBnJFBpFlbb/EMYphBA2ipyCM/XpTPuj5hkelBopEDYzxioypJ4zirQXA3AZFDxluY+nXHpQy79WQqMHJPI9KfIyyEmXhgOCvQ/wC8OOfcflR5ZByBmm7cnHvSa7jcrDGicHnvyMf/AFqRl4zU21cfMOvcdR1qFyUO7OR61nLcTYxgAf8AGgntjNTkxsVUlQzEhQSAWI5IHrxTmRAOKIjk7blYZC8c01stxT8ENgDpS5+bIrUYzgGnk4GTSEZ4HFITzigTYm4k5qTJB5+uagPrjHNO3tg571TsMeTkEGkAGcUzrx+VLu28H1pA2PB4PtSk8e3rSZ+f9TmmkZ6dKaQCZ4PpT84yf0phGeOnrSHPU96rl7ivrYDwPrRj/GkJxUYY856VbGO438U1h3FITlsDjimMxGam92PUjIHPPvURUtyaeSADTSQVxTSRqkxuwU3b8w70rEjkGo95U/jTSLS7H//U/nB43ZppY/w04EkUpXOccV6DP4AaAY6fjScHIoxhieKb0XHrSbJdyQADrTQMuc9ak24HP4U8qF/wpS7kt9BCgKn1pVz3pu3nI6VOoBOKzTM2hvqCPpinbTjPT3pSSp7YzmntjHtTb1JZD1zSgZ/ClIx/MGgZ7U1JGSvccACOe1TBcgk559KgVh94+/FSCTaPrUsuKJFVccikwRkN2pM8cGnBiW2mpGkOGSMdu9ShSc/pUQZuo/GpegweDQQ0OABzj9aRk5Jp2QDk+lG7rQRcaqBQSelO2evehmBANK3t65osMaV2r+NNbPen8g8jrSEjoeOeKAuNDYp3L8mm9PzpTn7poGwxjJHalA53cc0cldvvT1QA8mgkCPm4pzKpHP4UpXBxTgCBxQDZFgKMimhR0NSMB2pmQBmgLj/UGmdGz60pbHJHBoJycCgBhySaeCCOaeqEc08IF+9QLmQiZ5Y1YUEVAAQMe9OPHPpQJq5ITk0p2t7cdaiyfzqTI24agzkQNnp+VKQ30pw/zmkYknpQJsXpSYOCGxT1AJ5pxzkkUCGAjo3epC2eD0pNvzZYflQBnOaAGHrn+dN4zzU5VScelMZRnJoKuiJhuGad7ntSkDoKGBxnuOlBEvIaM7sHt0pDkNS4AqNs55oC5PjAyacRzx061EThaeWbbgdz1oMmmPyrDb2pSOdo496ajYJDfnTycDP6UroHFibVPB7UvXpkkflQxyOOKbuGMH0qethXFKjHAHNJ5anrx7elP7/NSgYzjmhvsIh8tSDj8PamcAY/nU5B7VAxwf51SfQqwjISSfypQmBkdqUN3FG4DNFgUmiVcH5j1zTH6+9MB7Hinjng1lOHY0jMYF3MTVhcowb0pVQbcnsam6Dmudvsae0I2Id933SeuOlKGkRsZPB4I/pTnGeB9abubG0YI96W5adywLqXGCQ2eocbvx5oZomHzrtz3Qnn8DmqxjBIKnkdan2FhmrkPUTyUbOHwOo3Dk/iM0hibqBkc9OaXB3cenam/Nu9qhMOVEYQYI9KZgdDVrexIDcgev8Aj1oCRk5IIq+YEisE3HnvUojHP6VMIj0XBpxwhwR9anmKIigAIH1xTACFOKlbpu9aNoAw2PwqlICHaB170zYD078VKeeBSAAAgnvWlwaGqnXPSkKAZz+FTDJBobgZqVIx5Wyo4pBkHaalbce1RFSBx9a0ixuAoyOn4Cmb/XGO1BG4UxhgA1oncloC+Vp27b1qMjIzQMkYaqBMeOOnNBJzk8Uijac0rfd5HrQJ6jWI3Y5py8jOOtR8gkUgYnk8dTQ2C2JjjPFK+M5HpUYbByaGPX25oKiBxjmgKvbNMzxnuaeDxkdqYO4gQA8ClZR2phcnOKCRjGfen0NIrQYwAzVdjnr9Km6/NTG4GD3pJFEXK8HpV5McFSenGOoqgRzxTxuB2qfrSZSZali+XcuOM5xVYDJAxxz+FTmXbwR7gipsJJ8zY/3x+P3h/WsW31EymwxxVSVGcEKQpwcHt9a1pYGThuQehHQ/Q1nSBd5VhkEYIPei5cD9gPgR+zn8N/FfwU8V3FtrH/CHrr+h6Nv8PeM4IW1O7ntdQaRzor3EtvHdRTt5UNvLMYB9ocRMzqCT+YXxd0bS/DXxC1LQdF0rW9DtrORIE03xH/yEomSJBI1wAiKrSPukCKNqKwVSwAY9Dpfxv8Y2Hh3xZoWqSvqjeLtLstKvLq/kMskcVjcpPHgtksoClAuQFzkcivMvEHiDXPF2pSa54mvrvUL6VI45Lu/leeZ0hQRRqXck4RFVVHZQB2rz8Dh6sKlSVSV09vuX/Da/qfX59m2Cr4WjSw9K0lu/m/u3vpp9xgMc8ClGMZFMYOnbigNyfzr1T5NbEuMn0ppOBxQWHX86RmB4qhiA8ZPWmkAD/PFPbC9KAMjLU5W6AR9+en9aZ0Bz9amA2n8Kbx1JoTFJXAgBcn8KQgd+KeQAOv51Hg9adyXFt3Jgo+8etNc9QRzSAtyR9aaxB604plkbrnmowc5B4qQnAqozE8elaDJs54oOeoqPndUpqbag0QhRzSEBsgcDFOZcH2prKAMn35qi4SIyoHOM1CevIqYnoTxzURGWzQbJn//V/nCVCMkc07axpfu8jvUn3ee1egz+ACEpg8U5lK88ZqXjGBTdvGWpNEuVhQMc5zTwPXio+ScgY4qQFj1qZXMW9SXApMc5pQcDH60jEKd3XtgVmICV69aTdnr9ajPX0peSM/lQKQ5uetMOTT+SMntTA2D9aRFne4ZBxinr6Y/+tURwOKeuDnPaqbNETqeCf1qUAdaYvA/pU4Hp9ahmcmxMEcU8pjOOooHUYp4OSc8UIjmI/wCLPShiNxApDknPek57UAkKrccipS3GBUeeMngUY70xNEmD0z703g5PvQT0A9MVKIxigCLaMbqCucU4KwODRkc57UAIGIJPSnB89sGgkFcn8KMknd6UAO3EHFIzEdKYFOecfSlKn6elAmRgnP8ASnqpzg/UU1c7snrUwB5PSgYhUcE8Uqj5un40rLwKXHTmgzlJkwA29aG5IJpMgHmkJJ9sUA49hfp0Hem5yfankZ61E57du1BDYbiOQKcWyRmmKDihl79x6UFNjsnt607NMUfhnnNSdsfyoJHBcDd1p+Dt/wA/4UY445oJGNx70CGg/wAVO5DZ71ERnpxTw2DyKAJGOBnFMYkc0g5ODSHIODyKBsbnA96XGRnvTtuPxo27Sf0oIl2IyMn6U1gMfj1qQg4yaQgdD0obCKGBc85pwHXvQVxyOlPwQRQKTsGGIyKcxxz0oyBnimuM8jmpsjNtgDxjFHIyMc9aDkDj6/8A16eo59eKLWEKpyf88U88dabjac0pwevehIpIZnGfSomXK4NSsTnB6VH9RinY0sM3AHbx/n8KbvycU4oM00oMHNMTiOHOamwCahUetWQAOcVE9iHFj48rx+lT5HtUOM8jApx/GsJJXHFO4jHI5+lNGBknNByOg60qBTkHr2rI6oIlQA8n8akbcMsoOO/4+tIic5XFPJYe2aTZq4kJJJ3Dj2pM9vxqfYHyV49uxpAjY6Y9D3pXFa4w8UEc/XtTyuBkc/0pp6bv0qZsIwGu2BkUm4nkt+dIQeppNvGfXoPpRzmnLYcSDk9celNJY9OfWk2mnEDqKpSDlI3+tLuzwR7Uh4ODyKVQM59K0jKw5K44HGWPHtTzx1+tCjJz2x3oz3FDaexk4MhYE/Tr7Uxh/FU2Dzmo2B5pxBqxESMYPrTWHanFd3PWhs5/Ct1LYylHqQlcjjtTBuLZqQg/zzSgZPNW5GYwnBzj8aQnjBpSefauku/B2v2XhO08cXEcI029vp9OtpVuIWlae2RHkVoAxlRQsi4dlCtyFJINJyta5pTpSldxW2pzGAGBBpzLuxmnEAcdcU3r7U5K4m0Ltx1pvUc8VIxYjJpjLk/NVISYIOAW45p5Hy5FAOeDjj0oLEDOOOtAmyA5B4o/hPFTYGd1BPODRc1uyAL1A70xht69uKs4AGRxxUTDcORVplFYc9OKkVSM0hypNG/A/nSfkAm4N9786cshRsjio22/1qIuQOlKSQGqtwg4IAHOV/hOfUf4Uz7NE/zwEljnMZ69/unv9Oo96zWYg47VMspxkHpWbSKTGSDb1Hc/gf8APaodhIx71om5hlJjuhn0lA+Ydev94ex5p0lsyx+coDp/fXlR16+n41FimmkZjFkBx+NQNszzkEenSr7xdUXvzz+NVWA54/OtS4u6ISGxkdKOewp4AHB6+tPAJJDdfanc0exH/wDqqcKaFjCndx608eo7c0r9CLkLfKOnPSmbOM1P1yT0oYY5HNMp26Fdst24FGex7Cnkcmom5Pzd60jsDQvGKb8p4/nSkc5PajA64wRViIZOcgVXwQOO5q22A3PNRMpJ3DAHpTLRDg5OKmzzg1HwCaUEHikRYUnI59aYwPUj25qUgkn6VEx7c8dBSNIEbqMc1CvUZ45qRhx7UzjOffpS5u5Z/9b+cM9afzkZqMEAZp5YsOenWvQZ/n+WF4+936UwKec9uRTQccN+FPzx+tBEw5/rUqgYz61HgZqVc1nKRDi0IeefekIBO7+VOwKcARwRgdazREnYhOM8jFLgkfTNPZQeRTeQp70EXbEA200qMHHan43c/lTecDHWrsilsR89fTNO5HQHBqTAzuFKMMM+lJ2Gx4yDzU2cjFRqD1p+MCpEvMkGCMnjFPYkc1F1paLCcR/J5I608L83NRhv07VIWBJBoIaaG7T3pVTIwcY7U6kEmDkduaLCHhCT9Kk2HvwKQMSakPPegi/QgIxmom5Pv6VK3XH61Fs5INK5Q7oMUv8AF9aa33P60pb0HTrTAlG2nsq4+lQq2ecU8EDk0BYYFyeO9SYXJBP0pnI5pjORQBMMEbc/nTgM9eMVADycCps7gCeKCbAcg4p3GKMc4P504KPypishSpPI6VEUB+Y+tWDjGBxTMEnjAxSJaGlDg+lNA44+tSkZBOevNGBjg0AhuzIpygdhThg9QBikIP3u1AmwLYXioiSMZ6Cpjg8DikKUEtjQueRS4J4/KpgpAyBxTCvP+eKBJ3Exjr+FDc07BHAox3/WgpMYq8YIqQgZxSqM0/kZGKCZdyNouOaRlBXA6+9We1NZAeKTVzOL6FUrwcUhBPFSMueKCu05oNGrkAz+tTqgHOKj29/fmpfMXBz/AJ/SkZzj2PZf2ffhh4X+LnxTsvBHjLxFZeFtPnimml1W/wAeVmIZEIJIw8vRDzg9RXnHinRbPw34l1DQ9Mv4dVtrO7ltrfVLYYhvI42IWeIckRyAblzzg881zkoVwGIBKnKkjkHsR700EqAqgDjGB0FZqD5+bm+R2OrS+rRpKmuZNtyu7tdrbab9x5OeFp2MrzUY/ufqKl+laNXOVNId09xUBBzg1ZHy85phHYUyeciC5GaQrj7uamC8bunFMwQPbPWhiv1GYw+D/n3qXnGCe9RgHdk1Oo746VlOVjSIpwV3H6U7LFcikPI6d6Apxk1hJmqiIOOfzqXHfHakxnj9al25HPTtUtGsWM44IqUB1GAfwpypgfqKkA+bjpUOVjRK6ELnn5QRj/OKlRgcbvrxUezv6UuQAT61k2jdQFZUZsoSo9+fzNHlAHHA9xyPrTtvf0qXaDlcjOO/9KiVQpQM6SIoNx6Z4PamhTnjt/n0q7gqMHoeuak2RyEkfLnpgcUvaB7PsZwUk4NOWLg/WrvkNn5BuAzyvP8ATpSYA4AxV+0QnTZS8ts9Kaq8+gzV0jd7VEy8lTVcwuRkYVT04+lGw7fkH+fyp6gg8045x6HNW9NhSiVih3ZPXFIycZNWTz2oZc/4U4zuRKJTxt5FRsVxnvirTAZAHoarSA9PauhGUolZhgZpc/Lg0/bkD+dRtwOOa0Zi0Rn7uBUZ/XHWpCONtIytwP1FaRVhoaCec/hTslgCe1R7Ow60/P8ACamXdA7Diec+lNzuHPUdKTdzmlIBOAMd/wA6qxm0OViOKkOQOaj5Xj9afnjHpVBYUjJ4pvvSBxTdxIznvQbIl+vrQw6+lMyvXPtSk84PSgTREY8j6VEyknirJJ3Y6UgyO2KZKmVfLO75vemMpQFqtKcAjvTJEwQBRc0KJHOTxSDAOKnaMZ9KAgxtxUNdhkIBJOMVdtrmS3JKMVJXBx3Hofaqu3a+P1FNY9SKEtC1M1pRBPtwPKbZ16qevJHb3xxVK4gkt+JFwD91hyp+h6GoI3ycDg1ow3Dwncu0jujDcrdeCOhBptaGqsZhQN04I5zSgMpqyVizkfIeT0yvf8RRKjxfeAI/vKcr+dBMmV8EndSknG5cYoP5UwsOT39KZLQu4Z59OaOxz0zUOMnIp55XOKB6iMM8DpUbKrDHvUnBB4qNW/h/M1rDYsj57UE9xQx2k/pRu+XBHFWIXjtULbe3rUwPBx6dagz8pUetAEbAfd703PH8qe3BzjOetIw9RjAzQNDvm6DPSo3GOB1qUcDmmMpHNQ2aRIGyOR+NQHO705qfGOGHHrUWPmzjvSky0f/X/nE8shOKTPG3PFPJZhgHnvSEY69a9Bs/z/FOM8fhTvvLkUbto4/Wm5JXJ75pMTRPzjjinBc85pnbBP0NODYGB1rNxJk+hYQZP8qCDn5u9QKeRj1qYMDyw9qbMZK4m3HFMODyKc3JphYflSbuFtbi9enFIACcUh6Y7ZpS2F+Wn5GcmPKYP1pNhBzwO9KrZznqOn408c/lUNWFccD37U7gCmLjkfnUgwfu5pGiYqnr70i+9P6fLTiO386GMi45496Pc0AYG4Uq549KBNCjdzjpigHHanJnPpSH72TxikZtWJh6LUig4yarrzkg96m3YPSmQ1qKy85FMIwuacpy3P0qTOBzQJtlUjjB49qdjIDD8qlcZ5FIA2csBj0oY2xpGOlKNvINNHXK/hT0OATQMbyT/SonB4zU6ZHPbvSuueBQgK6Z+lWgB1qJQCeRk1KDn8KCWiRQD81PwuaiXnlanyB19KbRLiMII59KbjHzCg452/5FPACikyZBgAE47ZpowBnH/wBakY85PUHpS8HJPFBSWg7OBml6kY6U0rgYWnDIHNBDQ7aCPp0xTlUFulA9OlOLdR3oJl5CfMPloxkGmjqKlAzy3X0oGkJtzx39acsZANKGzhxThwMD8KAGIrDJp4HB9aXkjHal43UGc30G8Ac0EYHNKSc/L29aCykc0EIjYDlqhOAMd6mAz17UxgA2DQbJkBbbxUTMFGRUxXknvUOM/e6ZpAlqOU+2c9qUqcntjpSj72RUuVxTJmMVPX65pQcNu7U7BxnpTyCoyccUiBAoxn8qGwCKAxOBTWdueM+1ArARn+lIRg/1pCcn5qXqcfiaTdkNbhVoL6VFtAFPzjtXPJGwKvJ/zxTiBjNPxlfm6UqrwcdTWb8jRRuNAyQPfrU6qDkHtSBR0Pan9emBWcp7nRCPUNuakRcnNCq3bvVuOI5rkqVUkdcKDeyIFUbvTn/PpTvs5Y57VoR2/JwMk1djtnI2rXDVxaR6FLAtmOIMDFOFu2d2K3/sj5xVpNPkAGRiuOpj0up6lPJ5PZHMNbgA59eKQ25GABiutGl4OSCad/ZjbOmeelZf2mu50LJJ9jjxEyksM/h1pzZK4kAbGT0wTn3rqTpgyVAIJqodLK8mtIY9N6hLKJLWxzxhQr8p79G/xqF4XR+V49eo/Ot17Rlzkc1SKSRk7T7/AIV2wxN+p51XANbozPL55qFk5zWs0alTkYPXI6flVSSDjcOR7V1U61zzq1Dl0KRHzDbTyuDn1p2zadx6Dj60m5jw1dUX2OKULFV8g59OM1AygnFWZBg98VEeBjua6VK5lNWRXKFRx0qIrk5FXGB4FMZSOW9K1UjBopOhIOPpmm4xz/kVZY4XjjmoSSetaRkYsiJ3ZJ6+1M4PzetPJxx0Pak2gcVaQrjVHOcZ9Kkxk5oAAGBxTuq89utUAwAl+KkCjOCfpSYKrzQAQcnv0oG0I0YHYd6aVGeenpUu7GRTGVSMjr1oKjPuNwOg6ZpT6GmkLnNOzmgsCBjPamkFvlPrxTOF+h6CnFlIx096BOIEcc00gjk4o3HBzRuPamhRbG49R+dRngYH51ZILdO35VC+DTaNEiuWxwO9J8nU8e1RtuU7hSkdxUlcthFTDHP1qdWwv6VExYdP/wBVOPTIoNbD88YP4UqzSR5VSVyCDjuKrhyc0pbj5+1JibLDSJISzIEz/c6fXHvVdoDyY/m+nX8qiZyDim+awByT+dBMX3FCkHg9KAeuaeZsgjAbjqev4GjEUhyCQfRv8aZdtBuelMYDGR+VSbHHBHGeDUeDg+1axkK5C4+XimhhjBqVlOMjpUbJ121bYxSDjGaaFzmkwoB9aXJAz61Ll0C4YBOacFAOTmk+ULSkkLk9c1MtQAlQNoFV2BPXt2qfDA5HeojgZI9KJI0iRFQRz/KoiMNz0zUpAwDSErkZ9eKLKxof/9D+cYN6gUOADx+VMJAGaGztr0Gj/P8AGk5FOzx9O1NHtSlffAqbEylYl3FlBA6c4o5YbvwqMkgE9qXdniixDJFbsD9DUobjH+TVXGO1SB+eeMilqSycOD296M/xdfakPQAU3BPT/P8A9aoSI5kKDwf5U8AY5pF559sYp6DI9c0MUhV+7mnKSTgDj1penfIphyOMZ5ouCsSKc5J71ISeNtQqrHg1KAxH060+URMBgbjTQec0ZIPP5U9wBzUMG+xHjr+lOCYxz/n9aQ5B55pS2PYUm7CbY/btO705pOW6gDFAbJJ7UpcY4oJHEEj+npR2qLJAyfTpTt2MY9OaAsyZfl5NOz8uag3jHSnA55/SmJkpxj5v0pu7bgD/APVTdxPBppGUJB6UC9R5IY+4pRgctUa9c+tOJJ55oKF3YPHank4bHrUXFPJ3ZPpQIcQC2e9SBMcN9RUa5xk0/JPWgh36Dl6ZX/PvQTuOB9KaG2rTMlgADjmgEne4/OM0A4GO4NMzjr9aa7dPzosSx+4lsU/gHaO9Qeau7HcnH/1qnCjGf1pMbYoIB55p4AGBTEx3p3Oc5/CmJlgMMZHY00DPeoS20A+tL5hzjAoZHoT7TjilB54FIpOM9aA2B74pagKh5OakBBPFREY5FO5DAimJuw48daZ0bB7U3k9++aRjQDQ8uc+1KRngcVFx0pykjrzRcUl1FDEDI9aduB571ETmkzz8vBpN2EIT8xJqI/XvUgwc5pSq0CctRMZ49utKhI/+vUbdeD+FKCu4Z496CpbE7Ng/SkHQ9vem5zzS9OOoFMyB9q89f6UwNml6f4VAzbTkf/qoBIm68n1pwXaN/Wmr13fpVogY4rCrKxpFrqRglm/X6U/BIINCpyDk+9SqoY8nrxXPc6owQ9ADjFTAKTgmhEwc9BVhUXdgDnrWVSdjZx7EKKfu+9P8tgeBVtYDuGOnWtGK2BxnPFcVatY7MNh+ZlGK3JGMVp21uS2D3rSgsdxyRXRWmn/LkDPbmvBxWOUVqz6/LsnlNqyMm207JxitSPSizcjjsa6qw0xnI3CuzsdA85The/GBXyWPz6MN5H6XknBVSq1yxPN7fSGLZxmugtdAeTkLkjpmvYbDwTcSKpVOfT/PavQdN8BSYzIoHHQkA18PmHHdGm3eZ+xZP4QYmqlakz5pbw+3dMYqM6HI3AU4r6+b4Q61eIBZWdzJnoY4XYfop4qx/wAKS8TRqRNYXaDnO6CQf+y9K8R+JeFW9VfefXx8BsZb+A/uPjF9AdhwtZs+jOoO4Yx0r7Mu/hVd2zGOeJ425wHG0/rjiuK1nwFcW0bZiPsf89q9fA+IGHqPSZ89m/gziqSd6TPkS80xgTx+FY81kYxyPXFfQ+o+EJI2O5DXCaj4eeEkMnvX22A4jhUtaR+RZzwJVo3TgePywsvJH4VmvGwzjjvkV6BeaUwBwMjnFYE9gwOSK+uweYqS3PyvMsmlTbujlm5b51zjuOP/ANdVpYx2I+nf8a1rqEqTjIrPY5+WTsMZHUY6fWvdo1ex8lXpO+xRYErjnvTCvXPWrrpxleQPz/EVUYZ5B6V6EJX2POqRa0Kh+tDrk9ac/XA7dKRyWHpXXzaHNJWK8nPFV2yAcdashc5x25pjJ8xP44qoSsZWK/U7iOlO2/Lx1FKcDkfjTHzncprfmsRYaSV6DpQW5waazEHpSFg3Xr61YOI7cep7UrPnrxmoznHP1pNwIoJZKDjp3NKWHT3qDnPoaAfx96BqDJG2n5fxpoc9KQNgHrzRwp9aDaKuKF59s9aUxgn36ilGWHH60Z7ntQDQo5HPHpTPXj60uDkD8qkIxwfxoJ0IjweKhJ2jOOvrUjdc5x7VETk88elO7LTsRsue3FMCc1KDt5pM55NI05tNBgG5f0FNZflxUmOOMUmCpxQUNCjBpCmV4z+FP+nSmEsvQ/lSFIjZex4pmwYOOo9akJ3cHrUuwbd2PbNMbRW3YUEU4AHp608qCM9MdKaBxgUAKWZckUGQOeQD+lQtJnIOfrTQ2OcfjVdAZPIqdRkD0PNVipP3fzp+TjBNRuT93HA70agNI28GgDHBzjHWjzD1zn+lBf2xTd0NDd+OB+FO5Pynj0qIpnp2pxOOST9KLlOLVhWxkD3pOM4/Gmlsnb/OkbjpzVRNLA2BzUGRnJ6Zp7MajJAIH0NUWkf/0f5w/ryelR7m2kning7eaK7nKx/ADHBAMg/WggFf596Qbtx2/jTyADlaaZlUGjHQ0AAnH1oxuOKl2gmmQ2Rjh+KcOWwfrQRzn2pw+7ipaJaFUHG78KkCgkntUY4B6mpOOv51m3qOw7AU88dqkwFOKYCDknpTgcfhUmMtx55OaXYRScEgn8afjtz7U2IYuRkjmps9aYARknj2pQAvTrTQ7jwQDuNPYcZ6etMHzcU4HA5pC5ughoP3R2pMDt+FOJyvSpYCcjPP5U08UHO7Bpd2MgUDaG4Gd3NAB6Cn5AOD9c0hNCJuSKO9MzgEU0cc1IMjp3oYCMu7kUqKxOV70/GOnelU80wGsDtJHbrRnuKdkkkUoTg0CAcnFKVxyce1OUYJApx9aAuKvPXtQQDwKMjHB9sUnPf3pAxpTNG0dB60/B70oBBGR3pkOXQReaQxjkmp+Oh6Uj52nmi5KPqj9mP4gfs5+BrDxZb/AB68OyeIJNR0Z7bRPKiBaGUctGJC6/NK23AxwEOSNwr5ZuJEkuZGjO5PMfYQnlgrk4wmTtGP4c8VSbIz704A5rGFCMZymr3Z6uIzGdTD0sO4q0L2skm7u+r6+XYmXA+9mgYJyKrMx3bR09amUMfvdq2POlECeB9KefnIzTSD9/sKbuPemZXZbU+nSnEZGe1QLy24flU2EosIU8ClDAkA9ulNO7oad0OaQpIafpTNv8I/WpsjlR+FRn/aoFzCZC/MKXOaCTTA3B9aTQnIQ8tgdfendTuP0prA5pdwJx2oaKRIqqRSY9+aQNnpx70EjPNCRnIjdcc/nSAd26VKeT/SnBQTj9KYc4zGBgdqTPGDkYqTge2KazZ6dKRLYzdk4xSKmT83enY3c1Oij73pSm9BoYAOAasoBzmmkY5Iqbpz6d6wk9CobjgucEinBPWgMWNSKAFIFc8nZHWkSK2Mg1ZRMnPrVYf/AKq0YkJFcNWrZHXRg27MuW8GetdBZ2xY4WqNnDk7DXa6ZahscdDwa+dzHFpI+3yXLHNrQs2mmll5Ga6uw0otIAV7ZzXRaBoxu2CKvJPX2r65+D/7NfjH4o6sLDwvbbliUS3l3MfLtraLu80p+VF/U9hX5FxPxjRwkZSqzskf0z4e+G1fH1Ixp077HznofhJrvARTyR2r9BPgv+wr8V/iFZxa9JZR6PpTYI1TWm+zQsvrGp+eT/gK16frniL9lj9hzRo/Eni64tfEGvRqTbzXKB4lkX/n0tDy/P8Ay0k/AV+XH7RH/BXb48/F9rjT/h650DS8mI30jj7QU5GA5+VOP4UFfhjzTPOIJP8Asmny07/xJ6R+S6n9pZJ4d5TkyhSxvv1ntTguaXztt/W5+25+Dn7EH7P1kNQ+OHiptVuI1y1tHMlhbEjOQB80zj8BXhXi3/gq/wDsL/Bpzp3wm8KaPcPEx2SiyFy+R38y43E/gK/l28QeNtd8Vai+qa5e3+r3UjFnmu5HWMk+m4l2H1xXOPJq06lIfLtx3EMag/8AfTBm/Wvqst8E4ztPMsXKo/L3V92rP1zK+F86rL/ZsJChH+83KX3K0fvZ/Rp4p/4L6a1N8vhHQPLReFW3tI1GOcfdiH5V5jF/wXU+KE9wWuNGnVc/xwZH/os1+CcekahL9+5uSf8Ars4/kQK1I9EvV5E9yPpNJ/8AFV9JLwX4eS97D39ZS/zPr6HhpnjV1jEvSnH/ADP6B4P+C1Wl6oBH410DTLqNlwy3lhCx593RT+tdfpH7bP7EXxhPk+JdGttFuZWwZ9MeSzIJzzg+ZEfocCv51msNaSMpDdXJGMYkbzR+ThhistNLv0nE0sETHP8ArIAYH/Ncqf8AvmvKxHgllDTeGlOm+8ZP9Uc2YcDcSUVoqdaPaUeX8mz+oi//AGcfh14804a18HvEdtfJKpaK01IxxOx5O1Z0JiY+xwa+J/ij8IPEfgnVG0rxFp9zZSjos6EBx6q33WHuCa/LLwP8aPib8M7lJ/BOq3MD5ybSZthcDPHUxyfQ81+qPwC/4KN6P46t4/h18erO2aNv3Ri1AE2zE91bmS3f0ZDt9q+WxHDfEOSv21Kft6a36TS726/1sfjfEnB2UYuTw2YYeWFrPa+sJPyZ88al4WlTO1cV5/qujGBSMYx296/Wj4h/s+aDrWgSeOfg7O+paf5RuLjS3ZZL21TqXUrxcQ+jpyB94Cvz18S6Oodo9uDk/Uc1+kcGceUsbG8ZbbrqvVH8ieJvg/WwEmpQ32a2foz5fvrMZK965q5tyh5H5V7Fq2lbJD8pGM1wWo2YUlcfWv3HLscppWZ/IWfZLKjNxkjh5dy/d7elV3ZWHzcH1A4/Ef1rTuoWjJ/GstwN2DX09KV7Hw1eny6MidSvUDHr2qLYGyV/LvUjfIpx+VQkB/uHBB+7n+Vd0GebNDRx+NNYd2qQsMkOefXH8xUMrkjj14x0NapnK4tMqn0pDyCTxQ2Bkn8jUOQxz+XtXSQ3YeM5z1FIeT+hp59P1prc8Hj6VUQbIWf5s9v8KQHPJFKwUnj8aaV5yKsSAnPJ7c0DkEfjTSTjaKeWAAz1xQbjlBAyab14PvSKdwx0pQTnB6CgadiVeOKUKejfhTB7VYLZHA7UEvyGqvGAeKcSWyc8CoWkxx7VH5nUflQTyj2BbOcDBqIoM5pC2eT70xpSMcUGg4Anp360MMcUwfMOKdnjBFAIjIx0+tNLZbNPJHU/jTCuaDVrsMLH19qm2bV3D9ahCbfepWbPDd6BIbghsjHNPbIB5qE7ug7VKSwptDbYjbWHTHoO1RHj5TxT2cnnFRE8fN69KQXuQsCWyT1pMDp1qU/MMUwRsoNNMbYxmwaa4LU8qMYNRt8pLGtUxIjx3FIeuRnmnk5/pSHgZNKSuy0RtyDjgU9hkc1G3J3daMY+7U2saSA9eetOIY9DzSMc9O1K3PP509Sl3GkMTUBIU4Xuf1p0jt90GoGfnmrNoxP/0v5wsccilIxwaYWGMindBXe0f5/2JCf4h+VLsPX86co42mlHoaS7ETG7OuKnCgjkdKaVwM08Z/i/ChoyEK85H5VGRngVISRwelIQBz+VQybCKefrTyuDn9KaPvfhUn1pWGxvbj6Uo+9gCmnn2HegMSTnpSsRe5Mp45FShsHB/OoA4wfr/ntTicigl+ROcVEfmBpu7HT8aUH0/KqigUSWn5+XFRA8ZNP47UNk2FBx2p7Y6n8qYODmkJ7D3qGwExjlqRSM5x04pfmBpgJHP5UhtknfNScdP51EM7v6UvfmpSCwdTU2CBg004xTs5ORn8aoGKo+XDH1oJB6U/IAHrTcZGaYhP8APNPG4+1RjOTn8qkHoe/SgBw+8c1LlfpimUjEd6AsDAY4oDE9KaSCKTnrQBYXJznNTbeM9QKgVsfep6uTxigya6gxHWkPLfN+lIf9qo84PB96CVuKUz1+lLgD/CnKc9etB5Gf1ppFJtkIB3Y61KAcEg05c5z+lKfl6UFc3Qb09xURUnNPYgmnA9QKEyNmIpwORUtNXkY/SnkY4NDYmPHIwfzpPbrTskDj8qYfSkSAPA+tK3qTScE80nQUEpdRDlRzShTgsaUHtS7sCgHfoJg4z+lM2Y5qQcZzTSOM+9AK405Y8cUhHzZPNScY5pp9evtQTJWHqRg5x1pRgtzTAvJOaeR2NQ2yBWYDJIqAccdakK5B2/lTdpAH41TAmjGRjt0NTqvPFQRH+9UwJxtHQ1jJ6lRRINoJz/8AqpCA3P4Ypm7nP507cOtZyNqcWiUDA/pUw6VD1AbP+RUiYPHvXPUeh1RjctRpn8u9bdpGSP0rNgUkc+prpbNOeeR6V4uLnY9zAYdto3LC2LOO3+fxr0XRLFXcIw6msLR7HziAK+jfhH8M9Z+IHjCy8LaMg824Yl5JOI4YkBaSWQ9kjUFmNfl3FOeU8PSnUnKySbb9D+jvDfhGpjatOlThdtpJep73+zt8C774iau1xcSLp+jWAW41fV5lzHbRE8BR/HK/SOMck+2TXsn7U37d3gP9nrwofhL8F7aISRITHaMwbEhGPtV+68yTN1VOi9AB1PkH7XX7Unhf4DfDS3+E3wpkCFA4tnOPMnnxtlv5x3Y9I1PCjGO9fgRqPibVrnUn1TUppJ9Qum88PKd7RK/Ilbd1kfqgP3R8x6rX4Hw/wtV4lrf2jmCaw6fuQ25/N+X9ev8Aozw9w+8sqU8iyZJ4mSXtKm6pry8+x0fxW+IPi/4h+J5/EXji8n1DULgl2jmY4QNyN+D8g54jXBx1IrhrO0uLxle7YuVGEBGFQeiKOFH0/Emr1rY5+dsknJJPJJPJJJ5JPUmuktbPZjj6Cv6Gw1GnQpxpU4pJaKy0Xp2P6j4L8McHl0eaK5pv4pPWUn1bf6f8OJbacoXIGK1orMZyQK1Ps0Nki/2lIISRuEIG+Yj/AHB0+pwKkjv41cPZ2gcDjdduT/44mB/49STe5+u0MLSg0uvlqR29nF7cVrR2sbeg/Go4LzWP4GtoucgRwKcZ92JrUW51s5zcIR6GCPH8hWFTfc+mwiSX8N/h/mQfYlPAFXIdMjZelTx3GpE5mhs5QOpCNE35qSP0rZt7iwxi4Ets3rJ+8i/77XkfiMVlK60PUpqk37yt6o5S/wDDUF6hV0B9RiuauvD5tI/9IRplXhGBxLH/ALjHqP8AZbj3Fe2LZssayHBVx8rqQyMPZhwazdQt1KFcdRWcanQ8biTw/wAuzLDzp4mkpJ/1/TN/4E/tjeP/ANnvWraCe7nutHabCFXZXgYdTGTyjgdUPB9xX62a5o3gj9qDwofib8LGgGuCA3N9p1qoWLUEUZeWGMfcnUcyRDhvvL3FfgB4s8Oh/NkCB0cYkhJwrgdOexH8LdR7jIr139lv9oDxD+z94rt2W7mGnzTCSGTJDROhzyOzpxuHccjg1+f8ZcC+0tmeV+5XjultNdmv6+8/hXj/AIIq5I5YLHJ1MFN2TfxUm9te3b7vX7B8SaH5CMGUhske4NeIazYsjk46HBr9Kfizoui/FXwvD8c/AscSwXjLDr9lbgbLa8f7s6AdIrjnjor5HcV8N+J9Fa33bhzk/wBa9vgDitYqkr6PZrs1umf59+Mfhy8DWkt1un0a6M+fdRt8ZIrmZlwTk13uqxAOUriryPnjp6V+8YCtdJM/j/OMFysym+bJquwxz69quMvy8frVdsHAPavcpHyNWI0uSuG6f56VJaPDa3UVxPBHdRRypJJbzFhHKqNuMb7Tu2uAVJBzg8VA3P0pGYr069M1vFXMnKzTLOt3VlqOq3OoabaQ2EM1xJNFYWzM0NujsSsUZclyiA7VLHOMZrIGPvYqRyWPof0NMYZHXjvW68jCbbk2+ohJx0prnpzyKGY54/Wj5SOK2TJStuR7uKP8mgjHXmgd88U9iRMcECkAGDmnFccUeuKZcWxqrjrTiccE00AkYphHPPagpJ7k2cniphjHXiquTjinM+BgetAJD5CAeBmodh5qUHjpQxyOe1AEXbBHIqM8VMxGOlNJzmkNEYORzTipPNH0p68jb+dMaGYGPrQVC4p6jIKkd6Dyc9OKDa5F1bJpCf50jAtkj6UEAcH60IlS1Dbgk+tAyAcmmF8d+MUzzDtyarVltAW5x0FNOCPp/nFNY9z+FG7nH51VtBJDkGcnpzQWIPy9KQcDa1IzcEUNoLDWZT14qHBY9c1IRnrUZyGIH0qVFhYdgBelRttyalPKkZqL75+taK4yJvlUqaTdyccdqlfGcDn1qLAzg+tDY9RBS9Bj9aXAJPt2pjHPJ9Kls1ihjjr+NVGPbvmrJbA46Y4qux5B6mrNFJn/0/5wSuBx2pd2W29KTJ3k0EA813TP4Ad9ycM38I6fjTxu6ntUYbJz6VKD1IosSxW3fdP1p3J4/GkB9aQsQ2M9KLIys2KTuODTtuMmmLzwKl7YFOxI0ZGcil42/MO9NJOeKfjjJHSk4gxp25+boKTqcCnNgDHbNBGehrMhoXqcgUvbJoGAKMnOcUNkgQQalUAZxTP15pysDnNIpNjz05NOIA5HSod//wCqpB054/z9aprqynEUE5KnpUo4AAxzUeaezAYbnFQ0RykbDB69DS4/rSnBPXrTc9s+31pJByC4/Gngd1+hpox3qUYA2g0yGRnpj1NSqN3B4/z9aYAFHWpk5BB60WEBXgkc0FDipVH8NOYHHPagluxX25XK96kA45zxTh7fhT+uf5UDIwd3PpTXxilcED8aYWzj1p2GRjIyO3apFP4+tKoyDUiLjnH50hNjl2gZ/ClLEDBoAA57ZpCOCTRYzXcaCAefpR7CmNg9PWhuVNOwSQ7djOe/FGcHAqIEE8+nXNPQHqfyoJJs7QSO9KWJpu4dfWmk0guLjdTgBkEdKQDceKkA2nce9MdxQP4qecHH1pAf8KD8retIQrEnkdqMs3vSA/kaPcetAWHbWHNN+tSID3pu0En0oJk7DcZ4pwAPB60KfmpxUZyaCHIUgEYo2gZxT+maGIxz/n9aA16Fcjj9M04Lg4/GlByc+1IWA/Gk0ElrcATk9v8ACnew7VEGbPNPU7smk0ZisBmozzTyPfjtSN054ok9AQ5BgYqfdjNNXGNo/OkzzgmsTaOxG3qTg+lTLu6+1MPXDdqX5mXHas5HTHYlOMjH5VaTpzVZUJPOfrVuNTv6ZrlqyOmjHU17RckfXrXVWCEvxXNWgIGa7XTIt5C/ma+VzOtZNn3GQ4PmmkeqeDbMzTqMdTj86+/P7f039nT9n698eXgVdU8SReRATw6WKMdqDv8A6RIpZvVEX1r5J+Dvhi58R+KNP0C3+9d3McG4fwhm+Zvoq5P4U79u34nWes+IB4a0xv8AiXaHaGRIlPGIwI4F6+gX8z61/M/G/PmWY0Mqj8MnzT/wp7fNn+hvgdllPLcvxOeVFrBcsP8AG1v8l+Z+WvxU8aat4z8b3niPX3M7QsoMTnKNM2THD1+6oyXA/hUj+IVxOmRyXdw93cs0kkjGSSRurM3Un6/pWdqbyT6j9iY7vKZnmb+9PLgyH8OFH0rrNLgEcfFftdHCwoUo06askrL0R/b3gtwhPDYT6ziF+9qvnk3vrsvl+dzprC2kmZYIRuZuAP8APb1NbP2oRAw6SQSPlkvAO/pFnoP9vqe3rVOWM25OkIfnZR9scds8iEfhy/v8vY1qRQpGm1MADisZLW7P6YwcG42RWs7REB7ljks3JJ9STyfrW7BDk4NU4kKjJrZt14Bx2qJyPYwdJbJFiKPnAFaMUZIxTYYxjdWjBH0rlbPoKUSzBANuR9a1VtlYcgUyKMYFXowwOKwbPZoQWxSjhudOZpdNO3ccyQMN0Un+8vr7jB96ia7jvkaRVMbpzLATkqP7yn+JPfqOh7Z3Qo2c9+hrCvbRi4uYCY5EOVcc4P8AUHuD1pqOp0V4+zV6fzRzGo2ySqQe/P514r4i0dFnZZcrE5G9hzsYfdkHuvf1XI9K+gLqNZ7dbyIbQWMU0Y/5ZyAZwP8AZYcr+I7Vxer6cssZJGeprppzsfn3GvD+GzPBzo1oXjJNNH3J+wH8b4NInn+GvjqQtpt8jadfwscjY56jP907ZFPbGRXpHxp8Jy+FvE15oEx3NBIVSQdHQ8qw/wB5SDX5QaR4om8E65b6xbttKSC2m9wBuiJ/Dcn0Ar9b9V8URfFj4UaJ8QUYPdW0Q0e/c8ltil7d29SU3KT6rX5jmuWSy7No42lpCro105ls/nt9x/mB4j8LuOGxOT19Z4f3oPq6b/y0flqfF2uW2yZs1wl2nzHFew+KLJRK233rym9jKNhjyDX75kWK9pTjK5/mjxpljo1pRscxLGFJFVH5z7cCtOcc1RbkdOM19vRmfkuLjZlEqM4NRuCDgVYkz1/Wom4Oetd0DzahVYfnUTOQetTuAM45qs3qBWrSTMuYTcDz/wDqo3DOKiBO3HoamCknLfSkpE3Dsf8AOKQjjn86fsxnHPeg4xgVcbiTG5yM55pud2SOlR7sk5/KndqtlxHY9eg9KjfOefWpRk/56UrLjk9ulBpci204DcMflShefzpenAoENJOMU7nr+lMYfMTmh2wPWgAByMCmfU8c03JBoRjjmgqw4cGng4xjjJpBjHP1+lOxyPagpR0FwM5zUZJUYpzErz17VCTzkH/61BbQEt0UVEytyc1JuFJnLHNK5PJqMZcqT7VWPPBq22CODUQXJqrl3IOcZNBHftUwAGQfrTDnOQO+KaQXEJ3Lk9qTtjtTgwJ5FIx7Dp6VpZCv2GMQDzTCCQcfhSkc5NRlsGnYFcQ5AJFJkn+lMMgxj3pobjpQirEpbB20hXCnBqPt/Knb88jjFKw1cXbx70jof0pWIxn0pjN8nPXtRY0VypJ83XoKbgBqeepFAwTz60pR0KP/1P5vl+bNSKMDGaZgA8/jUq4XjtXez+A3F2HE4+7Ts81ETxj8qQY55x6UzKaLY5/rSrg5OKYP7y08HPXtQY3YoKgbvrTuuc96ZuB6etOxxk9qlsQ/p0oySMe9N359u1LnkjtTTJ50GM8GnDngjFMHXJ6U5sbsD0qHEUmNxzjsKXOenFMY84FP3H7x6VDRAmQR6VLgt04qIMM/Wpd3Y0FRl3EK7jgVLRnHI/KmDIH8qC2+hJgnjNBI24pM8ZpCeeenakRcMEH2qVV2/Mar5Iz9alLYGfbFBSkh2ecnvTjnHNRDPWpMkjAoMhRzwe1WEGeagAO3NT52/jQIlB2jA60pIIGfyqFSW+Ydqlz75oE0OGT04/z9aQkjjuKQuBgtSHk896CLASeppmMNxzSkjpS4FBTeo9AFyRT8Enn8qjz1FBPORQTZgem33pu/HFPY5ORUePmJ7VTKtoNIOSO1SbdwyOnShRuOPzpDjJFDkRdsiKHJxU6KDwaaoHSnqep61JIKMEg0qjPzU7eD60480xtWBQAfY1IMHj8qby3SgDjJ6ChskXbnJ9KaQepqRSMYPWmnpikAgGeBT2GOfbikK45OaGzgk96Btihz/SnEDGDxUJJA47Uu5iPmoMpJj+uWpRn+Lmo1DdR+VOIw3U0C3JDJtOPamH5lO71pCcNx+VOUk/SgpqyEHIJx2qB2OTirBAPH5VDs3ZI60C5iPknJNSYHSk8vA4GeKcB/CKCGxwyOD0p3LA4oKnjrxSnAHPSkxCpk8U4KC2SaYP8A9VPzkcVjJdDeOw9sHPFOxkegpi4PB57f55qYfKOtYyNab1JYwTxnj/PvV6FcZI5rOXrWpDkZwOvSuCvoepQWprWq7cYrvdEiPmLjoeMVxVqoLV6VoEQLK2Bx75r4rO6toM/VOEqClUifa37P0K6UdV8VZCnSdFublHP8MsoEEZ/OQ1+UfxU8aN4i1e9u55CwvdUfJJ6w2oLevTiv0l0DWzofwW8YakzbdyWVmCDzhjLKR/44K/HLxY0r29s65wLCeckf3p5Av9TX4xwbhfbZvj8TU+zyxX/gN/zZ/oxkOXxeV5JlsVpWqc0vNc1vyTOY0uD7QxnblnYuT7sSTXoGkSLY+Zfuob7Mm5FPRpWOIwf+Bcn2FcvoMeIR9K625h2Wlpb95pnnf6R/In67q/Tp6ux/o1leGVKgnDsX9OidUzISXYlnc9SxJJJ+prfjAHBqjbLgZPUVeU5Ofeuaq9T7LCQ5YpIvIO2P8/nWvADjb6cVnwru/pWrGpBGK55y6HuYWGpeiweBW1CnPtWbbwE8V00FuVTPt371y1JWPpsLh7q4kYKj61cQ5GB61XKHkirEOAoI9ajzPRhGzsTu4AGe1UpWBX5vXrU0j44/Ws+SQE471SKrSszNRhFf+RIQIroeQ5PRXzmNvwb9Caw9QRgrIwwRkMPQjqPzrV1JPMt3XPOCQfQ+oqjrcxluDPwPPiS4wP8ApogJ/wDHs1st0eBioKPNHufO/jdMLcRqpO+IsuOu+I+Yp6+xH41+hn7HHilde+HOs+DnfeJNP+2QKTnElqwlBHP9wsK+CfFq/v1JH8YDfQnBr6M/YFvifGVpApzFcbrQ56FJ4nTpn3rzONcJ7TK5yW8bSXqtf0P8/vHLL40c+wdbpUUqUvR7f+lM958T2hDNj35rxDVk8tyMZ5PJr6U8bWptZZIj1BI/zzXzpq+DI4HvX0fCFfmpxZ/lZ4qYJQxE4+Zx0+SePyrPbkntWhNg5xVFzxiv1DDvQ/nDHR1KrAgEdc9ajYDr/n6VKcluetRuRznqa9SG6PHqFFlIzioWzzgfWrUi54FROCBlc810NXMr6lcDnP5U8Nt78VGfyzRyDz3o5CZJEhb0BGaiLZbn86UscFSeneoWZSevOK0BR7ivknnmnBuwqMsfujsaeCA2TxU3KtqWF6804rx/Ko23cbvwpC5YYFVcqwvI6UUzcM4pAx3EUAB5OMfWmMQwx+VSKSwOfpUZPPFADcDNKPl6UoGc07grg0DbHYz1ppY9vXmgluc9qaGI6UFKQpBAyKaQCOfzFAIIw3rS5AYBelM0Idm3Jz619O/sm/C74U/Fv4nyeF/i9ri6Bpw0u5uIL2aSJYmuI0ZvLeN3jkkIjDyL5RJVowXGzJr5mODTM7RnGD0B7isa9Nzg4qVvM78vxMKNaFWpTUkndp7PyNfxLp+l6V4iv9M0O4+22NteTQWV750U/wBogjcrHN5sBMT+YuHBTK88ViqVX5qaZGY88/WmFge9atHHValNyStfoPJOab16/pTWODkemKOG59Kq5Nhw2tnNMZSvQcVJwORTRndg96EjJEDD5uDUEgGDmp2ODntUbZPJHWtjVFYrhuaaQfWpnUEVGcf0oHdij+7SkbfvfjTQcA45oyv4UNDQh3fw0x+eD34qYnqB0qJskYpWNUiNgQPWmgjNOYY/KmgYOR60xn//1f5uDIegqzuI46cVUGelS7+cHt0rvbP4EsybdnnFSAjB7+1RpkCnBiGNK5nJkoGenPNTD19v1qupJOBwKsqxHA6VRzscqY5/z/OpCgx0/H3qLOTk9u1SB/l/zxSaBoeRhenSo8AAmlMgxgdqOOSOhpaozaGjAGF5oYnPrmmsQOBx70m717CpczNg2CcD8aepH3fSmrzk08DHWpbQh4APJ796aeuO1G8gZoxwT+lSO1xwGRTuSM+nSkGRwehpfmzx+NMvlEBJ4xThgcAUjHrRuxk45xSKsgIUZz+FNY8bjQzZ4P50hYYwKAtdj9xJAWp1UN/L/PNVlGCaspwMH8KEiJRsWgm0bQaaBxjHI709SaCeuaLGb8hqjkl+KefWmht3tTju79KCJaMMY60m706f596a5bOM/WkGD2x60FodnOD60ws2elOPI9KaRuJzx/n60DEJ2ninBjg+1NJ9fwpSCy/L+VApNj1JPWpAAf5YqEj1NPVv4j06Cm2ZXY4/LwO9MyQSDUvHINM2hutIqLDPpTS+DkfQ0/GOKAueDTKbQ9SCN1SZwABz+lQhcnHb/PvU2RjAouKY8MORUdGccimbief0/wA4pGaRJ0FKDk5am59KfwOtMGPJ7Y4pjMB+FLnK7TTSMj/P+NIQgJOR+VCg0hBzUgz2GM0EzdhVyBT+M5P0oOQKQ7SM+nNBlcYw5yOmeacvPTimc9vrTsjGQKZbVx5wOtHFRjJ+U/WpXPHSkQ1Ya3BwaYQC3pSMc0gYgkGiwWuTAELwOlISB1/WkVsDaTQDkc0WL5Bf0NIrZOMd6aW496jB4z0rGe5cV0LiHGc1JHgnPWqykEZqZCAc9KylHQ1gi3GPnyeO1aEZxx/n+dUIyMVoRAq3rXnYhHpYeWuhv2SZO78xXpehsFkHP615pYthuDnOK9A0Z/nBHFfC54rxZ+ucFytVjc9i8TXLRfs++JSpxm8s8/8Afqevy78RMZLO2x0/syPcPX97X6c+KPm/Z38TH/p7tcfhDNX5a+I7vyooIR209R+U+K/OOC6X77Hv+/8A+2xP9GOEq/Li+GG3pf8A9umWdHx5eB2HFdrcorDT+MEWrkn1/evXF6Gcx5HpXezLhbHP/Pm3/o6Svspy94/0nymnelFvyJoifStCFcEt17CqaKduBWpAu0H61yyaZ9Rh4l6JSuMfjWzAu5s1mRofvVq2wP3vwxXNPc9zDR2PQvAdl4UvPFFlB45ur6z0l5gL2502Bbm5jj9Y4ndFY/VuOuD0P6WftDeEfhBpnwvsDqNvaaTZWtnJD8NNQ0GdNQm1izyZJHux+7MkTzOzSXL7GhmLQrGwXA/LG2Yqcrxjoa35tUup4YoZ5HdIVKQozEhAzFiFBOACxJIGMkk9a+azXKZYivSqxquPK9l1/r8jqxOUTrVqNaNVxUei/rfprfS+grou/jpRwik9qqJKSasOcRc17Z9TS1u2VpXwOazLhlzirbtyQTxWdKc9eaqG5y1pXKM0nyNn0rGvlVY7Zl5LWcbH65YVfuDkGs69PyWnvYxn/wAeeumC1PFxkrtJnlviiDzMEjqwr2b9hyYaf4o0Vs43ahaqfxry7XIwSAf7wP616R+x6BF4l0Q9l1S0J/MVnncefL68P7r/ACZ/Cf0m2qWKy2r19p+sT7G+I751CdQf42/nXzdrB2yNj1Ne8+PboPqNxn/nq+PzNeC6oxeZvx5/ya6eCoWoQ9D/ACj8Wq3NjK3q/wAzj5vvE+9Zzjg46+la1yuDmsaXC5781+r4U/mTHyd2GQTUEhJGP1pclev501jt4r1lE8aTdyHjB5P0qBuVx+VTkk8dBURYnJPSt47GfKVCh+tD/IuetSNnkVHkk7SOoxWgm31KuWJOalwpwX44xkf1phUo3JzzU2VbrQzUhwQaeuOWP0pzbejZAxwR/npUfmc8j2pBYcJMfgKfk4yah75p27v+GKhMdhxAP8xSBiWz6ClBBB+vFO4AyBV3uK4zcCfm4pG+blRwKcAMEn8KeyjHB600AwYxikDHHI/z+dOxgYPWkfIFADTwOfxoKkc0ufn9RSZOeaBoTGMk0cdevbFNZsfSkDetA+Zjj/dH1zSEbh6dqMkdKToOfWmbELAL71CR3FWHzuzQQCCPWgEVQKl6dOacwA9/8/WkHHNDBiEE8UxgT8x4p2cA4HeldienftTUrEO5XbPaoc1OxBOemajIyCK1uyyu5IbPWm554NTY5ye/9KYVPJFA9BgFO24IA6VIQMbfSm5weelMaDgcfpTDjGDnrUn8WTzSScdaDTUqsMjA9cmlAIIPX3p/3mxRjkAetJoZ/9b+blupB70owefSmhs5Jpw5HIrvsfwJJskXocU4AkHJ60i5A5p23PzGpMpMeoxwamHvUa5zUucjFU2YCZPUUu9u9REgignOPapcguTBiPnzUjPnnOahDdzQSc03qSx5JPB4zSt1x+Qpu9T96lwuPmrJonkFBUcn6U/O0c/jUTMSacpG3JpMiUbDsZAxS98ijHy4oHoaLFpWJlO7Oeaf7VGo6ipSF6DpQUiPocmggtzQQedven7QcH9KBS2I2UfhTGGDmrBx/FUWOpH4UEqTFQHp1qYN0/KmgYH4VIq556UCnImHGT7U4Kzjk01eT+tSh170EBtUZxnNSk8YPHNAJHJ70rAcZNBLWpGUwTg9eaXHcdKf944PWlJ+XLUMaICARyOlRthjUrnIyaQgkcdO9CRVyPB4z0qRQV6daM/Mafjg579KCWBQde3em/Jn2pwY4x6038KdieUVju+9z7UKevHam9BinMCD7GkS0LkgjJpxwW/Cocg8/hUwbPTsKCRDjv0pxc9T6U0knA7Gmt1wBQDAHJ5qUDHAqAYzzxU24j8aBDguOKeMHgUwHJ4oBJzkUDbJMYO49PSl4K80wtxtoByc9j6Ux2G/MOam3Y4P500kHjtTvlFIxmLjJphBwSBxTxySf50jNngfSglMZ6DNBIxTsLTTnrQagMngU4sec59KYP8AaNKQAaCbEbAjkflQOfvH2zQVJ+91poyc57dabH3JakGAuT1qIEnn/P8AOpc7Tz3pCj5jdvzYPSmMpzU3QU1ueR2rKe5SGJndjpVpTkZPaq6YzVhT2NZSWh0RLMR5ya0kbgZrLU88fjV6EgHA/GvPxCO6j8RvWjAE44HpXoGiMzuAeM15xCVByOfavQfD7EygHoK+MzqF4Nn6nwnVtVjY9Z8ZTiD9n7X1/vXUH/omT/Gvyp8Sy+Y8BHQ6eD/5Hr9O/iVc7fgPrgX/AJ+YDj/tm9fmRrISSC3YHJ/s1M/9/RXwvB9LleMl/f8A/bYn+g/Blb2mM4bjft/6VM3/AA6pEC/SvQrj/lxx2tG/9GvXB+HgVhUe1ehTplbE9P8ARWx/39evaqr3z/UzI1/s8V5E8K55HFasSZ5HeqkSbSBWpEOcHrXI5H1dCnoXolxha0YUwwFUoTgA1rW2eSevvXPN9UevQp6mhCuatD72KijAHAq5FFk5PbmsGfQUIksSZORx7VJKMAjP4VahTOe1U59oyRTijtn7sTNlwc5rOkJUbj6Vfl3EYNZlwcDaO1VBHlVpGbPyMiqd2D5doPSxj/8AQnqxNJkYFQ3oxHZ/9eMX83rfroeTW1kvQ4fXwFA/3hx+NdD+yfqfkeJdKU8Aana4/wC+hXL+Ip1GATj51H61L+y0wfxDpci9tUtT/wCP/wD1q6cRS5sHXv2f5M/gj6W+IUJ5a/8Ap7+sT7Y8aOTfz8/8tG/ma8ZvSAzKee9eweMSGvp2H/PRv5mvHdR2jJHvXVwpTtQh6H+T3ifWvjq6v1f5nNXRJ4PqaxJcHOeo4rYuGzkDnrWM4JY4HSv03CrQ/nnH7shIJUj0qP5iS36UryNyhpjSY+U16kTxKkrMjdsHpzSNuI5pWPPNNOAMDvW0CVLuRmhkydpPPanMOABShQTj8zVkykQmPPGM+/r+tM2hSc1aw20g+pqF8HlBkgcgVJrG7ICDznp2ppC42ycYHGB3pxJYcUw+5+lFzROwwAg88/WnbSBmk8xfuyfgfT/61NP3trfh6Ef4Ur6ikyQfK2TzU5Hy5qspAOTVnee1XYki3biKfULZzjHennAwGoHYHXJ4NN+/nNO/iz+QpMsCf1oCweWf8f8AOaQgY4PrT2OcD160wsMHPagBjYx60xhu4FJuA5/zil3Nn5aAtcU5BANIWAGT075pPunB6mmHk5PTNBrqPyVFIuT7Uw8ZxQOOtMbHDlsCj72T2FNZ9vyt3pysACDQMYc96CCFzQzeoxUDN3oExpG7g01gTSk+tKzE/dq46kuzdhNuTg9O1GFwe+KMYJA9eaGIB2mrKZCQd25TSEcZ/OpmAzxx2xSBVP3aHsUpWI8YPT8aRl4x1qUgdO9QsccelM1TItvPPHanYKsBnv8A5707BOVpvCkdetBR/9f+bwgjOB9aSn53frSAA8V6B/ANyRQSdp9KlTHIzTEWjnv/APqoIlcnCAnI/KpNmTg1X3EH9amMhpGLQxhhsUhxinEgnOc0jFaUkJEfI49qQFscUpJJ5pmaaBjwwPJp27dyPyqInJp+cnC8cUmwHglvapVPrTADj1qULnn8xWTRnIeMgYpyjfk0KvanL97pQUgXHepQCwyBSAA9KmAwc5pDuQEZxzTuMcmn5U57VBkk+1FiZPQeTntx+dKOWzmkzmlBwvFBLixy4JxUuR0qFSD161IDlulBLRMF7eozUgAHWoWfgEduKercEmgRMTgEZoPPPfpUe49vpg0E7T060AOLbfmpWbcCKhyQcH608MCcUAO4p3IGKToOPegScZP4UABzSbgRxUbn070zPpTCxZ5PSjbkZHNMVjjPWpFYsuOnWnFgKAOhGRQVHQeueaCSo4phJzn8KTRk9NRPWnqCTjH0puMDJ6dKerdsUiR2OCP1pCB1NP4waXGRnrQMjAxnNKB1/SpFXuaGI25HNAmhhO36Uzd/F+lKRk0wqRz1oESBsilySM/hUajnJpy8VTsaMeD1yOtSAd+vaoxx/Spd3BApGUhN2GOB7YpM8ntSZzyKCMdaQcqDHG760nOOaTcR+dN9s9+tANDzwMmnbc85pmQaX2NMibEPHJ+tL15oDZPPak3YyM0hahgjnpU4yRmoD+dSlh/EKCbgeAWFMJLZGKedoX1FKFOcj8v8momioyGqpBwKsrjdnrioiOpqRc5zzg1i2dMGT4+Xg1ZjbHFVc+nepoiOprjrLQ7KD1Nu3568V3WjyBHBzxiuItRzzXVWD4cbTivkc3heLP0Xhir+9id78Q5vN+COsqD/AMvERP8A37avzf1JkDQxr/0DY8/9/BX6EeNJ/wDizesRZ6zxf+i2r8+NVjJeHH/QMi/9GCviOGY2WLX95/lE/wBBPDurzZjw3Hz/AFmdfoCjyBmu6mYhrJe32Vv/AEa9cVoeFtlb2/rXZy5Z7M/9Orf+jXrsqP3j/WnJYfuIeiNmLn5u3SrsY7e/WqMAwuD35FadvGe/5f5Nccj62hHY0YkOfrWxCB2FUIE5BP4VqQjDZrnkevQjY0IlONxrSgGeMfSqtsN45rQiGM1Nlrc9uiTZwvH0rLmznFaMjBaypWJY5pG9Z9CjOD0rFnYbjWrM+QSTj0rGnI78+9XDY8bES7FGXrUV82IbP/rwi/m9JK+OTVfUJMx2YH/PhF/6E9dEEzycROzXozzzxJIodWPQOp/I039lO6U+ILBQeP7Utv8A0ZTNbYfaY1P/AD1X+dN/ZcgH9v2Ug4xq0J/KQV6fLfC1l5foz/Pv6YM0v7Pl/wBPP1ifd3i8AXcp9XYj868Z1JypKkY5r13xhLuu5QvGGPP4mvGNTcsxUnvXXwxStSgvI/ya8Sa18bX9X+ZzszMMhe9UXHFXZhg81RkYnJr9DoI/DsbLUrMM0w8qQaVpCOKgLndjtXpU9TxKl7jtmDzzTDjr3oaT+7+NQkjGea2sZolYkcZpxYDjP41Fk9acW28Hp3xQ2FhJG7qMYHrUTEDkH8qe53AjOM96gCgk/SlymsJCshx5ifdzz7f/AFqaWDE7vpUoOeP5014iPnXO0n649j/Sk/I0lfoV2jD5PTH+fWoyOiuSAD27Z7irJBPGajKAtn1o6gmMCMvPbPB9akJY9O9SKNoKnoeSD/ng+9LINnzLkj1/xpvTYbXVEB64/nTh97B7UjHC880mcHPfFNFJ2DHofpTsEnmmKcHI5p+S3OcUyWmBOeT2qJwSM1KAQfX1pGXPHYUx3utSt0680oJPsafgjr9KY3HWhjirCFuMn1pCTzTd27KUi/dxTtpc0GOxz19qM/wj603HzH09KXOenH1pyAOQafnn+VR7scmlU5IHtU2Bjt3btVUnd9asO3G2oivPy8YpxXcSY1V3fSnBADTVyPlqXK9B1rRrsLlG7SuP85pxHegsGGf0oyCN3ahsoRznqPzprHHTvQx5x+tHA5/SmmVy9Q254HHvUbDPzD1qfJIwelRkcZP5UzSJUYsc4OKj3nqfWpWGOf0/yahJyfx6UFo//9D+bonBJPSnIwJpmCQSfp/nmnge9egfwAWUwOMc0uznPUVChIOKmDhuCPpQIAmRkfhTguOT2/z60pJA5HfigsAaS0M5oQgHletIwA5796Mjtx60nGc/lQw5bDW5qMfMcjt608kk0hIxmkyGLQf7xpV6+tSbs5wKhktj1OBkVID/AHefSo0PepxjmhqzJcSTpg4oxuOev1phJNO3HH9aliaZNuAOB1pWKjJqEFQcj608sQM4pEyv1EYkHPamg4NNZuMGm5A4oEmS9GqThuB9KaOKQHnGT6igppkuADj8qdnB470gOOPU0hOKCmx6/ePpUq5zxUSycZ6U8NnkUWIkiUKQ3t0p3JzmkDFjin4Uj9cUEMZtGN3WnleOaeq5GaceV5+maBNlfd69qRyCM01vl+YfjSFsjbQMYx4JHal64xSY5z/OlAIGKBkycjHSpc888dqj5H4U4Ec+4ppEc+omSQQaQnnFHX5qawy2T07UXKH7ielSAc5NVT97jirAYfd7ikRKPREmWycDHapFOOM8Cq5fJ9qcrc7aCWTknr2xUW7/ABphPvTM8/0oJJATuz60mQBxml2kEN09RTgABTY2J9/6U3ODgU9sEcCosDGaBqRMD8pLUZOaaclcHjNO29AadhS1FAO40jMd2D9KDzkUEdQRxihqxmmNZjnFNwMfjSEZOF9KCjfSpK5kGQDSsxHNKiE/lTtuVx3/AM+9BnJ6kAdguTThgnPQHpSFexruvAfw38dfEvVm0PwHpd3qtzHGZpY7RN5jj5wz88KT8oOMbiB3FZ1ZqK5pPQ6aNGdSShTjdvocmo+XgUxuv1rQvLO+0u6k07UoZba4hcxzW867JI3HVXXsw7g8jocYqmRnkVSd9Tlkmm00IMZwOcdaeCQM+tNAwDS7vlwOlUK5Jj+H86UHaAKjIGcmmlgelYyijalJ3LIORjrVyMHHB+tUE4xk1dBwvH51xVV0O+lKzNa3fkD3rq7AbzuH+RXEQvjmuy0yXJxXzeZw91n2/D9XlnFmh49ufL+E2qKO9xEP/IbV8QXIWaOBupGmR/8Ao2vtL4gh2+FOp4/5+os/9+3r4pnPlR26/wDULTH/AH9r4XJqfKsV/i/RH+gnhNVU814b9f8A5M7PQ1Itx9K7Tad1oT0+zN/6NeuR0MboF+ldjIm1rME/8uzf+jXpT+Kx/sHlCXsYtmrDwQa1YPX/ACKz4I+9acKFRuH5VyTZ9Zh0akI284rUhAJLNWdGvAzWrBHxispOx6tCGpoxNj6VcRu3rxzVVeD7elWo06en+feouevRhqRTycECs2V+D61cm7j8qzJXHPFLdjxHcpXDcCsqc/LhumT+FX5G4JrIndif8/8A1q2ijxKzMyeQjKiob2QMlpntYRf+hPSStnJ9KqXhO20P/TjF/N664LU8XEvVHGawoNxGf+mq/wDoVH7Msyw6xbBug1KI/wDj9LqcimaMntKv/oVU/wBnlfL1G3cf9BGL9WFelSV6NVeX6M/z9+mOuWhgpf8ATz9Yn234quC1zIe24/5615NfuNzY9a7/AMSXAed1Y45PevOrtixINexw7RtSgf5F8fVubF1n5syJs5DHtWbJySatz561UZ8V9vSWh+P4pu5UfIGKgI4zjFSNuIP+f61Cdw4rvgkkeVUWtwb17UDJoACilArVmdxuR0Jp23nB6UgUjtS7wRt69qLBYYcEEH8/SlaIA4alzkcfSpVO4BW54wP8KTCxBj5cHtn8aRpNp2gnBGGB4z7f/XqV8j5B17VUbJOPQ/lScTWLByQSy525xk9vY0BwRu605WU5V/fj1prRmMgJyp5z7+h96NzWytccWONw/nTdxU5U9sfnQOc+nb3p+3rn0wDT2JjKxEVyNy/iKjILHA69v85qUqQePz9KsPtlkLjAY9cDAJ/ofXtTG+5U5X5acVzxUuMNhuKbjk0kJsaDhRTu5/lS8dBTtoIznpTBOxXdSOT/AJ/Wqrtgk/nVpuvFV2j5GPypmkCHBJpdw5bvQVJBA7dad0HXimyyInGWFN/ziphwOKYVBGabAiccfjSgcUrcCkIHU9quOwWHfLnBqPqcnt6UrH2pg4yBmhRQWF3EnAprDB/lSEEtx3/z60dRyaoBevPp2pzZIyDx6U0cc4qXnP4ZpWKGY7Yz9aCvPHFS5BpC2OTRYd30Gb+7demKaXx1OOKVgD81RkgZzTBMrOwIy2c9qgLY59xUjuOo7GqxkAb8aDU//9H+b8YJ5FIRzx0qTv8Azo56dq9A/wA/mxoU/jTwSOetLhlOB2pOtArgQd3WlY4GaN2eaac4yTQZ3Ggg807uVHpTBzxjvUoHpSFJjSvGPzpGyMCpMkHB5zSgZ6n2oC9xAp6CnKGAxTugx1qQg7cn8qUiWwwBgtUoXHNRjrjt25qXdkmokRKQpGSe1R4wxBpwJ79qGyMD1qBqQuSKfks3TpTcYO3tU2ArFj0osVdEe0EEn8KGUD8am6+1JtyaLGbG4JB6/SmlehpS2On40hPp0zQaNEgz160p55pFbJzUme49aSMWRjg8/lUi55Paghc4qTgcUwbFXOTVhTz61Cchcmn7gOKCWTDGc5/CmsR2qMHPWhjgUEIjYnvTASevFO6nHSnlW257U0aDX+9xTlAOaApbHrQ3GcdutIB+O2aU56GkB7g04/McGgzmupGP65pOSDUm3ByeaGyv402xuYwEFctTwoY0n8XHIp4wQSPWghyDg8dKQDqRSlgcA9elHAbnpSCTHY4pDgN7dKeD/EfyppwGpkgDkFeuKUeufwpCfm5p3UexoHYUtj+poO3rTDycdvrQzbjk0CYp47ZqQfNjPrTDz16U8HHBouAdCaQj/PpT2IA6VEG4+agTQ5ExyfWg8E0gbPB6ZqQ88/hTaM+VjM/LmggDkGg9KCeM4qRW1AfMSDx71678HfjL48+BXin/AITT4c3UdnqBga0kmaJXZ4H5MeWB2qWCscddoB4ryFDnmpmcH5ff1qKlOM4uM1dHVhsVUo1I1KUmpLZrdGrqeo3ut6jc6vqjpJd3c8l1dSoixrJPMxeR9i4Vd7ksQBjJrN6HmkVwT+FOGXqkktEc9WblJyk9RnTJPSk4zhfX1qRgCvNRN8vK0zMU98HPtTVXHzd/Smd881KBxkdfWpnsXB6jxwc1ZSQn8aqZIUjuP8+tPU/41xTR2U2a0XeuhsHIYYOPauftxk5PNb1mMSDOQPX0rwMwWjPr8kqe8jp/HbL/AMKj1Hjn7RH/AOgNXwldszNAB0GmJ+Xm19v+OZv+LUaihPSeLj/gDV8MXLkG3x/0C0B/7/Gvi8rpWWK/xP8AJH99+DNbmzLh71X5zPStBf8Acgeg/rXXzSBntPa1bn/tq9cFoUu6EY64r7F/ZI+D3hL45ftEeEPht8QtSk0nQbtZbjWL2DAmFpbO7yJET0d+FB/hzntXi5hioYeM61TZJt/I/wBjMLj6dDBe2q/DFXfyPIbKJwoLg9O4Iq8hGa/fD/gpp+zP+wN8Mfg1DrP7NemRaFrmmCM+ZZ3c1wt5Du2Mt0JmO6Q5yHHOa/BG3/eD1r5zIOIKOY05V6MWknbU9ngnivDZxhfrGHhKOtrSST/BtamtbAHBNbEfHPWsm3TK+mK14sAYr2JS1P0jDUla7LAYAZParKt8nT2qqAS2O1Wn4AAoTO6ELK5Rk5JY/lWRNznFaNyWFZU/zfKoqo6s5K0+hRnPp9KxZyTn+Vak525xWZMM8t+FbRWp42JlcyZn6n0qldEstt/15x/zerExzmobnGy1H/TlF/N66oHhV5anEavhZ4wenmL/AOhVV/Z9mH2+Ef8AUQhx/wB9CrmtJ+9jz181f51z3wFZkvbcg9NQhH6ivWwkb06np+jP8/fppVF9Twlv+fi/NH2Tr75uXx6muGuJMsSeldlrDkyu3ua4m7JGfevo8lilTij/AB640r3xNR+b/My5MDnOc5/CqLjPvVqQkZ+tVXI5Ir6ujE/LcRJ3IX55qPJHJ61ITgcfjTOSPc12ROGbIyBgtSMcAbqcQT0/Omupzg1rYhAGJxnkCk4z+dRbsNx0pd/HPrQO9mPHT+lKDjmo93PPTtSOwNDHuSt+8zk5PY+vtVWTIxt69Kf2yKkCvP8AKq5fB4H8X4ev86C1Ero3PzDPPX/EVcc7DhGDAgbgffPfsfcVTVSfoelW1kMancTkHqOfz/xrOStsWpDXwmdm4p6ng/Q88fWml1wTjj6/pmrLOGBZn5x3/i9jVWeMJh1ztzjHofTr+VCd9xWGfw7lzjvntQzbyO3ao1Bxz2zjP40pwCC2T6j+lUogS+arAiQ9BhW9P8RTGbB9aYWOCCRzxj9fwqMOeV7e9V6GrjdEu/2qQsBntVQkq2QcinZ3feoJUQ3ZYqKawzyD+FISMjj60Z5+b8KBpWI8HkVKUGM9sUoYE8imFj+HSgTbImBDZHT0pFA5oZz36UwHB+vFVew23cccY54wcVG2M8/hUgX+E0jY/wDr0J9i1ciJxyfWo2POR+lOZu1QHiqTGSA5OM04Ag4JwKgB4z2qQPnr2rQCReOpprFt3y9KD0y1MJxQxO/QmI7CoyRjp3prMKTOT6UkaQ3JQ3GDUL4PbvSK3PNK2QMimjRq5UkGDVTGDk9quH52JquykHOe9BVz/9L+cDLbcnrThyeTVQyFhzUwfAxivQP8/rE/r+VJlQxUc0DGKOc4oM2+goUt7e1BHOBxTdx5Ip2cDmglj9mf8acFxwPxozjgH60uQTQOwjdKOvFKfalIAIpEgBnI6U9cdqQdNuaVQvQcY4FO4CBSanVewpgJB24+tSd+KykjGSDABx+Zp+3kinAYGRz2px61KYRYwKPX6VIUOOfz/wAmggEcU5iSOOh4xSKa6obtI98CjBI3Zpc8cfnSbsDaaCCNgB0qIjPJ9ambjrUfCg4/Kg1UkKAR908VMCetMX0A60/kjH60GbQcH+lTEdCOuOaiA7jnBqUnKk0CsOB4wPWnk8+pqHOakDAcjk0CAux4zSDjJJ6UmR1+tSjpQIj+YGpVKs3FRnJHpTUcrnjFMGiy23oKjKA9aj83cDninhxkUhpOw9UAP+f8ak+9/Sk3bjUmM/SgybGFcDNKwJXinHjpSN0yTimiWVj9/A+lSqTzxxmmeWSfrTzgLt75obEKyjqeT2pv496crY7VH0J460DZIPv5zRgsDj8qZk54/SpOPvDt1HagQmc8e3Sk3EDj6UbsnNJQx3exJtB+agcDJpu7pjincA8dDRcBdwPTvShs0zgHHpSjAXmkBMw4z2qFzk4708MW60pUAZzVWJYzGBtqVflH6VGcj+VOzjI/SlIiLHZ5JHpikZenvQDjipFb1FDBtDGj44P+fzpm1t2DzU5OBTDuOMfjQkS5DQCG5qwvAIFNxk4PX1qXhRigTdw2r+YqEjnntUuQQQ1N4z6e9KwIj8vnk048cGpMhhgfjSMAeQeelTPYuL1RHjcc9hUyDJ6UijnJqQciuSa0sdMGX4HGcL6109mQzA9Oxrl4M7vlrftJgp4rxsZG59DltS0lYT4h3Bj+HGoJ2NzH/wCgNXxLcylpIY/TTkx+Epr7O+JRX/hWV8w/5+I8jP8AsNXxY8ZeSBx0/s5f/R1fKYKnaOIv/N+iP7y8Eq7eZcP27r85nqHh2M/Z1NeyeG9T8QaBq+m+IfDEktvdWkT+VPEM4JkfIPqCDyO9eR+HARADzXfW0NuX3HqeSNxH9a+ZzCnGfNGWq6n+1PD2GVTCxhOKaas0z2Px38Svil8RbSPTvEsryWyMHMMMbKHZTwW9cenSuXsNOv1TBt5u3VcfzrAihgJ257/3z/jWxBbWwOeD7bz/AI15OFwNLDQ9nRikvI+kyLJKeCjyYWmorsdJHYaii828o98VbWzvh1hk/KsAQ24OOP8Avs/41PHb2pPIB/4Gf8avlufY0a9ZaWX9fI6qLT79hkwSY+n/ANenTWd8BxDLx/s1mW9tabOQPpvP+NU7iCyBIAH/AH2f8abTOueIrRj8K+9/5EtxbX5z+4l9vlrOltdQCZME3fkrVGa2tslsDH++f8azJYLYHjHP+2f8a1jDzPKq4qr1ivv/AOAXJrLUDk+RLz7VmS2epEkfZ5sYx901Wlt7fPUf99n/ABrPlt7cc5/8fP8AjW8UeTXr1P5V9/8AwCxJpuokk/Z5v++azdRje3NvHMpV1sogyHgjlutL5VuAeQP+Bn/GqEvlqCFx+BzW8Nzx8RKe7X9fccvrDHz4s/8APVf51znwMH76Bh/0EIufyrY1hmWeIntKv86xvgVkNb+9/H/Svey+F4T9H+TP8/8A6Z1VfUMN/wBfI/mj651KRt7E+9cleFQxX/Oa6nUny7H61yVy4JJx+FfUZbT9yJ/jdxVVvXqer/My3yMn64qsw6sBmpXOOvftUBYhjnpX0dGJ8BWeoxgV6DrTWGTxkDvUnLdKYcdxXVGNjkluQSE846etNOcU9uT0pjNg5H51ZAxsE4xUfJ4FSMcBmYhQBnLdK9N+Jfwb+I/wfk02P4h6c+nHVrBdQsQ8iuZYm6/dzgrkbgemaznVjFqLe51UsLVnTnVjFtRtd9Ffa55h1O0U3DDr3pAcNk9DxmnjByDVJHOhuBimAsjgoTnOQRwR71KOPmP5UjAdQaotS1J96XAJbiTJzjo/v7H19arOcfd/SmscHK/pU4drttvyiTHBzgPj9Ax/X61D8jRQ6kXmbepyB19uvHvU63HP8Lgc4PIIPY/1qm24ZXkHkVEpIYHO3nj1/wD1VOxcW92askQIEqDHy5ZD/COf++l9D19apO+MgkD6/wCf1rSjv5P+Wp2heVxzj3H+HTFOkt1nXfCq5J5Re/XoP5iriypRT1RkFNzYBwcdOxpDGFO5ycCrZVlJR88ZBB4xjtVd3zkL0FK2om7Fdt4/Wot2elKzFxuHQZ4qMsSCMcfzqmwTJlfinHLj+RpnTJxkfyqVWwM9qpIbVwXI60jYHP4Uu7dmmMckihDjGxC2M4NIq9vxFTkAnkYpr8+2OK0dmiXciAJ+9SMApwPSpMEjiozjr71MSyuwJqLb/eqd8ZwPeo/bFaJAJtKrkc1KFXH17UoGD/Ojq+R0pjFO08CojjPWnNyMimlgfuigBvUZz+NNwxBz0FB7+lOIJXJ6UFJPcaMbeOlNb26VKBkHimHG2g1RAw3CoAQGwfUVYc46c+tV3fDDjvQNK5//0/5tQM9PpU6gjnr7VEjbTu7VZX5uK9Bn8AMd1P8AShiwXP50KOTjpS/eGVpIxkMGaeck56cUnQ8048cr0phbQRfb8aXfz068Uhycj8qbuZjnp2oFFjwcHaKlXcBUOMn8P8ipA3Zunai4tyViDzUhCjr+dRDaoyO9AI5zSYmSZ5z0zU6nHaq4K4wfpilJOcipcbmcl1LW4s2V6dKf2yKgU7j8vSpM5pW6By31JP5HilfHApDtPTk0vIYsOh4qGVYYN3IqQr/9emFSMk9OtSFiF/Sm7ENakJPOPSlOD+dRFiGLGn57NwamQooQNzk/SpOTxUbFjT88Ak0DbtoPBx+dODdRUWe5pyk44oJbHDOduaXPz4FM/wBpOnTmgZzQImRs9qeWJHANQFsAqOQKFYdPzoAnZs9PxqF87R1pS5AG2gsdufzNFhjD972pwyM5phJPBz7U4ZBAPTtQVctRkAVOHyCBVcHaeOlOVu6/SmYTROScj0pxGetRZG319aUt2PTNCM2IyA/QdT/k1GefxqXkZ+nak2ZH0GKbGhgznjvTWK84+lPOWXB/E0zA5J+gpXB3FHFP3DBzVfkZxSK/JHrQDZIOeO1P70xeBzS5x16UBa44nA2nnPSnbsH2qPoRnrzipFJB4FM0cUOIIb2PBp2OetJgsd/p/nFL060rGYwE59hVgHPXnNQNgD69M0An9KcncLEnv2pBnJBprBmIxTxhhUmfKLyDg1IcUi45I600kjI9aaJaFzjg896k7YFRKyqOfrTgwI/SmyeVjx0xnnNLgk0wYABankkD60XQhCw3c8k0owPcVCTznvT/ADFA5zSKaJsjt+NNwMbj61HuHf8Az7U5iCv1qZbGlh5yPl/GpVYseO1Vg2cD8KmUgNk1zTehskaUB6EflWpCzb8r9Kw0lJ+9+VaEU4659ea8vERuexgXaSKXxHnJ+G98g/5+E/8AQDXyjCCYYc9rBf8A0bX1X44h874d32P+e6E/98Gvl6OMrHDGOc6fGf8AyLivk6StHELz/RH97+As08z4cf8AeX5zPSfDo/0cduK74zXUQtY4JHiU27OdmOWMjjJyPQAVw/h2MiEE+ld9Kh3Wmf8An1Y/+RXr5Ss7zZ/t5ksF7CCZoQXOpEj/AEmT16L/AIVuQT6kSD9pk/Jf8KxrZNp3Z61u24Pb/JrjnJs+wwuGglp+b/zLDTatsyt3KPX7v+FTxS6qePtc2P8AgP8AhSohfir0MZzgf59qTselSwkX0/FlhZdUWL/j7m5/3f8ACqEtxqp+X7XNkem3/CtKTAGB17VQfGc+vGKlo6q2Hp2sZ0s2rr1u5vf7v+FZFxc6tyTdz/8Ajv8AhW1O3UCsO4YNkDv0+ta01c8bEYeGy/Ux5b3WF5F5Mf8Avn/Cqcl3q7H/AI+5v/Hf8KtyjHC8+tVSNoPpW6XY8mpQhsUpL3VgCPtUv/jv+FVLuSSXyHmYs7WsbMxxkkluTj6VNNkAqehqpd8pbAf8+cX83roUTxasVGd12OL1tsTRg8/vV/nWL8D2ZWgA4/05P6Vraxk3Eaj/AJ6r/Osb4KEjyC3QXq/zFe7lcbqS8n+TP4A+mrUSy3Dv/p5H8z61v5fmYN61yNyxLZNb9/K24lu9cxPJlyR096+sy6Puo/xq4gmnXn6leTJ6dqpb91WWBweapk7fvdule9SR8fiC0DkenpURJxk+tNEm4ZFGcZx1Nbo5JRGs+evFRMw7Z/xpzN360x8ZwaoixIOPwrd17xb4o8VC2TxFqF7fizthZ2ovJjL5USsWCKW6DLE1zxbk5FJjI64zwKVle5rCrJJxT0e47AA+b3qPbzUyAnJIyaUAk80yCE8Z70zt9aewAOR3NRFcZPv0oNExD8pqNhuHvUvXhunUUjDqaGWKJhINs2NwGA3t6N6j9aVoXVjvGDjI78H+hqD5Ubn8KlWfYpRxkenp9D2qWkVYTcy9sjpg8jvU6ufN/dAjAyefr0qmxxzGSR3P9CKaxyDgcAZoexTRvtdWN3BK14JPtHHlzhvlwM5V17j/AGuoNYkocMfTt6MOentVcTllO73xVqG4MKiIgMhPKN05zyPQ+4pOJt7skrlZ42AypDDGcA/56VXAOee/cVuvBBcEvGcAAkq33gOfzHvVOSz2rlG60LRmT7FUOAcqCB05oJGdw+76GntC6nnqPSmsjKcP9PxqxNhvJ6U4YP1zUTDnI6dDS88expo0JGOfvdO1Rk9R+FLuByV9TUW7IxTuJiM3GD+VIckfyprnC5FRbs8DpVxKUbkjHH40wY3c0Z+bJoJ3ZbtVhyslOTwKazbRjiowxBwPxpDz0oYkmLk8imZBXA4OaXdSY5yOvb3ouUkxGB4GOM807dt6UvPemsOfl4oLJDjp+tRuMgg04EBcdqazZFFx2KcgkGWFUmPPPrV+TlKz25OewoKR/9T+bUAIeatKcDJqDGPv881JnIC16DP4AZN3pxXAwPypqnPUGnnPXrnigymhFHr24owevr2pDwAT9KejHqRSfcavYCuF4PNIyfL1xTs5O4d+KUNjjGeaZmM29snNAUgYbk5qU4/z/KmHB5PrQPmFIUEY+lLx/wDrpOhOOlHXn/P0pMkAMnI6VIFyATn0poAFSqSBjHtQA9Rt6ZPanH5jk/lUXPNOyAM+lZyYE6Egjv71OhGNoqpHJxjHSpxk/dzntUvcZNgH/PWkYZ6dacB0I/GlDKTnvSMpNlcjimlM+9TfKST09KNmBuFBKdiPb27mlxxgdu9Oxjrk8du1KBk8+lA1qQjIG09+lC8/e+lPK54xTQG/i/z7UCaHkZxS4LH5aQAj1IqXbgmmSxOF4ppGaeQp5I6UeuTSC5EWXNOGeoFJkDOfpUgwB8tMdxp4/wDr04ggHI59KdtBxSgZbB59aAuAGOnSnjG7j06UnAJB/wD1+1PXpuwf8aGSxwYDmgkE4zSjaeMfSk6cqKT8jOe44Zwe9KzADHr0qPqc0hJHHWgdh3zcml2DH9KAQAT3PFG487vpTRLI5F5wOlRFcdfyq1yVFGw9T2HWncRDjoxpzKcYpwB7U4KSCBSC5GoA4/OpTxyOM04KPSjAPyEUGnqKo2jAoK54/wA/SjPb8KOccUGdxrDINR5PY1LjJ5/KmHaVOKY0Kh//AFVIP64qMAHDfpSg5PTvmkQWPlA/pTDzz+lNV8sRSLg5zzzQRyC4y24Uqdf8aeD/AAinbQfeqkhOQMccnmkBy3+eadgAYxSuAOnQVBNiEnPTioRlm+narRxjkVGV280GkbAGxnvmlJ/wxUaBiOlSquVBrK5YmcDNCkf/AFqeeBgD6VCT3FS1oXGZcR+fl9auoctx/wDWrNjI61oQYbla4q0UelQqWY7xjIB4Bu0Of9auf++DXzKVHlwN3GnJ/wCjq+kvHauvgS6/66KfyU18wLcAQ26HvpqZ/wC/1fIVI2jiGu/6I/un6PGI5s14cT25l+cz1jQGzAD7V3xTP2Ujtat/6Nkrzrw2QYAR0xXou8n7Lj/n1bj/ALayV8bV+Jn+6eSRvRgaNvnd/KtyEYGOhrIt1/lW1BzhvTiuNyPu8LTNS3XI6c1pxoOSO1UYODuP5VeLqEOKybPcowKs7cZ7is2Rj69KtSvuJzWe5wefxFaHJXTu2VLiTmsiU/MW7CtGZsHHvWTcv/D+daQdjyKzuyhM2c44rNd+qk9quTNxismbIato6nlYhpBJIApHX3rNu3JFv/15x/zerEj8YFZ92HYwDPSzjH4ZeuqG589ipaqxzmoBWu4if+eqn9awvg2Nvlf9fqVvXYH2uHP/AD1UY/Guf+DwCoh9L1P0Fe5lK1n6fof59fTdny5XhV3qL8Gj6XvZTznPFYDsWY8HnNX7icuxx9CKzmJAJPPNfa4SnaKP8Y82qXqyZC7ZyOhHaqrZDc/lU5YYLVASpPNepTVj5yvMcB2JzRwAc9aQcDJ/Gg5bpXQmczbImyPloznJH4ZpC2flxz/jTlB5BphIXaSNtP704U7AI4GST1oJEAYZHSh19/pTsHvTGYFcCgajchckjB7Go2JUZp5pCpIoNbERzySOCKdyODTclTjt2o3857GkMaV55601o85JqQ5OM9aXfnORTsU2VAGXLA4pSFYlc7OCDnoe/wCFTnnqKiePJyKBqREqfNnoamyPTv17UIeiNyPT/CpdpY/JyOw6UrFXQ/GTkH6VY3xOMy/KcfeAyDjPLD37kVUXdnFK77snrnvQymEkcyKJMHacgMDwarkvjmpop2QYU5BPK9vxHepJGglJJHlseiLypPPT0pkOBQYjsPY0nTmpHiVMpkZ9KZgqvOKDS3QQnAyPWoX5JI+n0qVhlf8APSo8cZq0rgRAEE5pAvGRTjhl4GKVR8uB3qrItTE25HAzUbYA6VZI+XioCuBmqsPnIeT+NBA4qZQO/amkY4/nTHzojxkk9qcvJwBmnBCRtP0+tIoYDApWJcyTPtUTrx9etPOM81G5wTjpTHzEZJycj2xTyPlFIXAPHUikL55/KixoV5M5Iz1qmy5PJq4xU8EVWI59hQXE/9X+bkc8NTgDyR2pm+n5/ujOeua9A/gGxMue9PJ3ZxzUAH8QPTtTg3dqTJaJj1yBmmnk5H0IpAadwR15oaM7MepzxS4PPfNQ5wcinblPzMfypj5e5KgJyKlCcGoFYDkVYDg5oM5JoYR/D70MPTimEhhk0oORzSsSmOABXPcf5xTgzNgH8KQ9OaAMDdn60ric0PHYUw8MfTvT88nHNIO4NTJBzDwOwqwGOOKhB52nipQT0I4qGUS7uPlpN2efwzUZfnH50HIPT6VUV3CxMoHX3/yKkIHSoQSBx3p7MelKSMZRFY4Hy/Slyp5/Coy24UAk8AVLDbUUjDcelNx696lYDGabvBGamzsSNBOOOtSLyRuph5bjt3qcLnnP1qhMYcA0bSevenOc9fcU/bwRQNIjZfbr/nFNJApXHBC03JzhhimFh4ZgPpTxu6DmoVYkkU4cHFAx+MZz1qcHkA1Wzz3p6sAwNIRZCq3OKQ8j9MUm7J/SnM3OB0JoImM2k9e3Sk2nODTt3zGkLZUj1NAWGY9aXp1+lKAKTJx+OaDMlz0z261IVIyzd+lQ7skEDtUobHJoBoRgR8oxwad1akB3Amn8emB2pgBXAwOfWm4IPzU/IVuetMORwfzoY7C43DHbNGOuPypo+tKxB6fSkJkPLE0oUDj2pSSGIFMJJODkVQ07DipPXtwKU5HI+lAbH8qcTjr+BpEiEHOfY0qHJ6daQEk4xUmMD3zQS2PVSD2qUEdD0qDBHSnk85/KtGhco9umVpAeMDvxSb8/lTOAO+KhxG4koViSKYQdp3d6dvA55ppGSCOlSREjIIOacWXBU5xTWOeO3+famkgVi9zUUtxg9qjGO2aaSWPSkDLk89eKLgkTKwGcVftpQrYJ61mA/KRTt2MEHnpWFWNzphI0PHlwjeBblB3kH/oJr5HZ2EsCHP8AyDV/9HV9C+PNQkj8HzoenmD9FNeF29uk0MEwOT/ZqH85R/jXymJp8sa/r+iP7e+jjOU804fiv5v1mereFxm3Ue3NemRp89rjPFsf/Rr15t4aIEIFek2txZv5RmM6NFGYvliLqfnZsgj618DiJe87H+9fDk0sPT5jfgQ9RWlCCMgevFZUdxYg53z/APflu/41qR3NkRy83/flq4LM+7o4yltzGpETtq0wwuRVKKa0Izum/wC/DVYmmswMB5/b9y1RezPRp46kluVpeOfXNUJnxVmWezAxvm4/6YNWZcTWROfMl9P9S1NXZz1sdSt8RSmkBfB9Kyp33vgenSpbmayJ5kmx/wBcHqhLPp3/AD1m/GB66VFvoeJXxtL+YryuO9ZcrZJFW5LjT8486Xj/AKd3rMlm045HnS59PIeuiMXvY8Wvjab+0VpZOKjuMn7OR/z5R/zemsdOzkzy++YHqOe5iZoxAWZY4Eh3su3JUsSQDzjmuiLseHXrxclZnP6g226ix/z1WuR+D026Ej/p9X+VdJqL/wCkxH/poP61xvwY3GORz/z+g/pX0eRxvzvyP8/Ppw1f+E3B/wDXz/I+mTg8nPvVZ2JyBx7H0qXOF+tVpCCTg/8A16+4hGyR/i7jqnNUkyEknJNMVCelSY4waBjtXZCPU8arIULnp1FNc4Ax24qTqvy/n60w5A6dDitzJIhCDJzUnf8AlTgOKTIBx36cUGjWg7cejUrNnhc0zjoKflSM9zwKLEKI1s4+vFR4w2F7ipXyOnXFM5J+ooLiMJ5z2zinEDp680gXIOTQTgnPpigorv8Ae9abtO7A61KQDx35NNXklqAH8496YV5JPSnnjpTWHWmNICVYVGQAN3ajJA2nuaN23g0mFhGAPSg8gUgIJ4o68igRKWLEMw6cf59aYw4Koc56/wD6qaTge/So2fggjnpSaNfIbt2nHGPemsAeBzR5jZ2jp6UKwIx/n6Uynew3OwEdjxg80rBf4TtGOh5/DNDfnUZIPH4UBzdxGVsbjkDt71FuFSKWUnHqfcflQdrn5l/Ef4UwbISxzxS7ueae0QY/KckUxY2zj0qlJC6k+Mg4/ConA4BHTipTkLgU0o7AlVYherBSQPqQMD2ya0UrlERXBIHNOxk5b8KYx+UgdaA2MDFMExckE/rRtLClAIHrTHweegoHZ2uMODlaaxJzikAbOTT9uelDYIhIxyc0hU7ee9SFs5FRMSetBsiJjmoSBnb71IzZpvTGe5oLitT/1v5s/wA6mXAXANQgHmpSvp+Negz+A5MlAyM+tN53Z9accg7FpobJ2jrUbkbjg3UY609RnrmkwT81PHXdViYHqc4pjKevbuKcxxk5/wA/lQcEUCsKnONvSpi2AQOagU9hxT89u1BMnoO5xipec/zqM7hUpKjgdelBk0Ox39aQEjgUgbIwfyoUnNZuRnKPYeGAGMUq55JoRuu2lbnGPxpp3HFC5HQVIufXjoajHykkVKP7pqGOTFwvUcU31H5U4ncNv8qYcr6Urg20Sk4HNKDuzmmZGMmgYLZ/SkO62JQT1qTaD+dNU8Db+NPB+uKDNoYRyc9OtMPPapmGRzTFGRj8aLksA2RjFToc89B6VW6HnrUuRnBoJZIfmbC08rlcMRUQOKkHXigGyJjjoKiII+bOanZcncOh7VE2APbtQyriMOcgnmnnHUenSmOe3pQXP3v0oLsS9RSq34mmbuMilJAAoIt1J8//AKqdnH3umaiRgRlutOYhsA0zNtjgw3HHPFGRUZOD+FG4BSfWm32C488n2z2oLfNg0wNk07dz/KpISJcHgDigYAI61H0BHvSZ54p3Bk444/Knbx9zNQZ9aM880CJ8jqaeW9arFx/DTmcH6d6AuSnnntSEHHFISeCKfnB4+lAiIqQMntTTk53VKfekJwKLjGFeQfwpT1weRTsEn2pxwTz2oEAJ9KUmmscVEWzzQJO48PgZ/CpFfjJqqeuB1qUEdMVUmS0Sjmg8HAo/rQMD71Tcly1DPr0pd+AKYfbrTCfl6cdqRUdbjz15P4U1hnJFNcEcnmlTPNS4qxYmewFR7f5mpuW+tLsDdaxuWmQ5OMn6fWkDAnuKmMLtnGPxpRptzKwCFPxYColViviZvSozk7RRxfxDjLeFJFXuxP8A47XhtlcNDBDEe2mR/wDowV9hH4V6v450x9It9S0bTWJyJNTnMaNkYwNisf0r0LRP+Cfl7rNrCX+I/gKF/sSQyqbic7XDbuP3fI471+d8RcU4DCRqRxFS2vSMn0XZM/uT6N+Cq0sdk+MnZQpyvK8oq2sujafU+VfD86+SDnr1rvoLuMKOeMV9c6d/wTk1WKMRx/E/wD2/5eJh/wCyV11p/wAE1/E90cRfE74f/U3bj/2WvyDE+IuSxk3LE2/7dn/8if7Q5N4q5ZGnGMJX9Gv8z4ygu4yQoNbdvcJnIPFfe2j/APBKrxtfYaP4ofDvB7/bG/8Aia9N0/8A4JD+N5Iw5+KPw89OLqQ/+y14lbxb4ejp9cX/AIDL/I+0w3ijl7V5RZ+a0N1H1LDFRTalED16cda/VW2/4I6ePbniP4p/D3n/AKeJP/iaun/gil8R52+T4q/D3n0uJP8ACso+LnDj/wCYxf8AgMv8jpqeLOXpWUZfcz8jXvo+zVnTXkZ5Br9kIf8AgiD8RpCc/FX4fntxO/8AhU8//BDr4gIoY/FPwH6f69v8K2Xi1w90xa+6X+R5lXxUy96a/cz8T5rtANufpWZJcLk89vWv2ku/+CJPjqBisnxV8B474mc/0rnrz/gi94lgB3fFrwIp6EFpf6Ka1/4i9w6t8X/5LL/I5J+ImCnsn9zPxmmuQhwDWfJOhb5TX7A3/wDwRx8SQ5C/FzwAw74+0cf+OVy17/wSN1yyTc3xa8BsR6Ldf/G63p+L/Dj2xn/ks/8A5E4a/G+EtdxZ+Tck4zwfaoJLpAnzHiv0uvv+CXer20hx8VfApA4PFyP/AGnXK6t/wTe1GwhLSfE7wMw+twP/AGSvRpeJ+RVLKOJ/8kn/APIng4zxBwMNZO3zX+Z+aN/eh7uIA/x5x+Bqv8Folaw3jvdg/pX2fq37B+p2F15zfEfwLJ5bHAEtwM9Rj/V1zXh79lTWvhnpLFfFnhHWSkvnGOwuZEkYAYwqyooJ49a+5yPjHLJPlhW3/uz/APkT+IfpW5nDOsspRwMoylCTk1zR2t6nMSA/d7VSkBHT1rqr/wAPahbsQ7W/HXbMh/lWJJYyqxLlPwYGv1vD4ulO3LI/x8xmAr05P2kGjMYMOnJ9KfjgVK8LL0I596YRjp+Jr04ST0PEqJ9hRxkDHFJknnrRvHRRSbsdP1rQiI1s7qjDZPTmntgHd3PSmjOc0zVk24d/p9aQcnHrTS2KaZM5pGSuTMc9B+NNpocEYpN3bvQaJWH45wKaw9/alzxk9qaxAHFMCFh3pvI6d6cW6lu5qMnd+eKCkhwJB5phbnND8HHamk5OKCnpoKSD8x+lMbA6ilIzyaTOef0pFctw7+1Lj0pN3GajBI+lA3EVuDio3JAqRmOai5wQe9BnqMbrilClWIOQRSEc4FTEArgcHHU0zRMiJPp61H+FOZsD3BpCzMe3FIq1wPAxSuB2/KlTrn9KXuc80CaRCevHHvUplz98f40zvx35qF855qlG40TFgSQhxnsa1rLxFr2l6TfaDYXc0NlqYhXUbVCPLuPs7+ZDvBBPyP8AMuCOeuRxWEcnrS5xwP8APtTlT0NYzcfhdhwI5JFMPsOKcSu7OKDz8q1omZWAHk7uaRvm+lJ0pu/JplcwuCTQw28D8qASTgfWnYGTmgvl6EZXk7u9QNwDVkgkHFVmBwQPwoNLFNjz/nmmFjkD3qZgCcd6g4yBQWmf/9f+bn3NOGCaQ8krTsE13tH8ApdwKHOc49KjBxweuamduMdxUIX5ufSmVbQmUc5PSn8/n0qJTjgZ+lS5HQ0GbEbPJNGQR3//AFUhOR6e1G7A6daADjq1PXpxzUfLKfrTlXjge1BEkWl5GBT9oJqFWI96sg8HAoMiJh83tQAMU45C80h44I9qmexM5DwCRg5FAUjOc08cfLQT/DWadjPmYA5GaeCM5NRA5JA4xTwQM/l/nihmnKODdjSN8w/Sl4zjj6/0pp60rjHY7U7jPFIQMAAU8A96RKWpIGC8D0pdxK5PrUfQnFCnPy/zoG5osHDDinFdw4/OkTB4pevWl1Mhu3ev+FKo46ZqUYAIzSZzwBjP+fSmIYB6e9OB59jSgL1IxUZyOf8APNADjyPzqMnOVNP+tRuMjntQBGwBAGaTvgUZ45pWU5+lBfMO4xkfhRznLCngbuf0p+BQNyAZPKiggjrSAnPFL2zQZscRkZpGyTgU7II5prN2H0ouSrgGHQ/Snhed35UzHPX8akHPyigyFAyM/rTTnJx+FPDcY9qaWyKLgxfpQaU8Dp+NC8nAouAAMRxTwnHJFOA7U4kAEnigBu3tUnQcU0mkHJLUEtjjhhxn/P5UjDOF61IFBzTM8U0DfUacqQAOKUsBkUhIPSmggnHpTasCAZAx196YwJ4qQEY9PaonfHbr3pDE5LZP0qUKDnH4VDuyuR61IGB+UdetNoglViTyKl52k1WwRzUitgANSZHKx3saa4GMntSkgcilOMccihGqRFxn69KkjUbuDTtoPDU//aFJjFKKTk/jim4HOOnTNOU/Lg+9KRnpWU4jTsKihvwrVtkAbmsxcDgDvzV5JApAxXDiKeh6FCry2O0srxosBCQcetd5pPie6tPlWRvzNeQR3ZBzWnb3RLcHivmsflsZp3R9zkudunazPoe38XXjsD5jc+5r0DQ/FtxbMC0jfiTXzBZaiE7n8a6m11jjgmvzzNeGITuuU/bOHPEGrSt759o6R8Sbq2TiVv8Avo13dl8X9QhA2zPgdcsa+FLXXpAMq5x6Vu23iSYkMW4z0r8yzXw7pTbfKfvXD/jJiIJL2jP0R074z6jtPlzsB2+Y811Vn8btUi63D5z3avzss/Fbx8liB6Vrx+MXI3KxxXw+M8NKTv7h+rZf44V1/wAvD9Irf476oSVFywwMfeP5VJc/HPVjEAtw+M/3jx7V+dUXjGROjcHvVt/HLhfv+1eJLwwp30gfR0/HGpbWR95SfGvUM8XD5/3j/jWJqfxm1GRCvnHuBya+H5PGjqM7iR9ayLnxkXOAx/z2r0MN4Z00/gPLxnjXWs37Q+tr34s365Zpmwc9zXDat8VL5lx5rY+p/Kvmm88VtgnJPFcheeJZJWyCeRgZNfZZb4dUk7uB+fZ1404iUWvanu2qfEG7lLHzG79zXmGu+OLiSMqZGxz/ABGvML3XHwfmOea4zUNVkY+/1r9Jyng2nC1on4jxJ4nV6qd5nT6pr80x++3UnrXE32rScruPuM/41kz3xJIOawbm7Jzj9a/RctyWMbaH4Xn/ABVUrXvILq98yT5efWs6V+MflUDybyccVE0m4HNfZUcOoqx+ZYvEc1xJGBGarsRjH+f5U9jv4+tRgZBNejSieLNgUC596Ug5wAeakAGPm64oyMV0GTK5TAzTH5bj9KmPzZ/lTTt69+1VJFJkLHqBzTD6568VO6/xD8qh2ccVIEgLHgjtTmGORz2pOmSM5NI5420CHhRjHamOcA46Uu/jioyRz6VbSGQHJ6mjPalb2HtTTUMtIViOnpTOoyaTdjj3xTv84oNbCEnPtSEZXmjGPvc08H170CRFtxyaaRge5zUp56Dg1EQBQKUtBvIPNDL3HNLkHikxznPFBm2LxjOOelOxnhqYME+xpx/Og0uQkH7o96ZtznH0qRvbj3pg5yD2GcGgokXDAk//AK//AK9Oxx+lMJ3Ekcf1p4YsM4oKcepWYHfkfSkYHOR6VYZM/d/EVGwIXPrVRYrlfJBwB1pPalPPTim9TtrYGwzg8fjTiOOPypHPOBSj0HFAhvIOKGAbihjjOKTdjkfhQPcTleOtG85x1pH5OaUhc/Wo5i+g6o34H40mWB9RSPkD5s9KdzQqOcdqhxnGBmpZGBNREgt1xzVFxP/Q/m5BJP0p+fT8qrtweKchAPNegfwJyk4XJ45pxU7sLTUIY/XNSDb2pA9ExFGDzSOvf+VPNJkd6ZkRkYbA708Ln730poBP0zUwDE8d6AGhBz70o4pwUn+RpTjkGgychQuRkdKmXrkmolJBqUfrQSxw56jFPwW+Y/hTRhufSnluOe1Q4mTiNGckHnFNY4Y45pcnqelKVU8HNTy9hWG8gj3p3GMUpU5Oe1IRxz+n8qv1NB+3tR1PNAIH0pTjr2rOxLuAz1HrUw44x14qEcg1LnAFEtxc4P8AIuKAxb5aVjvG0imADd8uelSKaJwV61JmoxxwfrUhIApMmxIB8uDS7Tjr0/lUe8/c9P8AOKO1MQ5mJyD0/nTOSvpQeTx0pM57UMaQ7aD/AI0rJxinL0OaU8AgfhQIrlADuxwKMEtz0xUmFJwenelxk+1BXkIMEZIP4U5gAMAU3GeBz/n6U/oct34pMqXYbjPNN74p+flxTQCePTvTMxpIH1pcjPFBGTn6imgYWgCQDOfr2p+CTUasO1PHXjoaCGmHfP6U7ZngDH1pDyakJz04/wA/SlYyYAj/ABp+0AZNMXO7/CnkkfKvbrmmV1HcgY700nOd3b0ppbIPTmmZxyelBVrok3AHYPxp6tgHNV+tSEZGRTsZtE/QfWkK54FIG6DtTgTjHSgTQzaM8cc4pNvX3pTycN0/rQflHrT6DGFTnbULMG496tZJAz1qIqF+tKwFY8HHbPNS7R24o+opScHnpTkA/LDink7ucVHlTipFPG1qklrqO7nPanAc4qPHJzUh+UD3p2FzCsR2z6UdKRWBPFKxzzSRYmcinKQD+lJtI/lSnhsUNkpj2JAytShsc81BvyPxNJuJOPzrnlHuaxmX0c9avQSbcMayVcdasLJkbT6Vx16J30a1jfS7I5FakOoPjGRiuRWUqAPwqdLg7sV5FfBX6H0WDzOUep38GomtaHUyQFz35rz2O7A/KrK3hUHHrXi1ssT6H1uC4glFbnp0epse9WF1c5+UnB7V5smpk8g1J/aJJyTXk1slT6H02G4rkl8R6kutEgDPA9//AK1I2stzznn/AD2rzVdTzUraicZJ6VyPIlf4T06fGEtVzHoR1nIwW7Y6/wD1qqPqzEZLVwg1A/ePQ0kl+MbQa2p5NFPYmtxbN/aOqn1UjK5JPrWZcagzDjiuZe+bJzVOa7YggelepQypLofO4viJy+0a9xqHVs5JzWHcXO4k89DWe85OS3TpVRpyw/lXuUMEkj5TG5rKXUkmuGyf0rLmZi2P8/yp7sDzVViTk+1etRo2PmMTim3uMY9eOKYWz9KRic8CoznoK74wPMqVCTkCgnIwB9aaRg8Gl7HFdMVY5RzEN0pBx9KjyT179Kf/APrqh2A5zTDynPNN3nJFRlsjj14pgiU9famgdcGo/MJXFPDcH3osA4Dcfl7U4rgH1zSqM9OlBzn2PFICHnPtQ3X0pxHJWkYD3pjSKrHBwOBmlbABNK6n8qhY7vm7Umh8zE4PWpMt17dBUYOOlSKcfLQDYEHPPSlLYAFNYhjSMCMChhzBnBwenrURdQCjfhQ+O/SpLDT7/Vb2LTNKgmurmeQRQW9uhklkkY4CoijLMT0A5obKTcnZEW5QMkZ7Cntjp1q5qmj6noeoTaPrdvPaXltIYrm1uY2ilidequjAFWHcEVQP0ouXKLUmpLVCDaMDB60/IHbntSA5XPvg0EZxQJR6jHIzgjp/nFRMCT0/CrHXoOaY20k9vf0oKBjuYgY69KkBTBL56Y49agwAxU549P8A9VBOBimaJ9x7YA3LyemaazZFQbiM4zg/5xTyVJwB+dITjoI2TyBSbM0oJLY9KN4GaaIGEEfnQEDZ60Zw3rUrjK8cdq1TuU0QMvG2oTgcc1aJyOeKYQT90UJKw4xZCemTk+lPZQetKe4700vu60Glhu0gEHrzTXHqc0O56GonPOOlOxagyrIwJyOagPzMMZ7VZfAPvUXOaGjVM//R/mxLZOPy96XPIUU1Rxk/hTuMniu+R/BDJg21eOfWn80xO5qdQDxQZykPGRkY6Cg5PK85p/Tpn0pufSj1MrjeCKkByMZOKYFBOO3pT++QOhoaE31H5wMD1ppGDgDvSnH5/pQxORzTMbdhOc8Dt09KlXgAng1FuCmnbgDk9DSbCxOMA+lLkE460wtnNNz3Hahq4mS8Z9j2p4IxxnmoNxyfUcUoJGR+RqXECQtzhaDg9elR45J705T8tKT6AyTjt0pw54waaD2HelycYFTdAx4BJ4qUgVAOFJH0qYZx0xQzFoQnHA/GlBA6/pTQGPJpoIyeuOlSU5XJi3OB+FHIGTUWWI49eKcWJ+90oLaHFufenBsjHvTc4560p68UENokycHHOKVR39Kh37RgVLvA7UC5dLkwBJ56c0xm5Oe9LuwOOlRMRnJ6UEEnQ5pVcAf4VEmT1/CnDHPp6UylKxKenH+fajaMVErEcHJp7Ek0gk7ihQec/hQy4GfWjA7d+tG7g5HQUEiBcnApCMDmnbh94DqMUbsjBpMbQwE88ewpwBP50g4GOak4I+XimTJ2FJwM4oU4U5pvQ4zmlAJOOtBlIkzgfWlJxkDvUWCpAPvQCQPWg0Y5unpUY4U5GaMnGW6elNyelAybg89qXBGcdKZ14qQH06UGQ8MCcUu/PFQsRnj3pzEk/hQOUew75uB27U5h6/So9xH0pST3/Km0S0POAc/hSsM8U3I3frT88ccUhEZXjj6VGyAAg1Y52jFMP06UwGLx2/CpgD07VFkZ571ICM7RzSBsfuOc01uRg9adx0pjADJ/KglKw3cc+9PXGCfWogvODUuNwFPQdyXGRk9qbj+8eP1pueoFGQPpUWARjjIphLHpUoBf6imlS5x0+lHKNj1PBqyG4yKrYPT0p2/j26VhKBrCXQnOT6808Meo7VXVmU8807dhuOlYTpnVGqy2knOMVZMwOOazN3OR+VS5LDPSuaWHudccS0aKykE4p5mLDv1rMZip+tPDsRz+VYzwyOqONkkX/tO04Oal+08GshnJb+tAkPUc+oqXhYs0WPfc2ftXFK0/c5rFMhA46+tSCXI5NH1RFvHytqzQebqR+VVmlZjnkZqs0np+dM8zkk5PFbQw5lLGtk7sw6dO9UpG59j0qRnYjBP5d6rMcnHatoU7HJUxDY3npzSEjn8qjZiMk+pxUZkwM+tdUKd9zhnV1Fk4GV5quGIPFKzZ6VGWx0FdSjYybJd2MY596kyoPNVs54FLk9T1pgkTkgHFNZsggUzdjrSnpxQK4nbNMKlm4p555xTd2ORTGG3NMXrmpT6j0oC8YxQA7PB/KggY4NIeTipSAOwNDVgIicnih+R+FKvJI9RTT6dabiO40ru49OKrFC2cjFWTwDTGxnNSNK5XdQBmk5IIFSnB68UwIQKAe43A6Gn45PGc07bx0z2pjA9uPrSY7ETkc5H4VqeHtb1jwvrdp4l8PXEtnf2Fwl3Z3cBxJDNEdyOpx1UjIrMKAkjrQRjIpbqxdNuLUk7NHQ+LPFviHxz4ivfF3i68n1DU9Rna5vr65IMs0rdWYgAZOB0Armj6DvT/ALw4H1pHBC5pxSSsi5zlNucndvVsjY9QD0FN7bh64ph6Y9TQMgkdqvl0EPL57U4g5JA4PXNRk9u1G9jkfWot1AZ0fj8aeRnP6dqQpub5fxFITkAEcZ/nTNG0xpBznHrxSPyeOMU8h+UHrxUeCO1A+a4mecP6/e9B/UUxwUcnIIzww6UNjofWhXePdHn5T1U9Dj1FA46oVeam7bRzUQwSSvT0o344X86tOwpXHggtQ3OT26A1Fuz0704tn5RVpgkIxJXJqJ2IyaGbJ74qNj3HrVFhuycUxjng0fTjHeo8kHHXv/nig1TGnr09qZxkfWnO2e/I9KiPLD0zQVY//9L+bDIx8tOxgUYyeKcVweP1r0D+Bx2SDt7VOuT0quCM+1SZ/vfSgze9mWQWzgmnAjvUS9yelLu5IP4UmjMk6klSaeCAOB7VGM4wakDelDFYTAwRSAk8fzpwPG7jnNB9e9JPqJIQg+lIBk7RTzk03kNmk2JxJMbSPTFHJOaack5PSnd8etDbMZaBk5NOOWGT2/z6VHhtpzT+Pelfqhc3UeB0Jp5AxgdPeowSQQOfWnhuOe9ToMkwcgd6ADzjqaTfjCn8KkLKw+WkxNCHpt/A1N0GKi3AjvzUhyRk9MUiZIUjIphXHA9KUt2pMsT8tImLQhBPAOKUgkYppOeT1oEi5K/lTByJBkZH4ZqRvu571GORk1KAQDjrQJjCDQaAMnBpydDgZoBsTJKkU3PY04g45/Cm9aAVh2ccDpTxyM9DTEXJzTuxU0Awye1OU5H9KaQWO00HIbpRYGiVT2H50PyDkf5/KmDJPI4p7MOR+VAhvTigHI4pOo560uAFoHfQWpMccd6cOVGf/wBdO2gcngUGcpWI9uadyDmhuMkUwEk5PT2oJ5Wx9R4IJ2nipCc/KewqEnHTvTuCY/duXFMA4IPXtTwq5789qeVBFIsaBkfSl+7mlGMnFN68E0AxAcgginHjjGewpwHUAfrS4bOfT1oJUgXBGGBpWwRkdKCOOKCR0p7ktidOT3qQnJwaYgzn9KXHPFAmxxODtNKe9RlS/I4pyjA+Xn1oYhSo4b0pQCCcGnEd/ao1zjjrSIkOHycU1y2c9qeASOaXA2/yoGpCLnpTieM9qaRz83ag/dyKB2GsxDEiozzxTyQT9RTSB3oGSoWBxx061OBgZPNVFOPzqYPt59aBMGJY56U3+Lj/APXQxJPTmggdcVDV9BrQk8wDj14zSjK9O9QMc+mPWjJDYFZ8jsbJ9yfBJK/yqZdwXmoVYjINShulRykudiU5xQ3TioWbjP8AOmFieBSdM19sTZJOTyKjL4H1qNXxx6UjHPGMUOkEapLnI+WkZtvWo9+M1GzlhwMmkoFOqycyEn2p+8nJH0qqGPboeKcWI57YxxWipCVUkL8e/wDn2ppU8+uPwqPJIPvSjO3HXIx/nimqaE5shfk+lQuc/WpJCSuO46/5xUPBzmtoqyJ8xMDG4cn+lBGeRxUinH3qaSDTGRKp609VLfWlTCnJqXr04/SgTZCKcvJx/Kpcc00bVGR3pgmG07cCmlecCnbuaMrnI/GkJXAEDIAP40EN36Z/z2pNwxnnBoLEnaKCYsNhzT+AcfhUYIBIqQHOT2qpM0E2LUZGCaezZNRn1pARM2P5VGRleKGJI4700c5HpTaGIE5waemM4684pSfX6U3d82PQ1I0tSbHcVE3PXNKGLcfrTn24z+FBpdEa9f0phGetP5HPbvQxGMc47UAl1IhhSVP6UxssMU4sDmm7ueKpBcgPAo2lhg/SpiQOoqPHBY/SqvpYq4wjHem7jk5xTsgdeajzx+NRYaJN2fXr2pZMuccA/wA6hJyeac53c98UWNEL32nPHWkbJyBknPAxTi+5fm7fn/KkJP3l59x2pFcpEEGcjr9OKb0bjB46HtU3yuOOv+faoWTIyP1oFYYd4GR69aezpIcngn06Z+lV33D6Z6VEzdh/+uguxPtITJpT9001ZRsKnGT0zzTD8x+X8jVITh1HEnBDciowpK8fhTyTz9KOB07dq1uVFEXO7mo2ODn8qlzjJHOelVyWJxj2xTNrDCc8Y600D5hikIwp69aVVUkMD35pDR//0/5s1bjJpWY9MUzrxTuM5APpXoH8DajhgN65qUYJyahxzg9+lPU4BFBEotlhQTkHNOxzjFRhuM9amzkcmkQwCDBzR9aTPPHPcUo54/yaGhEwAPUflSnrUSMckflT+enemK4pxTSAW9ac5B4H50H/AGTQ0AzryT1qYDJquOfzqwNvQ0mc8ncNuW9KUKTntSE44anhucH86zcXshKI0nac084700kD5T2NPH1+pqGNuwEZOTmkPJ78d6fjByaVgDz26U2wuSKMcYp5/wA/4U1TxinlgeKmxAwZ5BpWBJ4/KkPzdaH4GVpkyViNuDn3oAyd3vTip60oOeFoG9NCRVGee/SrHNRKcjH5VPgADdzQSRlMnP60pHHHanduenrSnjgUCIjkZPX2pB/eHXpirG0Dr/8ArpCPl96CebWxBjd0/KnZyfekZsHNMPJI9aC0LzjHPXipO3Ipg3dzx3qUHHXpQDQ08VGBkn+VSbgxNNAAY0CHEc0qgoSSOtJu5/DFOB4x/n+VBCbHrhj6dsVLnHHWmBcUE7eooB67AWAyKhye9OJU9RSY/SgocFJOelO2HPAxmmqwJyOlTb8nn8KDNp7ke08+3enjng048kn86YMDn8qA5mKQM8U3oelSbhg8UvG3cw6UA29mNI7g0uTjB+lA+bkH6VIckYoEiMggY/Gmkd6eBjg89qTGCfyqr6WKewqHI3c9f5/hTivXP51Ezqox/KnbsjAqSeUcAT19acTt4xQTzTvXigkY2Q2eeaULhif0pwOTj+dHJGadgsA45PNGcc0hOKM5zkUgYrHJ479ajYjsOO2aUthjnGP8+1NADAj9aAQpIPykU0qQcU/gGlbBoAjYHBz2zTAeae+WP17004xkUxkp6n8qbjBwTSM/AFGRnp/n0pCF6nH5U4cGkA/u/nTlGOvrUSQ7kgAJweakzgEYqHPOaUnPJ+lK1xEjEHj9aGAHIppbB4FP5pqImyILk896cyA/NSncOvPNHmCnJExuV8dR2NGO4HNLuDZpM4OPWlGOhqkK3tUbfL6/SlZ88H9KYDklTzxVBsPB2jNIT/ED70xzheaZndxSvqDkK7dulJtxz17U0DB9ae4J4HaqBSZEc5wfzpQoI/pS4Y0+Og1uJszx6U7HPH41MVGcfXNMbB6dPagV+whORUbjPTtT8elMYjGR3pi1uN9OKcoGT6Uxjlsjj3puSB6mkUSNwu3rzS4Gcj8qiqTAAweooCwIpJyaeOSRjFCn5TQePzoKIyuDgUhHG4/Sgk5xn/69ISSdpoNFEjZeeOlRkYbHarWeOB+VRsoxQTykDHPamEE8j86kbBOKQ/dwOKbQ3oAxninHkEfzpgGOnXvThzyaRTTA5Hf2/wDrUw7SKe3AyaYcAZoBdiAigLubmnY3H8etPYAY21SGhu3HB/OoWAJx27VYY/LyKgb5juxxVRiwSIduDk1G3Jz2qwVPJxx0xTTgjjpV2KIeW5FO24OO9PI2qcfhTGOCMHtRoVFjCxGQPp/9amFmU8E/hTm59TSooIKv+B9KykktjW48eU+AMqQDuOcgnOc+3pgfWo54nJ2gfTHce1NZMHgU6K4dCOAcHdhhkZHPT+tSUtdyHZu49KjMQZeB165rTYC4cugwWJYr+fT/AAquyHBH5jpQJSZQeMHkZ/Ec07y/71TsmeBSEfw/nV2sjSUhuw5PekkXGR/n6U/POfwpjSAcY/GmpaCSZCBgYPr3qBgAevX0qV3xk8n6VBuUjcKu6NEhMbxlu1IeuBilbOA1NODyPrRcD//U/mvwxOTTw3cUxcsMU8YzkflXoH8DjsZ69T0p2cUDGeKeDzgUCYLyOKkOMZXn1qNf607igzlYlOCMDPSkK8cdc00devensccfhSJHZ6ZqQHLZH51CO4HP+elSKQMg0yWh/B65prnIwPSjfxz9KZ0GOxoJehKjjjHSpgA2QvNVkxyo/DNWU45PFBnJDioPJpoIJOaVj29KQ42jHFZ1CLiBcZB7U8Ejg00Z3YIp/wAufX2pJA11DdipRz8tR5H58f8A1qf7j6VNzNqxLuUcU0tlsA8YqPPUU4nBBpMbT6kvbj6ZpS2Bz9KiJ4x0JNIxz9KBxl0HnODTAMtjNIHxkDn+dKPT8KdynEsoQBt7VPwarKeAMfjU24HP5UGVrDsGlxztam4x1pc0BZkx2k89qDk896hEm0n3p4fHHagi2pBIBnB60wE5FPJDEmmZOfWi5adiTg/KKeQShUdqhB9+tSbsdenrSBu40KQPxpxGTwKdk7uPSj6UCFCntjjvUgUk5OM9qRcHnHtSluflFOwMeBz81Rsw5C5NKWyOOaQnI4xmmmhWGFQODSMQQKlwv3zz2oIyOlSDZGvPHap1bccHpUQQDmnAnPy9PaiwMdjDYamEKvr14NOLcYNRkZOTQTGNmTRtgZNPYcD3qJRxg/nU5GRtFApoXbtNGPam7s8D6UbjnaaCBSpXgUxgefTNTZ9fpUTcH26U0WmV8df0qdP1pjKenpSgbcUMlyJCcH9KTPNMZwuaZnPNIVi0Mn1FScj8fSo0ORgU8nkmqa6A10A/e2moGPUdfpT2Y/iagz82KkQ8DcOacqEtj1puQDuyce1P3r1B69KAHsuKYME8dO9Lnd1NNUnBH60GjjoKSAcVG/PP4UpJzmm4yfqaDMRgB0zQDz0pzLtOO1IMAmgaJPmB5o39j9KaG3Ls/HNDkFv0NAWHFjjIpvY+/Sm5zT/lYDnFJIkduye59alXrntUH3c7akBz1/KmBNkAEtUBHJNOJzzSDj8aBRGFR3//AF0w424qVmwcVCx7gfhQXzEWW3Yp+Np9+gp3DNn0pDjJ5pNXG2RscnaelABHNIxwOKaWYjimSSg+vrScHqKhJA4BzmpVbPy9qCrdRVUjPpmpApPTuKUMp4HamtIpP6UGi8yVRgHdQSBwBTA+flpDjtQW0I2O1R8EEDvTt2SQfWozjJ20EoQnIpD0pM4JNBHPXrQMFGBinbcnikAJFBYqf502gJhgcfjQTlee9Qs6k5/Cm788flSAUkNx/n+VAJyc0uO9HA60Gmo3cPp2pgYHnnNDEFsVGcqfY1aWhLFKgmmEbvm7UrEDik4Py0my1rsIM7iDT1OB7Uxcbsjp0qTIA4obuCdxhOWwajIyMU/cD8v61GScntSQuUFOeD2p6+/rxTCO9PySOnFU0i0Rt15HFN3EnatSEZFMxjoO/Wrk7Iadw+7976VA5wenBqw2Orc5qo5Lcds0RdxpDXfnJ+lM3BqacgE03A7U5IrlJ0IHFPKYGR64qNTk8c1P2NYFojYhjj04z61BtwSD94cVbZM8DrVeRcjd6D8cUGyQEkDK9f1pTIj580EnHBHUH39apMzA+nahMY55p2Gol7DBdy84GCR0xz19KgkUnLDH0708PtUrnioSAwJyQc556UCImBAx25OKQgEYOTTsZOW//XRsPVe9UkCk2VyvOR60wj1/HFWMdR6f5xTWXINKRqmV2U5wvIoZckY9aVmI5HWod4LenP500I//1f5rVBGVqQcL9aTOeVpw5Ga9A/gi5IoGdxpykcmmAtzSUCJBg5CipUGeP8mqwbvUwPcUEOBIo+bNPIB9/eo/MJ5/CnMQBzmgzasNAIOBTz149KYpG4+lPGN23tQIVR/eGakOenpxUO7r9alOSMDvQRJgWHWnBucim47CnKFI+lIhskz604EkGo2wvFPByKGZtCnjnmpByMioyRjvTxjoKUloCFzz7U7tgVG2zoaeCCM1kNIXJzj9acOMce1KSSPem5/nSIa1JMBT61G/rzino64I/CkfJXHaixN7bFfkN161YXnOfTrUDAg8+mOKkRjQU5k0ZGMfpUvPeokAPSplwDkUErUk9z+lJkfdz/n0qNm69fwpoIPOaCr9iTIPXmk+Y9DTQRu2nvUgAB4p2JkxNpAyaQDGT6VJuG7FJnOeKTJIiBUm4HjFNYnt0owT8tOyAlII/Clxkbqap49+lPzxSLXcA3pRk9un0603aBxT9xC4Hr1/yKrSxApyBgd+aUYyMc1HnBz6/wCfSpenI6VIAVzShTwPwoByPfmnYyeOaLiYpUheTURGeB2qUcfQ96U4AJXFBHMVj8xqUAHANNzzkfjTs5oHJjug578U4HBJJPSkHIwe1IAP/wBdMhti5496AcklqaflBA+lJ/s8570CTJd2D65FO+8KiUHvUyjGfrQJsZjJxTHYgEdeamAOc1E4z9PahDj5lXPfPepxz0HFIyY6d6cGIJ96HYpzJAwGcCjfng0wtmkznGaAY888HPFNIx1pxPXFR5O7PakSx5HHQ4pMg/LS9RikKHaSPXvQCYAYbH51N2yMVEFOakx2PSgHJjGOaaQQKlXAGTTcDPQ0yeYAQwzTCozTwwBwPpTPmyce4+tI0Q8D88009fWjdgZ704njIoG0xgHzc1MFBGajAbrS7hn60MUojmwPlpjckNzSuQTTDnigzQ4M3U1KT3qEknp3pxYGhCYFx6YphOeKXcDjNA55oGmG8bentTHINISwx9cUMQcg0FWIuM/Tik45x+FNYdu9Lkmk0Iay5OP1pwO0YPOafhehp21RyfembJ3E/gwopQu4H9KTkZK+tOAP5ZptlDuF+UVGzEE7acSByaYRnketIBM9cU0HOc/lUjp+VRkFT7d6AFIz16U44603cMEc803ep+Wi47E444GKhkRs80zey/yp5lVhQFiH/OKeFzx096ZnqBT1JPU8UFqPcmC4+UHIpHC9qbnjgd6TdkE0FkRG3n8Ka+dv/wBbpUmQeWqJh8xXtQJxI9oJ5pwQZz/Olx0J6VJnk0CUbDQMDApgbg080wAFc4plJDSRtPFMB5I61IxONv4VGfyoGHbigthTjpSZPRutI3T1z0rVeYrjs8ZBPFIW6Y7mkwcfL070uAoFNxuAwnkjrUJTIIqYgcg9fWomAGWoSGV2DZ6de5ppVv8A63rU2Sw59M0mSAcdaTXUpTYqdSfavUvhT8JfFPxh8QSeG/B6/aL2OJJ1sYF828uE3hX+zQloxK0YO913htgJUMeK8tQ45PcYr2D4NfEjwn8NPEFxrfifw/b+ISbXZYw3lzNDb29yjCRJZY4GQzruVRsLADk1x4jn5Hyb/wBeh6WW06Uq8FXdo9d/0T/I9W+KX7LfijwF4ePjZlmstIg8OaNqNzPraS2hk1LUrZZprG13oDLNGWyYyoMagh23DFfIsrZHPrX6E/tXfth23xsgg0rxWsXjO6l8IaXBZeIr5vs+paPfMqzXqB7fbHLE84JNvIp8scBua/O7743du/tWGWOrKnzV1Z/1/WqXp1Pc4mw2Dp11HBO6tr6/l9zY0nfx+VS9OBTMDjH04pWbHau+TufPCAkk5z6U3dnoDSbm5zSA4600gaH7uMDoTSOQW+XjjkE/1qLeOf5dKhkKtzQ2CSFMmGHuaf5mfeoFb5SAeKVW3cEY+lSy7Ax4wR+NVsfNnHfFWiQQQMf1qAITwPypDjHqf//W/msA28En6VJuG7AFJjbz1qZUH3q9A/ghiAc4pWB79T2pUwTk9aeTzx096QiE8nin7iBimMecjin5H3evHWmBKm0jGep5pzn+Hn8KiTA+6KmPJ+WkYtiAZOKdjnHf8qTdjnFKxBGR1pkibcnk81KFJA5qP7p3H8jUg4oIkPC807IHC0gNLlQfrQQ0NJBG2pAc9elR7Sf5Zp4wBwKCGOPA604HqG7ioyOMVIBzzSb7ivbUdszjv/On7cf/AFqeMAY9aG+XpzSsnoTzsafQZ9KY31pWJY9aYRluahhJjlJ5A6ZqTIHFRqeCtKQ2foKgnlHbV3Zp2OcCkHPJ/SlGenSgOV7j8KDTt5LEU0dfxxTzj8aBh3/rSNjBpB69vSngEnb0oKUQKnGalHB+Xmo8MvFOzzwPanchocAGBA9aTPY9PWgsNuRwT3pnX8OtIaQZz0p23CnFIuRnvUo2kYBz7UE2Gfez9KfjI9qaqg5Jpx4FMpTAeg7UvtTCR270pzu4HFBA7OcD8KUn07U3/P1pCf19KAHk9/0qZGIwTUCr1JNTLg9KQmOJwSB0/wA8Ug5xg9aOpINA4HAoE0Ls2ggdhUXGMNT/ADcfNx/jSMASGP1oKJBgLn2obGMcUg6HGOlIDkYoMZCU4Zzzj8KQjB9eKcAQAenNVbS4rDwvXaeOlSDK0wg4wDinjpg0mJg3QrTMcAYp/FIOOT3NIEJs4zUbrk8VMzqc/wAqiOT2x70AR4I+9RjJ68VIBlefzphGKB3EbknFJ04NGO36U9gBzjPahg0NBycip8ZG2ogM/LzTwVJ6e1AmKxxwM/jScZy1NLZP86AwY8CgEPJLcHoaRhxtoJy2B+FIvI9DTFy9SJl28H1pykMMHNDHqffGKYSQ2F6UrDFOc8dKevI4pORzjg09CDxjGaDRyHshI56U0cZFPH3f6Um3/wDXQS5DNoOc07H8LY9qNwPGP/r0vBOKCRpXqPXpSFeeelOzzk1Gz9SKCbMQjJwlLgjjFMVu9J5hPB9aBW10F2kkUuM++KeRxwaRmA6fnTuaXIGAHzDmo+TxU3sfWmhQpJpAGO3b2o25OO1JnPA/ClDbh70DV0Px/DntTQOMZPNKTkdMUoPGKB87ArnnikPAyKcSvbpTCM5PagakAOfl/OnsAQf5+tQH2p5dT2oLtqROeP51G3AIqQsGXj9KhYZGKVi4jcknnnim5PQcelPxkZFDCmjUQBifmqbbxn8DUW0gc0u49B0pk3sxwcg47A4pGOOlNPSk42gikWOOB/Wnbcg5x6ikAJ7Uh469uKBNkZyOgpN+0UrHPSoipPJ6UzOUrkikDg07np27GoCSGyOafnjH5CkCYoOM4pRkZ/Smb9wwO1OB7DqaaQ1e4uQGyajdSw4p7HtTTgithu7I8kHaaGGcEdRQcZxSFgMYqbFIXGOv61G5A79qC3f8eagbkk01uVYduPamPQe/vTW6bfwp2HYUnaPkJqrIePerDDA5+lV3AwT71Dj1RopdCvtXkgY7/jT4yyHPIzSbTjj604EDnmqaOhSLI2Ekvx7gd/cf4Ujo33hyPUc//qqNiMZHWnBmA3KTz6UuRIOYY3X6dKiPXA71NuBOSMfSkdOcgcVLXQaK3QHHem7ckGrAU5wfypNhHFDTKViuVAOMH1qM5De1WH2jpUDHAyKfKaJoY42nj60omzg8nnvTGJzn1qMDnJ9fzpqJR//X/myAJOOuakB3DJ6d6j37yD0B605Wx1r0GfwOLjbnHUU0sx609tvAOaYfl/nQAw7icdulO/Gm55I9qXAHC89qAJRxwvU+tS5IGP8AJqJAQDk8dDUy4Pf3oM5DWLUKQR09sU4jufXFKqjPv1oJSAZZvm5p5YfdzmoySCcUZHbvQQydeOQaeoXHNQg5Ge9SDgbRTMWiZOTj61INp+Xuaiz2qVQDwaQmIV5xg8d6eUGOKkwcbhSkMMe/5UmjOSA5xxUbEj86c5GKjL44qZMhIazAgj8qTdlePTFIckfL+P0pqg5zTWpauSoOfepATmkGSKcAenpWT3LQYxxz+FKWBAo6Uu1jyaGMep6ketHO7J6e1MXdjpUhOB1oZFkO25WpcY4+tQHgZH608MdvzfSkDY4E8j9KbnnmmF2H3fzoyAdp6UxN9xze3QUcjkdDUROT+NTAAcdvehEtj0Iz09qfj+6aRTx9OaeQDz3pCuJzj/Cgkng1JyRgfnTDu6n6VSQgVMnjrj86cVIFPUrj86CAw7+1DsAwgD5e9NAy2O4qb/CmbSrfLSaYDc7c+val4AA79PwpxYYPrzUfyn734UCHK3pinbhjPpUX+c1MpHQChi5RqhWHzDmpSMDH5UKFB/lTmwfu54NIaGcYpy5xk9KAMnHueTT2VvX6U0KWxHnB3U5nB65pp4Py/nSduaDOKJhg8/lT89SKrhjjHvUp49SelIJIdkf/AKqG46dOlRE8+nUZ96cQQOKYhpB3cdaRmIGG/Skfb+PekAB560XK5ew534+tM3cdfrUbEE7TSYOcN35pCsTdetG4Z2np7UnGKYOTVWETAnHHehjgYHPvTfcUoyR8vfqKVgFxkj1ozzkCoyexoLDOBSsPzJDgHP5UgbB/SmbiOvrTAQX569KYkyQ8kkUlAGRg/wA6UgfhSAkByv4UAE8/lSLnt09ak3AE/TmgGgBPr70rMAeR19KYORS7mORxmgQxvUdqQMemeKGB4B9KCrL81BXQdvB4FNPHIpi5PJ70EdqBDdwJpoKgcevFIcYxTgM59DTSLaRKDyQPSnYTBPtTMnt61KXwfagfQrvyvpUTEkYzn6VYLbh7VWfH3l9aRCQm8GpAQMkDnsahHtU3bFM1YhJz+lHT1H1oyFyRz3phYkgik0Z8rJA498U44Awf0qvvRfqetPJBGTRYFEcTgcU1s/eHagMc9OKdxmg1I0HcfnUZyeTUjhj+BplBaWwgz361KSNvI/Koz2x+Jp3BPy9KCk2GOpP4GojkgrUu7ACn161GwB9etVoDG5UnHPSgY6dBQcn5elIfekCbJVLAcU1tzH9KRTklaCyg4GfagbVxuD096cUzShucd6M4FAnAgGBwPyqPBz6Y9amJZjzTWIb1/CgTTI144HWplHc9RUbYP4U9HGM07jjcVzhun/16Y3QkVIzjoPxqA4fitE9Cxob6+9QsxcnHSnNiowcE4zRdAIeP/rU4AEkUpYAYFIxA+gqh3GsMZHpTCB9aCcjg80zJFBcUTHBAzgcdqgcAfWl3dx2poKnoeaTLsMI4z1+lMIIAHQ1MB2P4Uw+3NKxaZGRjil3EAZz1xT+Q3HQ0pUkcde2aJDlIbtXJPrTiO9L9M0HAXJpcoMarHBJ6e9RSMpPf8KCueh4P86azDFUaIjK5JHX6UwoR15GaU57daj3gj9KSsO4jqT0qDg/nxVgsPrURxncPXpVDbP/Q/mwBPU8e1O64FOxjg9accBeRXon8DpjOfWkx/wDrqTAUZbmmkAnI9aBXIyTnAxUu3ng/Wo9oDEipFKk+o6UgTY8KRyORU64I3e2MVXBxjsPWpQQCaBSJAQwJFIeDgdaRTxilx8vy9aDKwzBY9KUcjDcH19ak6cmlYZHPShslikAgYopwyaT2oMnuPTrkmrCqKiA5471NghSM0zOSJucbTTiQRjNRnGMZpucHioYLUG6ZqEkN0FWN2cg9KrsMfn2oKsGOynrSKGqReDgU/H0ppCsKuBgU7Pt3qLgHBpysCcdcc1nJEyY8bT1PfpTz0wKXYppGHocGloUN4VutKTz1496XA6/nSdqlsTuKTlcnioizdB3qZgduTVchi3B6frTQpiqTkk9BUjYBzTVznHY07YDz+YosO2gijJ/Gp1XA2selRKNrY/HNSjnpx6Zpuxm0SDocdv1p3Ukj0pm7Ax+tNEvVjzSEWFxn0qQ4OV7VVDnr+VSDJOc80ASqMMVPpTh8vHrURJz16elO6t81ArEytgEd6Q8jP4UwN29f5U/oPWqb6MTGYH+e9Iw7in1GSScD86SRMkxh2+tPXHQf/rqM8fWl6HOfxqpKxZYXGDg/Sjk+1Vwx9akTJ5Y5qXECUAHvTlzk7s00shYqOOKUMB15PrUksCMj8aj5B5/D3qQsOR1yO9Qlgeppoz5WSpjPNB4PBzTN2DjvTmwe340NCAYLYfin7uaixn396kOc4z+VDFcUqCeKhxz1NT9ee9MYjGelBdyD7x4HNKoJbJ49BT+R0ppbjpz60MgX+PB4pyA7sHp6ioyCep+lSq2Bx/8ArpOVh3Hsc8CojkHj9KUtzg96Tdn296BDDnO73NRkHdUucNjNLgdTQaSGhT/9anhe+KPLHY9s08YHH50CbEUZ/wA/55p429+aRju+72pCQPmHemxWQoBDY/EUhGDn9ajZiBkUqyZOO386RUokqkZxmmk5bj8aYSM8nrSAgHIoIRK2ScCkJ5xn86YGKng0pcHqPwoKTF4xmk5xxzRk49aXnGc9aCuRCEAHB5NIOBgUpOQKT6VSZNrbik89KM5pjZCn2zTicUNGhCxIOAaaeff6U5h2x+NIOOo4qSLigDH+eaBz8vPXNS43Dj60xweo/HFArjT149aiK8kZ5qToCKPfvTSLin1K7DIy30p4PTFSHkYNIOuO1VYbEHBOKco4o6c/nQTjrSsMaxBH07VFketTH5RgDrULJgk57Ui1cXHzHHHv60YIOKYM4BJzipD7UWBt2DgihR6U0jHSnKcHJqrAAJBwBTDnfzU3Xn3ppIPepKTKzN1AH5UvripGDY4/Oo/LxnB96pvQOdCsMt17dqO2M0qrgZPSk+8OO39am4ORC2QeOeaOvOafgnpTcYXBpDuM9Se9IfmyOgFIxJGF/Wk6cZrRxtsHMScZyD1pSM9OP60zqePwpdx4BP1qpbFDZF9KrjBBHT0qxuJ4P50meCCPxpJWQXIBgnNNYHnA7VY2hfrTWBzk1Y7lQKM49qQ9MH0zmpnXH3ePpUT5B55oLUiHn8KcR3H50nOKUPxxQaIUFgCB19adgbM80oI596cCKAGbCcn8qVl54/wobI78Ur/d96GgEYHoB78VGc4wKmJ43cYqFm4JyPpQNMjJwMHrmoDz14x0qRzmm8nKt170rGyv1IGJyahPz8DjHep225xVWXj7v1zRuUSFxjGKhJO7JHHSkZsrgmms4Y7R0/nTKR//0f5t2YZz+NNLdff1qDzVY+lIXwcA16B/A6iycOSOKCeTg8VCWBO3PHenM2V60AKTu60gJDYphbH3TShwTQFiZnxxSqSBz+dQB8fzpxJyPzOKBFoSZYY4qbdxgdqoh9x5/Opg56igh3LGSefzo3AnaP51FvXG2mlvmwv86CLFkN6UpJqMMMcgelSAY46UEyiTJyPm4qXICYP51Bu/H1xThnFFzKUSXIwR+NByF+tNBwc1IcMNwoIQgYDIzTW69aeRkcdM0w4qWiZPQAQCPSpPl9evFR+uPzpe233zQl1IUhxHG3pilXAGFowe9LjPHWs7PYtk+VUYNByRmoh7+tSFieBSaITsxhK568GnbivHbvTOKUnCk55NIbmGOc9vemZ9DwaQsSMdM01cYx60Cv0RKpB56AVKox0qL7o4/GlLc5pmrJR0Io3jvUZk5xTcqRgUIzkSb25Apcdu3WoSMHB9akzTZSih+CWx0qYZ60xm4GKUOOg71IpRZMr9R+dDEcsfX9KaGwDzTD1564qjOxMoB/GpM7Tiq67VGfzqQN2FJIdiXnJ75poO4HNKXA47etN+6StOIiNhgc96i344HQVKzDuc1GfmPpTewJMFz19KmQ5HzdulVgef6VMHBpDZMCpbg84pckr6nPFRU8Ejr0ptdhMkxg5P5f5NQkZztp+7nH+f50jMM5H507WJ6iLtqbkjAquTg5PapVbI+XripfdikyTblcfrQ3BpynjFBzn+lIzbI8EfzpWB6mmMxLD0pM5YigLikY5o46U4lSeOhpWx09O9DAiyd340vJOQeKcB8ueo70mB9KQXIgWJzSluM55709l44pmSfu0WC3VCFt1S5ycfnVfvinBsHI5oHqyct+FG4A4/KoixPB/OkJwetAmidnAPzelJu444FRgcUZC96bYJih8jH6UgBVc96Acnd+HrTmOG6mkW5jHycEk/Wm5/GpecetP4HIFA1LQYEOMmhuOamOACTURYcjqaBpjQ4HFP8wAbTUWcH1prE9TQUyUuCcfypQ2Vx6VXjJ5BqTn86DKZIVy2R1qTBA/nSANmpQNvNA077kTLgEj8KjwCOasMp6jnHamMMDHqc0D5RinFK+B0ppYAfL61GX60DcRjkkkDjvSZHJ70FvSmbuMCqbLRLz3oJAOKjDk9PrTs469f5UhWBlHc8CmEYOKm68GmHA+9QMYxAJ9KCUPWkbIOBTCeaaNY3DcO3rSlvfrUJb+EdaAecihoiT7E9Icfd9qTdwD+dOyTSuIM96AST9KQnjApjfWhF20JTLzg01mA4z9ahzxjv2phfqfemyGiUvlcfrR93p061GcjpQXwPWkIdhQAfypKaHBP8qRn+Y00mNjeD7daawBzjtT8gnrTN4HT861TNUg6NtHSmMrDj1NPZxjFO3859qTYxipjj1708JlutOBAbnvT9wIx0x3polrsI0fr1pjABgc81MX4B71A5Hb1plELqBk+lVsjHPfrVtsdBUJC447nk0GkYlXHOB060nfpUrAZyOlRGlY1HAgYxTj8x+U++aiHGc04d+1MQrHPA7UHOef8KSk3Ekj0pF8ob+y96hLAscUGoeF5J5pki5OCTx70pYY571CX529qCeCR2oNUI33cdjVdjt/lUuSWz6fpUbFcmkjRIrsecH61FnkGpmJHXvUZA3ACmaruf//S/mgZsHdnj0qQMDyc1ERnnvUqkGvQP4OZP9fzqM5B3CkJIySaZkDj1oM5LsShsfL+OaXIzimgHp2p6kUEpgAcZNSsemKTG3Oec0E56dBQDDBHGffFSAHqenamHqCKl6jNAhcjr6U8Zc5HFIAM/NUgO00rEt9RwX1NOBLDFLuXGfWmg9Mf/rolsZNk467fxNO3bTTeSfXvTzjBYUGUmKWB/GplYYwKqgE5qwh2cNUsi2hIR2WmEEdDTtxOT+VMOF5FUkKw0GnZAPtTG4JOaM9xSemxPKWMjrTzleh/GoVZFFOLDGG70vMTv2Hn2pQTTMjGPanoQBz+FZtEXEPHeglqcoUj5vWlPAIHr0pEkBUknPbpTguW44xTwpzntTtp3ZoNYoay5P8AOkflflp4GM5prKFGRQU1oRkE98YpRgtjp3p2fShtxJye1MXmNOCcelKMKaAuc0gGTxQMsbgoOaTPApgwVOe1LnAx+NGwXJlG48frUhXPXioR05qyTnmhmSdiEg9vWnAYB96cT27YpoUYPPvSJF+U5FBfAwf/ANdJnC+1Rux60wQ5iCvv60DvzioskjIp5yOlDdykgx1xUgAHWmZHB6UZK8d6Q7X1JCSCafuJQA8+9QKwOVNSZUrtH+f1piasPye1OI4wPrTAcEgduaXI5Jov1JGYOefrTuBUrYI561GQcZo3AsCQ4x7daQsTyTUYzjj8aRicY7UWIcdR28MvXFRM4ApGYAZNVyxYmgagi4vAz1FSe1Vw2Btp28nBptA0T5IG0flSH3qLfgE00khakmS6kpYL71Ew5+U03d1OaYW53DpTY4ji2DjrTAeQPc0nemncTkdKRSSJ2fBwtOBGPWoO+akVjn8c0CcNNCbGF5+tNyCfSn+YMEH9KYc5HehmViQD5sU8gUm3PSlIx+HpRY0SQEmn7gBj8aiIODSkjGR1p2sVYkc89frUeMnNNVycg1MoOc/5/nSJehEQBx0qIqQcZNWn7VAWAYjtQEWMZcdDTwdo45pmcZ96du44pjcbkofvTydpPOc1WD4OPeneZzikCViXec5z0pzMpH8qr5yNvvTgAORzQRPcHAx+NU2PzYNWWyPmaqx6n+tBrF3EGGJFOwetNA204cnmmMXO3jnilyc5xwaYc55p5P8ACKdi+Ulz1phzt560gb060x3yf5UiBHJzg1CSBkd6c5P8R9c1BngstNI2YmcEk0/BzyeKYDxgdacm5x1oMrEytgYH50rNjAJpOnHrTGYEY9OlJM0sPLE98c0OeOtQ7/moZgeDTuTzAzf400MSeaCORjp1NLgZyTjmhu6Btjue/akbAWnBsihtp61NiZMrk8+noKaTu5JpWzu5PSoywU7j3ra1kWkK2OT+NN3EUFwxI7fnSEqQeaV0WpdhSy5JPNPDAnioMY6VKhHSmhtk/fn6/nS7gCBTS3fvSbgcg9etCuIeWIqJmJ/xpuc5Umm5x93r2qhjmxtwDiomye9OOc8+lRdj3pM3uN5B20rAZwPSkA546fWnAL24xQBEQelGDjHNTEqOBSZOPei4EJyRgVGzAHAp8jjJxVdwWyB+NFi12E3YOD+dRseTmlBOdv6mlwSxzTNLX3Iz6f5FJ260ZOT3oJwPcntQCRFjJyeKY3ORUxf5cVG2cGg0hErsf734VDkZ55NTse+cGoGHNBra5//T/mhXaCfzp/A5pADjcKGHy8nANegfwexWOeTTAoJOTT+O1JkZ2igEKhOeanXk4FQZ55qVMHj9KGYyepIV/E+ntS4YHK03JAwPzpwPBzTsSOXcCSakK4GeuaiU4BzVhWyBz07UhMGHy5PagZGD60nOfrU4K849KDOS1DB5BpQCDxTlJxkn8aVXHp9OaCCZeRtFOAHY1ErjHIxUhbGOaVyXG5IRg4NOGOmaj3ZOc5o45FMhwJA23jrSghhg8VX38ZHGOlSK2W/WgbgJjqetAHHrUuVPFNyoJ5oIsNGD97ge1OJHU9qjznIPYGnqO/t1pWE0BO488U8sANvamZBWgcjIqWupm4sm3HG4etSg4OSeahxlcelOBzzQ0rE3Jgef8Kdg9BUGeSDUm45Ge1Qx8w9lUjGfwpCFIIqMkkZ9Kfu4LChIOZsaVO2mHPNOLgH60mMAnNDjYkReB81SBepNRls1Ln06YpFq+4wjHA71J24qPGW5+tP3ZNNmg9SBnNS7iSVPpUAIJzUobHNIyl3AZ6fUUHdjbTgwJOBT8jbSIIipximFCT9Km3D/AOvS4waBlfr7U7GaeVycdKYcqaYXExkZFGBnAzzSHJGM496UcZ56UrFxsIPmPFP29jxUIyW3dBVlSCOetBDfUUGl+g/CmAgknP0pMljVJIRZUfKSTRgDvTQSRtJpxCnvRoAbMcg/5/Omu5A5oZtpx14qtIcjIpt6itcYzkk0zJPHT6UgOeelKM4yv1qTSKJATipCwK4qLOR9aC3GfSkTYcXAHP50A5HFR7sk5/WnqRg9uPyoBgWweaZznPvTzz1pOQcn6UAkOBw3vS8mmDI+tSD5SAD70FKAhXGSeKdkHB96MkjkU3J6CgGrMfk9R60/Of6VCCc1JuGTk0GbWpODtGKkJ4x+NQg8jNTKOue5yKpByikAKSfpTCoxip8gj0wKbkDt1zQ11EmyIdSBTwOPmNKSM7Rx70gXJwDRbuK3cR2yetRnGTmpsc7SaY3PSh2JvYiyOc8UcbTSE5bmkweeaGzRdyNjnnPFN3AZocdzTQM57VIyRTznPGKeJPTPvVUNySaXcQM0AolrzBtx61E3PTpTA2BzUox69qBkJOPalyD9786CPm29qbtweTwO1MaFLYOOtPyxpnepDkHimaOVhGz94dPWmcHp1qRuOnSmse4PFIiLuyuwOdvpUTDIx0qcctuPamnkHdxRsaIhAGeKeTSHP3fypoPc80Et2dkPZjtwOc0ZJ+tMc8fTvT89xnNXEFe40bhxTzjHPWkJxxTWIJPPalIsaSC3JxRgk8VHnLZP1qVCDnNKxMlcUHC8VKcMMHioiygZp28EelaJEcjIm9TxVdjke1WGPGCc1ByVxR0K9RjKBnH50xhnAqQrg4/WlUhqLIcdBoGDg/WlzngGnn73SkJVTmmUJuzweKcrHOBTASW5qbbnpxTAYQQeKVg2MD61IBjv3oPXGaAK5OcD9aTHdakk9ulQjI6fhQavQcBhv8KDznjB709WHbj3pC6g4P4UFkZzkg/nSEH7vbuf8mhjkEdKY/p6d6LFRVyNhhs9hmoHzy3rVjduzk1CRu5HY0WKiRc52H86bjuam2YYk+lMKgDpmg0IGCg8elJnHTmkc8nPHpSN0HanYpRAnJ9PemMckn0oJ5xTGYD5RSNURHmmN94KfWpmIPPSoQQTn3psZ//U/mkBJ+XNKW455qMHcc+lPzgEeteiz+DmxccZpGXn/CndAc96TcRSAMfNzU+3B3dKhD8nNSg574oMWKCOcfnShSRjPvSA849+1OyV+X3oAQcnk1KcCm98H65o3r+VAiZW6jrmnqdoqv5m3kinhgOFPWgCYPk7fWgHOcVH2G6l3Y6fjQZyRP5lODYGT1qEYxmp+Sdo5pNmbQoLDvTwcZPao16+1SYHGD170J9QBl7rQpx9falwNv40Dj56GxEmR1WmszDp0pxyF44qMt2FCZnMMr3p+cgr04qP5RnPXrT+B8w6/wCfemTzdBeVwo6YzxT1bFMBPNOUDtSkhMnRgRgU8DnBNRowGcfnUhZeCO1QzFpiHGaN2DxTS+TnvTCw69MVFiorqTZyp9RUeDjrTd/YetPz7+9NOw1Yap/hP4UuDk7qbkFs+/NShcELmhu5ElYaB6cVKOScUjY60oYZz+BpDbY7bzk9abkE07cB1oBUUBzPZjuPu4o3ZOPSl6ikJ5x3oE5XHA4596l+UDj8qiUnH86eW5z3pD5R4447UpwDimbjkgdqcGC8CgmzHMc+x71E+Bzmhm3ZqIjI5oBIeNp4pQnO6oQeMdqlV+/50waEJGfl70hGOM0MVB68Cjr7UgaHHIIp+Ow+tNLA8dvWkDFelAEuRnBoGD+FR7h09e9SDHegViNs5qJulWCuTg9Kaw4AHbvQWolQgZpeTkVMQAcflSMuBkdqCkxmTgUntnrShsn+dIwB6dRQU0KEH8VGdpOaCMYU1JwelBk2IBgcmntzwKYTik3/AJU2XFj2A6Dr1pdwLZ5pgIPQ5p+COaRPMOBJBFIo6k0o6lRSA44polu4hY4/HNSBQ386QEj7wqQEg8UhCAE5/Sp0bgY9elMLEDJ65oBUNk59sUATOw3cUpIABAqEODn9Kk3BVIPrVNgIxyc0oK59KjJGcntTicDP9aVxDiw69+eahZ8DP6U1nODmoGOVB+tDYuVC7yz4zTi2fxqBR82808sTQUSE5X3quzY6U8nNRu3JBoKUbjM9zRnIwetRAsc56U8ZzkduTQapE56ZPbml3Dr0phKgYOeeaj78dKLEzXUnBGetAxUO75sCpQRgqKGJaD8ACpMnA29fWojjHFTblI4/OgUkxGb171Cak34yB0qBjuHH500KIhYjjv2pjMcZPOKa5IzUHmDp+tXLbQ2RIZOPl/OnBtwzTOvToKYW3cjiosAhHU5qQBgd2ajPSnAE89qSYC7vmyaPvZP40pXJOKCuASeDVrUYwjNOHHAqRVJHHegrtPHHtQIhwxBFNO761YGMnFRfQ8UnIViMg4IH1pucZA+tKSA2aiBzyK0QWJOD1705V4460L0NORiAR/Oo5OwWGk9qNozTw3Bx3pGHGKdmOw1unNOB44o9gKUYA/M1VgD69KYz8cUpYevQ0xjnr9aYwYnrnGeKbgZwO3Wkz1H40n4/hQa8oE5Oc8VGSRjuacTkjtTCeSTQUOJP4+tMYkE807d0ApjAn60ARZCtlfekDY+71pGwPpTAQDtoK1Js5OKhfKj3p+ev51ESRwKdzVELDcMd6aG61IzdSe1R5BJJ6GgpERwefTkUxsGnSHjI96Yx7nGaRtcaeRuPak27mH1qQKO/fpTSMc+9BKkf/9X+aBQBz0704DAxnNByWyKfnafTFeifwcxcEYNRsxXmpw4aoWGTzSJUiJSd1XFJJyaq5A9uasA5XFA36Ey9MdOc0pb+Ec8daj+UjBNLnHHtQQyTPbPNRDIYgYx0pcE+1OUY4oJuA+YYPanAbelKvLcH/wCvUgIJ4GKBMCSRSbsHPtSkY4pT7dqDPqOX61NlemfxqOpF7d6TIbHZ42jp61K3ZfSoVPUVJlcY/OhITHE7OvNOycfN3pD8x+lG79KBcw0s33f1pxHGM00licGpAByDzR5ilsRk8Ume36VIQATmoj0oM7dB45Of1/pTw/Y8fSoywAxTgvehocy0vTilz83FRDJGR06UpJGaGrmbYpyG4HSk25PPFKSx4z9aaPm4z0rG1hNB659elBznApWKk47nvTenNOwD1bHGKlDZ5qDIwc0p/wBn/PvU2JvoWNw24OKOCfaoRgLipRjH4UE3H45x+VBwKAeMNQSAc+/WmaPYcM96Z360b+CDTOaDJMmDD7uacG71ECBx607cAMCkac5LuBFAzt/rTR0A6elPY4GKBXvuI3HA/E07aQc9f8/WkJJHP405zg/LQHMQEbVxjvQSwODTmfjB5pvt3oEp2G5xlTz3p4Dcn2puRt55pytjgcUCkxw9c/hTjzz3pAR1o5JOaCRc8ge9SlueaiLA446UrkYwPrQNkv0/OmuDtFIDgYpPmJODTHzCArnH86ZxgilIAOB2pp49qC0wYYPHSo1yT06VNyflphwB/OkxSlcTuT+VO4xgU5doFJxye5oMxrg9T+Apmc1MxyfSoiuflHGO9OxpcehJ+Xt6075h8o9aYvSpU5PNJiltccP71DYCkCn57N0pWII44oM7kSHI5+tS9sD61GqgZxTyW9aGAu7ByTTXkU9eKgLEjmimMsgjOcU4ndjJ96rhttSZABB60NjuPL/NxSsxOQKiDKwOKcFJ9qPIlsVlHTrmonBA/nVjKj8O9ROV5xSBMixxkU3BPSn+vHFNBGcdjQURncevFR+x4PWrI+YkZpCo3UFKRVII604cggVMcdDUbYB4pobbvYaSVG000tinswPNQtgnJoRohwYEbalJ4yDioDw3Bpu7Gc80NkMsDLHrjvUpbjmqykjmpg28ccUFIefbt3qNvripCcKTTJiMZoQm7FWTJyAaiIXt+NTuuWJFR4AyPXpWqLQ0tgYXrTdwPFADBqXyzncPyqX5iGg8fjU4wWyTioQfSpcjGKh26Et9iQk8qOlA569f6Uwtg5B/CpCR2OM1USh+c9fSmkj8aaDkc/gaXd+NVe24iMHOc01nGKRmAzmo2wRg8ZqkhkTEscA9abjt6U4rg08YB6daNhj1GOh60/6U1fu4P407I7ms76gkNI4wPengbjjFRlsnipQxU1a1BoCuOfemnP0+lSswK5FMY8YB5/rVFJdSByajLgnB6U9iRwDnvUblCMimTYAecDp604nnFRh+340uc80jZCnGeahyT1PrUpfB5pm5OntQNDTxSN1z+dKXxz2qIvwccnqKB2ITw2M9f0prYz1/Kl6kZ/GmtgA0mrmsVYeG6ihjtHpUYbuaTOff3plCE54qJuBj9alYZ70xwfX6UFxImwelNKgmncg47fypTjPFBUtxuzjBPeoTwce9TEgDFQbgevrQKKZ//9b+aZTg4P4U4FT15qLfnk96lLKOlegfwexh6nHamsB0NKWI+Ud+9HGc0ANKhef1pcjGaUkk0mMdKAJMjHNP69fXINQZ/Cpl4HPNBEloSAEj2z2qYKAPr/n1poIwB2xUyn5eeKZmxNgx70EdgacSQNtMDHOBwaQiQR9z+lSBMjI79aUAgetSqFx1oMpEexRwKUAjAzUw2g5BpcDoKDN3Ij+VO4zx0pGznmnMd2QO3ek2FhQAf607Z6UmSAPrTy3cUo3IlF9BvQkdeKcoxxSKwwT3o3KTVEydwO08jrTCpzipO3HFObB4oJIMbmwD0pwxzTlH6d6Uc8DrQNt9SRKYzZPFSKoxkU1to4FJE6jCff8AKkLDGaXPHH61EwAHWhoaJFYFhmnng4NRgjtTz9alrsTKI9V5yaeSB0HTrQOTkGmYyOe/WpabCyEB449amG49PxpgQkg1McqmDU2BxGkEDrRkEYWjPft0oYqD/UUDbFI54pdp5FM3cc/WpVOVoZHKNCjPNOUZOenpSj+9TuMcUhOI76U4MDkNTS4U4PNNzg+9Ath+cketKQQcDvSeZzTSSTmmJtjW4BYU1uSMVICG4Pam5JPHSiwiEg561IGGfenADtzmnKpKkmlYBUGM4HvS8Zx2qQ4I5/GmMMnPSgYEKGxRt5/rQenJ70Fiox2oEAAXLUvAznqaaCT8vbqaU8jatADOmRRjgmnPn9KTkZNBQq5BAFNPHykVIpwuVpjHvTENGPujjFP24PNGRgnOT9KAAfvGgGIxG/PanKoP+FAOW3GlX7pNAhdg7ml2r/WnAgjNOLHGKQ2Rcnj8zTipHB6YpBlSQxp5lxTsAzhfxpDgjnPWmFiRk9c5oLZX+tIVhjAYxTgAOtIaXlqCmhcL3607B3Eik/hJ9T1ox6GmhWA/IPfrTw+KC2KacYJBp3Bx6ErHnFNOccUqnHNNYrg4PWkJIjfqQaQNjr2JpXYZ57d6j3EnikU4sfnninHnp61EOTkn8KkGCPSgEgYAfKKhMeAfTGKnJ+Xp361C4U8A+9NGiZUIOMUuOcHrUpyaGwPrVt6FETk44oAFPJBGKYxONv61mOw9eeBUi5xxTAMf409OvBqrdgaJgozyaaVBGCKePT3ofGOP/rUiJK5BsPtVd/lbPUVZLdRn6VDgDrWlikMx1zTgoB/CnYA4NKCBzQ46A0Q7e56Zppx/DVshQMDr1quVw2e1QlcSRH+NLkDrTjjJzQQa0sWkPXBB54pmAGwaUcc96QjIGKiW5LI5Dk8/WmHLc+lS54phIzu7U1dDGKp/rQOTzUn8X69ad71oIReKUjJyaX3FMLY+tRJFIQnncO1P9x9aYFPp1604DaMVY2x2e2e/amsc/L3pwOR8tMwFznmgLjMAn09ahYY49+lWjtHvULEAc88mgtalfoSKcoYZp2FBP50m8dKBoaSSc0jKS3tSkjBxzTT05NBSQ1hkcVF1PFSkjOSe1Rc460GtkMOScfnUZDEbc1MU701jgZXn1oGiJhhcU2nOTn1qDdzgUDJCQo5pjHDHHPpQx5x+NND0FxQcnAA6nNJzntinFw3T8abnnmg1GMVzyfoRVTGSB3zmrLEnmoOAeT3oBH//1/5oAWJxjrT2Bzhqdggj9KTrkmvQP4QY3IAwDRyRz600jOV/E0mSKBEnzetScdCKhBz1p5bI/WgAyMY6VKmcZ/So8jkVIhxyaLkyJwSoz78CnA9+fWkUgD86NwbpxQYk+4E/1pQc9PzqDp0PSpFB6nj6UAT5KsBnIP6VKB/CDVcBjkDtU5O3pQZzYo4OT09KQuQPSkyM/X9KCuaTIaE3dWJzTwcD0pgU9+nengg0twsOBz0NAyG+WjPGBTlBIyvWqBiHPXFOCHOaeMetLxSSMZ7icdByTTvamZHUdelOBbOKZA4gj7vNA6Y/Wlbnj160Y2nB9aljHgbRjqKaflJ4pSwBxSnnpxRcREw79KbjJxU2Mk55pvT5hRzdAIiMjA4pyjjr054qTZxx9aQgEEL+NCd9gY7r9D+lO47UxmwcCkJwcE59aoXUmbgY/WmeaFOOoqMsCfUYoJUDiocBkxde/fpTC2DtNBOV4pe9RYBuSWINPD9gaZuzwacO/ak0Jofv420qucYqJs8GnAEHnpVwJ6kgwfwp4yy4qNVBqQFu3bmpkD8xT8vbmlJwMign86aaEh2AYB2mptuBgd6gJwx4qRWbHFEtNjEMACpQMc9qiJ49KcHxwaTGOzhiKBk8H160zcSSKcDnKjpigLjyB07daRj2HrTRuxnPSkLZ9/ekA4MAxA496Xd1x61EG3GnbgD+FAco5sA5PIpmD36U7d29qaTngmgGIQegPGaQ9SBSnpgGmnJyB270wHhc5pQMjHSkBPQfjThjdg/gaQAx4wO9ND46Higk5zmkJ5xTGkx5PHXvT+Tj0HNRE56U4MaQmx5K4OOfao3YYDCncEECk4Bpjs0RbcE85pSR0xgU59o6f/WxSEY5/Ghsu1txobrn3xUmcGoegwefen5PTvikQ9xd2fl6Yp4bAqIYyPWlBzmgq+g8jnk/jQDwcCkO3HHJpMkDg496B36kqk85oZRtpEYHg09sFcfnTKsRFc8ZqNh2B4qTcAcY4oIBOBSCxCAcYBqUNtGDS42j3NJuGMN/n9aYW6ibssKCR0HrmomwW4PHWpOppsYhAxkVDyCc5qVumKgkYgYzRZDsNXI6/nT89+neogxYkGpkBpMbWgo64JpQ2CaiOd/FP+9/Pim9NCWyTdzgnIHWmFuo7Uh6DH50w8E96LAx5bPtigDc2Saj53deKfkY47UISHd8UrKc8dKd1AI470MwA4NNyBEe5STk4OKYffjvmgrk7jxTsZ60thkLU4KSMmnHuo9KKd2gGlgvPWkDdh/n+dNP+NNLBTn8aSGxTwSBTWAHJ+uKU5Jz6imE84brWlriG7/mzUgGOtQ9OvNSBs8VVgHlsfNRkHlgPpUY2g/rQxPY9KVilJilv4RxQzADFN35Y7s/WombI4NMLE3mD6Um8AknmoSCeD0pCxU0FWJy2Bx9aYxzUe/Gfr0pS/4d6C0rEZODn+fpTSw6ih3ByDzTSRtyKCrEhOe/SmFgBTASDikbpgetBshffrRnA57Uzp3prScY9OlAMdv4IP4U0uMVGWOOaj3YG4UAiQkEVGzhe1ML/Lj/AD/OomYfd60GnKDPweeaNwHAqMkZOKUDPQ0FpDyOaQ/Wnc8j261ASQf607FCGQ9OvfNVmYlh9RU3TI71AST0PekVFH//0P5osgnmlPXrUIYjmpi3b+VegfwlJCEjoKYTxzRuJODTjhuF6UECH0Y1IMZxnimgAVKgzQK4ijALAdqcAeo9cmnAY4NOAHfigmbFAByPY07BP4U3pyOtO3AHA70EJkmeeKm7gntUGRng/U04nnrQSWM56Digvnr+FR7wWpAwz170mKxOpy1TY9KrBs57VKGxwfxNKLFKI8gZyOlIMDIpAc/40/OflNVYyuOCndk/WpBnntTAMA4704MqdTmpTEyfAx696ibvn9KXeWGKTPHHJqjOTvoN2hTmnn2pAfzpW6cemaRFhwYgZ7U7dk8VCWIAFOBz7YosIezen40zJB61IR8ozTJOuOlL0AcZP7tAfLYzUR5HP1p4GMHrSe1xXDdhSDS4yBtpB8pyelNLc4o9Adgbj5Tx700nGQOfSgtn3+tNUYbrzVhsKowetSHpx+FIOfu1IQCAPxrNyBSFyCtNwp4B/wD1Uh+UHFLnHJpLTYYozuwfTrS47E/jTt3b9aXIHShyuJsAvYH3p4Vhx1pOn1608MCf61LJkNC8/LzT/wAaU4z6U0tgmkDdhc46+lO+tMDDHHWn0wbDjvTipIzTc5+lObjikZsQjPWm4JGCaXnOB1ozxk0wsL06UuaQkA4HOaBIQcfrSKUe448DafWkOM8GlU8c0oAPK/WgpxG8DINIcdqcTk4FNPIoJlYTIpCQeDTSwyO3FMODx2HenYcdiQN2FOU8YP1qMDI60+kVy6DiRmlzkGouc+9SBv060GbYv+zTdxJIbt0pSc/MajBz8xoBPoSZGOKTPbpSGjOOKdjRxJNvvSEc4oYjPWhiOuelAmrgVOacxGMUZz9KjYjkH86GOTGdOD+FGOODzTS2G5/lSB8Z5pEtD+dvfinBgTgVAT61ICD7YoJ1ZMRjrxSHmmhlK5JpzEAcc0Ak9xQerUO+QB+tMxn+tNLbiV/Kg1uG/J9AaevXioQcZJqQEjr+FA2TAnHPrTWyvekDdV/z9aMnrQJIj5DHH1pNpzknmpSRjjrUTkY4NNjGu+337VHt64NIzjtUiYPf8KaQ0wSPBz2qU8cClyCeTig4xSBshbJH0pUAOfanNyNv6j/9dIcheap9xDTtGf0qJnU8Zx9KeQ3bj3qJyBQnqA8so4o+77iosnr+tTA7uP0ppJAKJBwB61J8uCKhIA6dqMcnnn0pSEybhhzxjmomYn7tBIxz/wDrpjOpH48UJgribucmntkncPxFVt5Gf51IJMDHWpbuW42BjnOKiOfumnMwxkVHuOffpWkXcm5IAFf8KYzcnFMV8ctTTJz6UOXQaTAMpPB69qcWx06d6jzjJNKSOT2pp9xtEhPekOQCRTd24bTSjIPXim2UkxD6UhAb6UvIzTtp+lBSuRkOfwqPO07as9fpUbrz6UNjRA/HzdaTIxk1Keh9aGAHfNFy4sgxzxS4YZ+lSHpxR059qZXQiIwMmkIPUVIzAjIPPpTCeOvegcb31GDOce9DjOdvpSl1BqPcu0rigshIOOKZtOCBVksp4FQswHI70AQkZOM8VCxBzgVMTScZoNrlcBjjNOxg8/pTyPm56UH19aCkxD6E/SmOO2e1SEj6YpHGTkc+1AyHZxj34qBwAeD1ODVsjFRMoZs0GqP/0f5lskNgmp1bn9M1G3WlwB0Neiz+FJMsDnnvTsHpTIzx79qmYMenFIzZER/d6ZqZeDuWoyMHBNPQ4yc0GckTDA96XIYk44xTN/yk460m4En86AlG5ICM8UjNx7+tMLkDIoLFmoETA/maUAjp+dMABGSe9TKAoz1oJa7iDjIqQDOBikDbjxRkjBNS0TceowSM80p/Ok3DlzSE9u9OwMsr93injvk9KiVwcBeneptwwfU9qHsYscuSckUu04I6/wCfrRkL1p4PehIkaoA+Ynn2pQMCnbhnafrT85OBTJ5SEDIOOxpx5704kKDj86i4PzDt0pJWFId7HsaM889+aQnp604dOTQTayHdVp5GeOtNyFAIp2epBzSkjNkWQDU2D260wHb/AFNO3ADB6+lEnpYVwbAGagyd34flTmYsKCSec1MUFhMikIyeDSc9O1SAdM9Ku/UbDGPl/E07qKTBHBpT8vzVk9SLdxrdaTJ5br2FKOTTip7dKqS1NBVye/FS8AE9ahBH3fx9KXdyQB0FJxAeWNOBzUDEE+9S/d4FJktEuc8U1s5PNGeOaUFOmeO9F+pPqNXOetPwc4JpCw5zQxPQ8VI5bCj5elOznP8AnFNU9vWlbuVpmY4Zxj3pTgnH40wenpzUmR2PFBaWhHzggc4pQeefSkfj5R9aMADP40guyUYBOTx1pwwcmog4J4qRQM/SghsXOV460MRjjt1o5BLCjIIwaQiJkyOPzpoTjFWCAAaaxA5FMpOxGBj8KAetKw3delHA6dqYOTE/i6+uKaAwbn86eCp5zQarTYTEbAGahOcYqwwypqBuckVJUUOzkgCnFsNj9ah6HjrQWyeaqKNCTcKcGycGos8U9Np61UrGd3uPzxilOMf1pqtTuOR+tQF7kTHH9aizmpWUDgdKYRjmkWmKBmkBxnFJnvTWB/hPXrQih+SDtFSEj7vSoulGec55NDYpeRJuzwKbyOajD5OKcW7Dj0pEqPcaW+bH41IpPU81XxkH2qVTg7R09appFtk+7+Id6UZNNTBHPNPzycUgE3YP61E4xk/jipjwf1pMc4qkgKnlnkj605Vwc/jVxgFHP51BIBtJB7U2wbuNVsnNOL5U9zUQyF4pckNj2qQuTBuP6mgkDjrTd+MY/GkOeM/jSBCFs5B/OomBxzTySpyD1prPnpVWY7DM8Yp4fByPzqPPegvg7c9apRAmPOD0700tlSRUe715oZj04pOIWBmz1pCAaYXBzSqcjPehRARgc8803OBxUnB4/Gk6Zp8g3IYRxwfeoS2ee9TEelRlVByeeeaqxI1snrQOetKzc4p+QRkGmac3YZntUbDJODxTznO6lyMkjtQVcjVSTyfepghwFakB56fjUgODk0htjiDTeQf508OBTPvDd0phcAcDB6Uw9elBdeg6CmhgTmgLDAMdB3pxXjdTQcAj39aXdu6VNykxWXKgjimtzwOuKUsAuBTM470x81yJlIHToahkJ5qy7A/e/SqZYjP1pmsJMjON2R+VNJzznHWpGwPumnEjOR2pMty0I801uvPNSZGPX1pvfFJ3JIcUFT2+oNSbtxx2pAQp4qjRPqMCknnpUbDHepd24VG2DyO9BbYhTnNLwFJHJxSZO7OaX5jkHigq5AT/ADppbPfuKeScYqvuAO0nuKCon//S/mXEnPNIGwSM5FR4JXGeacDj8K9Fn8KtFpH2mpN2O9Vl5H86mB5A7UjNkrHPI9KFyQS3GKRe9OyA3HFBLQDnoaXO05NPUgD+tDMOuKBCAhuvFOCj7wpgXqcU7gDHagLk2MjNPJxxnHvUOfTt1okcdeaLmciwMHOT+VJuAXg5qBmOcdhTwxxkCggkJ9KcDg5FVw2enFTcDvU7ASlip+lSo5zwagGOhowR0/OquS4lxWyPrTy5xzVdXxTi24fKaDNok5z/AFqUsAdp/Oq4zn1zU4+fjpQIaTtGetNJ79qlYZ4FN2kjb70IljRwamzzgVGowxH5VJuwcUEyWg/PSjdgEHrTT19OKQ+v40SdzIDn60rHgY5pgzgdqdnnmk1cLDCc8dvWm4OPWlx0Ud/SjouUNBaiSH0HOetSAZG3OPaoAcDOfwp+e/WkyLErHHT86jHr1x2oLEjB+tJkjp9aUQHg4b60EkZyeewoXByRzTOp9/Wq6iY/gDA69acT8pI70AqOKXPfFA0RtnIWgddpNIzDP0oDnJpNaA0WFweCfxoLH0qNSPu/rShuvNZuIuQlP3aM7sn9ahJPTNTKRjC4xSsS7sUjsPzp+45wOajwTjmpl9F+tAuUAB3oPTNOKjoCKRiMAUFPsRg8YHPPNN3Ak5pCTnIOPakP/wBehC0FOMGpQeR9Kjzj5V71KBjgCkJxJAMjB6U04B4pQwHFMc45FFjMfvAz3pjZxTSeOOtNJI46mmkaqI/PXFIfun1NN+7yTmk3E/hVcoTFGVPJqQMNoGaiBHVv/wBVOJPRfrSZCRIcYqJgT0p+f/1U122jrSNLEfC9MGmZOfrUnUEjt2qIY6H65rVDbFJIPWpFOD7VCQAMcnmnLkD6ZxRcZOHHc07cPvZqIYK8Ugywwe1S11FYfkY56CmsxbKimFuMe9GcGpcQSEGCMCm9tue9Kfl5/SgHvSBsTngc8U12zTycHrmjb2PaiwXEGGHNI3zDHcGgdMDj3pSp7fnVNCTuMBAOSakXOPl55+nFRnnkf/qqRSF4B980rFMtAYH604HGc+lRF+wpxfHFNagIXAp4I6H86gLL+PU0okAJx0pvawWJ2YY2ioHYEbSaRn459aYTg5PJqBDT1x7dqaHCnbn3oJIJNMyDV20sUiYNk4qUt6VWyKl5xgcUrDa0GHOOffmm9qUglsHjH6UMVPH61oIiZjjBpmQzccUrZzjrSd8mpbNEkPyQMD86buOCOuT1phY7sCncdM4oT6DkNY7l4oU8DnFBIAx3pob296qxm5FgsMHH4UjHaMH0pqnBzT2Ix1z/AJ60ySEnHtUZbJyRTyu4+opgGTjPTmlctpDDjoM08Hg+1Nwc7gOKdgqPr1oeg0xobLdKAc5p/A6U1Ru4xTLb6DxwcfrS7u2aCcU0jHv7VN+gco5n5x/kU3dkVG2D04pyvwQKaGAXP3jikUHPNN389acGxx1xzxTAQ5zg0FWA/WnMcHI/ClbO2lYCMkZz6VES2SRUmR/OoWPPB70y4wGsCOarscsRU7ZJ5qFgFP4UGqI2bAwKd9DimHknJ6Upz94UFWHnIIH501ie2KDIMCo2cYJoBDGbaTUZ78mnbtwwaTGenFNG1iX2pH9O2etA9f8AP1pTxRYSIzgnFDEjgcmnZ5/Co2yOM0mWlcjJwfxqs/DYqRzk/rUW4bsdaCos/9P+ZPpTtqt0/GlVcdfwpNvXtivQP4WaJEJT5f1p2TjaKjDOePSnYGc88UESRMpI+XNPAqActhqeCA3HbmnYzJcdzTu+V471EzDofzpwJzj8qQExJIx7U0txj0pFyTn86Cw6e9Bm5ajiwGR0z0pQMAjrioySc5p4Gc56e1A3sKob73apizEVAp6nnFTMzHp2p3JkKPlYqPwqbbt+nb2qFSVYH0qXfuznt6Un5E2HEL93v600seaN2QcUgPGBSESKx781Mox9arqBxnrUysB0/OmRJFlODluT7VNlTx7VUEmfSpg3HHrmpIkS+xpf85qEydcU7cOo6/0qiRSQDxyaCcn/AD1qMuvUU0Nnn86CXctKeM/5+tI3A9agBJ4/KpEOTj8aDIaRgc9KMnjnpUhAYnIzimFQOT1pM06CdiD+FKW7Hv8ApTeetHA7UrMSZICBwRzRjbkD0pvQcUuf4V5FFiXboAJP3frSgnv26U0BTx39qPu8H8KBEoJxjpmnMvJA7DNRFvl4pX+6AM+pNK7E0IWAOP5U4njHbr/9eoSecjtSbxz2zVAS7wQe9N55Hp6VGW204HIwDx1NSgJBu2gD607GO+aZuxx70oJP50nvuMcTj6VLnBAH51Xyd22njj+dO3cRcTAPHapuACKqrj6Cpg2evXtUSjZktjty9vxpjHd0NB5XNM3HPB/Smk2Jq4jHqKFOR8lI5GMjvSA4GKGNPsTqe1G7OSai7c/596Uc9PWiwnIlYt1H1phdiPb1poOQaaOTihIl7gWG7FP3dR39aiJyMD8aAQF4+lNmtx/I4pMknnijIzg+tKTzSvbYTFwTxT2LduneoQedp45qfcpBA4qbiS0GkhTk9etNfaQWHfpSFh900MTs/wAaChgkGCPbpSM3b8aifKHP404dQe/XFara4x6luecU/nH4VGuDkHgdalDfLgduaBByeD1FG4gcelIpzS5A4/ClJicrDOP1oOD8vTvThkHbTWO07RUrULgRgUHn5Kd97+dAAzznikJjcdcU/GKTIB+WnDGeabQSH7AVGBkd6bICqjA96kDYXA6etRyMOKTQJFZsA0hPAHpSH3NAbHIFFmMnVuMilzwcVV3jJp2R2Pv9BVJWGP5PeoN5B5PGalz2qHqSPerGnoWQy4569aaTnntTBgDA7Gh2x83epsIaXIY5pmSTxxnmmkndkfjxQcLzTaYEwK5A9KlLLggVWAzx6cnFTZB4Hajl7AO5HFBAJyDThxgn6UEBeB9adgK7KQcDtQ2Pu/jUpZM+1R55zTaKUrEbJ/cOcc/Sg5zkUvsfrTTyMCly2G5jTwMnsc0rH16UHgbT3pr/ACnFMTFyxz0PpTz6H0qIMAD1p6lVGM0NkgQeQPTtSdF4p27JwD75puVzuz3qOZlO4gO0nPTrUhxjOPwpgPG4etPGAcZ96poPQZ1OcfSnbWA4607pzSqMjilqXzDMHOOtIcDnpU5HGB+dRthVxmlYshZcYprAq3X8afI+OD+lQs6njp7/AOcVY+lhMBeaXgH5aYWI47VIrKq4/WkPlYA4Y4+tI2AeRSFlGSDimM/HPWmJCnavTjFRNkscGg46dutRuT/AKDToKTuPXgU1ic9fegtt4pp5O7HTmgoaFHWmnqVqwCoGGFQyDA49fSmUQNuUk1GzZ4705+G9fWo2yOlBqvMdkg5BxUincCppnXk/Wn5ycCgHIfkBcAU0r/epkh7d6QtmnsUhjMRx6GmMxxnr9KUspOKjbGSR9aTLVhp5bP8An61CwAOV9asH2HbNQsTkAY60i0uqP//U/mXzk8//AKqQcBvr1pmRkjpTkJIx2zXos/hceScEDrQ3tz9KdhevvTeVXFIBxyTkU5eG5600H0pcjcQPSi5k0P4bj9afkBvw61EME7af8oO7t3pkEoz1FNOCdv40BhjimnG7A696GBNtBH0p6jIAHp0pgOPl96kVgrYHBFCMRnQkEY9KM55FK7g8fjTQVzke9DLSH5HQnNL1GahOMY/OpcYXGc0ga7D8/L6YNKDx6elMBzSFhnFDRm0WA4PHIp+eOPzqAE46fU1IGx07c0WJJc9vWnh8DFVS2Gz+OKkXnj1PWgL9iwD19qXJOWpm7t6c5pm8ehoMbgTzj+XapM9jx70wY64+ppw79+9FhFlRjnOalXBBNQKTjCCpcDODxxzQjOSH7upNISvft/WoweuM8GmM2Dkd+poIRKeABUW4MTmmluMfnTN2eKAZZ3ZGBQCRlR+dQggHNSg+lAhxG05HNDEnmmgknaOO5pxxnjilci7A8/KtJuwMDik39qaStOxpYN3YD34pm7npx3/xoPXK8etMwRz1xUtDaHEZYgdqcoOOmO9Nz3HpzU2c8ip6AHvTxyNp/Oon4BNAOck5+lNaA4ljd82Ovv6UoqFSq8n8Kfu5wBTuSTAsPfFSb9pxUCsuSKlUg9frTsS3cnJPJprYxt7+tMD/AMJ/SmkH7x5+lTykNvYQqacOmP50pJzx+dIaqxSa6D1XB2setPPpngf5zTBjGcUMeD6elLlsJiNgA4OO9QbsHFK3TioXJ9Qe/SkxKJYJwMDg9c00+lQ7jjmlVs8GnY1sSg56/pT95B4GaiABHy8DtSjjn9aHECReuT35+lNYknOabuPK0w8qRRZDJtwoZsEYqAtg96kzkUWEBySf5U8cEYH+fWmcY96cWxjH1pMBC2CSeKeCFHb1qPNA2twR3ptgWM44/HNB9P8AP1pg+XPf0p4K4wetD0JsGPX86ayZfA5ApwzjNITk7ahoVugoXqaM8YxTsD7o/wA+9RuSP8aIlIRgG5FLk9KZuXPfP+eaRcZAFWNj9/O3PAqJskYB/GlJzwaaT2oYlcYQd2OlMyRkdv8APNSdBk9qaxHBpjGd8enenrzkcU0/KcfjSgjORTAeBjgGhsDgdaQLznp3p/3T2zSYChce2KbxnDVICpx601wCSx5xQgIW6mkwD/OnEF+T6UzIx8tMByjac8VIuAOcVEG2ninMw/hoKt3Jy3VTTWBIOf8A9VR7sde1CknINMkiYMc/zpegAp7YIBHSo3IApFJhuPTH40ED+HjPSo+QcZqQkZAPWgQmO47VGcFiTT8rn6UYBIA6VLuW9SM5zSdOo6VIcK3TtTwV/h+tKXkSmQNngikAXtz3qQqMZH1ppXnNTYtu6JPlPHrzQTgc9u9RqcHipCQR7CtSA3Y/xp/TpUY547UpOORSRaH+YT/jUTN1X9aYz1EXOMg/jTNoRGsSeSc0zcQcHp9KTOOc0AgjBoNHoh5OPw7f1oJ4zjHHFMBwuaYfmOKCEyxngYFRnGaQHb1pSCOlBdhcVCen41Icg/54phHp19aEDGnOeaZ82dq5PfIp/XrS9MY/OhloQ4xk9qa4yDikYgcCoTJtOaAsRtnODSYwP5Uu8c4pnQc0I0tcdnmjocDjvQRzioxxweT61bZVh2TnNNB9+9NyAeeaZnB5qSuUcMbj9KMAnB+tRkknIPvTy3cDHeixIjEZ78elQtgMOOlSEnGR9agAyfx5pG0T/9X+YvIJwafvP0qIHgtSblGAK9Cx/C5bWTsKfuG4k1UByP8ACno3YUEsm3EZx2pMnPp3yKTHejBznOKBN3RKvPPI5609Q2MNiol3AYxUq9Mmgxk7AMn86kUZ571GvXaevWjGAT/n+VAE+7HP5Um7P9TUQy3Wkx1z9adxWJCf4RUnGcn8arqDkfnTyxpFEjEMDTt2OKixu9sUmTjFAFgsCtPUk8nFRIxPGOanHTFNmUohxyKUNg/Wm4IOfwo6fhSJaJAcNzT1xj8e1RAZ60oBUfzoJciYsM8ZpSf4sYpo+Y5IpGVicj8aDFk2QV54pE4Pp6U35RRkkn27UNiLAk4x0xTyxNVstnP4Uo3A4pXJaZOzc4/WmM2Bk1GM8kH2p2Mj5aLhYT5jQFJwOwpwGcgVIqZBzQmKURAvPHJqUjp7dqQfKSBRkgc80XM3ECQB/wDWqMseSacee1Rck4A70wsOLg/hSk54IwKiI5wOnrS7fmxn3oBEmeoB96jORxTmBPFNYHO0Hv1oLi+4uSOT25NT7xx/Sqw44Jz3qQHDfSk0EyYnnpz2pp4/GkB7n9KHBPAqZbmTYzOKeXIx9aYFyeO3rSAEHjmmkFyyME/LU2/BytVVTHtVkLkVOxCvcUEgktS4FIRlcU05I47VXMaEobqD/wDqpRt6ioCMr/WkUEg88dafMTYs+ZgY96QtwcfWoMbufSnN8ox39KTHYGJOcVCeOvPepSSBkVCcnPsaTdgGhsN7GpQDyRUSgYxTwGA45qedjbJR2pWPP0pAvy9cYp2M/MKauNIjZmxgCmiT+9+lMkJHTNR/7Ro2QixkE8/jTiQmS1Vh0JpDuH3qL3HcshiBxRuPb1qsSRTwQxNCegWLQGRhqYrfNRu49+9RkjtQpElsSc7aUkdarbiTjA9eKcVHOD71QyVmx8vWlDc89hVUk/jUqnjmokDLIORzUbMPpTQ2B0qIjOSPyoSewCluaN/zfSoGBDU0gjp3p69CVqTbuaQMWzzUXIAx703oMe/WhLqUkWDgcDoKZ14/GmqecUg5Yk9uau4EmM0/b8pzUQGP508At8v50JgSDBPpRkBuKYcgcc8mkJIOKlyWxnfUkyuSRSkgjNQbdtL22mquUr9RzviomfH3aXZgk1Wb0Wgol35O2kMgzxn6VXJIGQKQZWkzSDZc8xeQev8An2pwcc/yqkODzz3pyMcc0cwnAtFyRSMdxJP4VWYk8dMUpJNURYcW4yetOVuhNV8EZzTuc46YobGky0ORx60hPJqJeBjNP5HNBbVtQPNIBt69zS4+bNJt9ahRAkPPHSmMSRj0obkfrUe7jAqi0uo/IHWgyZBzUY5XmkPTigViYHoP/r008ZUce9RKGIyeD6U4t0oDZkbNjANQs3fpjrTnGOe1Qsp5NM2i9NBwk42qB7Zpd2BmmbeOO9M2leRz7UFNE/B4pPcUzHBxTTkLx70wbHbx+VSCTkA1XYc8emaj3bQfxpJlFoyDmmFvWqzPj8qZvzke1OxXKy55nUU0vx83+f0qtuIbGKaWy2DSKv5Ervk4qu7n8qR3Ge1Q7+cUFX8iXcGAI+uakLCoM8ZI60pfAGfxppjSJN5B6c0xmP0z1puSOnBphAbNIqzEZh+VJuYnB6dqaw5oxQaRfcUEjPenFiOD6VGcAU1mP44oBxuybOVph6/59aYBkDPY0pPzY9P8+lAz/9b+YfzbUqCsibWGRz2NNMtsM4Za5uH/AFEX/XJP5VP2/GvVWx/CbbvY3PtFuMnzEA+tM+12hOfNT35Fc3L91qoDp+NHIgUnZnfLdWpGRLHx/tCkN1a54kQ/jXFJ/n8qnX+gp8hPOzr/ALZag7fMTHrkVKt7ZkYEifmK4hun4/40sPf8ankVxyO6FzaH/lomfXIpy3Fqw4kTH1Fcev8AjT4un5VXIc3OzrjNbZJEqAAeopv2u0/56x/mP8a5Z/u1U7n60uRBzs7j7RannzE9eCKZ51v2detcpF1NWk+5+NHIhqbOiFxb7jmRPWl+02xP+sT8xXMt978KjTr+NDpoXOzr1ltx8wkT86tLPa5z5ifmK5Mfco7tRyIzlUdzsDPadPMj9eoppltsZEifmK5PvU4/1ZpOCIc2dKJrb/non5inedbZIMifnXLL/D+NP70+RGLqM6wTWmP9Yn5ipPOtQpxIn5iuQp4+4frR7NGftGdMbi17Og98ilFxbZ/1ifnXJ/wfhQOpo9mgc2dh59t2kT8xTmntgMCRPrkVyqfdoPf6VMopCdR3Ok+0W2cCRMd8EU4XNsP+WievWuTX/Giq9miudnZJPakZDpx71MJrYfxrXJQ/c/GrR6fiankQvaO50QuLUn76enUUrXFvjiRPzFcr6fU06mqaE5s6H7TbjH7xOvrTPtNoMkSIT9RXMv8AcH41UTp+NDgjNzZ2QmtSOJE/Ol+0WzN8jr9c1y0fT86kh++PqafIiednUmSHrvXjnrUTXFqP+WifiRWUf9WfpWRN1NHIilUZ0xurYtgSJ+YNPNxbj+NPxIrjU+9Vt+n41PIi3UdjrRcWxGA6D8RTxcW2eZIzz0BFclSJ1/4FUuJm5s68zW+SRIn51GLi3Hyh1+ua57t+NIv+NTYnndzqVmgP8a1J59sq/wCsT865yH7tNfv+NJxHzs6P7Tb54dD75pRPbgf6xfzrlk6/jUzfcH41XIHOzeN1bgEeYn508XNqVwsi/nXJS9fxNOh6/jVcisR7V6nWC4tunmJ+dSebb5z5i8+lcmPv/jV1O34UOFinNm8ZrfbjevX1qNpbfPEie5zWG/3ahP3DUKmrEqo7m759sfm8xPzFO8+AciRR+NcqnSpj9wfWhQRfOzp1uLbp5i9fUVaE9oc/vEGPeuPj71OvQ1o6asUps6F5LY9HXA5zmoTPbdBImPrWKv3DVOsnEhVHdnS+fbg/6xPbkUG4tSMean5iuZPUfWoKHDUaqM6vzbc/8tF/OniW1HzeYn5iucHT/PvUX8J/GqnBFymzqDPbZOJE6+tHnW+cb1x161y46mrSdPwoUEZOozpfMg5IdelJ5sGMK65+tYfYfj/OiP8Ai/GqcNLjVRm6JYDj5xj1p5lgXnevPNYkf3BSv92k6aHzuxsCe3PHmIPxpDcWy/8ALROfeudPX86gk6fgacYXF7R3OnM9rkgSJx71CZ4DwJF/OueH8VInX8aXIrhOo0dKJbfOA64+tRNcWykjzF/OsUdapS/fquRWuP2jOl8+2HPmJ+YqQTWxBPmJ781yY61YX7jfjScNAdRnSie1P/LRPbkU77RbdpUz9RXJr/D+NIPv/jS5NWJTZ1y3FuQQJE/OhZ7cniRa5aDvUsP36nlByZ05lt+u9c1GZ7YAZkQHPqKxj0NZsnU/WrcLbBKbsdb5tuzH94n51E0luASHX8659OlO/gP1ocbIfOzYM9sQcyJ+YqHz7f8Avp+dc9TF6n61Mo6G0ajOh862zkyJ+YqZJ7bORIn51yb/AHx+NTQ/eojBFc7OoMsBJO9cCojcW399OPesf+BqpN0P0NaKCsYOozpBc2uPvp+YoFxalsmVOnqK5X+E/jUaferOUdDbmZ2guLTGBIg/EUfarXP+tQj/AHhXJDoahH3fx/pSsDmztFubY9JE6+opftEGf9Yv51yUXQ/71WB0/wA+9W4GbqM6I3Fvu++uMeoqM3NsD/rEx9RXOnoaqv0/GnybFxqM6oXdpkjzE/76FSLPb95E9ua4hfvmtFOlNwQ3NnTie2zzImfqKjNxbY/1ifgRXNn7x+lQD7lLkVxqbOo822PAkTj3FI01sAcSJj6iuZT7xof7tV7NFRqM6bzLbGfMT86jaWDoHT8653+D8KdRyI0c2bgmts7fMT8xSNc2gyBJHj0yK5kf6w/U1TPU/Wj2aK5mda15agZ81PTrUJurPOPNT16j/GuRf7h+pqH/AJaVTpqxpGTtc7Mz2pJ/eJx7imm4tBz5qDjPUVyw/iqCXqPpU8vQv2jude17Z8YlT8GFMNzajcPNTr2IriU6/jUx6n60ciHzM61ri1I/1ifmKYJrc9JE/MVyp6CpI+hpKCLvpc6kS2+OHT86aZoOSJF/OufX7hpp+7/n3p8iFGozphLb8nzF/OkM9svSRPzFc8ehqrJ94/WjkRtzs6U3FsW+WRPzFL5tuTnzE/MVyUP36nj70pR0DmZ0xlticl0456imme2X5vNT8xXPHoarP9w/Q0OCDnZ0zXdrjIkT86as8BwFkTk/3hXIt9wVNB2+tHIjVK+h/9k=","script":"data:image/jpeg;base64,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"};window.__leoConfig={"names":["winter0-cd2eeab3.json","winter1-c01ab0b9.json","winter2-c6bc37fa.json","winter3-d378e5d7.json","winter4-14796579.json","winter5-b00e7ca1.json","winter6-d3dd42bf.json","winter7-07505db4.json","winter8-35411827.json"],"vendor":"globe-84ea5878.js","groups":[["interior","oak"],["wrapped","pet"],["pile","cast"],["tap","winter"],["ride","team"],["cloud","vault"],["bank","ridges"],["island","tokens"],["lake"]]};document.documentElement.style.setProperty("--red-door","url("+window.__winterArt.door+")");document.getElementById("lettering").setAttribute("href",window.__winterArt.script);document.documentElement.dataset.cardEdition="V13-LEO";window.__leoModules={};
(function(mods){
mods.stationery=(()=>{"use strict";
// Ink, berries and foil. This art is shared by the preview and the opened letter.
const needles = Array.from({ length: 16 }, (_, i) => {
  const x = i * 5.4,
    y = 0.0028 * x * x,
    d = 8 + 12 * Math.sin(i / 5.2);
  return '<path d="M' + x + ' ' + y + 'q9 -4 ' + d + ' -13 M' + x + ' ' + y + 'q5 7 ' + (d - 3) + ' 16"/>';
}).join('');
const sprig =
  '<g stroke-linecap="round" fill="none" stroke="#315948"><path stroke-width="2" d="M0 0 Q44 -2 101 30"/><g stroke-width="1.45">' +
  needles +
  '</g></g>';
const holly =
  '<path fill="#204e40" d="M0 0 Q8 -7 8 -15 Q19 -10 25 -22 Q35 -14 50 -22 Q36 -10 40 0 Q26 -4 21 7 Q9 1 0 0"/><path d="M0 0 Q24 -8 42 -17" stroke="#be9b54" fill="none"/>';
const corner =
  '<svg class="bough" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 156 114" aria-hidden="true"><g transform="translate(27,26)"><g transform="rotate(-12)">' +
  sprig +
  '</g><g transform="rotate(31) scale(.81)">' +
  sprig +
  '</g><g transform="rotate(85) scale(.56)">' +
  sprig +
  '</g><g transform="rotate(74)">' +
  holly +
  '</g><g transform="rotate(26) scale(1.1)">' +
  holly +
  '</g><circle cx="3" cy="0" r="6.8" fill="#a62e28"/><circle cx="15" cy="4" r="6.3" fill="#c53e2d"/><circle cx="6" cy="12" r="6.4" fill="#ae241f"/><path d="M0 -2l2-1 M12 2l2 -1 M3 10l2 -1" stroke="#ffb78b" stroke-width="2.1" stroke-linecap="round"/></g><path fill="#c09845" d="M81 50q1 9 6 10-5 1-6 10-1-9-6-10 5-1 6-10M39 81q1 6 5 7-4 1-5 7-1-6-5-7 4-1 5-7M122 29q1 7 4 7-3 1-4 7-1-6-5-7 4 0 5-7"/></svg>';
const stamp =
  '<svg class="postage" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 75" aria-hidden="true"><g transform="translate(60 4) rotate(8 25 32)"><rect x="1" y="1" width="48" height="62" stroke="#a73a31" stroke-width="3" stroke-dasharray="2 2.2" fill="#f9eed3"/><path fill="#a73a31" d="M4 4H46V60H4Z"/><path stroke="#fff0cd" d="M6 6H44V58H6Z" fill="none"/><path d="M25 10l1.8 4 4 .5-3 3 .9 4-3.7-2-3.7 2 .9-4-3-3 4-.5zM25 20l-7 11 4-1-9 10 6-1-9 10h30l-9-10 6 1-9-10 4 1zM24 49h3v5h-3z" fill="#fbe8c1"/><path d="M10 18h1m26 8h1M13 34h1m21 0h1m-3-22h1" stroke="#fbe8c1" stroke-width="2"/></g><g fill="none" stroke="#456856" opacity=".75" transform="rotate(-7 51 42)"><circle cx="50" cy="43" r="23"/><circle cx="50" cy="43" r="20"/><path d="M0 36q6 -4 12 0t14 0h51M0 41q6 -4 12 0t14 0h51M0 46q6 -4 12 0t14 0h51"/></g><text text-anchor="middle" x="48" y="31" font-size="7.4" fill="#345b48" font-family="Georgia">DEC 25</text></svg>';
const horn = Array.from(
  { length: 6 },
  (_, i) =>
    '<path transform="rotate(' + i * 60 + ' 30 30)" d="M30 30V7 M24 12L30 18 36 12 M25 21L30 26 35 21"/>',
).join('');
function flourish(paper, heading) {
  const left = document.createElement('div');
  left.className = 'letter-art';
  left.setAttribute('aria-hidden', 'true');
  left.innerHTML = corner + corner;
  heading.insertAdjacentHTML('afterbegin', stamp);
  paper.append(left);
}
function imprint(seal) {
  seal.innerHTML =
    '<svg viewBox="0 0 60 60" aria-hidden="true" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none">' +
    horn +
    '<circle cx="30" cy="30" r="26" stroke-width=".6"/></svg>';
}

return {flourish,imprint};})();

mods.card=(()=>{"use strict";
const { flourish, imprint } = mods.stationery;
// Blessings travel in an authenticated encrypted envelope. Only the URL fragment carries its key.
const encoder = new TextEncoder();
const decoder = new TextDecoder('utf-8', { fatal: true });
const defaultCard = Object.freeze({
  tag: 'LEO',
  to: '兰小朋友',
  from: '你忠实的圣诞老人 🎅🏻',
  date: '2026-12-25',
  plaque: '被收藏的圣诞夜',
  message: "Ho Ho Ho！🎅🏻圣诞快乐！\n\n你好啊，我是来自北极的圣诞老人，因为路途遥远，我有很多年没有到访过你家了，毕竟现在跨越国境手续太多了。\n\n在仔细翻阅了《世界上好孩子名册》后你这一年的表现记录后，我很高兴地宣布，你今年仍然拥有领取圣诞祝福的资格。\n\n尽管你自称半拉老头，还对自己的帅气程度存在严重认知偏差，但这都不妨碍你已经是一位出色的大人了！仍符合圣诞礼物发放标准。\n\n🔔圣诞老人今年为你准备了春天通勤时的薄外套！\n\nho！ho！ho！本来还想保密的，但昨天有一位小朋友特意提醒我，应当充分尊重兰兰小朋友的自主选择权。所以，是否领取，由兰兰小朋友自己决定吧！\n\n由于圣诞老人的业务范围不包括服装设计及人体测量，尺码全凭大胆推测，如果不合身，望见谅。\n新的一年：\n希望你拥有健康的身体、良好的饮食、充足的睡眠、有好心情。愿你有选择的自由，也有拒绝的勇气，也有随时停下来休息的底气。愿你的努力有所收获，烦恼都有出口，喜欢的事情永远不必因生活而放弃。 愿你按照自己喜欢的方式，度过接下来漫长而鲜活的一生。\n\n至于另一个表现不错的小孩，她也已经收到圣诞老人的叮嘱了，会努力锻炼身体、好好吃饭、好好睡觉的！所以你也放心吧，但是圣诞老人每年出门1次，所以如果你有力气还无聊的时候跟另一个表现好的小孩说说话吧，帮我叮嘱她向你学习，爱护身体。\n\n💌哦对了，这位卿卿小朋友，至于这次的圣诞祝福，它不是一份需要你回礼的礼物，也不附带任何任务和期待的！就像天上的星星一样，它只是恰好亮着，恰好有人看见，又恰好想把其中一颗送给你。真的只是因为我看到它们的时候，恰好想到了你，觉得你穿起来一定很好看。\n\n好啦，驯鹿已经在门外催我了，还有很多人的礼物没有送完，这次我是走审批手续过来的，压了很多礼物要送呢。\n\n要继续爬烟囱了，今晚确实没时间猛攻。\n\n最后祝你圣诞快乐Merry Christmas！\n\n请务必幸福，兰先生！\n圣诞老人要去下一站啦！🎅🏻",
  paper: 'pine',
  music: 'winter',
  photo: '',
  voice: '',
  musicFile: '',
  frames: [],
});
const maxCipher = 8 * 1024 * 1024;
const inlineMax = 700 * 1024;
const audioTypes = [
  'mpeg',
  'mp3',
  'mp4',
  'aac',
  'ogg',
  'opus',
  'wav',
  'x-wav',
  'webm',
  'x-m4a',
  'flac',
  'aiff',
  'x-aiff',
];
function allowedMedia(url, type) {
  if (typeof url !== 'string' || !url) return '';
  const prefix = url.match(/^data:([\w.+-]+)\/([\w.+-]+);base64,/);
  if (!prefix || prefix[1] !== type) return '';
  const options = type === 'image' ? ['jpeg', 'png', 'webp'] : audioTypes;
  return options.includes(prefix[2]) ? url : '';
}
function cleanCard(value) {
  if (!value || typeof value !== 'object') throw new Error('信件数据不完整。');
  const c = { ...defaultCard };
  for (const k of ['tag','to', 'from', 'date', 'plaque', 'message']) {
    if (typeof value[k] === 'string') c[k] = value[k];
  }
  if (['pine', 'champagne', 'rose'].includes(value.paper)) c.paper = value.paper;
  if (['winter', 'musicbox', 'silent', 'file'].includes(value.music)) c.music = value.music;
  if(Array.isArray(value.frames)){
    const frames=value.frames.slice(0,10).map(it=>({src:allowedMedia(it?.src,'image'),caption:String(it?.caption||'').slice(0,100)})).filter(it=>it.src)
    if(frames.length>=3)c.frames=frames
  }
  c.photo = allowedMedia(value.photo, 'image');
  c.voice = allowedMedia(value.voice, 'audio');
  c.musicFile = allowedMedia(value.musicFile, 'audio');
  return c;
}
function b64(bytes) {
  let str = '';
  for (let i = 0; i < bytes.length; i += 8192) str += String.fromCharCode(...bytes.subarray(i, i + 8192));
  return btoa(str).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function un64(s) {
  if (!s || !/^[a-zA-Z0-9_-]+$/.test(s)) throw new Error('链接中的密钥或内容不完整。');
  return Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (ch) => ch.charCodeAt(0));
}
async function compress(bytes) {
  if (typeof CompressionStream === 'undefined' || bytes.length < 600) return [0, bytes];
  const stream = new Blob([bytes]).stream().pipeThrough(new CompressionStream('gzip'));
  const small = new Uint8Array(await new Response(stream).arrayBuffer());
  return small.length < bytes.length ? [1, small] : [0, bytes];
}
async function sealCard(card) {
  if (!globalThis.crypto?.subtle)
    throw new Error('请通过 HTTPS 或本机 localhost 打开创建页，以便加密信件。');
  const clear = encoder.encode(JSON.stringify(cleanCard(card)));
  if (clear.length > maxCipher * 2) throw new Error('附件合计过大，请选用较短的音频。');
  const [format, payload] = await compress(clear);
  const key = await crypto.subtle.generateKey({ name: 'AES-GCM', length: 256 }, true, [
    'encrypt',
    'decrypt',
  ]);
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const cipher = new Uint8Array(
    await crypto.subtle.encrypt(
      { name: 'AES-GCM', iv, additionalData: Uint8Array.of(1, format) },
      key,
      payload,
    ),
  );
  const bytes = new Uint8Array(cipher.length + 14);
  bytes.set([1, format]);
  bytes.set(iv, 2);
  bytes.set(cipher, 14);
  if (bytes.length > maxCipher) throw new Error('加密信件超过 8 MB，请缩短音频。');
  return { bytes, key: b64(new Uint8Array(await crypto.subtle.exportKey('raw', key))) };
}
async function unsealCard(bytes, rawKey) {
  if (!globalThis.crypto?.subtle) throw new Error('请用支持加密的浏览器在 HTTPS 下打开这封信。');
  if (bytes.length < 30 || bytes.length > maxCipher || bytes[0] !== 1 || bytes[1] > 1)
    throw new Error('信件数据不完整。');
  const key = await crypto.subtle.importKey('raw', un64(rawKey), 'AES-GCM', false, ['decrypt']);
  let plain = await crypto.subtle.decrypt(
    { name: 'AES-GCM', iv: bytes.slice(2, 14), additionalData: bytes.slice(0, 2) },
    key,
    bytes.slice(14),
  );
  if (bytes[1] === 1) {
    if (typeof DecompressionStream === 'undefined')
      throw new Error('请使用近期版本的浏览器打开这份压缩信件。');
    const stream = new Blob([plain]).stream().pipeThrough(new DecompressionStream('gzip'));
    const chunks = [];
    let size = 0;
    const reader = stream.getReader();
    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        size += value.length;
        if (size > maxCipher * 2) {
          await reader.cancel();
          throw new Error('信件超过读取范围。');
        }
        chunks.push(value);
      }
    } finally {
      reader.releaseLock();
    }
    plain = await new Blob(chunks).arrayBuffer();
  }
  return cleanCard(JSON.parse(decoder.decode(plain)));
}
function values() {
  return new URLSearchParams(location.hash.slice(1));
}
function getCardId() {
  const valuesInLink = values();
  return (
    valuesInLink.get('id') || (valuesInLink.has('p') ? (valuesInLink.get('k') || '').slice(-20) : 'winter')
  );
}
async function loadCard() {
  const params = values();
  if (!params.has('id') && !params.has('p')) return { ...defaultCard };
  try {
    let bytes;
    if (params.has('id')) {
      const id = params.get('id');
      if (!/^[a-zA-Z0-9_-]{22}$/.test(id)) throw new Error('贺卡编号有误。');
      const res = await fetch(new URL('./api/cards/' + id, location.href), {
        cache: 'no-store',
        referrerPolicy: 'no-referrer',
      });
      if (!res.ok || !res.headers.get('content-type')?.startsWith('application/octet-stream'))
        throw new Error('这张贺卡暂时无法读取，请检查网络和链接。');
      bytes = new Uint8Array(await res.arrayBuffer());
    } else {
      if (params.get('p').length > Math.ceil((inlineMax * 4) / 3) + 2)
        throw new Error('链接过长或不完整。');
      bytes = un64(params.get('p'));
    }
    return await unsealCard(bytes, params.get('k'));
  } catch (error) {
    throw new Error(
      error.name === 'OperationError' ? '信件密钥不匹配。请重新复制完整的专属链接。' : error.message,
    );
  }
}
async function createShareLink(card) {
  const { bytes, key } = await sealCard(card);
  const link = new URL(location.href);link.search='';
  let storage = false;
  if(false)try {
    const probe = await fetch('./api/card-storage', { cache: 'no-store' });
    if (probe.ok && probe.headers.get('content-type')?.includes('application/json'))
      storage = (await probe.json()).version === 1;
  } catch {
    /* Static hosts support portable envelopes. */
  }
  let params;
  if (storage) {
    const res = await fetch('./api/cards', {
      method: 'POST',
      headers: { 'Content-Type': 'application/octet-stream' },
      body: bytes,
    });
    if (!res.ok)
      throw new Error(
        res.status === 429 ? '创建得有些频繁，请稍后再试。' : '信件暂时没有保存成功，请重试。',
      );
    const { id } = await res.json();
    if (!/^[a-zA-Z0-9_-]{22}$/.test(id)) throw new Error('服务器返回的贺卡编号有误。');
    params = new URLSearchParams({ id, k: key });
  } else {
    if (bytes.length > inlineMax)
      throw new Error(
        '此静态版本支持约 700 KB 的加密贺卡。请缩短音频，或在支持信件存储的版本中制作大附件贺卡。',
      );
    params = new URLSearchParams({ p: b64(bytes), k: key });
  }
  link.hash = params;
  return { url: link.href, portable: !storage };
}

function element(tag, cls, text) {
  const item = document.createElement(tag);
  if (cls) item.className = cls;
  if (text !== undefined) item.textContent = text;
  return item;
}
function letterPaper(card) {
  const paper = element('article', 'letter-sheet paper-' + card.paper);
  paper.setAttribute('aria-label', '专属祝福信');
  const heading = element('div', 'letter-head');
  heading.append(
    element('span', 'letter-sprig', '❧'),
    element('i', 'letter-rule'),
    element('span', 'letter-dateline', card.date || 'Christmas Eve'),
  );
  flourish(paper, heading);
  const scroll = element('div', 'letter-scroll');
  scroll.tabIndex = 0;
  const salutation = element('h2', 'letter-to', card.to || '亲爱的你');
  scroll.append(
    salutation,
    element('div', 'letter-message', card.message),
    element('div', 'letter-sign', card.from || ''),
  );
  if (card.photo) {
    const img = element('img', 'letter-photo');
    img.src = card.photo;
    img.alt = '随信寄来的纪念照片';
    scroll.append(img);
  }
  if (card.voice) {
    const voice = element('audio', 'letter-voice');
    voice.controls = true;
    voice.preload = 'metadata';
    voice.src = card.voice;
    voice.setAttribute('aria-label', '播放随信寄来的语音祝福');
    scroll.append(voice);
  }
  paper.append(heading, scroll);
  return paper;
}
let activeLetter;
function showLetter(card, onClose = () => {}) {
  if (activeLetter) return;
  const prev = document.activeElement;
  const modal = element('dialog', 'letter-dialog');
  modal.setAttribute('aria-label', '圣诞来信');
  const stage = element('div', 'letter-stage');
  const envelope = element('div', 'letter-envelope');
  const interior = element('div', 'envelope-inside');
  const flap = element('div', 'envelope-flap');
  const address = element('div', 'envelope-address', '致 ' + (card.to || '亲爱的你'));
  const face = element('div', 'envelope-face');
  const seal = element('button', 'wax-seal');
  imprint(seal);
  const fiber=document.createElement('canvas');fiber.width=fiber.height=128;
  const ctx=fiber.getContext('2d');
  for(let i=0;i<6400;i++){
    ctx.strokeStyle=i%2?'#fffbe72a':'#773d1610';ctx.beginPath();
    const x=Math.random()*128,y=Math.random()*128;
    ctx.moveTo(x,y);ctx.lineTo(x+Math.cos(i)*4,y+Math.sin(i)*3);ctx.stroke();
  }
  envelope.style.setProperty('--fibres','url('+fiber.toDataURL()+')');
  seal.type = 'button';
  seal.setAttribute('aria-label', '轻触火漆，打开信封');
  const paper = letterPaper(card);
  paper.inert = true;
  paper.setAttribute('aria-hidden', 'true');
  const close = element('button', 'letter-close', '收起信件');
  close.type = 'button';
  close.hidden = true;
  const instruction = element('p', 'letter-hint', '轻触火漆，拆开这封信');
  envelope.append(interior, flap, face, address, seal);
  envelope.addEventListener('click',e=>{if(!seal.contains(e.target)&&!seal.disabled)seal.click()});
  stage.append(envelope, paper, close, instruction);
  modal.append(stage);
  document.body.append(modal);
  activeLetter = modal;
  let opened = false,
    closing = false;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finish = () => {
    if (closing) return;
    closing = true;
    modal.classList.add('is-folding');
    paper.querySelector('audio')?.pause();
    setTimeout(
      () => {
        modal.close();
        modal.remove();
        activeLetter = null;
        if (prev?.isConnected) prev.focus({ preventScroll: true });
        onClose();
      },
      reduced ? 0 : 800,
    );
  };
  modal.addEventListener('cancel', (e) => {
    e.preventDefault();
    if (opened) finish();
  });
  seal.addEventListener('click', () => {
    if (opened) return;
    opened = true;
    seal.disabled = true;
    modal.classList.add('is-opening');
    instruction.textContent = '';
    setTimeout(
      () => {
        paper.inert = false;
        paper.removeAttribute('aria-hidden');
        close.hidden = false;
        paper.querySelector('.letter-scroll').focus({ preventScroll: true });
      },
      reduced ? 0 : 1000,
    );
  });
  close.addEventListener('click', finish);
  if(modal.showModal)modal.showModal();else{modal.setAttribute('open','');modal.style.zIndex='500';modal.style.position='fixed';modal.close=()=>modal.removeAttribute('open')}
  seal.focus({ preventScroll: true });
}

return {defaultCard,sealCard,unsealCard,getCardId,loadCard,createShareLink,letterPaper,showLetter};})();

mods.sound=(()=>{"use strict";
// Four-bar score. Detuned upper partials supply the chime, a band of air follows the wardrobe and the sleigh.
const chords = {
  invite: [62, 69, 74, 78],
  near: [62, 69, 73, 78],
  room: [62, 66, 69, 73],
  portal: [57, 64, 71, 76],
  quest: [55, 62, 71, 74],
  flight: [62, 69, 76, 81],
  lake: [59, 66, 71, 74],
  magic: [62, 66, 69, 74, 78, 81],
  letter: [55, 62, 71, 74],
  globe: [62, 69, 74, 78],
};
function score() {
  let mark=-1,wave=-1
  const bells=new Audio(); window.setSleigh=(src)=>{bells.src=src}; if(window.__bells)window.setSleigh(window.__bells)
  bells.preload='auto'
  function syncBells(time){
    if(mute||document.hidden||time>=19.99){if(!bells.paused)bells.pause();return}
    if(bells.readyState>0 && Math.abs(bells.currentTime-time)>.49)bells.currentTime=time
    bells.volume=(time>8.8&&time<12.4?.27:time>14.8&&time<18.2?.36:.75)
    if(bells.paused)bells.play().catch(()=>{})
  }
  document.addEventListener('visibilitychange',()=>{if(document.hidden)bells.pause()})

  let ctx,
    master,
    wind,
    crackle,
    mute = true,
    timer,
    step = 0,
    phase = 'invite',
    track,
    style = 'winter';
  function note(midi, amp = 0.05, length = 1.8, delay = 0) {
    if (!ctx || mute) return;
    const t = ctx.currentTime + delay;
    for (const [ratio, vol] of [
      [1, 1],
      [2.001, 0.18],
      [3.012, 0.045],
    ]) {
      const o = ctx.createOscillator(),
        g = ctx.createGain();
      o.frequency.value = 440 * 2 ** ((midi - 69) / 12) * ratio;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(amp * vol, t + 0.027);
      g.gain.exponentialRampToValueAtTime(0.0001, t + length);
      o.connect(g).connect(master);
      o.start(t);
      o.stop(t + length + 0.02);
    }
  }
  let windNoise;
  function makeWind() {
    const src = ctx.createBufferSource(),
      b = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate);
    const data = b.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (0.58 + 0.3 * Math.sin(2 * Math.PI * i / data.length));
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 460;
    wind = ctx.createGain();
    wind.gain.value = 0;
    windNoise=b;src.buffer = b;
    src.loop = true;
    src.connect(filter).connect(wind).connect(master);
    src.start();
    // Short irregular pops above a soft bed of embers, present only by the fire.
    const logs = ctx.createBufferSource();
    const ember = ctx.createBuffer(1, ctx.sampleRate * 7, ctx.sampleRate);
    const samples = ember.getChannelData(0);
    let amp = 0;
    for (let i = 0; i < samples.length; i++) {
      if (Math.random() < 10 / ctx.sampleRate) amp = 0.15 + Math.random() ** 3 * 0.76;
      amp *= Math.exp(-100 / ctx.sampleRate);
      samples[i] = (Math.random() * 2 - 1) * (amp + 0.028);
    }
    const damp = ctx.createBiquadFilter();
    damp.type = 'lowpass';
    damp.frequency.value = 2580;
    crackle = ctx.createGain();
    crackle.gain.value = 0;
    logs.buffer = ember;
    logs.loop = true;
    logs.connect(damp).connect(crackle).connect(master);
    logs.start();
  }
  function air() {
    if (!ctx || !wind) return;
    const gain = {
      flight: 0.13,
      invite: 0.09, approach: 0.1, near: 0.09, enter: 0.045, look: 0.012, flurry: 0.014,
      room: 0.014,
      portal: 0.16,
      quest: 0.04,
      lake: 0.035,
      globe: 0.009,
    };
    crackle.gain.setTargetAtTime(
      { look: 0.55, flurry: 0.53, room: 0.56, portal: 0.06 }[phase] || 0,
      ctx.currentTime,
      0.32,
    );
    wind.gain.setTargetAtTime(gain[phase] || 0, ctx.currentTime, 0.43);
  }
  function beat() {
    clearTimeout(timer);
    if (mute) return;
    const m = (chords[phase] || chords.globe).map(n => n + [0, -5, -7, 0][Math.floor(step / 8) % 4]);
    const lift = phase === 'magic' ? Math.min(1, step / 25) : 0;
    if (!track) {
      const v = phase === 'letter' ? 0.039 : 0.055 + lift * 0.042;
      const degrees = [2, -1, 3, 2, 1, -1, 0, -1, 1, 2, 3, -1, 2, 1, -1, -1, 0, 1, 2, -1, 3, 2, 1, -1, 2, 3, -1, 2, 1, 0, -1, -1];
      if (degrees[step % degrees.length] >= 0) note(m[degrees[step % degrees.length]] + (style === 'musicbox' ? 12 : 0), v * (0.75 + 0.25 * Math.sin(step * Math.PI / 8) ** 2), 2.4);
      if (step % 4 === 0) {
        note(m[0] - 12, 0.05, 3.2);
        note(m[1] - 12, 0.021, 3.8, 0.09);
      }
      if (lift > 0.25 && step % 2 === 0) note(m[4 + ((step % 3) % 2)], 0.038, 2, 0.14);
      if (phase === 'flight' && step % 4 === 1) {
        note(m[3] + 12, 0.015, 0.32);
        note(m[2] + 12, 0.011, 0.21, 0.19);
      }
      if (phase === 'room' && step % 5 === 2) note(m[1] + 12, 0.02, 0.34, 0.36);
    }
    step++;
    timer = setTimeout(
      beat,
      phase === 'magic' ? 525 - lift * 128 : phase === 'flight' ? 565 : phase === 'letter' ? 1150 : 935,
    );
  }
  function set(on) {
    if (on) {
      if (!ctx) {
        ctx = new AudioContext();
        master = ctx.createGain();
        master.connect(ctx.destination);
        makeWind();
      }
      master.gain.value = 0.61;
      ctx.resume().catch(() => {});
      track?.play().catch(() => {});
      air();
    } else {
      bells.pause();track?.pause();
      if (master) master.gain.value = 0;
    }
    mute = !on;
    beat();
  }
  return {
    set,
    note,
    blocked(){return !mute&&ctx?.state==="suspended"},
    wake(){if(!ctx||mute)return; if(ctx.state!=='running'){ctx.resume().catch(()=>{});beat()}track?.play().catch(()=>{})},
    hinge(close){
      if(!ctx||mute)return
      const t=ctx.currentTime,o=ctx.createOscillator(),g=ctx.createGain(),f=ctx.createBiquadFilter()
      o.type='sawtooth';o.frequency.setValueAtTime(close?141:85,t);o.frequency.linearRampToValueAtTime(close?78:147,t+.53)
      f.type='lowpass';f.frequency.value=570
      g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.035,t+.22);g.gain.exponentialRampToValueAtTime(.0001,t+.72)
      o.connect(f).connect(g).connect(master);o.start(t);o.stop(t+.76)
      if(close)note(40,.095,.16,.66)
    },
    rustle(){
      if(!ctx||mute)return
      for(let i=0;i<4;i++){
        let o=ctx.createBufferSource(),g=ctx.createGain(),f=ctx.createBiquadFilter(),t=ctx.currentTime+i*.089
        o.buffer=windNoise;f.type='bandpass';f.frequency.value=1880+260*i
        g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.085,t+.05);g.gain.exponentialRampToValueAtTime(.0001,t+.26)
        o.connect(f).connect(g).connect(master);o.start(t,i*.56,.28)
      }
    },
    bark(){
      if(!ctx||mute)return
      for(let j=0;j<2;j++){
        const at=ctx.currentTime+.3*j, o=ctx.createOscillator(),filter=ctx.createBiquadFilter(),amp=ctx.createGain()
        o.type='triangle';o.frequency.setValueAtTime(238+17*j,at)
        o.frequency.exponentialRampToValueAtTime(459+42*j,at+.032);o.frequency.exponentialRampToValueAtTime(173,at+.155)
        filter.type='bandpass';filter.frequency.value=830;filter.Q.value=.79
        amp.gain.setValueAtTime(.0001,at);amp.gain.linearRampToValueAtTime(.19,at+.028)
        amp.gain.exponentialRampToValueAtTime(.0001,at+.18);o.connect(filter).connect(amp).connect(master);o.start(at);o.stop(at+.19)
      }
    },
    snowstep(amp){
      if(!ctx||mute)return
      const at=ctx.currentTime
      const clip=ctx.createBufferSource(),v=ctx.createGain(),f=ctx.createBiquadFilter()
      clip.buffer=windNoise;clip.playbackRate.value=.42
      f.type='lowpass';f.frequency.setValueAtTime(2140,at);f.frequency.exponentialRampToValueAtTime(180,at+.26)
      v.gain.setValueAtTime(0,at);v.gain.linearRampToValueAtTime(amp,at+.032);v.gain.exponentialRampToValueAtTime(.0001,at+.35)
      clip.connect(f).connect(v).connect(master);clip.start(at);clip.stop(at+.39)
    },
    flying(t){
      syncBells(t)
      if(!ctx||mute)return
      let k=Math.floor(t*2.65)
      if(k!==mark){
        mark=k
        const inside=t>8.9&&t<12.6
        wind.gain.setTargetAtTime(inside?.032:t>14.6&&t<18.13?.045:t>13?.086:.21+.064*Math.sin(t*3),ctx.currentTime,.19)
        if(!inside&&t<14||k%3===0){
          note(k%2?98:95,.012,.36);note(k%2?102:107,.007,.21,.071)
        }
      }
      let nn=t<8.54?0:t<12.68?1:t<14.0?2:3
      if(nn!==wave){wave=nn;
        if(nn===1)[88,90,93].forEach((v,i)=>note(v,.034,.85,i*.17))
        if(nn===2)[50,57,62,66,69,76,81,86,90].forEach((v,i)=>note(v,.058,4.5,i*.083))
        if(nn===3){note(93,.028,1);note(95,.023,1.3,.38)}
      }
    },
    phase(v) {
      if(!bells.paused)bells.pause();mark=-1;wave=-1
      phase = v === 'look' || v === 'flurry' ? 'room' : v;
      step = 0;
      air();
    },
    configure(c) {
      style = c.music;
      if (style === 'file' && c.musicFile) {
        track = new Audio(c.musicFile);
        track.loop = true;
        track.volume = 0.36;
      }
    },
  };
}

return {score};})();

mods.parcel=(()=>{"use strict";
// The editor and the animated scene use the same folded box, gold foil and ribbon.
const {PI,cos,sin,min,max}=Math
const tagName=card=>String(card.tag||'').trim()||String(card.to||'').trim()
function foilName(g,name,r){
  if(!name)return
  g.save();g.textAlign='center';g.textBaseline='middle'
  const letters=Array.from(name)
  let size=r*.43
  const face=' "Snell Roundhand","Apple Chancery","Kaiti SC",KaiTi,"STKaiti",Georgia,serif'
  g.font='italic 600 '+size+'px'+face
  const length=g.measureText(name).width
  const two=length>r*2.13&&letters.length>=5
  const lines=two?[letters.slice(0,Math.ceil(letters.length/2)).join(''),letters.slice(Math.ceil(letters.length/2)).join('')]:[name]
  size*=min(1,(two?.96:1.17)*r/max(...lines.map(x=>g.measureText(x).width)))
  g.font='italic 600 '+size+'px'+face
  g.fillStyle='#542817';g.shadowBlur=.55;g.shadowColor='#fff7c9';g.shadowOffsetY=.7
  lines.forEach((s,i)=>g.fillText(s,0,r*.053+(i-(lines.length-1)/2)*size*1.06,r*1.14))
  g.restore()
}
function linear(g,x,y,x2,y2,colors){
 const f=g.createLinearGradient(x,y,x2,y2)
 colors.forEach((v,i)=>f.addColorStop(i/(colors.length-1),v));return f
}
function layer(w,h,painter){
 const a=document.createElement('canvas');a.width=w*3;a.height=h*3
 const g=a.getContext('2d');g.scale(3,3);painter(g);return a
}
let seed=31
const rand=()=>((seed=seed*16807%2147483647)/2147483647)
let fibers
function textile(g,x,y,w,h,factor){
 if(!fibers)fibers=layer(88,88,b=>{
   for(let i=0;i<13500;i++){
     const px=rand()*88,py=rand()*88
     b.fillStyle=rand()<.5?'#ffe2a472':'#30080b68'
     b.fillRect(px,py,.3+rand()*.73,.27+rand()*.33)
   }
   for(let i=0;i<2100;i++){
     const px=rand()*88,py=rand()*88
     b.strokeStyle=i%2?'#fffff185':'#31070e6e';b.lineWidth=.19
     b.beginPath();b.moveTo(px,py);b.lineTo(px+rand()*2,py+rand()*2-1);b.stroke()
   }
 })
 g.save();g.globalAlpha*=factor;g.scale(1/3,1/3)
 g.fillStyle=g.createPattern(fibers,'repeat');g.fillRect(x*3,y*3,w*3,h*3);g.restore()
}
function medal(g,r,name){
 g.save();g.scale(r/50,r/50);g.lineJoin='round'
 const s=new Path2D()
 for(let j=0;j<10;j++){
   const a=j*PI/5-PI/2,R=j%2?27:50
   s.lineTo(cos(a)*R,sin(a)*R)
 }
 s.closePath()
 g.shadowColor='#230806a1';g.shadowOffsetX=3;g.shadowOffsetY=5;g.shadowBlur=7
 g.fillStyle='#95541e';g.translate(0,1.45);g.fill(s);g.translate(0,-1.45)
 g.shadowColor='transparent'
 g.fillStyle=linear(g,-39,-24,40,31,['#e7ad4a','#f4cc77','#fff0b8','#efbf61','#ffe6a2']);g.fill(s)
 g.strokeStyle='#fff1bb';g.lineWidth=1.12;g.stroke(s)
 g.save();g.scale(.913,.913);g.lineWidth=.6;g.strokeStyle='#a8662991';g.stroke(s);g.restore()
 g.save();g.clip(s);textile(g,-50,-50,100,100,.21);g.restore()
 g.beginPath();g.arc(0,-34,2.7,0,2*PI);g.fillStyle='#6c330d';g.fill();g.stroke()
 foilName(g,name,50);g.restore()
}
// These coordinates are in the original 1672 x 941 photograph, relative to
// the supporting cream parcel. Its top and the red lid share a single horizon.
function createBox(art){
 const outline=new Path2D('M959 782 L1016 754 Q1002 740 1025 726 Q1044 699 1072 738 L1114 739 C1141 711 1163 721 1161 741 L1315 755 L1315 819 L1234 874 L959 846Z')
 const loop=new Path2D('M1084 759 Q1120 713 1148 724 Q1172 736 1154 758 Q1142 771 1084 765Z')
 const tail=new Path2D('M1086 762 L1129 758 L1180 772 L1208 786 1182 784 1184 799 1111 782 1086 768Z')
 const tagPlate=document.createElement('canvas')
 tagPlate.width=tagPlate.height=336
 const ink=tagPlate.getContext('2d')
 let previous=null
 function drawLabel(g,label){
   if(previous!==label){
     ink.setTransform(3,0,0,3,168,168);ink.clearRect(-56,-56,112,112)
     medal(ink,46,label);previous=label
   }
   g.save();g.translate(1061,816);g.rotate(.14)
   g.drawImage(tagPlate,-56,-56,112,112);g.restore()
 }
 function texture(g,shape){
   g.save();g.clip(shape)
   g.drawImage(art,953,706,369,176,953,706,369,176);g.restore()
 }
 return (g,label,pull=0)=>{
   g.save();g.translate(-1137,-794)
   // Separate the right-hand loop from the lid as the knot loosens.
   if(pull>0){
     g.save()
     g.clip(new Path2D('M944 703H1100V737L1169 743V703H1330V890H944Z'))
     texture(g,outline)
     g.restore()
   }else texture(g,outline)
   if(pull>0){
     // The right loop gives way as the trailing ribbon follows the fingers.
     g.save();g.translate(1085,762)
     g.transform(1+.61*pull,-.21*pull,.03*pull,1-.59*pull,0,0)
     g.translate(-1085,-762);texture(g,loop);g.restore()
     g.save();g.translate(1086,764);g.rotate(-.36*pull)
     g.scale(1+.42*pull,1);g.translate(-1086,-764);texture(g,tail);g.restore()
   }
   drawLabel(g,label)
   g.restore()
 }
}

return {tagName,foilName,medal,createBox};})();

mods.present=(()=>{"use strict";
const {createBox,tagName} = mods.parcel;
const {min,max,sin,PI}=Math
const mix=(a,b,t)=>a+(b-a)*t
const ease=t=>(t=min(1,max(0,t)),t*t*(3-2*t))
function present(c,A,card,hand,glow,sparkle){
 const paint=createBox(A.wrapped),spot=document.getElementById('name-star')
 function parcel(x,y,k,t,now,waiting,roll=0){
   const label=tagName(card)
   c.save();c.translate(x,y);c.rotate(roll);c.scale(k,k)
   const release=ease((t-1.28)/.54)
   paint(c,label||(waiting?'写名字':''),ease(t/1.04)*(1-release))
   if(waiting){
     sparkle(-47,0,4+5*sin(now*2.2)**2)
     sparkle(13,-56,4+4*sin(now*2.5)**2)
     if(spot){
       const m=c.getTransform(),p=m.transformPoint(new DOMPoint(-75,22))
       const key=[p.x,p.y,c.canvas.width,c.canvas.height,k,label].join('/')
       if(spot.dataset.layout!==key){
         spot.dataset.layout=key
         spot.style.left=p.x*100/c.canvas.width+'%';spot.style.top=p.y*100/c.canvas.height+'%'
         spot.style.width='max(44px,'+Math.hypot(m.a,m.b)*95*100/c.canvas.width+'vw)'
         spot.setAttribute('aria-label',label?'修改星牌上的名字，当前为'+label:'在星牌上写名字')
       }
     }
   }
   c.restore()
 }
 function held(w,h,t){
   const pull=ease(t/1.04),release=ease((t-.95)/.33)
   const k=min(w*.76/358,h*.51/162)*(1+.038*sin(PI*pull))
   return [w*.5+k*(15*pull-7*release),h*.54+k*(6*pull+9*release),k,-.078+.052*pull+.036*release]
 }
 function shot(T,now,w,h){
   const approach=ease((T+2.32)/1.12),lift=ease((T+1.1)/1.09),pull=ease(T/1.04)
   const room=ease((T-.01)/.43),grip=ease((T+1.2)/.52)
   const scale=max(w/1660,h/928),rest=max(scale,w/825)
   const z=mix(mix(scale,rest,approach),scale,lift)
   const x=min(1669-w/(2*z),max(w/(2*z)+1,mix(875,1107,approach)-115*lift-278*pull))
   const y=min(937-h/(2*z),max(h/(2*z)+1,mix(477,704,approach)-72*lift))
   const [hx,hy,hk,roll]=held(w,h,T)
   const X=mix(w/2+(1137-x)*z,hx,lift),Y=mix(h/2+(794-y)*z,hy,lift)-.027*h*sin(PI*lift),k=mix(z,hk,lift)
   if(room<1){
     c.save();c.globalAlpha*=1-room
     c.translate(w/2,h/2);c.scale(z,z);c.translate(-x,-y)
     c.drawImage(lift===0?A.wrapped:A.pile,0,0)
     if(lift>0&&lift<1){
       c.save();c.translate(1138,845);c.scale(1,.225);c.globalAlpha*=(1-lift)**2
       glow(0,0,209,'#200602bf');c.restore()
     }
     c.restore()
   }
   const drop=ease((T-1.24)/.43)
   if(grip>0&&drop<1)hand(false,X-(153+82*drop)*k,Y+15*k+.54*h*(1-grip)+h*.55*drop,.59*k,.12-.27*drop)
   if(T<1.28)parcel(X,Y,k,T,now,T===-1.2,roll*lift)
   if(grip>0&&drop<1){
     const reach=ease((T+.78)/.77),loose=ease((T-.97)/.5)
     hand(true,X+(174-214*reach+120*pull+104*loose)*k,Y+(29-74*reach+4*pull)*k+.67*h*(1-grip+loose),.57*k,.06-.13*pull)
   }
 }
 return {shot,parcel,held}
}

return {present};})();

mods.wardrobe=(()=>{"use strict";
// Doors are projected from the same pair of hinges for both visits.
// Each leaf has a distinct face, edge and reverse. Distances here are room units.
const {sin,cos,PI,abs,min,max,exp}=Math
const cap=x=>min(1,max(0,x)),s=(a,b,x)=>(x=cap((x-a)/(b-a)),x*x*(3-2*x))
const frac=x=>x-Math.floor(x),rnd=i=>frac(sin(i*34.671+2)*48653.54)
function panel(w,h,paint){
 const el=document.createElement('canvas');el.width=w;el.height=h;paint(el.getContext('2d'));return el
}
function wardrobe(c,A,hand,glow,sparkle,shimmer){
 const wood=A.oak
 const leaves=[-1,1].map(side=>[false,true].map(back=>panel(372,698,b=>{
   b.drawImage(wood,side<0?39:1139,174,357,693,0,0,372,698)
   b.fillStyle=back?'#35130b5a':'#27070842';b.fillRect(0,0,372,698)
   if(!back){
     const x=side<0?319:53
     b.save();b.beginPath();b.arc(x,365,23,0,PI*2);b.clip()
     b.drawImage(A.interior,side<0?1233:1273,365,27,29,x-27,338,54,58);b.restore()
     if(side<0){
       b.save()
       b.translate(182,194);b.scale(1.67,1.67);b.translate(-1266,-252)
       b.clip(new Path2D('M1263 213L1217 205L1219 187Q1226 163 1265 181Q1305 164 1310 187L1312 206L1300 207Q1353 249 1323 296Q1298 342 1239 316Q1180 281 1214 220L1221 210Z M1238 245Q1224 287 1268 285Q1307 284 1298 251L1282 255L1268 221L1250 248Z'),'evenodd')
       b.drawImage(A.interior,0,0);b.restore()
     }
   }
   if((side<0)!==back){b.save();b.globalCompositeOperation='source-atop';b.fillStyle='#1609031a';b.fillRect(0,0,372,698);b.restore()}
 })))
 const header=panel(770,186,b=>{
    b.clip(new Path2D('M1 108C130 140 193 39 278 61Q303 14 347 23Q386 -19 424 23Q470 16 494 61C575 41 649 139 769 108L749 166L714 172L714 185H50V172L20 165Z'))
    b.drawImage(wood,-383,0);b.fillStyle='#240a053b';b.fillRect(0,0,770,186)
 })
 const crystals=[0,1,2].map(k=>panel(84,84,b=>{
  b.translate(42,42);b.strokeStyle=['#fcf9ee','#f7fdff','#dbefff'][k];b.lineWidth=3.5;b.lineCap='round'
  for(let i=0;i<6;i++){b.rotate(PI/3);b.stroke(new Path2D('M0 0V-36M-8 -29L0 -22L8 -29M-9 -19L0 -12L9 -19'))}
 }))
 const puff=panel(132,132,b=>{
   const g=b.createRadialGradient(66,66,0,66,66,66);g.addColorStop(0,'#fff');g.addColorStop(.35,'#e5f5ff96');g.addColorStop(1,'#dfedff00');b.fillStyle=g;b.fillRect(0,0,132,132)
 })
 function squall(now,t,leak,open){
   const burst=s(.13,1.16,t),surge=exp(-(((t-1.25)/.41)**2))+.72*exp(-(((t-2.1)/.31)**2))
   c.save()
   // Particle launch points widen with the seam. Old flakes retain their trajectories.
   const n=96+Math.floor(505*burst)
   for(let i=0;i<n;i++){
     const q=rnd(411+i),fast=i>=96,rate=fast?.91+q*.82:.32+q*.34
     let a=frac(rnd(i+17)+(fast?t:now)*rate)
     if(fast&&t-a/rate<.26)continue
     const d=a*a,z=d*(.35+.65*a),side=i%2?1:-1,wind=fast?1:.36
     const slit=fast?s(.21,1.26,t-a/rate):0
     const X=side*(slit*(12+q*107)+wind*(43+414*q)*z)+a*(34*sin(4*a+i*3)+59*wind)
     const Y=(rnd(i+71)-.5)*(179+wind*z*725)+a*(53*sin(i+6*a)-57*wind)
     const r=(fast?.46:1)+q*1.27+wind*z*(i%13===0?23:6)
     const x=875+X,y=437+Y
     c.globalAlpha=min(1,a*7,(1-a)*6)*leak*(fast?.89:.78)
     if(i%13===0||(!fast&&i%7===0)){
       c.save();c.translate(x,y);c.rotate(7*a+i);c.drawImage(crystals[i%3],-r*1.5,-r*1.5,r*3,r*3);c.restore()
     }else if(fast&&i%4===0){
       c.strokeStyle='#f3fcff';c.lineWidth=min(2.7,r*.55);c.beginPath();c.moveTo(x,y);c.lineTo(x-X*d*.22,y-Y*d*.19);c.stroke()
     }else{
       c.fillStyle='#fff';c.beginPath();c.arc(x,y,r*.57,0,PI*2);c.fill()
     }
   }
   if(surge>.002){
     for(let j=0;j<28;j++){
       const a=frac(j*.617+t*.93),r=46+139*a
       c.globalAlpha=surge*sin(PI*a)*.29
       c.drawImage(puff,875+(j%2?-1:1)*a*a*(150+199*rnd(j))-r,430+sin(j*98+2.7*a)*(120+57*a)-r,r*2,r*2)
     }
   }
   c.restore()
 }
 return function cabinet(open,shine,leak,now,handIn,portal,t){
   const Y=252,H=370
   // Cover the original header and jambs with the carved continuous frame.
   c.drawImage(wood,410,169,715,704,711,246,328,378)
   c.fillStyle='#14060246';c.fillRect(711,246,328,378)
   c.drawImage(header,699,167,352,89)
   if(portal&&open>0){
     c.save();c.beginPath();c.rect(727,256,296,361);c.clip()
     let z=1+.094*s(.45,2.3,t)
     c.drawImage(A.winter,2,444,1769,440,875-718*z,435-180*z,1436*z,365*z)
     let g=c.createLinearGradient(727,0,1023,0)
     ;['#101632d1','#12215030','#00000000','#12215030','#101632da'].forEach((v,i)=>g.addColorStop(i*.25,v))
     c.fillStyle=g;c.fillRect(727,256,296,361)
     c.restore()
   }
   for(let side of [-1,1]){
     let a=open*(1.97+side*.024)+side*.059*sin(open*PI),cs=cos(a),sn=sin(a)
     const project=u=>{
        const f=510/(510-u*sn)
        return [875+side*(147-u*cs)*f,444+(Y-444)*f,H*f,f]
     }
     const back=cs<147/510*sn
     const img=leaves[side<0?0:1][back?1:0]
     const [edge,y,hh]=project(147)
     if(open<.002)c.drawImage(img,side<0?728:875,Y,147.1,H)
     else {
       c.save()
       const n=max(6,min(174,Math.ceil(abs(edge-(875+side*147))*1.07)))
       const reversed=(side===1)!==back
       for(let i=0;i<n;i++){
         let [x1,y1,h1]=project(147*i/n),[x2,y2,h2]=project(147*(i+1)/n)
         const k=reversed?n-i-1:i
         c.drawImage(img,k*372/n,0,372/n,698,min(x1,x2)-.16,(y1+y2)/2,abs(x2-x1)+.36,(h1+h2)/2)
       }
       const thick=sin(a)*10
       const g=c.createLinearGradient(edge-thick/2,0,edge+thick/2,0)
       g.addColorStop(0,'#371707');g.addColorStop(.4,portal?'#eadad3':'#ac5825');g.addColorStop(1,'#351305')
       c.fillStyle=g;c.fillRect(edge-thick/2,y,thick,hh)
       if(back){
         let x=875+side*147
         c.drawImage(wood,side===-1?399:1105,256,31,69,x-6,297,13,34)
         c.drawImage(wood,side===-1?399:1105,705,31,72,x-6,536,13,35)
       }
       c.restore()
     }
     const [knob,, ,f]=project(126)
     if(shine){shimmer(knob,445,43,43,now+side*.07);sparkle(knob+2,443,8+5*sin(now*4))}
     if(handIn>.001)hand(side>0,knob+side*4,448+(1-handIn)*441,.51*f,side*-.15)
   }
   if(leak>0){
     c.save();c.globalCompositeOperation='screen';c.globalAlpha=leak
     glow(875,448,158+open*155,open>.5?'#bddeff6b':'#a1cbff98')
     if(open<.16){
        c.globalAlpha=leak*(1-open/.16)*.83
        let ray=c.createLinearGradient(0,254,0,622)
        ray.addColorStop(0,'#a9ddff00');ray.addColorStop(.44,'#c4eeff');ray.addColorStop(.99,'#bbdfff00')
        c.fillStyle=ray;c.fillRect(874,258,2,358)
      }
     c.restore();squall(now,portal?t:0,leak,open)
   }
 }
}

return {wardrobe};})();

mods.parlour=(()=>{"use strict";
const {wardrobe} = mods.wardrobe;
const {present} = mods.present;
const {sin,cos,min,max,PI,exp,abs}=Math
const clamp=(n,a=0,b=1)=>max(a,min(b,n)),mix=(a,b,u)=>a+(b-a)*u,E=(a,b,t)=>{let k=clamp((t-a)/(b-a));return k*k*(3-2*k)}
function parlour(c,A,card,star,glow,sparkle){
 const skin=A.pet
 function hand(r,x,y,z,rot){
   c.save();c.translate(x,y);c.rotate(rot);c.scale(z,z)
   let wool=c.createLinearGradient(r?110:-230,346,r?327:-54,321)
   wool.addColorStop(0,'#0c2c32');wool.addColorStop(.46,'#1c5053');wool.addColorStop(1,'#0b3035');c.fillStyle=wool;c.beginPath()
   if(r){c.moveTo(137,304);c.lineTo(305,310);c.lineTo(1945,3600);c.lineTo(907,3600)}
   else {c.moveTo(-242,326);c.lineTo(-75,341);c.lineTo(-789,3700);c.lineTo(-1710,3700)}
   c.fill()
   if(r)c.drawImage(skin,1190,500,430,427,-62,-84,430,427)
   else c.drawImage(skin,590,500,410,428,-274,-69,410,428)
   c.restore()
 }
 function dog(type,x,y,w,r){
  const [l,t,b,h]=[[12,114,550,317],[585,55,510,427],[1114,0,541,496]][type]
  c.save();c.translate(x,y);c.rotate(r);c.drawImage(skin,l,t,b,h,-w/2,-w*h/b,w,w*h/b);c.restore()
 }
 // World distances stay in the same coordinates from the threshold to the wardrobe.
 const pulse=n=>.5-.5*cos(4.25*n)
 function shimmer(x,y,W,H,n){
   let v=pulse(n),q=(n*.61)%1
   c.save();c.translate(x,y);c.globalCompositeOperation='screen'
   c.globalAlpha=.17+.59*v;glow(0,0,W*.75,'#ffaf4070')
   c.beginPath();c.roundRect(-W/2,-H/2,W,H,W*.12);c.clip()
   let a=W*(q*1.7-.85),g=c.createLinearGradient(a-W*.21,-H*.08,a+W*.21,H*.08)
   ;['#ff9d2000','#ffda7135','#fff5acd0','#ffd35835','#ff9d2000'].forEach((k,i)=>g.addColorStop(i*.25,k))
   c.fillStyle=g;c.fillRect(-W,-H,W*2,H*2);c.restore()
 }
 const cabinet=wardrobe(c,A,hand,glow,sparkle,shimmer)
  function study(now){
   c.drawImage(A.interior,-539,24,2169,918)
   c.save();c.globalCompositeOperation='screen'
   c.globalAlpha=.67+.11*sin(now*8)+.13*sin(now*15.6)
   glow(348,552,319,'#ff730063');glow(349,585,99,'#ffb34788')
   for(let j=0;j<25;j++){
     let k=(.39*now+j*.371)%1;c.globalAlpha=.71*sin(PI*k)
     c.fillStyle='#ffcc51';c.fillRect(354+sin(j*4.1)*78+12*sin(k*11+j),602-k*143,2,3.1)
   }
   c.restore()
 }
 function contact(x,y,width,height,a){
   c.save();c.translate(x,y);c.scale(width,height);c.globalAlpha=a
   const g=c.createRadialGradient(0,0,0,0,0,1)
   g.addColorStop(0,'#1a0802');g.addColorStop(.48,'#270a04b8');g.addColorStop(1,'#270a0400')
   c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()
 }
 function lensFrame(time,keys){
   // C1 interpolation with zero tangent at a direction change.
   let slope=(k,j)=>{
     if(k<=0||k===keys.length-1)return 0
     let a=keys[k-1],b=keys[k],d=keys[k+1],v=(b[j]-a[j])/(b[0]-a[0]),u=(d[j]-b[j])/(d[0]-b[0])
     return u*v>0?2*u*v/(u+v):0
   }
   for(let i=1;i<keys.length;i++){
     let a=keys[i-1],b=keys[i],l=b[0]-a[0],f=clamp((time-a[0])/l)
     if(time<=b[0])return a.map((v,j)=>mix(v,b[j],f*f*(3-2*f))+l*f*(1-f)*((1-f)*slope(i-1,j)-f*slope(i,j)))
   }
   return keys[keys.length-1]
 }
 const {shot,parcel,held}=present(c,A,card,hand,glow,sparkle,shimmer)
 return function stage(s,t,now,w,h){
   let small=w/h<.84,ratio=w/h
   let T=({enter:-6.6,look:-5.8+min(t,4.6),gift:-1.2,unwrap:-1.2+1.2*E(0,1.08,t),play:min(8.75,t),chase:8.75,miss:8.75+min(2.92,t*.73),catch:11.67,escape:11.67+min(2.1,max(0,t-3.14)),room:13.77,inspect:13.77+min(8.6,t),snow:22.37,portal:22.37+t})[s]
   if(s==='enter')T=-6.6+.8*E(.6,2.26,t)
   let R=(a,b)=>E(a,b,T),wig=max(0,T-2.13)
   let bump=sin(wig*8)*exp(-wig*1.76)
   let [_,x,y,fw,fh]=lensFrame(T,[
    [-6.6,161,481,1410,885],[-5.8,187,490,1368,789],[-4.9,238,511,1321,738],[-4.13,453,541,1290,715],
    [-3.05,900,485,1240,718],[-2.25,1117,505,989,615],[-1.2,1182,623,771,450],
    [0,1142,562,824,492],[.72,small?987:1031,578,947,531],[1.64,1104,552,802,456],
    [2.28,1236,551,631,340],[2.61,1257,497,609,348],[3.81,1330,163,540,305],[4.1,1326,148,547,309],
    [4.64,1280,332,657,390],[5.35,1211,723,466,294],[5.75,1140,674,488,308],[6.39,1016,518,816,458],[7.11,1046,434,747,427],[7.77,888,340,1150,630],
    [8.75,410,436,618,362],[9.07,308,446,528,317],[9.71,-111,403,883,492],[10.08,79,339,581,324],[10.65,520,341,918,517],[11.22,764,393,1197,666],
    [11.67,875,433,1128,640],[12.09,875,437,446,258],[12.96,875,448,489,301],[13.77,875,433,531,387],
    [14.89,875,447,590,424],[15.83,854,392,508,363],[16.67,886,475,522,360],
    [17.82,875,449,674,462],[19.46,166,466,1117,634],[19.98,45,473,1082,637],
    [20.32,96,459,1016,607],[21.8,854,421,733,487],[22.37,875,437,537,403],[23.67,875,439,518,404],[24.07,873,439,469,352],[24.65,875,431,268,219],[25.35,875,435,130,112]
   ])
   const sneak=s==='escape'?E(0,3.14,t):0, pace=sin(PI*sneak)
   if(s==='escape'&&t<3.14){
     const d=.22*E(0,.62,t)+.28*E(.68,1.46,t)+.24*E(1.52,2.23,t)+.26*E(2.3,3.14,t)
     fw-=622*d;fh-=345*d
     x+=12*sin(PI*4*t/3.14)*pace;y+=9*cos(PI*8*t/3.14)*pace
   }else if(s==='escape'&&T>=11.67&&T<12.09){
     fw-=622*(1-R(11.67,12.09));fh-=345*(1-R(11.67,12.09))
   }
   if(small){
      x+=77*R(-2.55,-1.2)*(1-R(-1.2,0))-122*(1-R(-5.8,-4.72))
      x+=51*R(.66,1.1)*(1-R(1.1,1.6))
   }
   let sc=max(w/2127,h/885,min(w/fw,h/fh))
   if(small)sc=max(w/2127,h/885,h/(fh*1.36))
   const xt=1351-62*bump
   function path(v){
    let d=(a,b)=>E(a,b,v),fall=clamp((v-4.01)/1.28)
    let cx=mix(xt,1231,fall),cy=84+707*fall**2
    let g=d(5.32,6.28)
    cx-=235*g;cy-=251*g*g+22*sin(PI*g)
    cx+=89*d(6.28,7.15)-637*d(7.21,8.69)
    cy-=168*d(6.25,7.25)+43*d(7.25,8.74);cy+=71*d(7.2,8.75)-105*sin(d(7.21,8.68)*PI)
    let j=d(8.75,9.73),k=d(9.73,11.57)
    cx+=-581*j+1008*k+56*sin(2*PI*k)
    cy+=-53*j+105*k-164*sin(k*PI)+52*sin(j*2*PI)
    let rest=(d(5.65,6.11)*(1-d(8.72,9.1))+d(11.21,11.65)*(1-d(11.67,12.13)))
    cx+=rest*16*sin(now*2+(v-T)*2);cy+=rest*12*cos(now*2.8+(v-T)*3)
    return [cx,cy]
   }
   const [px,py]=path(T)
   const focus=R(3.05,3.83)*(1-R(11.12,11.6))
   let follow=small?focus:focus*(.81+.17*sin(T*3))
   let [pastX,pastY]=path(T-.085)
   x=mix(x,pastX,follow*(small?.96:.75));y=mix(y,pastY,follow*.8)
   let roll=(s==="portal"?.018*sin(t*7.4)*R(22.78,23.26)*(1-R(24.2,24.9)):0)+.017*sin(PI*4*t/3.14)*pace+clamp((px-pastX)*.00064,-.065,.065)*focus-.075*bump+.023*sin(R(1.52,2.16)*PI)-.033*sin(PI*R(19.94,21.71))
   const pad=abs(roll)*.52
   sc=max(sc,(w+2*h*pad)/2144,(h+2*w*pad)/904);x=clamp(x,-537+(w*.506+h*pad)/sc,1629-(w*.506+h*pad)/sc)
   y=clamp(y,25+(h*.505+w*pad)/sc,940-(h*.505+w*pad)/sc)
   c.save();c.translate(w*.5,h*.5);c.rotate(roll);c.scale(sc,sc);c.translate(-x,-y)
   study(now)
   if(wig>0&&wig<4){
    // Flex increasing toward tree-tip, rooted at the carpet.
    for(let i=0;i<579;i+=3){
      let off=(xt-1351)*(1-i/580)**1.52
      c.drawImage(A.interior,1429,i,513,3.15,1057,24+i*918/809,573+off*2.26,3.86)
    }
   }
   for(let [u,v] of [[1216,629],[1274,391],[1358,549],[1510,478],[1429,289]]){
     glow(u-67*bump*(1-v/665),v,51,'#feba3e2c')
   }
   let portal=T>=22.37&&s==='portal',open=R(13.98,14.91)*(1-R(16.99,17.76))+R(22.57,23.81)
   let leak=R(20.12,21.72)*(1-R(24.81,25.42))
   cabinet(open,s==='room'||s==='snow',leak,now,R(13.77,14.09)*(1-R(14.35,14.91))+R(16.48,17.19)*(1-R(17.58,18.15))+R(22.37,22.65)*(1-R(23.12,23.68)),portal,t)
   let dogX=515+321*R(.28,1.21)-409*R(7.23,8.73)-427*R(8.82,9.93)+573*R(10.13,11.59)
   if(T<.88||T>3.57){
     let awake=T>.31,run=(T>7.04&&T<11.8)||(T>.49&&T<.88)
     let dogY=777-(run?52*abs(sin(T*9)):0)
     contact(dogX,767,awake?163:205,36,run?.5:.8);contact(dogX,771,122,15,.64)
     if(!awake)dog(0,dogX,dogY,302+3*cos(3*now),0)
     else if(run){
       c.save();c.translate(dogX,dogY);if(T>7.15&&T<10.04)c.scale(-1,1);dog(1,0,0,277,.08*sin(12*T));c.restore()
     }else{
       c.save();c.translate(dogX,dogY);if(T<7.4||T>11)c.scale(-1,1);c.rotate(.017*sin(now*3));c.drawImage(A.cast,1014,4,458,458,-119,-236,236,236);c.restore()
     }
   }
   if(T<12.85){
     for(let j=37;j>0&&T>4.1;j--){
       const [a,b]=path(T-j*.006)
       c.fillStyle='rgba(255,214,122,'+(.65*(1-j/38))+')'
       c.beginPath();c.arc(a+sin(54*j)*j*.21,b+cos(j*9)*j*.2,2.6-j*.052,0,2*PI);c.fill()
     }
     const spin=R(11.7,12.62)
     let r=(47-21*R(6.1,7.4)+11*R(8,8.75)-15*R(8.82,9.59)+13*R(9.64,10)-10*R(10.08,11.4))*(1-R(12.48,12.86))
     c.save();c.translate(px,py);c.scale((1-.97*R(12.34,12.73))*(1-.74*abs(sin(PI*2*spin))),1)
     star(0,0,r,.34*bump+2.24*R(4,5.33)+PI*2*(R(5.4,6.19)+spin)+.09*sin(3*now));c.restore()
     if(s==='chase'||s==='catch')sparkle(px-15,py-12,8+17*pulse(now))
     if(T>4.66&&T<5.91)glow(px,834,99,'#ffbd4388')
   }
   const q=min(w/930,h/574)/sc
   // A single prop changes coordinate systems just once, on release.
   if(T< -2.32){
     contact(1250,745,141,21,.76);parcel(1250,692,.68,0,now,false)
   }
   const closeup=(T>=-2.32?1:0)*(1-R(1.28,1.85))
   if(closeup>0){
     c.save();c.setTransform(c.canvas.width/w,0,0,c.canvas.height/h,0,0)
     c.globalAlpha=closeup
     shot(T,now,w,h);c.restore()
   }
   if(T>=1.28&&T<3.35){
     const t=clamp((T-1.28)/.54),u=clamp((T-1.82)/.26)
     const drop=t*t,landing=sin(u*PI),roll=.29*t-.34*drop+.08*landing
     const [hx,hy,hk,turn]=held(w,h,1.28)
     const p=c.getTransform().inverse().transformPoint(new DOMPoint(hx*c.canvas.width/w,hy*c.canvas.height/h))
     const z=mix(hk/sc,.58,t),xx=mix(p.x,small?1229:1336,t*t)+18*landing,
           yy=mix(p.y,792,drop)-25*sin(t*PI)-21*landing
     if(drop>.26)contact(small?1229:1336,839,126,21,.68*drop)
     parcel(xx,yy,z,T,now,false,roll+turn*(1-t))
   }
   if(T>=.88&&T<2.23){
     const h1=R(.88,1.53),away=R(1.57,2.23)
     let dogSpan=min(w,h)/sc
     dog(2,mix(dogX,x-.17*dogSpan,h1)-.18*away*dogSpan,mix(753,y+dogSpan*(.31+away*.93),h1)-104*sin(h1*PI),mix(286,dogSpan*.72,h1),-.08+.15*h1)
   }
   if(T>1.72&&T<3.54){
     let k=R(1.72,2.31)*(1-R(2.63,3.54))
     hand(true,mix(x+131*q,1225-57*bump,k),547+(h/sc+120)*(1-k)+12*bump,(small?.59:.79),-.39*k)
   }
   if(T>7.08&&T<10.24){
     let reach=R(7.08,8.62)*(1-R(9.1,9.84)),grab=R(8.74,9.17)
     hand(true,x+q*(194-258*grab),y+q*(61-104*grab+(1-reach)*h/sc/q),1.24*q,-.1-.15*grab)
   }
   if(T>10.54&&T<13.76){
     let cup=.46*R(10.98,11.67)+.54*sneak,grab=R(11.7,12.31),sep=R(12.79,13.67)
     const delta=(144-57*sneak-82*grab+106*sep)*q
     let down=((small?680:398)*(1-cup)+12+1.14*h/sc/q*sep)*q
     hand(false,875-delta,452+down,1.16*q,-.19-.16*sep)
     hand(true,875+delta,452+down,1.16*q,.13+.21*sep)
   }
   c.restore()
   // Speed lines follow the projected tangent and fade as soon as the star hovers.
   if(T>4.1&&T<11.64&&s!=='chase'){
    const dx=px-pastX,dy=py-pastY,force=clamp((Math.hypot(dx,dy)-9)/42)*(1-R(11.27,11.55))
    if(force>.01){
     c.save();c.globalCompositeOperation='screen'
     const tx=w/2+(px-x)*sc,ty=h/2+(py-y)*sc
     for(let j=0;j<82;j++){
       const a=j*2.39996,v=(j*.631+now*1.8)%1
       const X=w*(.5+.66*cos(a)),Y=h*(.5+.66*sin(a))
       const u=.49+v*.56
       const ax=mix(tx,X,u),ay=mix(ty,Y,u)
       const bx=ax+(X-tx)*.285*force-dx*.32,by=ay+(Y-ty)*.285*force-dy*.32
       let g=c.createLinearGradient(ax,ay,bx,by);g.addColorStop(0,'#fff2cf00');g.addColorStop(.82,'#ffde9e');g.addColorStop(1,'#fff9e600')
       c.globalAlpha=force*.91*sin(v*PI);c.strokeStyle=g;c.lineWidth=min(w,h)/510*(.8+j%5*.56);c.beginPath();c.moveTo(ax,ay);c.lineTo(bx,by);c.stroke()
     }
     c.restore()
    }
   }
   // A flake floats past our shoulder before we turn back.
   if(T>19.32&&T<21.74){
     let v=R(19.32,21.74)
     for(let j=0;j<11;j++){
       let b=clamp(v*1.7-j*.061)
       c.save();c.translate(w*(1.12-1.3*b+.09*sin(j)),h*(.15+.76*b+.2*sin(j*11)));c.rotate(b*5+j)
       c.strokeStyle='#eff8ff';c.lineWidth=1.7;c.globalAlpha=sin(b*PI)
       let a=(j===0?22:10)*min(h,w)/520
       for(let i=0;i<6;i++){c.rotate(PI/3);c.beginPath();c.moveTo(0,0);c.lineTo(0,a);c.moveTo(-a*.24,a*.87);c.lineTo(0,a*.6);c.stroke()}c.restore()
     }
   }
 }
}

return {parlour};})();

mods.passage=(()=>{"use strict";
// One continuous camera ride in a stack of moving paper planes.
// Coordinates are measured in multiples of frame height, with a separate cockpit.
const {sin,cos,min,max,PI,exp,abs,pow}=Math,TAU=PI*2
const rand=n=>(sin(n*152.21+6.1)*48193.122%1+1)%1
const cut=n=>max(0,min(1,n)),ramp=(a,b,t)=>{let f=cut((t-a)/(b-a));return f*f*(3-2*f)}
const bell=(x,d)=>Math.exp(-x*x/d/d)
function texture(w,h,paint){let a=document.createElement('canvas');a.width=w;a.height=h;paint(a.getContext('2d'));return a}
function spot(g,x,y,r,color){
 let f=g.createRadialGradient(x,y,0,x,y,r);f.addColorStop(0,color);f.addColorStop(1,'transparent')
 g.fillStyle=f;g.fillRect(x-r,y-r,2*r,2*r)
}
function circle(g,x,y,r,color){
 g.fillStyle=color;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()
}
function grain(g,w,h,k=27){
 const v=g.createImageData(w,h);let s=1717
 for(let i=0;i<v.data.length;i+=4){s=s*16807%2147483647;v.data[i]=v.data[i+1]=v.data[i+2]=s%255;v.data[i+3]=k}
 g.putImageData(v,0,0)
}
function passage(c,A,tree,star,reduce=false){
 const W=720
 const sky=texture(2100,1160,g=>{
  const f=g.createLinearGradient(0,0,0,1120)
  for(let [at,col] of [[0,'#040d24'],[.27,'#0a1b39'],[.51,'#293d63'],[.77,'#8a9fbb'],[1,'#f2d4bd']])f.addColorStop(at,col)
  g.fillStyle=f;g.fillRect(0,0,2100,1160)
  g.globalCompositeOperation='screen'
  for(let k=0;k<17000;k++){
   let x=rand(k+31)*2100,y=rand(k)*935
   if(k>3650)y=434-.36*(x-910)+80*sin(x*.0038)+(rand(k+20)+rand(k+76)+rand(k+386)-1.5)*(57+174*rand(k+11))
   let a=rand(k+87)**4
   g.globalAlpha=.15+a*.63
   if(k%7===0)spot(g,x,y,rand(k+63)*54,k%3?'#6599fd13':'#fec8ac20')
   circle(g,x,y,.23+rand(k+34)**5*1.2,k%6?'#e1ecff':'#ffdba7')
  }
 })
 const noise=texture(256,256,g=>grain(g,256,256,48)),pat=c.createPattern(noise,'repeat')
 const moon=texture(400,400,g=>{
   g.beginPath();g.arc(200,200,196,0,TAU);g.clip()
   g.fillStyle='#fff0c6';g.fillRect(0,0,400,400)
   // Sample blank paper above the silhouette, keeping all characters off the moon.
   g.globalAlpha=.63;g.drawImage(A.ride,1118,510,230,65,0,0,400,400)
   g.globalAlpha=.55;g.translate(200,200);g.rotate(PI*.38);g.drawImage(A.ride,1135,681,178,58,-300,-300,600,600)
   g.globalAlpha=.55;spot(g,-15,-35,239,'#fffbed')
 })
 const at=(i,x,y,w,h)=>c.drawImage(A.cloud,0,[0,440,638][i],1672,[430,190,303][i],x,y,w,h)
 const wraps=[0,1,2].map((q)=>texture(1240,512,g=>{
   g.drawImage(A.cloud,0,[0,440,638][q],1672,[430,190,303][q],0,0,1240,406)
   let mask=g.createLinearGradient(0,210,0,398);mask.addColorStop(0,'#fff');mask.addColorStop(1,'#fff0')
   g.globalCompositeOperation='destination-in';g.fillStyle=mask;g.fillRect(0,0,1240,512)
 }))
 const hoof=new Path2D('M320 362 L495 356 Q517 455 464 493 L433 707 320 707 Z')
 const other=new Path2D('M551 355 L669 357 682 708 523 708 565 532 568 489 Q543 444 551 355')
 const fore=new Path2D('M455 432 L582 425 568 570 464 573 Z')
 const trunk=new Path2D('M355 216H680V437Q645 452 585 431L563 462Q523 485 480 458L455 436 367 450Z')
 const head=new Path2D('M310 0H750V192L626 212 573 239Q525 202 465 235L394 224 312 204Z')
 function stag(x,y,m,p,side,bank,air){
  const step=sin(p),swing=sin(p+1.1)
  c.save();c.translate(x,y);c.rotate(bank*.59+side*.01+.016*step)
  c.scale(m*(side===1?-1:1),m);c.translate(-527,-302)
  function limb(cl,ox,oy,rot,k=1){
    c.save();c.translate(ox,oy);c.rotate(rot);c.scale(1,k);c.translate(-ox,-oy);c.clip(cl)
    c.drawImage(A.team,316,0,425,708,316,0,425,708);c.restore()
  }
  limb(fore,519,430,.084*step,.7+.24*sin(p-1.1))
  limb(hoof,456,402,.136*swing,.776+.19*step+.025*air)
  limb(other,598,403,.14*sin(p+3.54),.765+.20*sin(p-2.5)+.028*air)
  limb(trunk,530,329,0)
  limb(head,526,215,.037*swing+.019*bank*side,1+.024*step)
  c.restore()
 }
 function cord(a,b,x,y,p,s){
  let g=c.createLinearGradient(a,b,x,y);g.addColorStop(0,'#bc6917');g.addColorStop(.38,'#ffdc7f');g.addColorStop(.8,'#efac38');g.addColorStop(1,'#fef0ac')
  c.beginPath();c.moveTo(a,b);c.quadraticCurveTo((a+x)/2,(b+y)/2+16*s+6*sin(p),x,y)
  c.lineWidth=6*s;c.strokeStyle='#48231c';c.stroke();c.strokeStyle=g;c.lineWidth=4.6*s;c.stroke()
 }
 function sparkle(x,y,r){
   c.save();c.translate(x,y);c.scale(r,r);c.fillStyle='#fff5dc';c.beginPath()
   c.moveTo(0,-1);for(let i=0;i<4;i++){c.quadraticCurveTo(.046,-.046,.65,0);c.rotate(PI/2)}
   c.fill();c.restore()
 }
 // Independent cut-paper actors for both side views. Runners, reins and hooves
 // share the same local frame even when the camera swings around to the moon.
 const vehicle=texture(695,465,g=>g.drawImage(A.cast,85,475,695,465,0,0,695,465))
 const deer=texture(615,465,g=>g.drawImage(A.cast,941,474,615,465,0,0,615,465))
 const shade=a=>texture(a.width,a.height,g=>{
   g.drawImage(a,0,0);g.globalCompositeOperation='source-in'
   let v=g.createLinearGradient(40,0,138,440);v.addColorStop(0,'#201932');v.addColorStop(1,'#553643');g.fillStyle=v;g.fillRect(0,0,a.width,a.height)
 })
 const dark=[shade(vehicle),shade(deer)]
 function profile(x,y,k,t,angle,night){
   let a=night?dark[0]:vehicle,b=night?dark[1]:deer
   c.save();c.translate(x,y);c.rotate(angle);c.scale(k,k)
   c.save();c.translate(-605,-190+14*sin(6*t));c.rotate(.031*cos(t*7));c.drawImage(a,0,0,565,379);c.restore()
   for(let j=0;j<2;j++){
    let p=t*8+j*1.93,u=115+j*255+13*sin(p),v=-54-26*j+31*sin(p)
    c.save();if(!j)c.globalAlpha*=.86
    c.strokeStyle=night?'#472e2a':'#ffcf83';c.lineWidth=6
    c.beginPath();c.moveTo(-92,1+14*sin(6*t));c.quadraticCurveTo(12,85+35*sin(p),u+62,v+21);c.stroke()
    c.translate(u,v);c.rotate(.09*sin(p+.5));c.scale(.69+j*.045,.69+j*.045)
    c.drawImage(b,-303,-230)
    c.restore()
   }
   c.restore()
 }
 const galaxy=texture(1910,700,g=>{
    g.globalCompositeOperation='lighter'
    for(let i=0;i<5600;i++){
      let a=rand(i+4)*1910,b=364-195*sin(.0023*a-1.5)+(rand(i+70)+rand(i+93)+rand(i+41)-1.5)*(28+134*rand(i+73))
      if(i%9===1)spot(g,a,b,13+rand(i)*39,i%2?'#699fee14':'#f6c89813')
      g.globalAlpha=.25+.68*rand(i+89);circle(g,a,b,.32+rand(i+245)**5*1.05,i%5?'#e4eeff':'#ffda99')
    }
 })
 // The waterline, moonlight and island reflections are painted in the same projection.
 const shore=texture(1774,440,g=>{
    g.drawImage(A.winter,0,0,1774,440,0,0,1774,440)
    const edge=g.createLinearGradient(0,0,0,100)
    edge.addColorStop(0,'#ffffff00');edge.addColorStop(.8,'#fffffffc');edge.addColorStop(1,'#fff')
    g.globalCompositeOperation='destination-in';g.fillStyle=edge;g.fillRect(0,0,1774,440)
 })
 function locationAt(v,mx){
    const near=ramp(18.1,20.61,v),fall=ramp(18.23,20.28,v),mobile=cut((610-mx)/460)
    const scale=(.61+.59*near+.26*fall*fall)*(1-.32*mobile)
    const x=sin(2.1*v)*17*(1-fall)
    return [x,636-334*fall,scale]
 }
 // World objects are placed on the same track. Distances decrease without cutting.
 return function frame(t,w,h){
  const R=(a,b)=>ramp(a,b,t),xmax=W*w/h,D=min(1280,xmax),S=min(1,xmax/960),mx=xmax/2
  const long=R(14.72,15.75)*(1-R(17.48,18.78))
  const arc=R(10.36,10.74)*(1-R(12.51,12.91))
  const ascent=R(6.38,8.56)*(1-R(8.65,10.4))
  const up=R(2.1,6.7),dive=R(18.28,21.4),high=R(9,14.1),clear=R(11.9,13.55)
  const bank=reduce?0:.055*sin(2.6*t)*(1-R(2.8,4))-.123*bell(t-5.8,1.05)+.118*bell(t-8.1,1.15)-.084*bell(t-11,1.1)+.04*bell(t-18.6,1)
  const drift=sin(t*1.7)*.018*(1-R(4,6))+.11*bell(t-6,1.25)-.053*bell(t-9,1.65)+.018*sin(t*.84)
  let climb=bell(t-7.8,1.4)+.84*bell(t-11.45,1.66)
  const surge=R(0,1.6),rapid=reduce?.14:(1-.64*clear+.28*dive)
  const beat=10*t-2.3*max(t-11,0)+.66*sin(t*1.22)
  const jump=reduce?0:sin(beat-.5)*(6-3*high)
  let hor=351+up*64+climb*67+high*58-dive*317+jump*.58
  const lens=max(1.08,xmax/1860)
  c.save();c.scale(h/W,h/W);c.translate(mx,0)
  c.fillStyle='#101c39';c.fillRect(-mx,0,xmax,W)
  c.save();c.translate(0,360);c.rotate(bank);c.translate(0,-360)
  let x0=D*drift
  c.drawImage(sky,-1050*lens-x0*.31,hor-651,2100*lens,1160)
  if(t>11.4){
    c.save();c.globalAlpha=R(11.75,12.95)*(1-.74*long)*(1-R(18.1,19.6))
    c.globalCompositeOperation='screen';c.drawImage(galaxy,-945+31*(t-14),-172+hor-466,1910,721);c.restore()
  }
  let lunarX=(.077+.056*sin(t*.431))*D,lunarY=hor-307-23*high
  lunarX*=1-long;lunarY=lunarY*(1-long)+318*long
  let radius=min(80,xmax*.133)*(1-long)+min(269,xmax*.404)*long
  if(t>11.8){
   c.save();c.globalAlpha=R(11.8,12.63)
   spot(c,lunarX,lunarY,306,'#f2c8ac5c');spot(c,lunarX,lunarY,156,'#ffddb07a')
   spot(c,lunarX,lunarY,radius*1.68,'#ffe3ad80')
   c.drawImage(moon,lunarX-radius,lunarY-radius,radius*2,radius*2)
   c.restore()
  }
  for(let j=0;j<75;j++){
   const x=(rand(200+j)-.5)*xmax*1.32-x0*.21,y=hor-635+rand(j)*584
   if(t>11.8&&Math.hypot(x-lunarX,y-lunarY)<radius+4)continue
   sparkle(x,y,rand(j+100)*6*(.5+.5*sin(t*2.3+j*2.7))**5)
  }
  // The lake can be seen below the clouds on the way down.
  let base=hor+128-100*dive+135*long
  let lake=c.createLinearGradient(0,base-50,0,780);lake.addColorStop(0,'#647d9d');lake.addColorStop(.4,'#213d65');lake.addColorStop(1,'#0c213e')
  c.fillStyle=lake;c.fillRect(-mx-200,base-50,xmax+400,900)
  c.save();c.globalAlpha=dive
  for(let k=0;k<420;k++){
    let y=base+rand(k)*530,x=(rand(k+32)-.5)*xmax*1.32,l=.7+rand(k+210)**4*46
    c.fillStyle=abs(x)<34?'#ffdd9759':'#b4d6ff52';c.fillRect(x+sin(t*3+k)*9,y,l,.5+rand(k+110))
  }c.restore()
  const MW=max(xmax*1.44,1580)
  for(let j=0;j<2;j++){
   let ht=(478+j*135+up*42-137*high)*(1-.25*dive)
   c.globalAlpha=.57+.42*j
   c.drawImage(A.ridges,-MW/2+(j?1:-1)*MW*.071-x0*(.37+j*.45)+sin(.44*t+j)*36,base-ht+2,MW,ht)
  }
  c.globalAlpha=1
  if(t<10.2){
    let k=R(2.2,10),wid=MW*(1.03+2.53*k*k),hh=580+608*k
    let edge=hor-198+580*k*k
    c.globalAlpha=1-R(9,10.19);c.drawImage(A.ridges,-wid*(.545+.13*bell(t-5.95,1.5))-x0,edge,wid,hh);c.globalAlpha=1
  }
  // Perspective plane. Every tree, its contact shadow and its snow collar
  // use the same depth, including during the lift out of the forest.
  if(t<6.34){
   let track=t*17-6*(1-Math.exp(-t*3)),depth=116+345*up
   const plane=hor+depth*.14, width=mx+205
   let snow=c.createLinearGradient(0,plane-23,0,Math.max(plane+256,780))
   snow.addColorStop(0,'#8699bc');snow.addColorStop(.115,'#c2d4ea');snow.addColorStop(.4,'#e2edff');snow.addColorStop(1,'#8399c0')
   c.save();c.globalAlpha=1-R(4.25,6.29)
   c.fillStyle=snow;c.beginPath();c.moveTo(-width,852)
   for(let i=0;i<=80;i++){
     const x=width*(i/40-1)
     c.lineTo(x,plane-11-26*(x/width)**2+5*sin(i*.41+track*.018))
   }
   c.lineTo(width,852);c.fill()
   c.save();c.clip()
   c.globalAlpha*=.54
   c.drawImage(A.bank,0,480,1672,455,-width,plane-60,width*2,574)
   c.restore()
   function footOval(x,y,a,b,color){
     c.fillStyle=color;c.beginPath();c.ellipse(x,y,a,b,0,0,TAU);c.fill()
   }
   for(let i=0;i<540;i++){
     const z=.03+(rand(i+514)*98+120-track)%98,v=15/(z+1),y=hor+v*depth
     if(y>811)continue
     let xx=(rand(i+99)-.5)*1774*v+x0*.6
     if(abs(xx)>width)continue
     footOval(xx,y,max(.4,rand(i)*14*v),.3+.83*v,i%2?'#627eab44':'#f6fbffad')
   }
   c.restore()
   for(let j=204;j>=0;j--){
    let z=(j-track),s=j%2?1:-1
    if(z<1||z>99)continue
    let v=15/(z+1),y=hor+v*depth,H=v*(348+rand(j)*349)
    let X=x0*.6+s*(65+v*(235+320*rand(j+31)))+v*sin(t*1.45+z*.048)*73
    if(abs(X)-H*.24>mx+130||y-H>799)continue
    c.globalAlpha=ramp(99,78,z)*(1-R(4.75,6.2))
    let a=H*.15
    c.fillStyle='#354f8255';c.beginPath();c.moveTo(X-a,y);c.lineTo(X+a,y)
    c.lineTo(X*.71+H*.14,y+H*.16);c.lineTo(X*.74-H*.11,y+H*.14);c.fill()
    footOval(X,y,a*1.4,H*.047,'#6683a94c')
    footOval(X,y,a*.9,H*.023,'#284164c9')
    y+=H*.018
    c.drawImage(tree(j%7),X-H*.24,y-H,H*.48,H)
    footOval(X,y-H*.014,H*.066,H*.011,'#c9d9ec')
    if(j%6<2){spot(c,X,y-H*.23,H*.066,'#ffb855b0');circle(c,X,y-H*.23,H*.006,'#ffe19c')}
   }c.globalAlpha=1
  }
  // A distant floor of rolling clouds and two nearer drifting shelves.
  let below=R(5,10)*(1-R(16.4,18.85))
  if(below>0){
   c.save();c.globalAlpha=below
   c.fillStyle='#7d93bf';let floor=hor-21+174*dive+151*long
   c.fillRect(-mx-200,floor,xmax+400,580)
   for(let j=0;j<4;j++){
    let k=j%2===0?1:2,L=MW*(1.22+j*.14)
    c.save();if(j%2)c.scale(-1,1)
    at(k,-L*.51+sin(t*.54+j)*L*.079,floor-111+j*83+14*sin(t+j),L,186+j*68)
    c.restore()
   }
   c.restore()
  }
  // Individual sheets rotate around the bearing of the ride, leaving a moving opening.
  const tunnel=R(5.69,7.61)*(1-R(7.25,9.37))
  // Two deep background plates. The moving banks are in front of these
  // but behind the antlers, with a separate, quicker veil nearest the lens.
  const vault=R(6.47,7.68)*(1-R(14.42,15.49))
  const milky=R(12.4,13.01)
  if(vault>0){
    c.save();c.globalAlpha=vault
    const z=1.17+.21*ascent+.24*R(9.24,10.89)-.23*R(10.89,12.62)+.13*R(12.62,15.35)
    const L=max(xmax,1440)*z,H=L*.5
    const dx=(.5-R(10.46,12.85))*min(165,(L-xmax)*.68)
    let cy=351+33*sin(t*1.35)+45*ascent
    const source=A.vault.width
    if(milky<1)c.drawImage(A.vault,0,1,source,source/2-3,-L/2+dx,cy-H/2,L,H)
    if(milky>0){
      c.globalAlpha=vault*milky
      c.drawImage(A.vault,0,source/2+2,source,source/2-3,-L/2+dx,413-H/2+44*(t-13),L,H)
    }
    c.globalCompositeOperation='lighter'
    for(let j=0;j<165;j++){
      c.globalAlpha=vault*(.31+.29*sin(t*3+j))
      sparkle((rand(j+32)-.5)*xmax*1.22+dx*.61,18+rand(j+77)*491+cos(t*2+j)*3,1+rand(j)**5*5)
    }
    c.restore()
  }
  if(tunnel>0){
   let cx=D*.037*sin(t*1.94),cy=313-76*climb
   let spread=1-tunnel
   for(let j=0;j<10;j++){
     let q=(t*.49+j*.518)%1,l=j%5
     const z=q*q,ang=l*TAU/5+t*.21+j*.06
     let rr=(46+126*arc+180*spread+z*493+spread**2*mx)*(1+.14*sin(l+t*.9))
     let wide=(665+1090*z+180*spread)*min(1.5,1+max(0,xmax-1300)/1440)
     c.save();c.globalAlpha=tunnel*.165*min(1,q*7,(1-q)*8)
     c.translate(cx,cy);c.rotate(ang);c.translate(0,rr)
     c.drawImage(wraps[(j+1)%3],-wide/2,-wide*.105,wide,wide*.46)
     c.restore()
   }
   c.save();c.globalAlpha=tunnel
   spot(c,cx,cy,360,arc>.6?'#c8dfff17':'#c8dfff77');c.restore()
   for(let side of [-1,1]){
     c.save();c.globalAlpha=tunnel*.55;c.scale(side,1)
     c.translate(-mx+93+arc*48+51*sin(t*2+side),452+93*sin(t*1.4+side));c.rotate(1.37+.46*sin(t*1.21))
     at(0,-645,-208,1230,470);c.restore()
   }
  }
  if(t>9.05&&t<18.8){
    c.save()
    const vapor=R(9.05,9.7)*(1-R(17.64,18.8)),B=max(1580,xmax*1.26)
    for(let j=0;j<3;j++){
      const m=(t*.311+j/3)%1
      c.globalAlpha=vapor*sin(PI*m)*.93
      const L=B*(.8+.43*m)
      c.drawImage(wraps[(j+1)%3],-L*.5+73*sin(j*4+t),375+146*m+long*83,L,L*.269)
    }
    c.restore()
  }
  if(t>18.13){
    let [ix,iy,k]=locationAt(t,mx)
    const depth=R(18.13,18.98)
    const width=max(xmax*1.24,1774*k),H=k*440,L=-width*.494+ix,Y=iy-.65*H
    c.save();c.globalAlpha=depth
    c.drawImage(shore,L,Y,width,H)
    // Extend open water below the reflections without a cropped paper edge.
    const bottom=Y+H-1
    if(bottom<744){
      for(let row=0;row<(770-bottom)/36;row++){
        c.save();c.translate(L,bottom+row*36);if(row%2===0){c.translate(0,36);c.scale(1,-1)}
        c.drawImage(shore,0,406,1774,34,0,0,width,37)
        c.restore()
      }
      let shade=c.createLinearGradient(0,bottom-11,0,750)
      shade.addColorStop(0,'#09173100');shade.addColorStop(1,'#07192bee')
      c.fillStyle=shade;c.fillRect(L,bottom-10,width,844-bottom)
    }
    c.globalCompositeOperation='screen'
    for(let j=0;j<93;j++){
       let u=rand(j+4),p=(rand(j+81)-.5)*.24*width
       c.globalAlpha=depth*(.12+.11*sin(t*6+j))
       c.fillStyle=abs(p)<width*.051?'#ffebc6':'#97c5e1'
       c.fillRect(ix+p+8*sin(t*1.5+j),iy+k*(56+166*u),2+27*rand(j+18),.6+j%2)
    }
    c.globalAlpha=R(19.48,20.22);spot(c,ix,iy,68*k,'#ffbd7199');c.restore()
  }
  c.restore()
  if(arc>.55){
    let u=cut((t-10.41)/2.44)
    let xx=(-.45+.93*u)*D+(u<.5?-1:1)*(1-arc)*D*.71,yy=533-320*u+26*sin(PI*2*u),k=(.19+.07*sin(u*PI))*min(1,xmax/776)
    // The marks remain at the positions previously occupied by the runners.
    c.save();c.globalCompositeOperation='lighter'
    for(let i=0;i<320;i++){
      let q=u-i*.0028,r=rand(i+12),fade=1-i/320
      let a=(-.45+.93*q)*D-276*k+(u<.5?-1:1)*(1-arc)*D*.71,b=533-320*q+26*sin(PI*2*q)+99*k
      c.globalAlpha=arc*fade*(.36+r*.52)
      circle(c,a,b+(r-.5)*(2+.035*i),1.6,'#ffc46c')
      circle(c,a+7*r,b-14+(rand(i+8)-.5)*(.2*i+14),r*2,'#fee2a4')
      if(i%17===0)sparkle(a,b+12*cos(i+t),2+5*r)
    }
    c.restore()
    c.save();c.globalAlpha=arc
    profile(xx,yy,k,t,-.19-.11*cos(u*2*PI),false)
    for(let i=0;i<56;i++){
     let v=rand(i),a=xx-542*k-v*228,b=yy+42*v+23*sin(v*4)+rand(i+6)*37
     c.globalAlpha=arc*(1-v);circle(c,a,b,rand(i+4)*3,'#ffdc8a')
    }
    c.globalAlpha=arc
    at(0,-mx-230+64*sin(t*2.1),545+30*cos(t*3),xmax+440,305)
    c.restore()
  }
  if(long>0){
    const u=cut((t-14.88)/3.36), scale=min(xmax/1160,1)
    let xx=(u-.5)*min(xmax*1.1,881),yy=361-117*u-32*sin(PI*u)
    c.save();c.globalAlpha=.84*R(14.88,15.53)*(1-R(17.6,18.32))
    profile(xx,yy,.235*scale,t,-.112-.09*cos(t*1.58),true)
    c.restore()
    for(let j=0;j<147;j++){
      let xx=mx*(rand(j)*2-1)+17*sin(j+t),yy=((rand(j+12)+t*(.038+.052*rand(j+53)))%1)*730
      c.globalAlpha=long*.69;circle(c,xx,yy,.7+1.84*rand(j+96),'white')
    }
    c.globalAlpha=1
  }
  // The two animals stay in camera space. Each has its own gallop cycle.
  let sc=min(1,xmax/705)
  let teamY=410-82*(1-surge)+70*climb+43*high+83*dive+17*sin(t*1.4)-(1-sc)*37
  let railWidth=max(705,xmax*1.17),railH=max(158,railWidth*.145)
  let railY=739-railH-6*sin(beat-.74)+17*climb+5*high+24*dive
  let teamX=-D*.51*bank+D*.043*sin(t*1.51)
  const size=(.563+.046*ascent-.122*high+.047*climb-.052*dive+.164*R(8.91,9.85)*(1-R(14.4,14.96)))*sc
  const liftAway=R(14.64,15.36)*(1-R(17.69,18.67))
  teamY+=liftAway*615;railY+=liftAway*333
  let forward=R(8.72,9.54)*(1-R(14.3,15.15))
  teamX+=.035*D*ascent*sin(1.73*t)
  teamY-=112*forward
  railY-=28*forward
  teamY-=36*ascent;railY+=8*ascent
  teamY+=R(18.56,20.12)*65+R(19.94,22.2)*415;railY+=R(19.9,21.9)*265
  if(arc<.55){
  c.save()
  c.translate(0,ramp(0,.55,arc)*615)
  c.globalAlpha=1-ramp(.26,.55,arc)
  const body=[]
  for(const side of [-1,1]){
   let p=beat+side*.63,x=teamX+side*(size*(246-31*forward)+7*sin(t*1.7))+8*sin(p*.47)
   let y=teamY+(12-5*high)*sin(p)+side*9*cos(t*1.4)
   body.push({x,y,p,side})
   cord(side*railWidth*.312,railY+54,x,y,p,.57+sc*.43)
  }
  for(let {x,y,p,side} of body)stag(x,y,size,p,side,bank,high)
  for(let {x,y,p,side} of body)cord(side*railWidth*.324,railY+52,x+side*116*size,y+91*size,p,.55+sc*.45)
  c.save();c.translate(0,railY);c.rotate(-.13*bank)
  c.beginPath();c.moveTo(-railWidth/2,0);c.lineTo(-railWidth*.27,0);c.lineTo(-railWidth*.234,railH*.22);c.lineTo(railWidth*.23,railH*.22);c.lineTo(railWidth*.31,0);c.lineTo(railWidth/2,0);c.lineTo(railWidth/2,railH+10);c.lineTo(-railWidth/2,railH+10);c.closePath();c.clip()
  c.drawImage(A.team,0,688,1672,253,-railWidth/2,0,railWidth,railH+9);c.restore()
  c.restore()
  }
  if(ascent>0||long>.02){
    c.save();c.globalAlpha=.27*ascent+.48*long
    let l=max(1280,xmax*1.4)
    at(0,-l*.53+93*sin(t*1.72),457+26*sin(t*3)+120*long,l,l*.29);c.restore()
  }

  // Guiding star. Its history is sampled from the very same continuous curve.
  function tail(v){
    let f=ramp(18.33,20.28,v)
    let x=(.116*sin(v*1.65)+.108*sin(v*.68)+.061*sin(v*2.8)*bell(v-9.6,1.9))*D
    let y=142+sin(v*2.31)*27-51*bell(v-7,1.1)+126*bell(v-10,1.3)
    let b=ramp(7.17,7.78,v)*(1-ramp(9.03,9.78,v))
    x=x*(1-b)+b*D*(-.19+.40*ramp(7.44,8.95,v));y=y*(1-b)+b*(129+29*sin((v-7.86)*3.2))
    const front=ramp(8.85,9.6,v)*(1-ramp(10.24,10.62,v))
    x=x*(1-front)+front*D*(.081+.045*sin(v*3));y=y*(1-front)+front*(98+41*sin(v*2))
    let q=ramp(10.34,12.88,v),run=ramp(10.33,10.65,v)*(1-ramp(12.57,12.82,v))
    x=x*(1-run)+run*D*(-.21+.68*q);y=y*(1-run)+run*(401-293*q+23*sin(q*6.28))
    const gleam=ramp(12.51,12.9,v)*(1-ramp(14.81,15.52,v))
    x=x*(1-gleam)+gleam*D*(.29-.22*ramp(13.7,15.4,v));y=y*(1-gleam)+gleam*(142+40*sin(v*3))
    const [landX,landY]=locationAt(v,mx)
    return [x*(1-f)+landX*f,y*(1-f)+landY*f-136*sin(f*PI)]
  }
  c.save();c.globalCompositeOperation='lighter'
  if(ascent>.01){
    c.lineWidth=2.25;c.beginPath()
    for(let j=90;j>=0;j--){
      const [x,y]=tail(t-j*.011)
      if(j===90)c.moveTo(x,y);else c.lineTo(x,y)
    }
    c.strokeStyle='rgba(255,186,83,'+(.38*ascent)+')';c.stroke()
  }
  for(let j=75;j>=0;j--){
    let f=j/75, [x,y]=tail(t-f*(.65+.14*ascent))
    c.globalAlpha=(1-f)**1.35*.82*(1-long)
    circle(c,x,y,1.5,'#ffba4e')
    circle(c,x+(rand(j)*2-1)*f*31,y+f*33*rand(j+17),rand(j+4)*2.4,'#ffe986')
  }
  c.restore()
  const [sx,sy]=tail(t)
  let pulse=1+bell(t-13.81,.08)*.9+bell(t-14.09,.08)*.7
  star(sx,sy,(1-long)*(14+4*ascent+9*arc+sin(t*5))*pulse,.43*sin(t*3.6)+TAU*R(9.42,10.65))
  for(let j=0;j<204;j++){
    const a=j*2.399, f=(rand(j)+(.89-.38*rand(j+7))*(t-.54*max(0,t-12)))%1,z=f**3
    let x=cos(a)*(23+z*max(mx*1.4,620))+x0*.23,y=278+sin(a)*(26+z*611)
    c.globalAlpha=f*.83*rapid*(1-long)
    c.lineWidth=.4+z*2.6;c.strokeStyle=j%15?'#fffaff':'#ffda89'
    c.beginPath();c.moveTo(x,y);c.lineTo(x+x*z*.127*rapid,y+(y-285)*z*.127*rapid+2);c.stroke()
  }
  c.globalAlpha=1
  c.globalCompositeOperation='soft-light';c.fillStyle=pat;c.fillRect(-mx,0,xmax,720)
  c.restore()
 }
}

return {passage};})();

mods.blizzard=(()=>{"use strict";
// The spinning paper snow in the hand shot carries through into the lake.
const {sin,cos,PI,min,max,hypot,abs}=Math
const sat=x=>min(1,max(0,x)),smooth=x=>(x=sat(x),x*x*(3-2*x))
const rand=i=>(sin(148.38*i)*1324.291%1+1)%1
function leaf(k){
 const a=document.createElement('canvas');a.width=216;a.height=108
 const g=a.getContext('2d')
 g.translate(108,54)
 const p=new Path2D('M-99 2 Q-75 -32 -22 -42 Q27 -50 98 -4 Q72 23 35 35 Q-34 55 -99 2Z')
 g.clip(p)
 let f=g.createLinearGradient(0,-45,6,42)
 f.addColorStop(0,'#fff');f.addColorStop(.48,k===2?'#fff4dc':'#f3f8ff')
 f.addColorStop(.49,k===0?'#d2dff2':k===1?'#bdcde9':'#efdecb')
 f.addColorStop(1,'#fbfcff')
 g.fillStyle=f;g.fillRect(-108,-54,216,108)
 for(let j=0;j<1750;j++){
   g.fillStyle=j%4?'#ffffff48':'#5167a220'
   g.fillRect(rand(j+3)*216-108,rand(j+47)*108-54,2,1)
 }
 return a
}
function flurry(c,draw,wash,glow,sparkle,star){
 const leaves=[leaf(0),leaf(1),leaf(2)]
 const bits=Array.from({length:420},(_,j)=>({j,z:rand(j+5),u:rand(j+117),v:rand(j+430),a:2.39996*j})).sort((a,b)=>a.z-b.z)
 return function(t,w,h){
  const E=(a,b)=>smooth((t-a)/(b-a)),r=min(w,h),D=hypot(w,h),open=E(.28,1.88),release=E(1.51,3.35)
  const X=w*(.472+.028*open),Y=h*(.467+.193*release)
  if(t<2.04)draw(14,1.05+.24*E(0,.75),391-13*E(0,.74),220)
  // One continuous pull back with the painted vortex, never a white frame.
  if(t<2.76)draw(15,1.08+.93*(1-open),416,235,E(.28,1.2)*(1-E(2.04,2.76)),.09*sin(PI*open))
  if(t<2.04)wash('#233d6b',.29*open)
  c.save();c.globalCompositeOperation='lighter'
  const light=E(0,.51)*(1-E(1.74,2.93))
  c.globalAlpha=light
  glow(X,Y,r*(.16+.49*open),'#ffb65a91')
  sparkle(X,Y,r*.034*light)
  for(let i=0;i<320;i++){
    let q=(rand(i)+t*.26)%1,b=i*2.4+1.35*t-1.7*q,L=D*(.02+.59*q*q)*open
    let x=X+L*cos(b),y=Y+L*sin(b)*.89
    c.globalAlpha=sin(q*PI)*light*(.38+.49*rand(i+20))
    c.fillStyle=i%3?'#fff7ce':'#cbebff'
    c.beginPath();c.arc(x,y,.48+r*.0034*rand(i+60),0,2*PI);c.fill()
  }
  c.restore()
  const density=E(.28,1.28)*(1-E(2.06,3.37))
  for(let {j,z,u,v,a} of bits){
    // Keep each snow petal on one path, with the nearest shards exiting past camera.
    const f=E(.18+.58*v,1.67+.37*v)
    const theta=a+f*3.4+u*1.8+release*1.37
    const L=D*(.015+(.062+.607*u)*f)*(1+.85*release)
    const x=X+cos(theta)*L,y=Y+sin(theta)*L*.89-release*h*.14
    const R=(.004+.044*z*z+.074*z**10)*r*(.24+f)*(1-.47*release)
    if(x< -R||y< -R||x>w+R||y>h+R)continue
    c.save();c.translate(x,y);c.rotate(theta+1.36+v*.58-.5*release)
    const B=R*(.1+.37*abs(sin(j+3*t)))
    c.globalAlpha=density*(.34+.64*z)*smooth(f*10)
    c.drawImage(leaves[j%9===0?2:j%2],-R,-B,R*2,B*2)
    c.restore()
  }
 }
}

return {flurry};})();

mods.landing=(()=>{"use strict";
// Snow in island coordinates. Marks stay in the ground as the camera passes them.
const {sin,cos,max,min,PI,exp}=Math
const sat=v=>max(0,min(1,v)),ease=v=>(v=sat(v),v*v*(3-2*v)),smooth=(a,b,t)=>ease((t-a)/(b-a))
const hash=j=>(sin(713*j+119)*27263%1+1)%1
const trail=[[4.95,649,744,-.18],[5.09,833,804,.13],[5.8,690,656,-.062],[6.37,825,580,.21],[6.94,711,504,.079],[7.51,847,430,.14],[8.08,746,357,-.07]]
const sole=new Path2D('M-25 10 C-23 0 -40 -45 -17 -55 C8 -67 32 -54 30 -25 L22 7 Q17 15 -25 10Z M-23 17 L20 17 L20 38 Q18 55 -4 54 Q-25 53 -23 32Z')
function arrive(c,A,t,w,h,{draw,flight,wash,glow,sparkle,fir}){
 const R=(a,b)=>smooth(a,b,t)
 const mix=(a,b,u)=>a+(b-a)*u
 const portrait=w/h<.82
 function pine(x,y,H,i){
   c.save();c.translate(x,y)
   c.fillStyle='#38507562';c.beginPath();c.ellipse(-.14*H,0,.29*H,.054*H,-.14,0,PI*2);c.fill()
   c.drawImage(fir(i),-.28*H,-H,.56*H,H)
   c.fillStyle='#ede7f2';c.beginPath();c.ellipse(0,-.008*H,.088*H,.021*H,0,0,PI*2);c.fill()
   c.restore()
 }
 if(t<.31)flight(20+t)
 else if(t<2.32){
   let u=R(.28,2.39)
   draw(12,1.018+.32*u,portrait?345+200*u:425+128*u,226-12*u,1,-.023*sin(PI*u),a=>{
      c.drawImage(a,0,0)
      for(let [x,y,H,i] of [[496,244,27,2],[514,240,36,3],[607,242,27,1],[619,249,19,4],[482,248,17,5]])pine(x,y,H,i)
    },.82)
 }else if(t<3.87){
   const f=R(2.32,3.96)
   draw(13,1.01+.72*f,401+222*f,229+63*f,1,.023*(1-f),a=>{
      c.drawImage(a,0,0)
      pine(755,310,127,4);pine(704,302,92,6);pine(804,322,166,0);pine(67,327,83,5)
    },.82)
 }else if(t<8.96){
   let hop=R(4.14,4.97),height=4*hop*(1-hop),walk=R(5.29,8.29),kneel=R(7.97,9.1)
   let spring=exp(-(((t-5.065)/.138)**2)), beat=sin((t-5.8)*PI/.57)*R(5.34,5.82)*(1-R(7.96,8.48))
   let targetX=mix(portrait?741:775,portrait?806:833,walk)+17*kneel+beat*11,targetY=475+139*R(3.9,4.72)+18*height+39*spring-14*exp(-(((t-5.29)/.12)**2))-246*walk-112*kneel
   let sc=max(w/1604,h/912)*(.98+.41*R(3.95,4.33)-.31*height+.26*hop+.16*spring-.15*walk+.77*kneel)
   if(portrait)sc*=1-.257*R(3.87,4.38)*(1-R(5.55,6.7))
   sc=max(sc,w/1618,h/910)
   const hx=w/sc*.51,hy=h/sc*.51
   const strideTime=(t-5.23)/.57,advance=R(4.99,5.6)
   targetY=mix(targetY,731-75*max(0,min(5,strideTime))-.202*h/sc-8*beat-37*kneel,advance)
   targetX=mix(targetX,750+49*walk+14*sin(strideTime*PI)*walk+25*kneel,advance)
   targetY=max(hy,min(939-hy,targetY));targetX=max(hx,min(1670-hx,targetX))
   c.save();c.translate(w/2,h/2);c.rotate(.032*height+.011*beat);c.scale(sc,sc);c.translate(-targetX,-targetY)
   c.drawImage(A.bank,0,0,1672,941)
   glow(825,242,100+20*sin(t*4),'#ffb13aa3')
   sparkle(821,252,12+5*sin(t*3))
   for(let [at,x,y,angle] of trail){
     let delta=t-at
     if(delta<0)continue
     let size=(at<5.3?1.06:.95)*(1-.08*walk),impact=smooth(0,.1,delta)
     c.save();c.translate(x,y);c.rotate(angle);c.scale(size,size)
     c.globalAlpha=impact
     c.lineWidth=7;c.strokeStyle='#fff9edbb';c.stroke(sole)
     let g=c.createLinearGradient(-26,-40,27,50)
     g.addColorStop(0,'#4b5683');g.addColorStop(.25,'#7e8eb5');g.addColorStop(.71,'#a1b1d2');g.addColorStop(1,'#ccd3e9')
     c.fillStyle=g;c.fill(sole);c.save();c.clip(sole)
     c.strokeStyle='#4e608252';c.lineWidth=5
     for(let m=-39;m<50;m+=11){
       c.beginPath();c.moveTo(-31,m-3);c.lineTo(-1,m+4);c.lineTo(33,m-3);c.stroke()
     }
     c.restore()
     for(let i=0;i<59;i++){
       let a=i*2.399,r=1.07+hash(i+4)*.3,burst=min(1,delta*2.6)
       if(i%2===0){r+=burst*hash(i)*1.5;c.globalAlpha=1-burst}else c.globalAlpha=.85
       c.fillStyle=i%5?'#f4f5ff':'#cad1eb';c.beginPath()
       c.arc(29*r*cos(a),53*r*sin(a)-((i%2===0)?sin(PI*burst)*59:0),.7+hash(i+34)*3.5,0,PI*2);c.fill()
     }
     c.restore()
   }
   // The boots clear the runner together and land a fraction of a beat apart.
   if(t<8.96){
    for(let side of [-1,1]){
      const stride=side<0?0:.139, z=R(4.01+stride,4.47+stride),land=R(4.54+stride,4.95+stride)
      const tuck=sin(PI*R(4.05+stride,4.95+stride))
      const first=side<0?0:1
      let tx=trail[first][1]+side*19*tuck,ty=trail[first][2]+(1-z)*377-(side<0?72:59)*tuck
      let toe=side*(.158+.073*tuck-.04*land),lift=0
      // Feet remain locked to a footprint throughout support. Only the free foot advances.
      for(let j=first+2;j<trail.length;j+=2){
        let [at,x,y,rot]=trail[j],u=R(at-.56,at)
        if(u>0){
          lift=sin(PI*u);tx=mix(tx,x,u)+side*12*lift
          ty=mix(ty,y,u)-16*lift;toe=mix(toe,rot,u)+side*.09*lift
        }
      }
      const width=(106+11*tuck+7*spring-24*advance+10*lift)*(portrait?.91:1)
      c.save();c.translate(tx,ty)
      c.fillStyle='rgba(43,50,82,'+(.13+.23*land-.22*lift)+')';c.beginPath();c.ellipse(0,39+height*93+22*lift,width*.5,80,0,0,2*PI);c.fill()
      const knee=side*(.05+.154*tuck+.14*spring+.11*lift+.15*kneel)
      c.save();c.translate(-sin(toe)*width*.74,cos(toe)*width*.74)
      c.transform(1,0,knee,1,0,0)
      const cuff=width*.45
      c.beginPath();c.moveTo(-cuff,0);c.lineTo(-cuff-39,329);c.lineTo(cuff+39,329);c.lineTo(cuff,0);c.closePath();c.clip()
      c.drawImage(A.tokens,1086,900,279,39,-cuff-40,-19,2*cuff+80,360)
      const shade=c.createLinearGradient(-cuff,0,cuff,0)
      shade.addColorStop(0,'#061a23ae');shade.addColorStop(.38,'#538d8f25');shade.addColorStop(.85,'#d0cebd11');shade.addColorStop(1,'#091a2394')
      c.fillStyle=shade;c.fillRect(-cuff-40,-19,cuff*2+80,365)
      c.strokeStyle='#eabd7c99';c.lineWidth=1.8;c.beginPath();c.moveTo(side*(cuff-6),7);c.lineTo(side*(cuff+28),322);c.stroke()
      c.restore()
      c.rotate(toe)
      if(side===-1)c.scale(-1,1)
      c.drawImage(A.tokens,1074,492,308,449,-width/2,-width*.59,width,width*1.458)
      c.restore()
    }
   }
   c.restore()
   // Follow the movement of the kneeling player into the hand close-up.
   if(t>8.52) draw(14,1.34-.22*R(8.52,8.96),391,220,R(8.52,8.96))
   if(t<4.65){
     const W=max(w*1.12,h*1.46),Y=h*(.785+.27*R(4.07,4.63))
     c.drawImage(A.team,0,711,1672,230,w*.5-W/2,Y,W,.142*W)
   }
 }else{
   draw(14,1.12-.07*R(8.96,9.35),391,220)
 }

}

return {arrive};})();

mods.skyride=(()=>{"use strict";
// Cut-paper theatre. All paths are original drawings in local coordinates.
// The deer joint angles, bell, reins, puppy ears and scarf run on separate clocks.
const pi = Math.PI,
  tau = 2 * pi,
  { sin, cos } = Math;
const smooth = (n) => (n < 0 ? 0 : n > 1 ? 1 : n * n * (3 - 2 * n));
const cache = new Map();
function path(d) {
  if (!cache.has(d)) cache.set(d, new Path2D(d));
  return cache.get(d);
}
function createRide(canvas) {
  const c = canvas.getContext('2d'),
    ink = '#17203a',
    cream = '#fff0cb',
    gold = '#f5bb61';
  let w = 0,
    h = 0,
    unit = 0;
  const shape = (d, color, edge, width = 0.9) => {
    const p = path(d);
    if (color) {
      c.fillStyle = color;
      c.fill(p);
    }
    if (edge) {
      c.strokeStyle = edge;
      c.lineWidth = width;
      c.stroke(p);
    }
  };
  function dot(x, y, r, color, ry = r) {
    c.beginPath();
    c.ellipse(x, y, r, ry, 0, 0, tau);
    c.fillStyle = color;
    c.fill();
  }
  function light(x, y, r, color) {
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color);
    g.addColorStop(1, 'transparent');
    c.fillStyle = g;
    c.fillRect(x - r, y - r, 2 * r, 2 * r);
  }
  function gradient(top, bottom, stops) {
    const g = c.createLinearGradient(0, top, 0, bottom);
    stops.forEach(([at, color]) => g.addColorStop(at, color));
    return g;
  }
  function glint(x, y, r, color) {
    c.save();
    c.translate(x, y);
    c.scale(r, r);
    shape('M0 -1 Q.04 -.08 .62 0 Q.04 .08 0 1 Q-.04 .08 -.62 0 Q-.04 -.08 0 -1', color);
    c.restore();
  }
  function sky(t, flight, travel) {
    c.fillStyle = gradient(0, h, [
      [0, '#040c29'],
      [0.21, '#163565'],
      [0.44, '#4987ac'],
      [0.62, '#f9bc93'],
      [0.78, '#957697'],
      [1, '#24385f'],
    ]);
    c.fillRect(0, 0, w, h);
    c.save();
    c.globalCompositeOperation = 'lighter';
    // The aurora consists of very narrow translucent beams, bent into broad folds.
    const width = Math.max(w / 335, 2);
    for (let layer = 0; layer < 3; layer++) {
      const paint = gradient(-h * 0.38, 0, [
        [0, 'transparent'],
        [0.6, layer === 0 ? '#54d0d017' : '#8b74d822'],
        [0.945, layer === 1 ? '#9de8ff6d' : '#5af1bc86'],
        [1, 'transparent'],
      ]);
      c.fillStyle = paint;
      for (let x = -90; x < w + 90; x += width) {
        const s = x / w,
          a = layer * 2 + t * 0.27 + s * 5;
        const y =
          h *
          (0.16 +
            layer * 0.055 +
            0.09 * sin(a) +
            0.051 * sin(a * 1.8 + t * 0.34) +
            0.02 * cos(14 * s + t * 0.45));
        c.save();
        c.translate(x, y);
        c.transform(1, 0, 0.15 + 0.17 * sin(a * 1.1), 1, 0, 0);
        c.globalAlpha = 0.55 + 0.24 * sin(13 * a) + 0.16 * sin(41 * a);
        c.fillRect(0, -h * 0.38, width + 0.22, h * 0.38);
        c.restore();
      }
    }
    const mx = w * (0.614 - 0.31 * travel),
      my = h * (0.318 + 0.035 * sin(travel * 3));
    const mr = Math.min(w * 0.135, h * 0.135);
    light(mx, my, mr * 3.3, '#498896bf');
    light(mx, my, mr * 1.85, '#f6c594aa');
    for (let i = 0; i < 310; i++) {
      const x = ((0.5 + 0.5 * sin(i * 736.05)) * w * 1.2 - travel * w * 0.14 + w) % w,
        y = h * (0.52 * ((i * 0.618033989) % 1));
      c.globalAlpha = 0.6 + 0.32 * sin(i * 172 + t * 1.6);
      if (i % 25 === 0) glint(x, y, 2 + 3 * cos(i) ** 2, '#ffe8bd');
      else dot(x, y, 0.36 + 0.68 * sin(i * 64) ** 2, i % 4 ? '#b3ddff' : '#ffda90');
    }
    c.restore();
    dot(mx, my, mr, '#fff4d7');
    c.save();
    c.globalAlpha = 0.35;
    for (let i = 0; i < 83; i++) {
      const a = i * 2.399,
        d = mr * 0.88 * (0.5 + 0.5 * sin(i * 18.4));
      dot(mx + cos(a) * d, my + sin(a) * d, mr * (0.015 + 0.061 * cos(i) ** 2), '#f0ca9139');
    }
    c.restore();
    // Golden streamers crossing over the mountain pass.
    c.save();
    c.globalCompositeOperation = 'lighter';
    for (let j = 0; j < 6; j++) {
      const u = (t * 0.132 + 0.143 * j) % 1,
        a = (0.04 + j * 0.041) * h;
      let x = w * (1.26 - u * 1.6),
        y = a + 0.25 * h * u;
      const g = c.createLinearGradient(x, y, x + w * 0.32, y - h * 0.112);
      g.addColorStop(0, '#ffe5a4');
      g.addColorStop(0.19, '#f7cc804b');
      g.addColorStop(1, 'transparent');
      c.lineWidth = 1.4;
      c.strokeStyle = g;
      c.beginPath();
      c.moveTo(x, y);
      c.quadraticCurveTo(x + w * 0.14, y - h * 0.08, x + w * 0.34, y - h * 0.118);
      c.stroke();
      light(x, y, 10, '#ffc568');
      glint(x, y, 5, '#fff2cf');
    }
    c.restore();
  }
  function hills(t, ride) {
    for (let l = 0; l < 5; l++) {
      const dx = ride * (l + 1) * 0.33 + t * 0.002,
        wavelength = Math.min(h * 1.3, w * 1.22);
      const hill = (x) => {
        let a = x / wavelength + dx + l * 0.72;
        return (
          h *
          (0.53 +
            l * 0.072 -
            0.123 * Math.abs(sin(a * 5 + 0.85)) ** 4 -
            0.04 * sin(a * 15) -
            0.013 * sin(a * 39) -
            0.007 * sin(a * 88))
        );
      };
      const color = ['#9c91ab', '#7478a2', '#4b5e8a', '#30446b', '#1c2e50'][l];
      const inc = Math.max(3, w / 350);
      c.beginPath();
      c.moveTo(-4, h);
      for (let x = -4; x < w + inc; x += inc) c.lineTo(x, hill(x));
      c.lineTo(w + inc, h);
      c.closePath();
      c.fillStyle = gradient(h * 0.4, h, [
        [0, color],
        [1, '#122240'],
      ]);
      c.fill();
      c.save();
      c.clip();
      for (let x = 0; x < w; x += inc) {
        const y = hill(x),
          dy = hill(x + inc);
        c.beginPath();
        c.moveTo(x, y - 1);
        c.lineTo(x + inc, dy - 1);
        c.lineTo(x + h * 0.049, dy + h * (0.037 + 0.017 * cos(x * 13)));
        c.closePath();
        c.fillStyle = dy > y ? '#f4dbca24' : '#d3eeff14';
        c.fill();
      }
      c.restore();
      if (l === 2 || l === 3)
        for (let j = 0; j < 58; j++) {
          const x = w * ((j * 0.27183 - (dx * wavelength) / w + 30) % 1),
            y = hill(x) + h * (0.007 + 0.075 * sin(j * 6.17) ** 2);
          light(x, y, 5, '#ffc16a60');
          dot(x, y, 0.9, '#ffd994');
        }
    }
    c.fillStyle = gradient(h * 0.56, h, [
      [0, 'transparent'],
      [0.55, '#18345262'],
      [1, '#0d1a32'],
    ]);
    c.fillRect(0, h * 0.56, w, h * 0.44);
  }
  function pine(x, y, a, col) {
    c.save();
    c.translate(x, y);
    c.scale(a, a);
    shape(
      'M0 -103 L4 -83 2 -85 10 -68 5 -71 15 -55 8 -58 20 -41 11 -44 22 -27 13 -30 28 -8 4 -12 3 0 -3 0 -4 -12 -28 -9 -12 -31 -23 -28 -11 -45 -19 -42 -9 -59 -15 -56 -6 -72 -11 -67 -2 -85 -5 -83 Z',
      col,
    );
    shape(
      'M0 -103 L4 -83 2 -85 10 -68 5 -71 15 -55 8 -58 20 -41 11 -44 22 -27 13 -30 28 -8 14 -18 6 -36 12 -34 3 -51 9 -48 1 -62 4 -63 Z',
      '#c0ddec59',
    );
    c.restore();
  }
  function bank(ride) {
    for (let i = 0; i < 39; i++) {
      const x = (((i * 0.618034 - ride * 2.2 + 5) % 1) * 1.4 - 0.2) * w;
      const d = Math.min(1, Math.abs(x / w - 0.5) * 2);
      pine(
        x,
        h * (0.757 + 0.044 * cos(i * 13)),
        h * (0.00065 + (0.0027 + 0.0015 * sin(i * 42)) * d ** 4),
        '#142840',
      );
    }
    c.beginPath();
    c.moveTo(0, h * 0.675);
    c.quadraticCurveTo(w * 0.57, h * 0.72, w, h * 0.65);
    c.lineTo(w, h);
    c.lineTo(0, h);
    c.closePath();
    c.fillStyle = gradient(h * 0.67, h, [
      [0, '#fff3ce'],
      [0.058, '#b5c5e4'],
      [0.24, '#657eb0'],
      [0.55, '#1a3057'],
      [1, '#0a152d'],
    ]);
    c.fill();
  }
  function lantern(t) {
    c.save();
    c.rotate(0.14 * sin(2 * t));
    shape('M-6 13 Q0 -9 6 13 M-9 15 H9 L7 35 H-7 Z', ink, gold, 1.3);
    shape('M-7 17 H7 L5 32 H-5 Z', '#ffe09a');
    light(0, 24, 46, '#ff9f39ef');
    light(0, 24, 17, '#ffe396');
    dot(0, 25, 3.5, '#fff8d4', 7);
    shape('M-10 14 L-5 10 H5 L10 14 Z M-10 35 H10 L8 38 H-8 Z', '#502836', gold, 1);
    c.restore();
  }
  function santa(t) {
    const coat = gradient(-175, -45, [
      [0, '#e04c38'],
      [0.6, '#aa2235'],
      [1, '#73102d'],
    ]);
    shape('M-36 -54 L-24 -4 H-6 Q-3 -13 -15 -15 L-10 -52 M5 -54 L12 -4 H39 Q43 -13 25 -17 L33 -54', ink);
    shape(
      'M-33 -136 Q-65 -143 -75 -104 Q-84 -74 -52 -53 L-28 -60 L-21 -127 -39 -149 -48 -144 Z',
      '#642634',
      gold,
      1,
    );
    shape(
      'M-31 -147 Q-55 -144 -50 -91 L-61 -47 Q-9 -21 57 -51 Q43 -82 42 -109 Q34 -149 -2 -154 Z',
      coat,
      cream,
      1,
    );
    shape('M-60 -57 Q-15 -37 53 -61 L60 -48 Q-8 -22 -65 -46 Z', cream);
    shape('M-48 -97 Q-10 -84 45 -98 L46 -88 Q-10 -73 -50 -86 Z', ink);
    shape('M21 -96 L39 -98 41 -83 23 -81Z', gold);
    shape('M25 -93 L36 -94 37 -86 26 -85Z', ink);
    shape(
      'M-30 -182 Q1 -205 27 -181 L33 -166 Q52 -161 34 -154 Q32 -138 15 -132 L-22 -146Z',
      '#f0b885',
      cream,
      1.1,
    );
    shape(
      'M-28 -183 Q-49 -163 -26 -140 Q-35 -129 -20 -126 Q-9 -109 12 -110 L9 -114 Q33 -109 42 -132 Q49 -141 34 -157 Q26 -151 16 -161 Q-1 -158 2 -179Z',
      cream,
    );
    shape('M-25 -156 Q-16 -136 14 -125 Q36 -118 39 -139 Q33 -109 12 -111 Q-14 -116 -25 -136Z', '#eed4b5');
    dot(20, -169, 2.25, ink);
    dot(26, -161, 3.5, '#e57c66');
    shape('M12 -164 Q18 -152 28 -163 M16 -155 Q22 -149 30 -154', null, '#913c35', 1.5);
    c.save();
    c.translate(-6, -185);
    c.rotate(0.02 * sin(t * 3));
    shape('M-60 15 C-45 -24 -24 -36 3 -26 Q20 -21 34 1 L-32 4 Q-40 2 -60 15Z', '#c63130', cream, 1);
    shape('M-32 1 Q-20 -19 3 -26 Q-24 -20 -40 4Z', '#98273b');
    shape('M-35 -3 Q-8 -14 34 -5 L37 6 Q0 0 -36 10 Z', cream);
    dot(-60, 15, 9, cream);
    c.restore();
    shape(
      'M-35 -137 Q-56 -124 -28 -97 Q-13 -81 15 -89 L18 -106 Q-14 -112 -11 -131',
      '#bf3041',
      '#ffb96a',
      1.2,
    );
    shape('M7 -110 L17 -108 14 -87 3 -89Z', cream);
    dot(21, -98, 8, ink, 9);
    c.save();
    c.translate(31, -128);
    c.rotate(0.08 * sin(t * 2.2));
    shape('M-2 -8 Q14 10 40 -11 L47 3 Q17 37 -6 19', '#b02331', '#ffdfa1', 1.4);
    shape('M34 -7 L44 -15 52 3 42 7Z', cream);
    dot(52, -9, 9, ink, 7);
    c.translate(56, -6);
    lantern(t);
    c.restore();
  }

  function leap(t) {
    return Math.min(1, Math.max(0, (((t + 0.45) % 3.45) - 0.4) / 1.12));
  }
  // A pulse leaves the lantern at the puppy's jump and spreads into the sky.
  function skyLight(t) {
    const phase = ((t + 0.45) % 3.45) / 3.45;
    const reach = Math.hypot(w * 0.65, h * 0.6) / unit;
    c.save();
    c.translate(9, -111);
    c.globalCompositeOperation = 'lighter';
    for (let j = 0; j < 42; j++) {
      const angle = (j - 20.5) * 0.066 + 0.026 * sin(t * 1.5 + j * 27);
      const trail = phase * 1.48 - j * 0.0017 - 0.052 * cos(j * 9.1) - 0.147;
      if (trail < 0 || trail > 1) continue;
      const radius = reach * (0.8 + 0.25 * sin(j * 34.66)) * trail;
      const a = sin(trail * pi) ** 2;
      const tone = ['#ffd078', '#afedff', '#ffb7be', '#88efd8'][j % 4];
      const streak = gradient(-radius, 0, [
        [0, tone],
        [0.27, tone + '58'],
        [1, tone + '00'],
      ]);
      c.save();
      c.rotate(angle);
      c.globalAlpha = a * 0.56;
      c.strokeStyle = streak;
      c.lineWidth = 0.6 + (j % 3) * 0.27;
      c.beginPath();
      c.moveTo(0, 0);
      c.lineTo(0, -radius);
      c.stroke();
      c.globalAlpha = a * 0.065;
      c.fillStyle = streak;
      c.beginPath();
      c.moveTo(0, 0);
      c.lineTo(-radius * 0.014, -radius);
      c.lineTo(radius * 0.014, -radius);
      c.fill();
      c.globalAlpha = a;
      light(0, -radius, 11, tone + 'c0');
      glint(0, -radius, 2.6 + (j % 3) * 1.7, '#fff2ce');
      c.restore();
    }
    c.restore();
  }
  function dog(t) {
    const phase = leap(t);
    const y = 4 * phase * (1 - phase),
      bend = sin(phase * pi * 2);
    const bottom = 40,
      jump = 60 * y;
    dot(0, 0, 38 - y * 12, '#162a544b', 4 - y * 1.4);
    c.save();
    c.translate(-y * 12, -bottom - jump + Math.sin(4 * t) * 1.4);
    c.rotate(0.28 * y + 0.13 * bend);
    // Wagging tail and articulated paws.
    c.save();
    c.translate(22, -6);
    c.rotate(0.46 * sin(t * 9));
    shape('M-1 1 Q23 1 29 -24 Q43 -4 17 8 Q11 12 0 10', '#eca455', '#fff0c6', 2);
    c.restore();
    for (const side of [-1, 1]) {
      c.save();
      c.translate(18, 4);
      c.rotate(-0.35 * y + side * 0.16 * bend);
      shape(
        'M-10 0 Q-16 9 -3 19 L-3 28 Q-14 29 -12 35 L6 35 L8 14 Q16 0 9 -7Z',
        side < 0 ? '#bc733b' : '#ecae66',
        '#ffdea5',
        1,
      );
      c.restore();
      c.save();
      c.translate(-21, 0);
      c.rotate(y * 1.22 + side * (0.12 + 0.23 * bend));
      shape('M-7 0 L-5 31 Q-15 33 -12 38 L3 38 Q6 19 7 1Z', side < 0 ? '#c78140' : '#ffd589', cream, 1);
      c.restore();
    }
    shape(
      'M-29 -9 Q-21 -23 6 -16 C35 -24 37 12 20 13 Q-13 25 -26 14 Q-40 7 -29 -9Z',
      '#edaa59',
      cream,
      1.6,
    );
    shape('M-31 -8 Q-36 13 -22 16 L-11 10 -17 -8Z', '#fff3c7');
    c.save();
    c.translate(-23, -17);
    c.rotate(0.18 + 0.24 * y + 0.08 * sin(t * 4));
    shape('M-24 -9 Q-19 -28 2 -23 Q22 -18 17 6 C10 20 -15 21 -22 9 Q-38 7 -35 -6Z', '#f9c678', cream, 1.5);
    shape('M-35 -7 Q-18 -9 -10 5 Q-20 17 -34 5Z', cream);
    dot(-33, -5, 4.6, ink, 3.5);
    dot(-17, -10, 3.4, ink);
    dot(-18, -11, 1.2, 'white');
    shape('M-24 4 Q-21 14 -15 4', '#e2766f', '#9b4c41', 1);
    c.save();
    c.translate(5, -18);
    c.rotate(-0.95 * y - 0.17 * sin(t * 5));
    shape('M0 0 Q20 -4 21 20 Q18 38 4 30 Q-4 21 0 0', '#b8612e', '#ffd997', 1.5);
    c.restore();
    c.restore();
    shape('M-36 -13 Q-24 -4 -7 -17 L-6 -12 Q-19 -1 -35 -8Z', '#bf1b2d');
    dot(-31, -5, 3.7, gold);
    c.restore();
  }
  function deer(x, y, a, t) {
    c.save();
    c.translate(x, y + sin(t) * 4);
    c.rotate(-0.095 + 0.025 * sin(t));
    c.scale(a, a);
    const coat = '#211e36',
      border = '#ffdb8c';
    // Four offset strides. Hooves fold under the body and reach on the upstroke.
    for (let j = 0; j < 4; j++) {
      const fore = j < 2;
      const u = t + (j % 2) * 1.83 + (fore ? 0 : 3.1);
      c.save();
      c.translate(fore ? 24 : -24, 2);
      c.rotate((fore ? -0.79 : 0.74) + 0.57 * sin(u));
      shape('M-7 -4 Q-9 6 -2 19 L-1 26 2 26 Q2 16 7 1Z', coat, border, 0.62);
      c.translate(0, 24);
      c.rotate((fore ? 1 : -1) * (0.3 + 0.56 * (1 + cos(u))));
      shape('M-2 0 L-1 23 Q0 28 7 28 L4 24 2 -1Z', coat, border, 0.65);
      c.restore();
    }
    shape(
      'M-31 -8 Q-45 -16 -42 -7 Q-38 -1 -31 1 C-33 19 -12 8 3 12 Q27 22 37 6 Q43 -4 49 -26 L64 -27 Q70 -31 67 -36 L52 -42 Q49 -49 40 -48 Q26 -51 29 -44 L37 -38 Q28 -17 14 -13 Q5 -10 -10 -13 Q-25 -18 -31 -8Z',
      coat,
      border,
      0.96,
    );
    shape(
      'M43 -45 Q36 -66 18 -70 Q7 -76 9 -85 M30 -64 Q24 -82 14 -89 M25 -68 Q12 -66 3 -78 M37 -56 Q20 -50 11 -62 M43 -47 Q50 -61 36 -81 M45 -65 Q50 -70 48 -82 M39 -77 L40 -86 M40 -47 L28 -52',
      null,
      border,
      1.75,
    );
    shape('M27 -20 Q30 -14 43 -13 M12 -12 Q19 2 19 14', null, '#f38b46', 2.5);
    dot(49, -39, 1.2, '#fff1af');
    dot(39, -11, 2.7, gold);
    dot(67, -34, 2.2, '#ffc084');
    light(67, -34, 11, '#ffaa4780');
    c.restore();
  }
  function sleigh(t, s) {
    const jump = sin(4.8 * t);
    c.save();
    c.translate(0, jump * 3);
    c.rotate(0.02 * jump);
    shape(
      'M-170 26 Q-163 13 -158 38 H-89 Q-34 43 -39 16 Q-41 3 -54 12 Q-58 20 -50 21 M-145 16 L-141 38 M-84 16 L-79 38',
      null,
      '#ffe6a0',
      3.4,
    );
    c.save();
    c.translate(-100, -15);
    c.scale(0.43, 0.43);
    c.translate(0, 74);
    santa(t);
    c.restore();
    c.save();
    c.translate(-139, -28);
    c.scale(-0.37, 0.37);
    dot(0,-21,33,'#174244');dot(0,16,39,'#103437');
    c.restore();
    shape(
      'M-171 18 Q-150 -16 -162 -32 L-177 -42 L-127 -34 Q-108 7 -67 -8 Q-42 -24 -48 -6 Q-48 16 -78 21 L-166 22Z',
      '#8c1831',
      '#ffdb87',
      2.4,
    );
    shape('M-162 2 Q-104 32 -59 2 Q-95 44 -162 2Z', '#faac49');
    glint(-117, 3, 8, cream);
    for (const x of [-160, -58]) {
      light(x, 6, 23, '#ff9d4dcc');
      dot(x, 6, 3.2, '#fff1b2');
    }
    c.strokeStyle = '#ffd689';
    c.lineWidth = 1.25;
    c.beginPath();
    c.moveTo(-77, -27);
    c.quadraticCurveTo(-5, 16 + 2 * jump, 54, -21 - jump * 3);
    c.quadraticCurveTo(116, -3 - jump * 5, 184, -49 + jump * 4);
    c.stroke();
    deer(19, -11, 1, t * 6.18 + 2.4);
    deer(146, -36, 1.05, t * 6.18);
    c.restore();
  }
  function streaks(x, y, k, t) {
    c.save();
    c.globalCompositeOperation = 'lighter';
    c.translate(x, y);
    c.scale(k, k);
    const color = c.createLinearGradient(-880, 0, -135, 0);
    color.addColorStop(0, 'transparent');
    color.addColorStop(0.73, '#ffae6357');
    color.addColorStop(1, '#ffdd95');
    for (let j = 0; j < 5; j++) {
      c.strokeStyle = color;
      c.lineWidth = j < 3 ? 0.86 : 1.65;
      c.beginPath();
      for (let i = 0; i < 90; i++) {
        const u = i / 89;
        const xx = -145 - 780 * u,
          yy = 38 + 102 * u + u * (24 * sin(t * 2 + u * 6 + j * 0.43) + j * 9);
        if (!i) c.moveTo(xx, yy);
        else c.lineTo(xx, yy);
      }
      c.stroke();
    }
    for (let i = 0; i < 420; i++) {
      const u = (i * 0.61803 + t * 0.39) % 1;
      const xx = -141 - 723 * u,
        yy = 35 + u * 138 + sin(i * 338.61) * u * 43 + cos(i * 721) * 11;
      c.globalAlpha = 1 - u;
      if (i % 31 === 0) glint(xx, yy, 6, cream);
      else dot(xx, yy, 1.6 - 1.2 * u, i % 2 ? '#ffb748' : '#8dcaff');
    }
    c.restore();
  }
  function passage(u) {
    if (u <= 0 || u >= 1) return;
    c.save();
    c.globalCompositeOperation = 'lighter';
    c.translate(w * 0.5, h * 0.45);
    const p = sin(u * pi),
      D = Math.hypot(w, h);
    for (let i = 0; i < 145; i++) {
      const a = i * 2.399,
        r = ((i * 0.781 + u) % 1) ** 2;
      c.globalAlpha = p * (0.18 + 0.6 * r);
      c.rotate(a);
      c.strokeStyle = i % 2 ? '#8ff4f2' : '#ffce7b';
      c.lineWidth = 0.5 + (i % 3);
      c.beginPath();
      c.moveTo(r * D * 0.6, 0);
      c.lineTo(r * D * (0.6 + 0.05 * p), 0);
      c.stroke();
      c.rotate(-a);
    }
    c.globalAlpha = p ** 4;
    light(0, 0, D * 0.9, '#fff0c9');
    c.restore();
  }
  // Fir silhouettes are seeded once and reused as individual moving planes.
  const firs=[];
  function spruce(seed){
    if(firs[seed])return firs[seed];
    const tile=document.createElement('canvas');tile.width=306;tile.height=640;
    const g=tile.getContext('2d');let state=603+seed*179;
    const rand=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296);
    g.translate(153,2);
    g.fillStyle='#091829';g.beginPath();g.moveTo(0,0);g.lineTo(-9,636);g.lineTo(10,636);g.fill();
    function stroke(x,y,u,v,color,r){
      g.strokeStyle=color;g.lineWidth=r;g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke()
    }
    for(let k=0;k<98;k++){
      const y=11+k*5.39,sign=k%2?1:-1;
      const L=sign*(8+123*(y/548)**.86)*(.48+.54*rand());
      const drop=Math.abs(L)*(.23+.52*rand()), snow=rand()>.48;
      const col=['#0a1829','#132d41','#14293a','#0c2134'][k%4];
      for(let m=0;m<29;m++){
        const f=m/29,x=f*L,z=y+drop*(f+.12*sin(f*3.14));
        const t=(1-f*.76)*Math.min(42,9+y*.09);
        stroke(x,z-3,x+sign*t*(.2+.65*rand()),z+t*(.43+rand()),col,2+rand()*6);
        if(snow&&rand()<.84)stroke(x,z-5,x+sign*t*.31,z+t*(.2+rand()*.48),rand()>.67?'#8aa6b9':'#415d76',rand()*4+1);
      }
    }
    return firs[seed]=tile;
  }
  let grain;
  function paper(){
    if(!grain){
      const t=document.createElement('canvas');t.width=t.height=192;
      const g=t.getContext('2d'),d=g.createImageData(192,192);
      let n=142;for(let i=0;i<d.data.length;i+=4){
        n=(n*16807)%2147483647;let b=n%255;d.data.set([b,b,b,24],i);
      }
      g.putImageData(d,0,0);grain=c.createPattern(t,'repeat');
    }
    c.save();c.globalCompositeOperation='soft-light';c.fillStyle=grain;c.fillRect(0,0,w,h);c.restore();
  }
  function firstPerson(t,u){
    const fade=smooth((u-.185)/.069)*(1-smooth((u-.675)/.095));
    if(!fade)return;
    c.save();c.globalAlpha=fade;
    const D=Math.min(w,h),v=smooth((u-.17)/.59),mx=w*(.54-.082*v),my=h*(.272-.094*v);
    c.fillStyle=gradient(0,h,[[0,'#0a1934'],[.31,'#3e5877'],[.56,'#c6d7dc'],[.67,'#a1bacc'],[1,'#314b68']]);
    c.fillRect(0,0,w,h);
    light(mx,my,D*.54,'#bacfeb58');light(mx,my,D*.22,'#fff6cd6b');
    dot(mx,my,D*.061,'#faf3d9');light(mx,my,D*.119,'#fff8da6a');
    for(let k=0;k<4;k++){
      c.beginPath();c.moveTo(0,h);
      for(let j=0;j<=320;j++){
        const a=j/320,x=a*w,b=a+v*.015*k;
        let z=.414+.038*k+.035*sin(b*10+3*k)+.011*sin(b*33+k)+.006*cos(b*74)+.002*sin(j*2.61);
        z-=Math.pow(Math.abs(a-.5)*1.65,2)*.12;
        c.lineTo(x,h*z);
      }
      c.lineTo(w,h);c.fillStyle=['#778da8','#597693','#435e7c','#344f6b'][k];c.fill();
    }
    c.fillStyle=gradient(h*.49,h*.73,[[0,'#c8daea00'],[.39,'#c0d4e2'],[1,'#bbd0de00']]);c.fillRect(0,.49*h,w,.27*h);
    const cx=w*(.5+.038*sin(v*6.2)),cy=h*(.568+.012*sin(v*7));
    for(const side of [-1,1]){
      c.fillStyle='#f7fdff32';c.beginPath();c.moveTo(cx,cy);
      c.quadraticCurveTo(cx+side*.08*w,h*.76,cx+side*.37*w,h);
      c.lineTo(cx+side*.41*w,h);c.quadraticCurveTo(cx+side*.08*w,h*.74,cx,cy);c.fill();
      // z is reciprocal depth. Neighbouring rows arrive at different times.
      const row=[];
      for(let j=0;j<88;j++){
        const r=(j*.61803399+.29*side+1)%1;
        let z=(j/88+.027*r+u*.71+.041*side+1)%1;
        z=.019/(1.019-z);
        row.push({r,z,j});
      }
      for(let {r,z,j} of row.sort((a,b)=>a.z-b.z)){
        const x=cx+side*w*(.043+z*(.78+3.35*r)+.014*sin(24*j)), y=cy+h*z*1.16;
        const H=(2.38+2.64*r)*h*z+.016*h;
        if(x<-.32*H||x>w+.32*H)continue;
        c.globalAlpha=fade*smooth(z*13+.08);
        dot(x,y-H*.04,H*.21,'#223a5a46',H*.045);
        c.drawImage(spruce(j%7),x-H*.24,y-H,H*.48,H);
        if(j%3===1){light(x,y-.14*H,H*.13,'#ffc675a3');dot(x,y-.14*H,Math.max(1,H*.012),'#ffe1a1');}
      }
    }
    c.globalAlpha=fade;
    // Radial snow parallax, leaving the vanishing point unobstructed.
    for(let j=0;j<245;j++){
      const depth=(j*.731+u*2.64)%1,z=depth**3,a=j*2.399;
      const x=cx+w*cos(a)*z,y=cy+h*sin(a)*z;
      c.lineWidth=.45+z*2.43;c.strokeStyle='rgba(231,247,255,'+(.06+depth*.64)+')';
      c.beginPath();c.moveTo(x,y);c.lineTo(x+(x-cx)*z*.049,y+(y-cy)*z*.049);c.stroke();
    }
    c.translate(.011*w*sin(t*3),.006*h*sin(t*5));c.scale(w,h);
    c.beginPath();c.moveTo(-.03,.997);c.quadraticCurveTo(.5,.807,1.03,.997);c.lineTo(1.05,1.07);c.lineTo(-.05,1.07);c.closePath();
    c.fillStyle='#1e1822';c.fill();c.strokeStyle='#deba86';c.lineWidth=.004;c.stroke();
    for(let j=0;j<3;j++){c.beginPath();c.moveTo(-.03,1.006+j*.009);c.quadraticCurveTo(.5,.818+j*.009,1.03,1.006+j*.009);c.strokeStyle=['#793631','#b58351','#542b2b'][j];c.stroke();}
    c.restore();
  }
  let shade,actor;
  return function tableau(stage, time, e, width, height) {
    w = width;
    h = height;
    if(stage==='fir')return spruce(time);if(stage==='woods'){
      firstPerson(time,.26+.41*e/4.42);paper();return;
    }
    if(stage==='shadowInk'){
      c.clearRect(0,0,width,height);
      c.save();c.translate(224,163);sleigh(time,.5);c.restore();
      c.save();c.globalCompositeOperation='source-in';c.fillStyle='#30293a';c.fillRect(0,0,width,height);c.restore();return
    }
    if(stage==='shadow'){
      c.save();c.translate(139+538*e,213-e*68+sin(e*6)*13);c.scale(.51,.51);
      if(!shade){
        shade=document.createElement('canvas');shade.width=490;shade.height=240;
        actor=createRide(shade)
      }
      actor('shadowInk',time,0,490,240);
      c.globalAlpha*=.57;c.drawImage(shade,-224,-163);c.restore();return
    }
    unit = Math.min(w / 528, h / 660);
    const flight = stage === 'flight',
      u = flight ? Math.min(1, e / 9.6) : 0,
      travel = smooth(u);
    c.save();
    c.lineJoin = c.lineCap = 'round';
    c.globalAlpha = 1;
    sky(time, flight, travel);
    hills(time, travel);
    const rise = smooth(u * 5.6);
    if (rise < 1) {
      c.save();
      c.translate(0, rise * h * 0.57);
      bank(travel);
      c.translate(w * 0.5, h * 0.688);
      c.scale(unit, unit);
      dot(0, 3, 208, '#182c4c5b', 7);
      skyLight(time);
      c.translate(-78, 0);
      santa(time);
      c.translate(168, 0);
      c.scale(1.12, 1.12);
      dog(time);
      c.restore();
    }
    if (flight) {
      const k = Math.min(w / 546, h / 690) * (1.06 - 0.57 * smooth((u - 0.39) * 2));
      const x = w * (-0.23 + 1.45 * u + 0.235 * sin(u * tau));
      const y = h * (0.546 - 0.334 * sin(u * pi * 0.88) + 0.042 * cos(u * tau * 1.55));
      c.save();
      c.translate(x, y);
      c.rotate(-0.31 + 0.59 * u - 0.1 * sin(u * tau));
      streaks(0, 0, k, time);
      c.scale(k, k);
      sleigh(time, u);
      c.restore();
      for (let i = 0; i < 15; i++) {
        const xx = w * (1.3 - ((i * 0.427 + travel * 3.1) % 1) * 1.6);
        const H=h*(.24+.17*sin(i*21.98)+.11*cos(i*13.1)); c.drawImage(spruce(i%7),xx-H*.24,h*1.12-H,H*.48,H);
      }
      firstPerson(time, u);
      passage(u * 4.4);
      passage((u - 0.81) / 0.19);
    }
    paper();
    c.restore();
  };
}

return {createRide};})();

mods.theatre=(()=>{"use strict";
const {flurry} = mods.blizzard;
const {arrive} = mods.landing;
const {parlour} = mods.parlour;
// Cut-paper stage. All staging, paths and cut lines use a 836 × 470 camera gate.
const {passage} = mods.passage;
const { createRide } = mods.skyride;
const {sin,cos,PI,abs,max,min}=Math;
const clamp=(x,l=0,h=1)=>max(l,min(h,x)), mix=(a,b,u)=>a+(b-a)*u;
const ease=x=>(x=clamp(x),x*x*(3-2*x));
const rnd=i=>(sin(i*482.23)*7195.122%1+1)%1;
const $=id=>document.getElementById(id);
const centers=[510,423,416,399,405,408,425,418,386,418,390,420,430,435,379,418,418,418];
const surfaces=['enter','look','gift','unwrap','play','chase','miss','catch','escape','room','inspect','snow','portal','quest','board','flight','land','lake','petals'];
function paperTheatre(images,card,reduced){
  const canvas=$('theatre'),c=canvas.getContext('2d'),touch=$('touch'),host=$('experience');
  const atlas=['gifts','closet','ride','island'];
  const strips=document.createElement('canvas'),g=strips.getContext('2d');
  const travel=createRide(canvas);
  let titleShot, lastPaper, w,h,d,now,age,motion,open,aimX=0,aimY=0,dx=0,dy=0,previous=-1;
  const cache=new Map();
  function sheet(k){
    if(k===20)return images.tap;
    if(cache.has(k))return cache.get(k);
    const a=document.createElement('canvas');
    a.width=k===16||k===17?1672:836;a.height=k===16||k===17?940:470;
    const b=a.getContext('2d');
    if(k===16||k===17)b.drawImage(k===16?images.den:images.jump,0,0,a.width,a.height);
    else b.drawImage(images[atlas[k>>2]],(k%2)*836+5,(k%4>=2?471:0)+5,826,460,0,0,836,470);
    cache.set(k,a);return a;
  }
  function resize(){
    w=innerWidth;h=innerHeight;d=min(devicePixelRatio||1,2,2050/max(w,h));
    canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);
    strips.width=86;strips.height=54;previous=-1;
  }
  resize();window.addEventListener('resize',resize);
  function enter(s,cue,fn){
    if(lastPaper==='gift'&&s==='unwrap'&&!card.frames?.length) {
      const shot=document.createElement('canvas');shot.width=720;shot.height=408
      const q=Math.min(canvas.width/720,canvas.height/408)
      shot.getContext('2d').drawImage(canvas,(canvas.width-720*q)/2,(canvas.height-408*q)/2,720*q,408*q,0,0,720,408)
      titleShot=shot.toDataURL('image/jpeg',.91)
    }
    lastPaper=s;previous=-1;open=surfaces.includes(s);
    canvas.hidden=!open&&s!=='magic';
    touch.hidden=!cue;
    host.classList.toggle('in-paper',open&&s!=='enter');
    if(cue){touch.setAttribute('aria-label',cue[0]);touch.onclick=fn}
    else touch.onclick=null;
  }
  const wash=(color,a)=>{c.save();c.globalAlpha*=clamp(a);c.fillStyle=color;c.fillRect(0,0,w,h);c.restore()};
  function glow(x,y,r,col){
    const grd=c.createRadialGradient(x,y,0,x,y,r);
    grd.addColorStop(0,col);grd.addColorStop(1,col.startsWith('#')&&col.length>=7?col.slice(0,7)+'00':'transparent');
    c.fillStyle=grd;c.fillRect(x-r,y-r,r*2,r*2);
  }
  function glint(x,y,r){
    c.save();c.translate(x,y);c.scale(r,r);c.fillStyle='#fff9d6';
    c.beginPath();c.moveTo(0,-1);
    for(let i=0;i<4;i++){c.quadraticCurveTo(.055,-.055,1,0);c.rotate(PI/2)}
    c.fill();c.restore();
  }
  function dot(x,y,r,col){
    c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,2*PI);c.fill()
  }
  // Paper layers are kept rigid. Pivot about the hinge, shoulder, or wrist on twos.
  function piece(k,path,x,y,rot=0,ox=0,oy=0,sc=1){
    c.save();c.translate(x+ox,y+oy);c.rotate(rot);c.scale(sc,sc);c.translate(-x,-y);
    c.clip(new Path2D(path));c.drawImage(sheet(k),0,0,836,470);c.restore()
  }
  function sparkle(x,y,r){
    c.save();c.globalCompositeOperation='lighter';
    glow(x,y,r*2.9,'#ffa74260');glint(x,y,r*(.82+.26*sin(now*3)));c.restore()
  }
  function star(x,y,r,angle){
    c.save();c.translate(x,y);c.rotate(angle);
    glow(0,0,r*2.8,'#ffb633a0');
    for(let j=0;j<10;j++){
      const a=j*PI/5-PI/2,b=a+PI/5,R=j%2?.455*r:r,S=j%2?r:.455*r;
      c.fillStyle=['#ffefac','#fac158','#ef9c22','#fff2b3','#b76413','#f7c150','#cf8424','#ffe486','#ed9e2f','#fff2bf'][j];
      c.beginPath();c.moveTo(0,0);c.lineTo(R*cos(a),R*sin(a));c.lineTo(S*cos(b),S*sin(b));c.fill()
    }
    c.restore()
  }
  function dust(x,y,speed){
    c.save();c.globalCompositeOperation='lighter';
    for(let j=0;j<56;j++){
      const f=(rnd(j)+now*.58)%1;
      c.globalAlpha=(1-f)*.85;
      dot(x+speed*f+sin(j*232)*12*f,y+sin(f*4)*16+sin(j*43)*25*f,.5+1.4*rnd(j+9),'#fdbe62')
    }
    c.restore()
  }
  function draw(k,zoom=1,cx=centers[k],cy=235,alpha=1,roll=0,part=null,ratio=.81){
    if(alpha<=0)return;
    const a=sheet(k);
    c.save();c.globalAlpha=alpha;
    const wide=w/h>2.18;
    const H=wide?w/2.18:min(h,w/ratio);
    const S=max(w/836,H/470)*zoom;
    const sw=w/S,sh=min(H,h)/S;
    const X=clamp(cx+dx*6,sw/2,836-sw/2),Y=clamp(cy+dy*4,sh/2,470-sh/2);
    const mid=h/2-(h-H)*.065;
    if(H<h-1){
      g.drawImage(a,0,0,5,6);
      c.drawImage(strips,1,0,3,6,0,-h*.15,w,h*1.3);
      c.fillStyle='#080e1bcd';c.fillRect(0,0,w,h);
    }
    const top=mid-H/2;
    c.save();c.beginPath();c.rect(0,top,w,H);c.clip();
    c.translate(w/2,mid);c.scale(S,S);c.rotate(roll);c.translate(-X,-Y);
    if(part)part(a);else c.drawImage(a,0,0,836,470);
    if(k===16||k===0||k===1||k===17){
      c.save();c.globalCompositeOperation='screen';c.globalAlpha*=.6+.17*sin(motion*8)+.12*sin(motion*19);
      const x=k===16?105:k===1?28:74,y=k===16?285:k===1?104:206;
      glow(x,y,146,'#eb620284');
      for(let i=1;i<=28;i++){
        const f=(rnd(i)+now*(.26+.22*rnd(i+8)))%1;
        c.globalAlpha=alpha*sin(PI*f)*.65;
        dot(x+sin(i*16)*35+sin(i+4*f)*12,y-f*113,1.35*(1-f)+.4,'#fdb14f')
      }
      c.restore();
    }
    if(k===0)sparkle(590,243,10);
    if(k===1)sparkle(526,179,10);
    c.globalAlpha=alpha;
    if(k===3){sparkle(279,83,27);dust(282,80,105)}
    if(k===4){sparkle(433,214,19);dust(442,217,-90)}
    if(k===5&&!part)sparkle(511,238,14);
    if(k===6)glow(423,129,126,'#8ccfff50');
    if(k===8&&age>1.25&&alpha>.48){
      sparkle(790,33,13)
      const n=.5-.5*cos(4.74*now)
      glow(526,263,149,'rgba(255,182,68,'+(.06+.25*n)+')')
      sparkle(541+57*sin(now*2.3),236-7*cos(now*4.6),7+17*n)
      sparkle(599,325,7+11*n)
    }
    if(k===12){sparkle(558,220,16);dust(557,212,-29)}
    if(k===13)sparkle(668,309,21);
    if(k===14){sparkle(378,220,17+14*sin(now*4.3));glow(378,224,80,'#ffd97c40')}
    c.restore();
    if(H<h-1){
      for(let side of [-1,1]){
        const y=side===1?top+H:top;
        const grad=c.createLinearGradient(0,y-side*H*.115,0,y+side*H*.17);grad.addColorStop(0,'#09101b00');grad.addColorStop(.402,'#09101b');grad.addColorStop(1,'#09101b00');
        c.fillStyle=grad;c.fillRect(0,y-side*H*.115,w,side*H*.285)
      }
    }
    c.restore()
  }
  function flakes(heat,amount=1,leak=false){
    const n=heat?48:leak?108:178;
    for(let j=0;j<n;j++){
      const id=j*2.39,z=rnd(j+71),f=(rnd(j)+now*(.045+.18*z)*(heat?.39:1))%1;
      const x=leak?w/2+sin(id+f)*min(w,h)*f*.93:rnd(j+12)*w+sin(id+f*6)*21;
      let y=leak?h*(.37+.24*cos(id*49)+.55*f):h*(heat?1-f:f);
      c.globalAlpha=amount*sin(f*PI)*(.26+.51*z);
      const r=.45+z*z*(heat?1.6:3.2);
      if(!heat&&j%21===0){
        c.save();c.translate(x,y);c.rotate(id+now*.5);c.lineWidth=.9;c.strokeStyle='#fff';
        for(let m=0;m<6;m++){c.rotate(PI/3);c.beginPath();c.moveTo(0,0);c.lineTo(0,r*2.8);c.moveTo(-r*.62,r*1.3);c.lineTo(0,r*1.85);c.lineTo(r*.62,r*1.3);c.stroke()}c.restore()
      }else dot(x,y,r,heat?'#ffc984':'#f4faff')
    }
    c.globalAlpha=1
  }
  // A split at the seam exposes the moonlit stage behind two independently moving leaves.
  const home=parlour(c,images,card,star,glow,sparkle)
  let ride
  function flight(x){
    ride=ride||passage(c,images,k=>travel('fir',k,0,w,h),star,reduced)
    ride(x,w,h)
  }
  const petals=flurry(c,draw,wash,glow,sparkle,star)
  // The glove compresses the blue shoulder twice. Keep the face and skyline steady.
  function shoulder(t,opacity){
    const narrow=clamp((1.57-w/h)/.93)
    const tap=reduced?0:sin(PI*clamp(t/.4))+.72*sin(PI*clamp((t-.46)/.36))
    const look=ease((t+.78)/.87),turn=ease((t-.81)/.49)
    const cx=332+narrow*126*look+84*turn
    const zoom=1.01+.15*(1-look)+.08*turn
    draw(20,zoom,cx,230+39*narrow*look,opacity,0,a=>{
      c.drawImage(a,0,0,836,470)
      if(!tap)return
      // Pivot the sleeve and the glove as a single continuous piece. The
      // shoulder below stays put and masks the fingertips at contact.
      c.save()
      const arm=new Path2D('M417 215 Q511 207 605 249 Q740 244 791 324 L783 346 Q676 376 553 467 L453 406 Q392 341 417 215Z')
      c.clip(arm)
      c.translate(417,235);c.rotate(.025*tap);c.translate(-417,-235)
      c.drawImage(a,0,0,836,470)
      c.restore()
    },1.27)
  }
  function frame(s,t,e){
    if(!open&&s!=='magic')return;
    if(s==='magic'&&(e>1.38||reduced)){canvas.hidden=true;return}
    if(previous>=0&&t-previous<1/40&&s!=='enter'&&s!=='flight'&&s!=='land')return;
    previous=t;age=e;
    motion=reduced?0:Math.floor(t*13)/13;now=reduced?0:t;
    dx+=(aimX-dx)*.11;dy+=(aimY-dy)*.11;
    c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,w,h);
    const drift=.008*sin(now*1.46);
    if(s==='petals'||s==='magic'){petals(s==='magic'?2.04+age:age,w,h);return}
    if(['enter','look','gift','unwrap','play','chase','miss','catch','escape','room','inspect','snow','portal'].includes(s)){
      home(s,age,now,w,h)
      if(s==='portal'){
        if(age>2.51)shoulder(age-3.52,ease((age-2.51)/.42))
        flakes(false,.94*ease((age-2.12)/.93))
        wash('#edf7ff',ease((age-1.97)/.67)*(1-ease((age-2.7)/.76)))
      } else if(s!=='snow') flakes(true,.62)
      return
    }
    if(s==='quest'||s==='board'){
      const u=s==='quest'?ease((age-1.18)/2.52):1
      const k=s==='board'?ease(age/1.7):0
      const pan=s==='quest'?ease((age-.86)/.56):1
      if(k>=.694)flight(0)
      if(pan<.78)shoulder(age,1)
      if(pan>.34){
        let zoom=1.53-.48*ease((age-1.14)/1.1)+.32*u+.6*k
        if(s==='board')zoom=1.37+1.28*k
        draw(8,zoom,279+295*u+92*k,244+12*u+34*k,k>=.694?0:ease((pan-.34)/.44),.012*(1-pan),a=>{
           c.drawImage(a,0,0)
           if(s==='board'){
             let pull=sin(PI*ease(age/.98))
             piece(8,'M631 134 L787 134 824 198 817 269 780 293 732 370 669 379 605 367 625 289 699 256 696 233 670 210Z',725,294,-.048*pull,1.8*pull,-9*pull)
             for(let j=0;j<55;j++){let z=(rnd(19+j)+age*1.21)%1;dot(706+sin(j*23)*z*71,360-sin(PI*z)*rnd(j)*62,2.34*(1-z),'#fff8')}
           }
        },.78)
      }
      flakes(false,.72*(1-k))
    }
    if(s==='flight')flight(age)
    if(s==='land')arrive(c,images,age,w,h,{draw,flight,wash,glow,sparkle,fir:i=>travel('fir',i,0,w,h)})
    if(s==='lake'){draw(14,1.05+drift,391,220);}
    if(['land','lake'].includes(s))flakes(false,s==='lake'?.48:.82)
  }
  host.addEventListener('pointermove',ev=>{
    if(!reduced&&open){aimX=ev.clientX/w-.5;aimY=ev.clientY/h-.5}
  });
  return {enter,frame,still:n=>n===0?titleShot||images.pile.src:sheet(n).toDataURL('image/jpeg',.94)};
}

return {paperTheatre};})();

mods.illustration=(()=>{"use strict";
const $ = (id) => document.getElementById(id);
const clamp = (x) => Math.max(0, Math.min(1, x));
const smooth = (x) => (x = clamp(x)) * x * (3 - 2 * x);

async function paintings() {
  const names = ['door', 'script', 'lake','gifts','ride','island','cloud','team','ridges','pet','cast','tap','wrapped','interior','tokens','bank','pile','vault','oak','winter'],
    images = {};
  let ready = 0;
  await Promise.all(
    names.map(async (name) => {
      const image = new Image();
      image.src = window.__winterArt?.[name] || './paintings/' + name + (['door','script','lake'].includes(name)?'.jpg':'.webp');
      await image.decode();
      images[name] = image;
      $('loading').querySelector('progress').value = 8 + ++ready * 4;
    }),
  );
  return images;
}

function makeIllustration(images) {
  const foyer = $('foyer'),
    door = $('door'),
    art = $('art'),
    field = $('field');
  const front = art.querySelector('.front');
  const casing=art.querySelector('.hall'), threshold=document.createElement('canvas')
  casing.style.overflow='hidden'
  threshold.style.cssText='width:100%;height:100%;display:block'
  casing.append(threshold)
  const pane=threshold.getContext('2d'), room=$('theatre')
  function throughDoor(){
    const r=casing.getBoundingClientRect(),f=room.width/width
    const pw=Math.min(1410,Math.round(r.width*f)),ph=Math.min(1520,Math.round(r.height*f))
    if(!pw||!ph)return
    if(threshold.width!==pw||threshold.height!==ph){threshold.width=pw;threshold.height=ph}
    pane.drawImage(room,r.left*f,r.top*f,r.width*f,r.height*f,0,0,pw,ph)
  }
  const flakes = $('drift'),
    ctx = flakes.getContext('2d'),
    narration = '门里好像有声音，走过去看看。';
  const reduced = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const snow = Array.from({ length: 1024 }, (_, i) => ({
    x: Math.random(),
    y: Math.random(),
    d: 0.24 + Math.random() * 0.76,
    a: i * 2.399,
    s: 0.35 + Math.random() * 1.35,
  }));
  let width = 0,
    height = 0,
    lastWord = -1;
  function resize() {
    width = innerWidth;
    height = innerHeight;
    const ratio = Math.min(2, devicePixelRatio);
    flakes.width = width * ratio;
    flakes.height = height * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize);
  function enter(s) {
    foyer.hidden = !['invite', 'approach', 'near', 'enter'].includes(s);
    door.disabled = !['invite', 'near'].includes(s);
    door.setAttribute('aria-label', s === 'near' ? '打开红门' : '走近红门');

    if (s === 'invite') {
      lastWord = -1;
      foyer.querySelectorAll('.script img,.script').forEach((obj) =>
        (obj.getAnimations ? obj.getAnimations({ subtree: true }) : []).forEach((anim) => {
          anim.cancel();
          anim.play();
        }),
      );
    }
    if(s==='near')door.focus({preventScroll:true});
  }
  function grain(x, y, size, alpha, golden) {
    ctx.globalAlpha = alpha;
    ctx.fillStyle = golden ? '#ffd28b' : '#e8f5ff';
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fill();
  }
  function flurry(s, t, e, amount) {
    ctx.clearRect(0, 0, width, height);
    if (s === 'globe') return;
    const warm=false;
    const out = s === 'invite' || s === 'approach' || s === 'near';
    const count = out
      ? Math.min(72, Math.round(23 + width * 0.029))
      : warm
        ? 65
        : s === 'flight' || s === 'quest'
          ? 275
          : Math.max(100, Math.min(330, Math.round((width * height) / 3900)));
    const fieldH = out ? field.clientHeight : height;

    if (out) {
      ctx.save();
      ctx.lineWidth = 0.52;
      for (let j = 0; j < 4; j++) {
        const k = (t * 0.042 + j * 0.256) % 1;
        const x = (1.85 * k - 0.45) * width;
        const y = fieldH * (0.05 + j * 0.157 + 0.31 * k);
        const brush = ctx.createLinearGradient(x - 0.32 * width, 0, x + 0.1 * width, 0);
        brush.addColorStop(0, '#fceabb00');
        brush.addColorStop(0.63, '#e3dba125');
        brush.addColorStop(1, '#fceabb00');
        ctx.strokeStyle = brush;
        for (let n = 0; n < 3; n++) {
          ctx.beginPath();
          ctx.moveTo(x - 0.32 * width, y - 0.21 * fieldH);
          ctx.bezierCurveTo(
            x - 0.18 * width,
            y + n * 2,
            x - 0.029 * width,
            y - 0.05 * fieldH,
            x + 0.1 * width,
            y + 0.081 * fieldH + n * 5,
          );
          ctx.stroke();
        }
      }
      ctx.restore();
    }
    for (let i = 0; i < count; i++) {
      const f = snow[i],
        a = clamp(0.44 + 0.29 * Math.sin(t * f.d + f.a)) * (1 - amount);
      let x = (f.x * width + Math.sin(t * 0.67 + f.a) * 14 + t * (out ? 4 : 7) * f.d) % (width + 30);
      let y = (f.y * fieldH + t * (out ? 10 : warm ? 17 : 17 + 26 * f.d) * f.d) % fieldH;
      if (warm) y = height - y;
      if (!warm && !out && i % 24 === 0) {
        const size = 2.6 + f.d * 3;
        const blur = ctx.createRadialGradient(x, y, 0, x, y, size);
        blur.addColorStop(0, '#fff');
        blur.addColorStop(1, '#ffffff00');
        ctx.globalAlpha = a * 0.96;
        ctx.fillStyle = blur;
        ctx.fillRect(x - size, y - size, size * 2, size * 2);
      } else grain(x, y, f.s * f.d * (out ? 0.86 : warm ? 1.1 : 1.64), a, warm);
      if (out && i % 9 === 2) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(t * 0.085 + i);
        ctx.fillStyle = '#fff4db';
        ctx.strokeStyle = '#ffe7b9';
        ctx.lineWidth = 0.78;
        ctx.globalAlpha = Math.min(0.82, a + 0.14);
        const r = 3.4 + f.d * 2.3;
        ctx.beginPath();
        for (let k = 0; k < 6; k++) {
          ctx.rotate(Math.PI / 3);
          ctx.moveTo(0, 0);
          ctx.lineTo(0, r);
          ctx.moveTo(-1.3, r * 0.51);
          ctx.lineTo(0, r * 0.73);
          ctx.lineTo(1.3, r * 0.51);
        }
        ctx.stroke();
        ctx.restore();
      }
    }
    ctx.globalAlpha=1;
  }
  function frame(s, t, e, amount) {
    if (!foyer.hidden) {
      const r = art.offsetWidth,
        fh = field.clientHeight;
      const approach = s === 'invite' ? 0 : s === 'approach' ? smooth(e / 1.92) : 1;
      const open = s === 'enter' ? smooth(e / 1.21) : 0,
        step = s === 'enter' ? smooth((e - 0.58) / 1.59) : 0;
      const zoom = Math.min((0.57 * height) / (art.offsetHeight * 0.168), (0.69 * width) / (r * 0.117));
      const scale = 1 + (zoom - 1) * approach + zoom * step * 3.3;
      const x = (width * 0.5 - (width * 0.5 + r * 0.0948)) * approach;
      const y = (height * 0.47 - (fh * 0.5 + art.offsetHeight * 0.1161)) * approach;
      art.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0) scale(' + scale + ')';
      front.style.transform = 'rotateY(' + open * 112 + 'deg)';
      if(s==='enter')throughDoor();foyer.style.opacity=1-smooth((step-.56)/.41);
      if (s === 'invite') {
        const n = reduced ? narration.length : Math.floor(Math.max(0, e - 2.45) * 10.1);
        if (n !== lastWord && lastWord < narration.length) {
          $('voice').textContent = narration.slice(0, n);
          lastWord = n;
        }
      }
    }
    if(foyer.hidden && !['magic','letter','reveal','globe'].includes(s)){ctx.clearRect(0,0,width,height);return}
    flurry(s,t,e,amount);
    if (s === 'lake' || s === 'magic' || s === 'letter' || s === 'reveal')
      lakeLights(ctx, width, height, s, t, e, amount);
  }
  return { frame, enter };
}

// Spark at the island, filaments through the sky, and the first pulse on the water.
function lakeLights(c, w, h, s, t, e, amount) {
  const D = Math.min(w, h),
    x = w * 0.5,
    y = h * 0.708,
    wait = s === 'lake',
    age = wait ? 0 : s === 'magic' ? e : 22;
  const b = 1 - amount,
    awaken = smooth((age - 5.3) / 3),
    starburst = Math.exp(-(((age - 8.18) * 2.4) ** 2));
  const radius = D * (0.092 + 0.008 * Math.sin(t * 2));
  function glow(x, y, r, color) {
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color);
    g.addColorStop(1, 'transparent');
    c.fillStyle = g;
    c.fillRect(x - r, y - r, 2 * r, 2 * r);
  }
  function spark(X, Y, r) {
    c.beginPath();
    c.moveTo(X, Y - r);
    c.quadraticCurveTo(X + 0.2, Y - 0.18, X + 0.67 * r, Y);
    c.quadraticCurveTo(X + 0.23, Y + 0.13, X, Y + r);
    c.quadraticCurveTo(X - 0.16, Y + 0.15, X - 0.67 * r, Y);
    c.quadraticCurveTo(X - 0.15, Y - 0.21, X, Y - r);
    c.fillStyle = '#ffe8ac';
    c.fill();
  }
  c.save();
  c.globalCompositeOperation = 'lighter';
  if (age < 2.35) {
    c.globalAlpha = 1 - smooth(age / 1.6);
    const orbY = y - h * 0.052 + Math.sin(t * 2.1) * 4;
    glow(x, orbY, radius * 1.18, '#ffc0619a');
    glow(x, orbY, radius * 0.51, '#ff9437');
    spark(x, orbY, D * 0.041);
    glow(x, y, radius * 0.89, '#ffad585a');
    for (let j = 0; j < 4; j++) {
      const k = (t * 0.42 + j * 0.25) % 1;
      c.strokeStyle = 'rgba(255,230,172,' + 0.86 * (1 - k) + ')';
      c.beginPath();
      c.ellipse(x, y, radius * (0.45 + 1.29 * k), radius * (0.088 + 0.242 * k), 0, 0, Math.PI * 2);
      c.stroke();
    }
    for (let j = 0; j < 45; j++) {
      const u = (t * 0.32 + j * 0.618) % 1,
        a = j * 2.397 + t * 0.52;
      c.globalAlpha = Math.sin(u * Math.PI) * (1 - smooth(age / 1.3));
      spark(x + Math.sin(a) * radius * (1 - u), y - u * h * 0.13, ((j % 5) + 1) * 0.69);
    }
  }
  if (!wait) {
    for (let j = 0; j < 3; j++) {
      const k = clamp((age - j * 0.15) / 1.35);
      if (k <= 0 || k >= 1) continue;
      c.globalAlpha = (1 - k) * 0.77;
      c.strokeStyle = '#ffdca2';
      c.beginPath();
      c.ellipse(x, y, k * w * 0.64, k * h * 0.124, 0, 0, Math.PI * 2);
      c.stroke();
    }
    c.globalAlpha = b * (0.21 + 0.34 * starburst) * awaken;
    for (let side of [-1, 1]) {
      const beam = c.createLinearGradient(x, y, 0, 0);
      beam.addColorStop(0, 'transparent');
      beam.addColorStop(0.45, side < 0 ? '#7eeff8' : '#efa8ff');
      beam.addColorStop(1, 'transparent');
      for (let i = 0; i < 5; i++) {
        const u = (t * 0.074 + 0.2 * i) % 1;
        c.globalAlpha = b * awaken * (0.023 + 0.19 * starburst) * Math.sin(u * Math.PI);
        c.strokeStyle = beam;
        c.lineWidth = 0.38 + u * 1.2;
        c.beginPath();
        c.moveTo(x, y);
        c.bezierCurveTo(
          x + side * D * (0.57 + u * 0.2),
          h * 0.67,
          x + side * D * 0.15,
          h * 0.29,
          x + side * w * (0.42 + u * 0.53),
          -10,
        );
        c.stroke();
      }
    }
    const rise = smooth((age - 2.6) / 1.43),
      fade = rise * (1 - smooth((age - 5) / 2));
    c.globalAlpha = b * fade * 0.14;
    glow(x, y, D * 0.42, '#eb9a68');
    for (let j = 0; j < 105; j++) {
      const u = (j * 0.618 + t * (0.08 + 0.024 * Math.sin(j))) % 1;
      const a = 7.2 * t * 0.27 + j * 2.39 + u * 11;
      const v = D * (0.12 + 0.28 * Math.cos(j * 17) ** 2) * (0.95 - u * 0.68);
      const xx = x + Math.sin(a) * v,
        yy = y - u * Math.min(h * 0.59, w * 0.93) + Math.cos(a) * v * 0.142;
      const lum = b * (0.16 * awaken + fade) * (0.5 + 0.5 * Math.sin(j + 3 * t)) ** 3;
      c.globalAlpha = lum;
      glow(xx, yy, 3 + (j % 10), j % 2 ? '#ffc672' : '#c5b0ff');
      spark(xx, yy, 1.4 + (j % 5));
    }
    c.globalAlpha = b * 0.24 * starburst;
    glow(x, h * 0.15, D * 0.35, '#99cfff');
  }
  c.restore();
}

return {paintings,makeIllustration};})();

mods.porcelain=(()=>{"use strict";
// Canvas fallback: the crystal ball now contains only the winter landscape and snow.
function porcelain(){
  return function(){};
}

return {porcelain};})();

mods.lite=(()=>{"use strict";
const {porcelain} = mods.porcelain;
// Canvas edition for devices without a WebGL context.
const TAU = Math.PI * 2;
const cap = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const smooth = (x) => {
  const f = cap(x);
  return f * f * (3 - 2 * f);
};
function random(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

function makeLite(view, pick, images, card) {
  const actors=porcelain(card)
  let tilt=.16
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-label', '互动雪夜插画');
  view.replaceChildren(canvas);
  const ctx = canvas.getContext('2d'),
    rng = random(762),
    sky = [],
    flakes = [],
    boughs = [];
  let w = 0,
    h = 0,
    t = 0,
    dpr = 1,
    targets = [],
    press = null,
    burst = 0,
    previous = 0,
    chapter = '',
    ending = 0;
  let lastYaw = 0,
    distance = 10;
  for (let j = 0; j < 165; j++) sky.push([rng(), rng(), rng(), rng()]);
  for (let j = 0; j < 3000; j++) flakes.push([rng(), rng(), rng(), rng()]);
  for (let layer = 0; layer < 17; layer++) {
    const y = (layer + 0.5) / 18,
      r = (1 - y) ** 0.8;
    for (let branch = 0; branch < 10; branch++) {
      const a = (branch * TAU) / 10 + layer * 2.399;
      for (let k = 0; k < 49; k++) {
        const u = rng(),
          s = (rng() - 0.5) * 0.125 * (1 - u),
          v = u * r;
        boughs.push([
          Math.cos(a) * v + Math.sin(a) * s * r,
          y - 0.064 * Math.sin(Math.PI * u) * r + 0.047 * u * u * r + Math.abs(s) * 0.23,
          Math.sin(a) * v - Math.cos(a) * s * r,
          rng(),
          rng(),
        ]);
      }
    }
  }
  function polygon(points, fill, stroke, width = 1) {
    ctx.beginPath();
    points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.closePath();
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.lineWidth = width;
      ctx.strokeStyle = stroke;
      ctx.stroke();
    }
  }
  function oval(x, y, rx, ry, fill, rot = 0) {
    ctx.beginPath();
    ctx.ellipse(x, y, Math.max(0.01, rx), Math.max(0.01, ry), rot, 0, TAU);
    ctx.fillStyle = fill;
    ctx.fill();
  }
  function path(coords, color, width = 1) {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    coords.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.stroke();
  }
  function gradient(y1, y2, c1, c2) {
    const g = ctx.createLinearGradient(0, y1, 0, y2);
    g.addColorStop(0, c1);
    g.addColorStop(1, c2);
    return g;
  }
  function halo(x, y, r, color) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  function star(x, y, r, fill = '#f5d797', angle = 0) {
    const points = [];
    for (let j = 0; j < 10; j++) {
      const a = (j * Math.PI) / 5 - Math.PI / 2 + angle,
        rr = j % 2 ? r * 0.42 : r;
      points.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr]);
    }
    polygon(points, fill);
  }
  function fir(x, y, size, color, snow = false) {
    const silhouette = [];
    silhouette.push([x, y - size]);
    for (let side of [1, -1]) {
      const arr = [];
      for (let j = 0; j < 9; j++) {
        const f = (j + 1) / 9,
          edge = size * (0.025 + 0.255 * f) * (0.91 + 0.09 * Math.sin(j * 4 + x * 0.08));
        arr.push(
          [x + side * edge * 0.56, y - size * (1 - f + 0.09)],
          [x + side * edge, y - size * (1 - f + 0.08)],
          [x + side * edge * 0.77, y - size * (1 - f + 0.025)],
        );
      }
      silhouette.push(...(side === 1 ? arr : arr.reverse()));
    }
    polygon(silhouette, color);
    if (snow)
      for (let j = 2; j < 9; j++) {
        const f = j / 9,
          edge = size * (0.026 + 0.238 * f),
          yy = y - size * (1 - f + 0.056);
        path(
          [
            [x - edge * 0.93, yy],
            [x - edge * 0.27, yy - size * 0.035],
            [x + edge * 0.47, yy + 0.02 * size],
          ],
          '#92adb65c',
          Math.max(0.55, size * 0.009),
        );
      }
  }
  function snow(power = 0, inside = false) {
    for (let i = 0; i < (inside ? flakes.length : 125); i++) {
      const [x, y, s, p] = flakes[i],
        sy = (((y + t * (0.012 + s * 0.013) - power * 0.07 * (0.3 + s)) % 1) + 1) % 1;
      const sx =
        (((x + 0.012 * Math.sin(t * 0.28 + p * TAU) + t * 0.003 + power * 0.05 * Math.sin(i + sy * TAU)) %
          1) +
          1) %
        1;
      ctx.globalAlpha = 0.18 + 0.57 * s;
      oval(sx * w, sy * h, 0.58 + s * 1.4, 0.55 + s * 0.95, '#e5f1f4');
    }
    ctx.globalAlpha = 1;
  }
  function puppy(x, y, s, phase = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    const dance = Math.sin(phase * 9) * 0.025;
    oval(0, 0.014, 0.49, 0.077, '#06101f42');
    oval(-0.08, -0.27, 0.33, 0.21, '#c39967', -0.16);
    ctx.lineCap = 'round';
    path(
      [
        [-0.36, -0.27],
        [-0.54, -0.35 + dance],
        [-0.6, -0.48 + dance],
      ],
      '#dcb888',
      0.094,
    );
    for (const xx of [-0.28, -0.16, 0.03, 0.15])
      path(
        [
          [xx, -0.22],
          [xx + 0.02, -0.035],
        ],
        '#e4c99a',
        0.075,
      );
    ctx.rotate(dance);
    oval(0.18, -0.49, 0.245, 0.238, '#e7cb9d');
    oval(0.04, -0.51, 0.09, 0.21, '#ae7e52', 0.28);
    oval(0.365, -0.5, 0.068, 0.17, '#cca06d', -0.2);
    oval(0.225, -0.418, 0.134, 0.105, '#f2dbb5');
    oval(0.168, -0.512, 0.026, 0.031, '#392f2b');
    oval(0.312, -0.503, 0.023, 0.026, '#392f2b');
    oval(0.247, -0.435, 0.035, 0.025, '#483329');
    ctx.restore();
  }
  function elder(x, y, s) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    oval(0, -0.23, 0.28, 0.27, '#692934');
    polygon(
      [
        [-0.26, -0.34],
        [0.2, -0.36],
        [0.3, -0.035],
        [-0.29, -0.035],
      ],
      '#843743',
    );
    oval(0, -0.57, 0.15, 0.18, '#dcb58d');
    polygon(
      [
        [-0.16, -0.56],
        [-0.1, -0.37],
        [0.025, -0.29],
        [0.16, -0.52],
        [0.1, -0.5],
        [0, -0.54],
      ],
      '#e3dfcb',
    );
    polygon(
      [
        [-0.19, -0.67],
        [0.05, -0.98],
        [0.22, -0.77],
        [0.09, -0.78],
        [0.14, -0.65],
      ],
      '#913844',
    );
    path(
      [
        [-0.17, -0.68],
        [0.15, -0.66],
      ],
      '#e1d8c1',
      0.052,
    );
    oval(0.216, -0.77, 0.035, 0.035, '#e2d7bc');
    ctx.restore();
  }
  function particleFir(x, y, S, e, yaw) {
    const co = Math.cos(yaw),
      si = Math.sin(yaw);
    if(e>5.7){
      ctx.save();ctx.globalAlpha=.35*smooth((e-5.7)/4)
      halo(x,y-S*.36,.54*S,'#236797ae')
      ctx.restore()
    }
    for (const [xx, yy, zz, a, b] of boughs) {
      const grow = smooth((e - 6.65 - yy * 2.63) / 1.09),
        alpha = smooth((e - 5 - a * 0.3) / 1.1);
      if (alpha <= 0) continue;
      const spin = a * TAU + e * 0.88,
        depth = zz * co - xx * si;
      const px = x + S * ((xx * co + zz * si) * 0.39 * grow + Math.cos(spin) * b * 0.48 * (1 - grow)),
        py = y - S * (yy * grow + 0.033 * b * (1 - grow));
      const twinkle = 0.62 + 0.38 * Math.sin(t * (1 + a) + b * 80);
      ctx.globalAlpha = alpha * (0.38 + 0.33 * (depth + 1) * 0.5 + 0.23 * a) * twinkle;
      ctx.fillStyle = b > 0.85 ? '#fee4b9' : depth > 0.15 ? '#d2edf6' : '#8db9cd';
      const d = .52+1.11*b*b+Math.min(S*.00078,.4);
      ctx.fillRect(px, py, d, d);
      if(a>.983&&grow>.82){
        const lit=twinkle**3,rad=S*(.006+.011*lit)
        ctx.globalAlpha=lit*.85
        halo(px,py,rad*2.65,b>.44?'#ffd372cb':'#adfaffb4')
        ctx.fillStyle='#fff6cf';ctx.fillRect(px-.46,py-rad,.91,rad*2)
        ctx.fillRect(px-rad*.69,py-.49,rad*1.38,.98)
      }
    }
    ctx.globalAlpha = 1;
    const spiral = smooth((e - 6.74) / 3.4);
    if (spiral) {
      for (let j = 1; j <= 140 * spiral; j++) {
        const u = j / 140,
          v = (j - 1) / 140,
          a = u * TAU * 3.7 + yaw,
          b = v * TAU * 3.7 + yaw;
        path(
          [
            [x + Math.cos(b) * (1 - v) * S * 0.4, y - v * S],
            [x + Math.cos(a) * (1 - u) * S * 0.4, y - u * S],
          ],
          Math.sin(a) > 0 ? '#e7c792bb' : '#ad926b55',
          1.1,
        );
      }
    }
    if (e >= 10.14) {
      halo(x, y - S, S * 0.148, '#ffba467f');
      const ray=S*(.075+.015*Math.sin(2*t))
      path([[x-ray,y-S],[x+ray,y-S]],'#ffebc199',1)
      path([[x,y-S-ray*1.3],[x,y-S+ray*1.3]],'#fff5cf9d',1)
      star(x, y - S, S * 0.041, '#f9dda2', 0.04 * Math.sin(t));
    }
  }
  function ceremony(e, yaw, globeAmount) {
    const gy = h * 0.716,
      gx = w * 0.5,
      size = Math.min(w * 0.748, h * 0.49);
    const g = cap(globeAmount),
      R = Math.min(h * (w / h > 1.2 ? 0.38 : 0.32), w * 0.438) * Math.min(1.24, 14.7 / distance),
      cx = w / h > 1.2 ? w * (.7-.2*quiet) : w * 0.5,
      cy = w / h > 1.2 ? h * 0.47 : h * (.365+.105*quiet);
    const x = gx + (cx - gx) * g,
      y = gy + (cy + R * 0.57 - gy) * g,
      S = size + (R * 1.25 - size) * g;
    if (g > 0) {
      ctx.save();
      ctx.globalAlpha = g;
      ctx.fillStyle = gradient(0, h, '#050b15', '#17232b');
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, TAU);
      ctx.clip();ctx.beginPath();ctx.rect(cx-R,cy-R,2*R,1.71*R);ctx.clip();
      ctx.fillStyle = gradient(cy - R, cy + R, '#112433', '#263d47');
      ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
      const ground = cy + R * 0.494;
      halo(cx+.1*R,cy-.1*R,R,'#40518698')
      halo(cx-.35*R,cy+.37*R,R*.36,'#ffbd693d')
      oval(cx, ground + R * 0.39, R * 1.1, R * 0.53, '#8196a0');
      oval(cx + R * 0.46, ground + 0.06 * R, R * 0.3, R * 0.06, '#62838f');
      for (let j = 0; j < 12; j++) {
        const a = j * 2.399+yaw;
        if(Math.sin(a)>.41)continue
        fir(
          cx + Math.cos(a) * R * 0.77,
          ground + R * 0.106 * Math.sin(a),
          R * (0.16 + 0.22 * ((Math.sin(a * 3) + 1) / 2)),
          '#304c50',
          true,
        );
      }
      if(Math.cos(yaw)<0)actors(ctx,t,yaw,tilt,cx,ground,R)
    }
    if (e < 5.5) {
      for (let j = 0; j < (e < 2 ? 7 : 1); j++) {
        const pathAt = (s) => {
          if (s < 2) {
            const p = smooth(s / 2),
              a = (j * TAU) / 7 + p * 2.7;
            return [
              x + Math.cos(a) * (1 - p) * S * 0.75,
              y - S * (0.37 + (1 - p) * (0.34 + 0.26 * Math.sin(a))),
            ];
          }
          const u = smooth((s - 2) / 3);
          return [
            x + Math.sin(u * TAU) * S * 0.67,
            y - S * (0.37 + 0.28 * Math.sin(u * TAU * 1.2) - 0.34 * u),
          ];
        };
        const pts = Array.from({ length: 26 }, (_, k) => pathAt(Math.max(0, e - (25 - k) * 0.019)));
        path(pts, '#f2ddaa99', 1.3);
        const pos = pts[25];
        halo(...pos, 19, '#f7d695a8');
        star(...pos, 4);
      }
    }
    particleFir(x, y, S, e, yaw);
    if (e >= 13 && e <= 21.6) {
      for (let j = 0; j < 4; j++) {
        const a = e - 13.3 - j * 1.48;
        if (a <= 0 || a > 2.3) continue;
        for (let k = 0; k < 48; k++) {
          const az = k * 2.399,
            sp = (18 + (k % 13) * 2.3) * (1 - Math.exp(-a * 1.2));
          ctx.globalAlpha = (1 - a / 2.3) * 0.8;
          ctx.fillStyle = j % 2 ? '#c9e2f0' : '#ecd49d';
          ctx.fillRect(
            w * (0.25 + (j % 2) * 0.5) + Math.cos(az) * sp,
            h * (0.24 - 0.03 * j) + Math.sin(az) * sp + a * a * 5,
            1.5,
            1.5,
          );
        }
      }
      ctx.globalAlpha = 1;
    }
    if (e > 9.12 && e < 22 && g < 0.65) {
      const label = 'Merry Christmas',
        f = smooth((e - 9.12) / 3.92);
      ctx.save();
      ctx.font = 'italic ' + Math.min(w * 0.095, h * 0.08) + 'px Georgia,serif';
      const width = ctx.measureText(label).width;
      ctx.beginPath();
      ctx.rect(x - width / 2, y + h * .014, width * f, h * 0.17);
      ctx.clip();
      ctx.shadowColor='#041127';ctx.shadowBlur=6;ctx.lineWidth=1.9;ctx.strokeStyle='#08183794';ctx.strokeText(label,x-width/2,y+h*.103);ctx.fillStyle='#fff2c9';
      ctx.fillText(label, x - width / 2, y + h * .103);
      ctx.restore();
    }
    if (g > 0) {
      if(Math.cos(yaw)>=0)actors(ctx,t,yaw,tilt,cx,cy+.494*R,R)
      snow(burst, true);
      ctx.restore();
      ctx.save();
      ctx.globalAlpha = g;
      const rim = ctx.createRadialGradient(cx, cy, R * 0.77, cx, cy, R);
      rim.addColorStop(0, '#c7e5e800');
      rim.addColorStop(0.92, '#b6d2d91d');
      rim.addColorStop(1, '#e6e4d397');
      ctx.save();ctx.beginPath();ctx.rect(cx-R,cy-R,2*R,1.69*R);ctx.clip();oval(cx, cy, R, R, rim);ctx.restore();
      ctx.lineWidth = R * 0.012;
      ctx.strokeStyle = '#d7e5e685';
      ctx.beginPath();
      ctx.arc(cx, cy, R * 0.982, 3.63, 4.57);
      ctx.stroke();
      ctx.save()
      ctx.translate(cx,cy);ctx.scale(R,R)
      ctx.lineCap='round'
      let reflection=ctx.createLinearGradient(-.9,-.25,-.23,-.94)
      reflection.addColorStop(0,'#b3e3ff00');reflection.addColorStop(.56,'#e3f7ff80');reflection.addColorStop(1,'#d8efff00')
      ctx.strokeStyle=reflection;ctx.lineWidth=.032;ctx.beginPath();ctx.arc(0,0,.897,3.41,4.4);ctx.stroke()
      ctx.lineWidth=.008;ctx.strokeStyle='#e7f8ff8c';ctx.beginPath();ctx.arc(0,0,.936,-.65,-.13);ctx.stroke()
      halo(-.51,-.73,.185,'#def3ff50');halo(.878,.2,.13,'#ccdfff40')
      ctx.restore()
      const baseY = cy + R * 0.69,
        baseW = R * 0.784;
      ctx.fillStyle = gradient(baseY, baseY + R * 0.237, '#953e22', '#271019');
      ctx.fillRect(cx - baseW, baseY, baseW * 2, R * 0.237);
      oval(cx, baseY, baseW, R * 0.055, '#dbba83');
      oval(cx, baseY + R * 0.225, baseW * 1.025, R * 0.064, '#451320');
      ctx.strokeStyle = '#dfb364';
      for (const step of [0.004, 0.033, 0.173, 0.21, 0.225]) {
        ctx.lineWidth = R * (step === 0.21 ? 0.009 : 0.004);
        ctx.beginPath();
        ctx.ellipse(cx, baseY + step * R, baseW * (step > 0.17 ? 1.022 : 0.999), R * 0.053, 0, 0, Math.PI);
        ctx.stroke();
      }
      for (const side of [-1, 1]) {
        for (let j = 0; j < 11; j++) {
          const a = 0.45 + 0.086 * j;
          const x = cx + baseW * side * Math.sin(a),
            y = baseY + R * (0.094 + 0.056 * Math.cos(a));
          for (const k of [-1, 1])
            oval(x, y + k * 0.013 * R, R * 0.021 * Math.cos(a), R * 0.0056, '#ffd89c', k * side * 0.67);
        }
      }
      ctx.fillStyle = gradient(baseY, baseY + R * 0.22, '#b28c52', '#edcf95');
      ctx.fillRect(cx - R * 0.29, baseY + R * 0.058, R * 0.58, R * 0.12);
      ctx.textAlign = 'center';
      ctx.fillStyle = '#4e3c2c';
      ctx.font = 'italic ' + Math.max(9, R * 0.074) + 'px Georgia,serif';
      ctx.fillText(plaqueText, cx, baseY + R * 0.144, R * 0.54);
      ctx.textAlign = 'start';
      ctx.restore();
      targets.push([cx, baseY + R * 0.13, R * 0.3, 'plaque']);
    }
  }
  let quiet=0,plaqueText = 'Merry Christmas';
  function frame(stage, time, elapsed, yaw = 0, dist = 11, globeAmount = 0,pitch=.16) {
    tilt=pitch
    chapter = stage;
    t = time;
    ending = elapsed;
    lastYaw = Number(yaw) || 0;
    distance = Number(dist) || 11;
    targets = [];
    const rect = view.getBoundingClientRect();
    const pixel = Math.min(window.devicePixelRatio || 1, 1.6);
    if (rect.width !== w || rect.height !== h || pixel !== dpr) {
      w = rect.width;
      h = rect.height;
      dpr = pixel;
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
    }
    if (!ctx || !w || !h) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    const delta = Math.min(0.08, Math.max(0, t - previous));
    previous = t;
    quiet=stage==='globe'?quiet+((view.closest('.quiet')?1:0)-quiet)*(1-Math.exp(-delta*7.8)):0
    burst *= Math.exp(-delta * 0.68);
    if (['magic', 'letter', 'reveal', 'globe'].includes(stage)) {
      ceremony(
        stage === 'magic' ? elapsed : 23,
        stage === 'magic' ? elapsed * 0.047 : lastYaw,
        globeAmount,
      );
    }
    if (globeAmount <= 0) snow();
  }
  function down(e) {
    press = { id: e.pointerId, x: e.clientX, y: e.clientY };
  }
  function up(e) {
    if (!press || press.id !== e.pointerId || Math.hypot(e.clientX - press.x, e.clientY - press.y) > 9) {
      press = null;
      return;
    }
    press = null;
    const r = canvas.getBoundingClientRect(),
      x = e.clientX - r.left,
      y = e.clientY - r.top;
    const hit = targets
      .filter(([px, py, rad]) => Math.hypot(px - x, py - y) <= rad)
      .sort((a, b) => Math.hypot(a[0] - x, a[1] - y) - Math.hypot(b[0] - x, b[1] - y))[0];
    if (hit) pick(hit[3]);
    else if (chapter === 'lake' && Math.abs(x - w / 2) < w * 0.3 && y < h * 0.79 && y > h * 0.39)
      pick('tree');
  }
  function cancel() {
    press = null;
  }
  canvas.addEventListener('pointerdown', down);
  canvas.addEventListener('pointerup', up);
  canvas.addEventListener('pointercancel', cancel);
  return {
    frame,
    shake(power = 1) {
      burst = Math.min(5, burst + 2 * power);
    },
    setPlaque(v) {
      plaqueText = String(v || 'Merry Christmas');
    },
    dispose() {
      canvas.removeEventListener('pointerdown', down);
      canvas.removeEventListener('pointerup', up);
      canvas.removeEventListener('pointercancel', cancel);
      canvas.remove();
    },
  };
}

return {makeLite};})();

mods.main=(()=>{"use strict";
const {medal} = mods.parcel;
const {paperTheatre} = mods.theatre;
let theatre, running=false, lastCue=-1;
function watching(value){
 running=value
 if(stage==='gift')starButton.hidden=value
 $('experience').classList.toggle('running',value)
}
function runThrough(){
 if(!running)return
 let e=elapsed
 if(stage==='near'&&e>.75)$('door').click()
 else if(e>({gift:1.55,chase:1.65,catch:1.38,room:2.3,snow:2.45,quest:4.25,lake:1.42})[stage])$('touch').click()
 else if(stage==='letter'){
   let seal=document.querySelector('.wax-seal'),letter=document.querySelector('.letter-scroll')
   if(e>2.1&&seal&&!seal.disabled)seal.click()
   if(e>4&&letter){
    const extra=letter.scrollHeight-letter.clientHeight
    const read=Math.max(8,extra/47)
    letter.scrollTop=extra*clamp((e-5)/read,0,1)
    if(e>read+6.55)document.querySelector('.letter-close')?.click()
   }
 }else if(stage==='globe'&&e>1.25){
   shake(1.9);watching(false)
 }
}
document.addEventListener('pointerdown',e=>{
 if(running&&e.target.closest('.letter-dialog'))watching(false)
})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&running)watching(false)})
const { loadCard, showLetter, getCardId } = mods.card;
const { score } = mods.sound;
const { paintings, makeIllustration } = mods.illustration;
const $ = (id) => document.getElementById(id),
  view = $('view'),
  audio = score();
let card,
  engine,
  art,
  stage = 'invite',
  elapsed = 0,
  last = 0,
  time = 0,
  muted = true,
  acted = false,
  completed = false;
let yaw = 0.075,
  pitch = 0.16,
  dist = 14.7,
  letterUp = false,
  shakeLimit = 0;
const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const transitions = {
  approach: ['near', 1.94],
  enter:['look',2.26],look:['gift',4.6],unwrap:['play',1.12],play:['chase',8.75],
  miss:['catch',4],escape:['room',5.24],inspect:['snow',8.6],portal:['quest',3.52],board:['flight',1.75],flight:['land',20],
  land:['lake',9.35],petals:['magic',2.04],
  magic:['letter',18.8],
  reveal: ['globe', 4.55],
};
const text = {
  near: ['', ''],
  chase:['','什么？星星竟然自己动了！'],
  catch:['','抓住星星'],
  escape:['','轻一点……就差一点点。'],
  room:['',''],inspect:['',''],snow:['','奇怪，怎么会有雪花？'],board:['','「孩子，抓稳了！」'],
  quest: ['', '「你的圣诞星星跑掉了！快，上我的雪橇去追！」'],
  land: ['', '「看，它落到湖心小岛上了！我们也下去吧。」'],
  globe: ['Merry Christmas.', '有些美好的瞬间，值得被永远收藏。'],
};
function button(label, fn) {
  const b = document.createElement('button');
  b.textContent = label;
  b.onclick = () => {
    act();
    fn();
  };
  $('actions').append(b);
  return b;
}
function sound(on) {
  try {
    audio.set(on);
    muted = !on;
  } catch {
    muted = true;
  }
  $('sound').title = muted ? '开启声音' : '关闭声音';
  $('sound').setAttribute('aria-pressed', String(!muted));
}
$('sound').onclick = () => {
  acted = true;
  sound(muted);
};
function act() {
  if (!acted) {
    acted = true;
    if (card.music !== 'silent') sound(true);
  }
}
function prog() {
  return 'winter-v5-' + getCardId();
}
function notice(s) {
  $('story').textContent = s;
}
function setQuiet(hide){
 const btn=$('hideWords')
 btn.setAttribute('aria-pressed',String(hide))
 btn.title=hide?'显示文字':'隐藏文字'
 btn.setAttribute('aria-label',btn.title)
 $('experience').classList.toggle('quiet',hide)
 $('copy').inert=hide
}
$('hideWords').onclick=()=>setQuiet(!$('experience').classList.contains('quiet'))
const starButton=$('name-star'),dialog=$('engrave'),ink=$('engrave-input')
starButton.hidden=true
starButton.disabled=true
$('create').hidden=true
function fitInk(){
 const len=Array.from(ink.value).reduce((v,c)=>v+(/[a-zA-Z0-9]/.test(c)?.59:1),0)
 ink.style.fontSize=Math.min(29,Math.max(10,141/Math.max(1,len)))+'px'
}
starButton.onclick=()=>{
 if(stage!=='gift')return
 watching(false)
 ink.value=card.tag||card.to||''
 const art=$('engrave-art').getContext('2d')
 art.setTransform(1,0,0,1,0,0);art.clearRect(0,0,640,640);art.translate(320,326)
 medal(art,297,'')
 dialog.showModal();fitInk();ink.focus();ink.select()
}
ink.oninput=fitInk
$('unwrite').onclick=()=>dialog.close('cancel')
dialog.querySelector('form').onsubmit=e=>{
 e.preventDefault()
 const name=ink.value.trim()
 card.tag=name
 if(getCardId()==='winter')card.to=name
 dialog.close('save')
}
function go(next) {
  if (pending) return;
  const required = {enter:2,unwrap:3,portal:5,board:8,petals:9,globe:9}[next];
  if (required && (!available(required) || (required===9&&!engineReady))) {
    holdFor(next,required);
    return;
  }
  if(next==='enter'&&!spaceReady){
    theatre=paperTheatre(artwork,card,reduced);
    spaceReady=true;
  }
  starButton.hidden=true

  $('hideWords').hidden=next!=='globe'
  setQuiet(false)
  stage = next;lastCue=-1;
  $('quest-star')?.remove();
  elapsed = 0;
  $('experience').dataset.scene = stage;
  if(next==='inspect'||next==='portal')audio.hinge(false);if(next==='play')audio.rustle();if(next==='board')audio.snowstep(.15);audio.phase(( {enter:'room',inspect:'room',snow:'room',catch:'room',escape:'room',board:'quest',gift:'room',unwrap:'room',play:'room',chase:'room',miss:'flurry',land:'flight',petals:'portal'})[stage]||stage);
  const [title, story] = text[stage] || ['', ''];
  $('title').textContent = title;
  notice(story);
  $('actions').replaceChildren();
  $('skip').hidden = stage==='unwrap'||!transitions[stage];
  $('create').hidden = true;
  if(stage==='invite'){
    watching(false)
    button('▶  连看全程',()=>{watching(true);go('approach')})
  }
  if (stage === 'invite' && completed) {
    button('回到水晶球', () => go('globe'));
    button('重读信件', () => {
      go('globe');
      letter();
    });
  }
  if (stage === 'near') button('推开红门', () => go('enter'));
  const cue={
    gift:['拿起礼物','unwrap',76],chase:['伸手抓星星','miss',88],catch:['双手抓住它','escape',84],
    room:['拉开柜门','inspect',76],snow:['再拉开柜门','portal',86],quest:['坐上雪橇','board',74],lake:['拾起星星','petals',81]
  }[stage];
  theatre.enter(stage, cue, () => {
    if(!cue||stage!==next)return;
    act();audio.note(cue[2],.05,1.2);
    if(stage==='lake'||stage==='quest') [4,7,12].forEach((v,i)=>audio.note(cue[2]+v,.032,1.5,.12*(i+1)));
    go(cue[1]);
  });
  if(cue)button(cue[0],()=>$('touch').click());
  if(stage==='magic') audio.note(81,.08);
  if(stage==='letter')letter();
  if (stage === 'globe') {
    yaw = 0.075;
    pitch = 0.16;
    dist = 14.7;
    completed = true;
    try {
      localStorage.setItem(prog(), '1');
    } catch {}
    button('摇一摇', () => shake(1.52));
    button('读信', letter);
    button('胶片时光', openFilm);
    button('重走冬夜', () => go('invite'));
    if ('DeviceMotionEvent' in window && navigator.maxTouchPoints > 0) button('用手机摇雪', motion);
  }
  if (['approach', 'enter', 'portal', 'quest', 'lake', 'reveal'].includes(stage))
    audio.note(stage === 'portal' ? 86 : 74, 0.065);
  if (!reduced && $('copy').animate)
    $('copy').animate(
      [
        { opacity: 0, translate: '0 12px' },
        { opacity: 1, translate: '0 0' },
      ],
      { duration: 850, easing: 'ease-out' },
    );
  art.enter(stage);
  engine.enter?.(stage);
}
$('door').onclick = () => {
  act();
  if (stage === 'invite') go('approach');
  else if (stage === 'near') go('enter');
};
$('field').addEventListener('click',e=>{if(!e.target.closest('#door') && (stage==='invite'||stage==='near'))$('door').click()});
$('skip').onclick = () => {
  if (transitions[stage]) go(transitions[stage][0]);
};
function letter() {
  if (letterUp) return;
  act();
  letterUp = true;
  audio.phase('letter');
  showLetter(card, () => {
    letterUp = false;
    if (stage === 'letter') go('reveal');
    else audio.phase(stage);
  });
}
function shake(power = 1, dir = 1) {
  if (stage !== 'globe') return;
  engine.shake(power, dir);
  if (time > shakeLimit) {
    audio.note(82, 0.04, 1.1);
    shakeLimit = time + 0.45;
  }
}
let sensor = false;
async function motion() {
  if (sensor) {
    notice('已开启感应，轻轻摇动手机。');
    return;
  }
  try {
    if (
      typeof DeviceMotionEvent.requestPermission === 'function' &&
      (await DeviceMotionEvent.requestPermission()) !== 'granted'
    )
      throw Error();
    let prev;
    window.addEventListener('devicemotion', (e) => {
      const a = e.accelerationIncludingGravity;
      if (!a || a.x === null) return;
      if (prev) {
        const dx = a.x - prev.x,
          dy = a.y - prev.y,
          dz = a.z - prev.z,
          v = Math.hypot(dx, dy, dz);
        if (v > 3) shake(clamp(v / 7, 0.4, 3), Math.sign(dx) || 1);
      }
      prev = { x: a.x, y: a.y, z: a.z };
    });
    sensor = true;
    notice('感应已开启。轻轻摇动手机，让雪再落一次。');
  } catch {
    notice('可以左右拖动水晶球，或点「摇一摇」。');
  }
}
function pick(which) {
  if (letterUp) return;

  if (stage === 'globe' && which === 'plaque') letter();
}
function controls() {
  const contacts = new Map();
  let initial = null,
    moved = false,
    gap = 0;
  const span = () => {
    const a = [...contacts.values()];
    return Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y);
  };
    view.onpointerdown = (e) => {
    if (stage!=='globe') return;
    if (!engine.lite) view.setPointerCapture(e.pointerId);
    contacts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (contacts.size === 1) {
      initial = { x: e.clientX, y: e.clientY };
      moved = false;
    }
    if (contacts.size === 2) {
      gap = span();
      moved = true;
    }
  };
  view.onpointermove = (e) => {
    if (!contacts.has(e.pointerId)) return;
    const p = contacts.get(e.pointerId),
      dx = e.clientX - p.x,
      dy = e.clientY - p.y;
    contacts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (Math.hypot(e.clientX - initial.x, e.clientY - initial.y) > 5) moved = true;
    if (stage !== 'globe') return;
    if (contacts.size === 2) {
      const d = span();
      if (d > 0 && gap > 0) dist = clamp((dist * gap) / d, 12, 24);
      gap = d;
    } else {
      yaw -= dx * 0.006;
      pitch = clamp(pitch + dy * 0.004, 0.065, 0.82);
      if (Math.abs(dx) > 11) shake(clamp(Math.abs(dx) / 27, 0.34, 2), Math.sign(dx));
    }
  };
  view.onpointerup = (e) => {
    if (!contacts.has(e.pointerId)) return;
    contacts.delete(e.pointerId);
    if (!moved && !contacts.size) engine.click?.(e.clientX, e.clientY);
  };
  view.onpointercancel = (e) => contacts.delete(e.pointerId);
  view.addEventListener(
    'wheel',
    (e) => {
      if (stage !== 'globe') return;
      e.preventDefault();
      dist = clamp(dist * Math.exp(e.deltaY * 0.001), 12, 24);
    },
    { passive: false },
  );
}
const cfg=window.__leoConfig, embedded=!!window.__bells, artwork={}, jobs=[], ready=[], progress=[];
const gate=$('gate'), retryPack=$('retry-pack'), rescue=$('rescue');
const pathBase=location.pathname.endsWith('/leo/')||location.pathname.endsWith('/leo/index.html')?'./':'./leo/';
let pending=false, engineReady=false, spaceReady=false, sceneJob, engineJob, limit=0;
const available=n=>cfg.names.slice(0,n).every((f,i)=>ready[i]);
function report(){
 if(!pending||!limit)return;
 const n=cfg.names.slice(0,limit).reduce((s,k,i)=>s+(ready[i]?1:progress[i]||0),0);
 gate.querySelector('progress').value=Math.min(99,Math.round(100*n/limit));
}
function imageFrom(data){
 return new Promise((resolve,reject)=>{
   const img=new Image();
   img.onload=()=>{img.onload=img.onerror=null;resolve(img)};
   img.onerror=()=>reject(Error('image'));
   img.src=data;
 });
}
function fetchPack(i,pass){
 if(embedded)return Promise.resolve(window.__winterArt);
 return new Promise((resolve,reject)=>{
  const x=new XMLHttpRequest();
  x.open('GET',pathBase+cfg.names[i]+(pass?'?again='+Date.now():''));
  x.timeout=42000;
  x.onprogress=ev=>{if(ev.lengthComputable)progress[i]=Math.min(.96,ev.loaded/ev.total);report()};
  x.onload=()=>{try{
   if(x.status!==200)throw Error('request '+x.status);
   resolve(JSON.parse(x.responseText));
  }catch(e){reject(e)}};
  x.onerror=x.onabort=x.ontimeout=()=>reject(Error('connection'));
  x.send();
 });
}
function packageAt(i){
 if(ready[i])return Promise.resolve(true);
 if(jobs[i])return jobs[i];
 jobs[i]=(async()=>{
   for(let pass=0;pass<2;pass++){
    try{
      const pack=await fetchPack(i,pass);
      await Promise.all(cfg.groups[i].map(async k=>{
       if(!pack[k])throw Error('incomplete');
       artwork[k]=await imageFrom(pack[k]);
       if(k==='lake')window.__winterArt.lake=pack[k];
      }));
      if(pack.bells&&window.setSleigh)window.setSleigh(pack.bells);
      ready[i]=true;report();return true;
    }catch(err){if(pass===0)await new Promise(r=>setTimeout(r,600))}
   }
   jobs[i]=null;return false;
 })();
 return jobs[i];
}
function sceneLibrary(){
 if(mods.scene)return Promise.resolve(mods.scene);
 if(!sceneJob)sceneJob=new Promise(resolve=>{
   const script=document.createElement('script');
   script.src=pathBase+cfg.vendor;
   script.onload=()=>resolve(mods.scene||null);
   script.onerror=()=>resolve(null);
   document.head.appendChild(script);
   setTimeout(()=>resolve(null),16000);
 });
 return sceneJob;
}
function buildEngine(){
 if(engineJob)return engineJob;
 engineJob=(async()=>{
  const images=artwork;
    try {
    const { makeScene } = await sceneLibrary();
    engine = makeScene(view, card, pick, () => ({ yaw, pitch, dist }), images);
  } catch (error) {
    console.warn('采用轻量绘制', error);
    view.replaceChildren();
    const { makeLite } = mods.lite;
    const lite = makeLite(view, pick,images,card);
    lite.setPlaque(card.plaque);
    engine = {
      lite: true,
      enter: (s) => {
        view.style.background = ['lake', 'magic', 'letter', 'reveal'].includes(s)
          ? 'url('+window.__winterArt.lake+') center / cover'
          : '#050911';
      },
      frame: (s, t, dt, e, a) => {
        if (['lake', 'magic', 'letter', 'reveal', 'globe'].includes(s)) lite.frame(s, t, e, yaw, dist, a, pitch);
      },
      shake: lite.shake,
    };
  }

  engineReady=true;
 })();
 return engineJob;
}
async function background(){
 for(let at=0;at<cfg.names.length;at+=2){
   if(at===6)sceneLibrary();
   await Promise.all(cfg.names.slice(at,at+2).map((name,k)=>packageAt(at+k)));
 }
 if(available(9))buildEngine().catch(()=>{engineJob=null});
}
async function holdFor(next,n){
 pending=true;limit=n;
 gate.hidden=true;retryPack.hidden=true;rescue.hidden=true;
 $('gate-copy').textContent=n===2?'正在点亮屋里的灯…':n<=5?'正在准备下一幕…':'正在点亮星空…';
 report();
 const show=setTimeout(()=>gate.hidden=false,330);
 const slow=setTimeout(()=>rescue.hidden=false,4100);
 try{
  const ok=await Promise.all(cfg.names.slice(0,n).map((f,i)=>packageAt(i)));
  if(ok.includes(false))throw Error('retry');
  if(n===9)await buildEngine();
  clearTimeout(show);clearTimeout(slow);
  gate.hidden=true;pending=false;
  if(n===9&&$('static-letter').open)watching(false);
  go(next);
 }catch(e){
  clearTimeout(show);clearTimeout(slow);
  if(!engineReady)engineJob=null;
  gate.hidden=false;
  $('gate-copy').textContent='这一幕还没加载好';
  retryPack.hidden=rescue.hidden=false;
  retryPack.onclick=()=>{pending=false;go(next)};
 }
}

async function boot() {
  card = await loadCard();
  const images=artwork;
  audio.configure(card);
  if(card.music!=='silent'){
    sound(true)
    const unlock=()=>{
      if(!muted)audio.wake()
      $('sound').classList.remove('wakeup')
      acted=true
    }
    setTimeout(()=>{if(audio.blocked()&&!acted)$('sound').classList.add('wakeup')},350)
    for(const evt of ['pointerdown','touchend','keydown','click'])document.addEventListener(evt,unlock,{capture:true,once:true})
  }
  try {
    completed = localStorage.getItem(prog()) === '1';
  } catch {}
  art = makeIllustration(images);
  theatre={enter(){},frame(){}};
  engine={};
  background();
  controls();
  $('loading').hidden = true;
  go('invite');
  window.letterReady();
  requestAnimationFrame(draw);
}
function draw(stamp) {
  const dt = (pending||document.hidden) ? 0 : Math.min(0.12, (stamp - (last || stamp)) / 1000);
  last = stamp;
  time += dt;
  elapsed += dt;
  if(pending){requestAnimationFrame(draw);return}
  runThrough()
  if(stage==='play'&&elapsed>1.72&&lastCue<0){audio.snowstep(.08);lastCue=0}
  if(stage==='play'&&elapsed>=4.01&&lastCue===.5){lastCue=.75;notice('快接住它。')}
  if(stage==='play'&&elapsed>=5.62&&lastCue===1){lastCue=2;notice('')}
  if(stage==='play'&&elapsed>5.37&&lastCue<1){lastCue=1;audio.note(86,.06,.7);audio.note(93,.042,.7,.13)}
  if(stage==='inspect'&&elapsed>1.12&&lastCue<0){lastCue=0;notice('奇怪，去哪里了？')}
  if(stage==='inspect'&&elapsed>3.25&&lastCue===0){lastCue=1;audio.hinge(true);notice('')}
  if(stage==='inspect'&&elapsed>5.89&&lastCue===1){lastCue=2;notice('房间怎么一下变冷了。');audio.note(93,.043,2)}
  if(stage==='inspect'&&elapsed>7.6&&lastCue===2){lastCue=3;notice('奇怪，怎么会有雪花？')}
  if(stage==='play'&&elapsed>2.19&&lastCue===0){lastCue=.5;audio.rustle();audio.note(88,.04,.76);audio.note(86,.038,.92,.21)}
  if(stage==='quest'&&elapsed>.12&&lastCue<0){audio.snowstep(.085);lastCue=0}
  if(stage==='quest'&&elapsed>.58&&lastCue===0){audio.snowstep(.055);lastCue=1}
  if(stage==='board'&&elapsed>.49&&lastCue<0){audio.snowstep(.165);audio.note(93,.034,.62);lastCue=1}
  if(stage==='miss'&&elapsed>.51&&lastCue<0){lastCue=0;audio.note(86,.047,1);audio.note(93,.052,1,.15)}
  if(stage==='escape'&&elapsed>3.52&&lastCue<0){notice('');lastCue=0;[86,90,93,98].forEach((n,k)=>audio.note(n,.038,.89,k*.093))}
  if(stage==='flight'&&elapsed>1.6&&lastCue<0){notice('');lastCue=0}
  if(stage==='land'){
   const cues=[2.83,4.01,4.95,5.09,5.8,6.37,6.94,7.51,8.08]
   while(lastCue+1<cues.length&&elapsed>=cues[lastCue+1]){
     ++lastCue
     if(lastCue===0)notice('')
     else audio.snowstep([0,.15,.33,.22,.15,.168,.158,.156,.121][lastCue])
   }
  }
  if(stage==='magic'&&elapsed>15.8&&lastCue<0){lastCue=1;notice('「这里有一封给你的信。」')}
  if(stage==='flight')audio.flying(elapsed);if(stage==='chase'&&lastCue<0){audio.bark();lastCue=1}
  const u = clamp((elapsed - 0.3) / 3.9, 0, 1),
    amount = stage === 'globe' ? 1 : stage === 'reveal' ? u * u * (3 - 2 * u) : 0;
  if(stage==='letter' && letterUp && elapsed>.16) {
    requestAnimationFrame(draw);return;
  }
  if(['magic','letter','reveal','globe'].includes(stage))engine.frame(stage,time,dt,elapsed,amount);
  theatre.frame(stage,time,elapsed);
  art.frame(stage,time,elapsed,amount);
  const next = transitions[stage];
  if (next && elapsed >= (reduced && ['approach','enter','reveal'].includes(stage) ? .4 : next[1])) go(next[0]);
  requestAnimationFrame(draw);
}
boot().catch((err) => {
  console.warn(err);window.showBackup();
});
function openFilm() {
  const previous = document.activeElement;
  const overlay = document.createElement('section');
  overlay.className = 'reel-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-labelledby', 'reel-title');
  overlay.innerHTML = `<div class="reel-panel"><button class="reel-close" type="button" aria-label="关闭胶片">×</button><p class="reel-kicker">A WINTER MEMORY</p><h2 id="reel-title">胶片时光</h2><p class="reel-note">这一路的微光，留在这里。</p><div class="reel-strip" tabindex="0" aria-label="左右滑动浏览旅途画面"><figure><img alt="小狗和礼物"><figcaption>01 · 初遇</figcaption></figure><figure><img alt="月下的雪橇"><figcaption>02 · 灯火</figcaption></figure><figure><img alt="冬夜的湖"><figcaption>03 · 湖心</figcaption></figure></div><div class="reel-nav"><button type="button" data-step="-1" aria-label="上一张">←</button><span>滑动重温记忆</span><button type="button" data-step="1" aria-label="下一张">→</button></div></div>`;
  const memories = overlay.querySelectorAll('figure img');
  [0,11,12].forEach((n,i)=>memories[i].src=theatre.still(n));
  overlay.querySelectorAll('figcaption')[1].textContent='02 · 飞越';
  if(card.frames?.length>=3){
    const strip=overlay.querySelector('.reel-strip')
    strip.replaceChildren(...card.frames.map((item,i)=>{
      let f=document.createElement('figure'),im=document.createElement('img'),cap=document.createElement('figcaption')
      im.src=item.src;im.alt=item.caption||'照片 '+(i+1);cap.textContent=String(i+1).padStart(2,'0')+' · '+item.caption
      f.append(im,cap);return f
    }))
  }
  document.body.append(overlay);
  const strip = overlay.querySelector('.reel-strip');
  const close = () => { document.removeEventListener('keydown', onKey); overlay.remove(); previous?.focus(); };
  const onKey = (event) => { if (event.key === 'Escape') close(); };
  overlay.querySelector('.reel-close').addEventListener('click', close);
  overlay.querySelectorAll('[data-step]').forEach((button) => button.addEventListener('click', () => strip.scrollBy({ left: Number(button.dataset.step) * strip.clientWidth * 0.8, behavior: reduced ? 'auto' : 'smooth' })));
  document.addEventListener('keydown', onKey);
  overlay.querySelector('.reel-close').focus();
}

return {};})();
})(window.__leoModules);
})();