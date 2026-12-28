/* "The flow" on every case page: a flowchart, two low-fidelity wireframes and post-its, all drawn in pencil. case.js asks for html(slug).
   flow   one line per box: id kind column row words (| breaks the line, @A or @B is the wireframe of that step). Kinds: s start, e end, p step, q question, n post-it
   links  from>to, then the word on the line
   A, B   [name, drawing]. A is a wide screen (480 × 300), B a phone (200 × 400). One mark per line:
          b box, f grey box, p picture, k main button, c small button (x y w h words) · t h H text in three sizes (x y words) · l lines of text (x y w how many) · o circle (x y r) · u ticked box (x y) · v line (x y x y) · z path
   notes  three post-its between A and B: the first two about A, the last about B */
window.CaseFlow = (() => {
  const DATA = {
    "great-eastern-claims": {
      say: "The AI looks first, but a claim only closes when an adjuster signs it off.",
      flow: `a s 0 0 Claim comes in,|with a photo
b p 1 0 Open it from|the list @B
c p 2 0 AI checks|the photo
d p 3 0 Outlines, cost,|how sure it is @A
e q 4 0 Adjuster|agrees?
f e 5 0 Report signed,|claim paid
g p 4 1 Change the cost|or reject it
n n 1 1 AI points.|People decide.`,
      links: "a>b, b>c, c>d, d>e, e>f Yes, e>g No, g>f",
      A: ["What the AI found", `f 0 0 480 34\nt 16 23 Claims\nv 110 34 110 300\nl 16 62 72 4\nh 126 64 What the AI found\np 126 80 166 140\nz M160 120L240 110L262 160L190 176Z\nz M150 190L220 186L236 206L166 210Z\nb 306 80 160 78\nt 316 100 Light, S$280\nt 316 118 94% sure\nk 316 126 64 24 Accept\nc 386 126 64 24 Reject\nb 306 168 160 78\nt 316 188 Bumper, S$120\nt 316 206 91% sure\nk 316 214 64 24 Accept\nc 386 214 64 24 Reject\nh 126 278 S$400\nk 336 258 130 32 Create the report`],
      B: ["The list", `t 14 30 Vehicle claims\nc 14 44 52 26 All\nc 72 44 72 26 Pending\nb 14 84 172 84\np 24 94 46 46\nt 80 110 Toyota Hybrid\nt 80 132 Pending\nb 14 180 172 84\np 24 190 46 46\nt 80 206 Honda Civic\nt 80 228 Resolved\nb 14 276 172 84\np 24 286 46 46\nl 80 300 80 3`],
      notes: ["If the AI isn’t sure, it says so", "Cost sits beside the damage, not on another page", "Same list for all four claim types"]
    },
    "oracle-ai-email": {
      say: "One path from a plain sentence to a sent email, with a person checking before anything goes out.",
      flow: `a s 0 0 An email|is needed
b p 1 0 Write|a brief
c p 1 1 Start from|a template
d p 2 0 AI writes the|first draft @A
e q 3 0 Happy|with it?
f p 3 1 Edit by hand, or|tap to refine @B
g p 4 0 Pick people|and a time
h e 5 0 Sent. Watch|the results
n n 5 1 The AI drafts.|People have|the last word.`,
      links: "a>b, a>c, b>d, c>d, d>e, e>g Yes, e>f No, f>g, g>h",
      A: ["The live editor", `t 16 25 Back to Home\nk 384 8 80 28 Schedule\nv 0 44 480 44\nc 16 56 88 26 Structure\nk 110 56 84 26 Preview\nb 16 92 270 208\np 26 102 250 92\nh 28 222 We did it together\nl 28 240 230 4\nb 302 92 162 88\nt 314 114 Details\nl 314 130 130 3\nb 302 192 162 90\nt 314 214 Send to\nc 314 226 66 24 Clients\nc 386 226 68 24 Sales`],
      B: ["Ask it to change", `p 14 20 172 90\nh 14 142 We did it\nl 14 160 166 6\nk 14 248 112 30 Read more\nv 0 294 200 294\nt 14 316 Ask AI to change it\nb 14 326 172 28\nc 14 362 80 26 Formal\nc 100 362 80 26 Shorter`],
      notes: ["Preview is the real email, not a mock", "Rules first: which modules and tones the AI may use", "One tap beats writing another prompt"]
    },
    "oracle-customer-moments": {
      say: "Two steps between a moment worth marking and a card in someone’s inbox.",
      flow: `a s 0 0 A moment|worth marking
b p 1 0 Pick a card|or a video
c p 2 0 Add a name|and a note @A
d q 3 0 Stuck for|words?
e p 3 1 Rewrite|with AI
f p 4 0 Preview|and send
g e 5 0 See who|opened it @B
n n 1 1 A small gesture|needs a|fast tool`,
      links: "a>b, b>c, c>d, d>e Yes, d>f No, e>f, f>g",
      A: ["Making it personal", `v 96 0 96 300\nl 14 30 60 6\nh 114 34 Deal Sealed\nk 316 14 88 26 1 Personal\nc 410 14 58 26 2 Send\nb 114 56 180 230\np 124 66 160 140\no 204 136 16\nt 126 232 It’s official, Priya!\nl 126 248 140 2\nb 308 56 160 230\nt 320 80 Name\nb 320 88 136 26\nt 320 138 Message\nb 320 146 136 62\nl 330 164 110 3\nk 320 240 136 32 Next: preview`],
      B: ["The results", `t 14 30 Moments\nk 14 42 112 28 New moment\nb 14 84 172 72\nt 26 106 Cards sent\nh 26 136 5,800\nb 14 166 172 72\nt 26 188 Opened\nh 26 218 5,162\nb 14 248 172 72\nt 26 270 Open rate\nh 26 300 89%\nb 14 330 172 70`],
      notes: ["The card changes while you type", "Only two steps. A third would lose people", "Every card reports back"]
    },
    "changi-oracle-cloud": {
      say: "It starts with a question about cost, and loops until the client trusts the number.",
      flow: `a s 0 0 “What would|it cost us?”
b p 1 0 Set compute,|storage, network @A
c p 2 0 Price on|four clouds
d p 3 0 Savings over|five years
e q 4 0 Does it|add up?
f e 5 0 Apply it to|Mission Control @B
g p 4 1 Change|one input
n n 0 1 One cost model|behind|every page`,
      links: "a>b, b>c, c>d, d>e, e>f Yes, e>g No, g>b",
      A: ["Configure the stack", `t 16 24 Changi + Oracle\nv 0 38 480 38\nh 16 70 Configure the stack\nb 16 84 270 64\nt 28 106 Compute\nb 28 114 74 24\nb 110 114 74 24\nb 192 114 74 24\nb 16 158 270 64\nt 28 180 Storage\nb 28 188 74 24\nb 110 188 74 24\nb 192 188 74 24\nb 16 232 270 68\nt 28 254 Network\nb 302 84 162 206\nt 314 108 Per month\nH 314 144 $7,035\nf 314 158 138 10\nl 314 188 136 4\nk 314 250 138 30 Apply`],
      B: ["Mission Control", `h 14 34 Mission|Control\nt 14 88 Spend this month\nh 14 118 $4,403\nf 14 130 172 8\nk 14 130 95 8\nv 14 154 172 154\nt 14 176 Saved\nh 14 206 $8,347\nv 14 224 172 224\nt 14 246 Passengers\nz M14 318C40 266 64 326 92 290S146 272 186 306\nv 0 344 200 344\nk 18 354 24 14\nb 53 354 20 14\nb 90 354 20 14\nb 127 354 20 14\nb 164 354 20 14`],
      notes: ["Let them change the inputs in the meeting", "The total never leaves the screen", "Spend follows the passengers"]
    },
    "tata-motors-ai": {
      say: "An engineer asks in plain words and ends with a model they can check and deploy.",
      flow: `a s 0 0 A question from|an engineer
b p 1 0 Ask in plain|language @A
c p 2 0 Answer, with|its sources
d p 3 0 Open the|model’s page @B
e q 4 0 Right for|the job?
f e 5 0 Add to a project|and deploy
g p 4 1 Compare|another
n n 0 1 People know|what they need,|not where it is`,
      links: "a>b, b>c, c>d, d>e, e>f Yes, e>g No, g>c",
      A: ["Search and synthesis", `f 0 0 36 300\no 18 24 7\no 18 60 5\no 18 90 5\no 18 120 5\nh 56 34 Which battery models are ready?\nb 56 48 408 34\nt 70 70 Ask again\nk 392 53 66 24 Search\nc 56 92 50 24 All\nc 112 92 92 24 Production\nc 210 92 74 24 Staging\nb 56 128 408 84\nt 70 148 AI answer\nl 70 160 370 1\nb 70 176 186 26\nt 80 194 1  Battery health\nb 266 176 186 26\nt 276 194 2  Battery cost\nf 56 224 62 62\nt 130 240 Battery health\nl 130 254 210 2\nk 372 240 82 28 Deploy`],
      B: ["One model’s page", `t 14 30 Battery health\nf 14 42 40 4\nf 58 42 40 4\nf 102 42 40 4\nf 146 42 40 4\nb 14 58 172 162\nt 26 80 AI summary\nl 26 98 146 6\no 34 196 8\no 58 196 8\no 82 196 8\nt 14 246 Used with\nb 14 256 172 36\nt 26 279 1  Brake wear\nb 14 300 172 36\nt 26 323 2  Charging\nb 14 344 172 36\nt 26 367 3  Battery cost`],
      notes: ["Every answer links to the real models behind it", "See how close each model is to production", "Numbered sources, so anyone can check"]
    },
    "mufg-asia-pacific": {
      say: "Dense banking content, sorted by what a company came for.",
      flow: `a s 0 0 A company|needs a bank
b p 1 0 What’s New @B
c q 2 0 Here for|what?
d p 3 0 Our Services:|open one @A
e p 3 1 Sustainability:|three pillars
f p 4 0 Find the office|in your city
g e 5 0 Five questions,|then send
n n 0 1 Five clear|places to go,|not fifty links`,
      links: "a>b, b>c, c>d Loans, c>e Impact, d>f, e>f, f>g",
      A: ["Our Services", `t 16 25 MUFG\nl 150 20 40 1\nl 206 20 40 1\nl 262 20 40 1\nk 390 9 74 26 Contact\nv 0 44 480 44\nh 16 80 Four services\nl 16 94 190 2\nv 16 122 220 122\nt 16 143 Lending\nl 16 156 180 2\nv 16 182 220 182\nt 16 204 Cash\nt 206 204 +\nv 16 217 220 217\nt 16 239 Trade\nt 206 239 +\nv 16 252 220 252\nt 16 274 Collateral\nt 206 274 +\np 244 64 220 220`],
      B: ["What’s New", `t 14 30 MUFG\nl 162 20 24 2\nv 0 44 200 44\nh 14 82 Asia’s|sustainability|journey\nl 14 150 160 2\nk 14 178 130 28 Our services\nc 14 214 130 28 Our story\nz M0 330C50 280 90 340 200 262\nz M0 340C50 292 90 350 200 276\nz M0 350C50 304 90 360 200 290\nv 14 368 186 368\nl 14 380 150 1`],
      notes: ["One service open at a time, with a photo of the work", "Red means MUFG, or the next step", "The promise opens the site"]
    },
    "grab-employee-portal": {
      say: "One front door in the morning, then the shortest way to the right thing.",
      flow: `a s 0 0 Start of the|working day
b p 1 0 Home: to-dos|and news
c q 2 0 Need|a thing?
d p 3 0 Search, or tap|a filter @A
e p 4 0 One result: a tool,|person or guide @B
f e 5 0 Open it and|get to work
g p 2 1 Read the|newsroom
n n 0 1 Open with|what they need|today`,
      links: "a>b, b>c, c>d Yes, d>e, e>f, c>g No, g>f",
      A: ["Tools", `t 16 25 Grab\nl 90 20 40 1\nl 146 20 40 1\nl 202 20 40 1\no 452 20 10\nv 0 40 480 40\nH 16 80 Tools\nb 16 94 230 30\nt 30 115 Payslips, tickets…\nk 16 134 44 26 All\nc 66 134 78 26 My Team\nc 150 134 84 26 Learning\nc 240 134 58 26 Help\nv 16 176 464 176\nt 16 200 My Grab\nl 16 214 90 2\no 160 196 9\nt 178 200 Personal\nl 178 212 110 1\no 326 196 9\nt 344 200 Connect\nl 344 212 100 1\no 160 242 9\nt 178 246 Journeys\nl 178 258 110 1\no 326 242 9\nt 344 246 Time off\nl 344 258 100 1`],
      B: ["My Team", `t 14 30 My Team\nb 14 44 172 30\nt 26 64 Name or role\nk 14 84 40 26 All\nc 60 84 62 26 Design\nc 128 84 58 26 Ops\np 14 122 22 22\nt 44 132 Sarah\nl 44 142 80 1\nt 14 166 Profile →\np 14 176 172 110\nk 14 262 74 24 09:41\np 14 298 22 22\nt 44 308 Marcus\nl 44 318 70 1\np 14 332 22 22\nt 44 342 Aisha\nl 44 352 84 1\np 14 366 22 22\nt 44 376 James\nl 44 386 64 1`],
      notes: ["Group by task, not by department", "Every item gets the same shape", "Same search and filters on every page"]
    },
    "sulyap": {
      say: "Many outlets go in, one short brief comes out, and an editor stands in between.",
      flow: `a s 0 0 Outlets|publish
b p 1 0 Gathered|and grouped
c p 2 0 AI drafts|one brief
d q 3 0 Editor|approves?
e p 4 0 Its section:|weather, sport @B
f p 5 0 The story,|told once @A
g p 3 1 Sent back|to fix
h e 5 1 Read on at|the source
n n 0 1 Publishers|still deserve|the click`,
      links: "a>b, b>c, c>d, d>e Yes, d>g No, g>c, e>f, f>h",
      A: ["One story", `f 0 0 480 26\nt 14 18 Right now:  quake · peso · trains\nt 14 50 SULYAP\nl 120 45 40 1\nl 176 45 40 1\nl 232 45 40 1\nb 372 34 94 24\nv 0 66 480 66\nt 90 92 Weather\nH 90 126 Storm gains strength\nl 90 144 270 2\nt 90 192 Written from 7 outlets\nc 90 204 64 26 Save\nc 160 204 64 26 Share\nc 230 204 132 26 Report an error\np 90 242 290 58`],
      B: ["Weather", `t 14 28 SULYAP\nv 0 42 200 42\nb 14 56 172 270\nt 26 80 Weather\nh 26 106 Tracking|the storm\nv 26 140 174 140\nt 26 162 85 km/h\nt 104 162 West\nv 26 176 174 176\nt 26 200 Catanduanes\nk 150 184 24 24 2\nt 26 234 Albay\nc 150 218 24 24 1\nt 26 268 Sorsogon\nc 150 252 24 24 1\nk 26 286 148 30 Storm tracker\nv 0 360 200 360\no 30 380 7\no 76 380 7\no 124 380 7\no 170 380 7`],
      notes: ["Say who reported it, right under the headline", "One event, one story. No repeats", "Signals first, story second"]
    },
    "courtly": {
      say: "The shortest path from “I want to play” to a game with enough players, whoever you start with.",
      flow: `a s 0 0 I want to|play tonight
b q 1 0 Got a|group?
c p 2 0 Find a court,|pick a time @A
d p 3 0 Invite friends,|split the cost @B
e p 4 0 Short of players?|Open the game
f e 5 0 Game on
g p 2 1 Join a game that|needs players
n n 0 1 They don’t want|a court. They|want a game`,
      links: "a>b, b>c Yes, c>d, d>e, e>f, b>g No, g>f",
      A: ["The court", `t 14 28 COURTLY\nl 168 23 38 1\nl 224 23 38 1\nl 280 23 38 1\no 458 23 8\nv 0 44 480 44\np 14 58 296 82\nh 14 166 Downtown Sports Center\nt 14 187 4.8 stars · 1.2 km · $25 / hour\nt 14 222 Thursday evening\nc 14 234 68 30 6 PM\nk 90 234 68 30 7 PM\nc 166 234 68 30 8 PM\nc 242 234 68 30 9 PM\nb 326 58 140 232\nt 338 82 Your booking\no 348 102 7\nv 355 102 384 102\no 391 102 7\nv 398 102 427 102\no 434 102 7\nt 338 138 Thursday\nt 338 160 7 to 8 PM\nv 338 176 454 176\nl 338 194 104 3\nt 338 236 $22.75\nk 338 246 116 32 Continue`],
      B: ["Checkout", `t 14 30 Check and pay\nb 14 44 172 54\nt 26 68 Downtown, Court C\nt 26 88 Thu, 7 to 8 PM\nt 14 126 Who’s playing\no 28 150 12\no 62 150 12\no 96 150 12\no 130 150 12\nb 14 176 172 40\nt 26 200 Split the cost\nk 152 187 22 18\nb 14 226 172 40\nt 26 250 Find players\nc 152 237 22 18\nb 14 276 172 40\nt 26 300 Card ending 4242\nt 14 338 Total $22.75\nk 14 350 172 36 Pay $22.75`],
      notes: ["The full price is in view from the first tap", "Friends are faces, so inviting takes one tap", "Three steps, and you always know which one"]
    },
    "steady": {
      say: "Open it, read one sentence, and close it again. Everything else is optional.",
      flow: `a s 0 0 “How am I|doing today?”
b p 1 0 Today: one|plain sentence @A
c q 2 0 Want to|know more?
d p 3 0 Open sleep,|food or rhythm @B
e p 4 0 One small|suggestion
f e 5 0 Get on with|your day
g p 2 1 Put the|phone down
n n 0 1 Hydration log?|Cut. It never|earned its place`,
      links: "a>b, b>c, c>d Yes, d>e, e>f, c>g No, g>f",
      A: ["Today", `f 0 0 480 128\nb 36 10 408 28\nt 50 29 Steady\nk 190 13 58 22 Today\nl 262 23 34 1\nl 310 23 34 1\nH 36 84 Time for a proper meal.\nt 36 108 About 760 kcal left\no 410 84 11\nz M366 116C376 74 446 70 464 116\nb 36 142 408 158\nh 52 172 Your day|is steady\nh 52 236 8,240\nt 52 258 steps\nz M236 164L290 200 272 262 206 266 184 204Z\nz M236 190L264 208 254 244 220 246 210 210Z\no 382 214 34\no 382 214 22\no 382 214 10`],
      B: ["Sleep", `t 14 30 Sleep\nb 14 44 82 90\nt 24 68 Last night\nh 24 98 7h 32\nb 104 44 82 90\nt 114 68 Average\nh 114 98 7h 24\nb 14 144 82 90\nt 24 168 Deep\nh 24 198 1h 28\nb 104 144 82 90\nt 114 168 Streak\nh 114 198 12\nb 14 246 172 104\nt 26 268 The night\nz M26 330V290H48V320H66V286H92V326H112V300H140V322H174V288\nv 0 364 200 364\no 40 382 6\no 100 382 6\no 160 382 6`],
      notes: ["A sentence first, numbers after", "The sky brings the colour, the app stays grey", "Short sentences, no warnings"]
    },
    "on-engineers": {
      say: "A facility owner arrives with a doubt. The evidence does the convincing.",
      flow: `a s 0 0 A facility owner|has a doubt
b p 1 0 See inside,|before it fails
c q 2 0 Sure|yet?
d p 2 1 Browse the|field cases @B
e p 3 1 One case: before|and after @A
f p 4 1 Check the paper|behind it
g e 5 0 Talk to an|engineer
n n 0 1 Show the|evidence. Skip|the sales talk`,
      links: "a>b, b>c, c>g Yes, c>d No, d>e, e>f, f>g",
      A: ["One case, before and after", `t 16 25 ON Engineers\nl 170 20 40 1\nl 226 20 40 1\nc 402 8 62 26 Contact\nv 0 42 480 42\nh 16 74 Cable termination, 22 kV\nb 16 88 216 124\nz M26 150C50 110 70 180 96 150S140 176 160 134 200 180 222 146\nz M26 176C60 150 90 200 120 176S180 196 222 172\nt 16 234 Before: abnormal\nb 248 88 216 124\nz M258 182Q360 176 454 182\nz M258 188Q360 184 454 188\nt 248 234 After: quiet\nv 16 252 464 252\nl 16 270 420 2`],
      B: ["Field cases", `t 14 30 Field cases\nk 14 44 40 26 All\nc 60 44 62 26 Cables\nc 128 44 58 26 Gear\nb 14 84 172 168\np 24 94 152 84\nc 92 100 78 24 Critical\nt 26 202 Cable lug, 22 kV\nl 26 218 140 2\nb 14 264 172 136\np 24 274 152 84\nc 78 280 92 24 Preventive\nl 26 376 140 2`],
      notes: ["Same scale on both charts, or it proves nothing", "Found, fixed, measured again. Always in that order", "Tag how serious it was"]
    },
    "oracle-autonomous-db": {
      say: "One claim at a time. People move on when they are ready, not when the page scrolls.",
      flow: `a s 0 0 What is|self-driving?
b p 1 0 One scene,|one claim @A
c q 2 0 Want the|detail?
d p 3 0 Explore the|database @B
e e 4 0 Talk to|an expert
f p 2 1 Swipe to the|next scene
n n 4 1 One shape and|one colour|per scene`,
      links: "a>b, b>c, c>d Yes, d>e, c>f No, f>b",
      A: ["One scene", `t 16 25 Autonomous Database\nk 370 8 94 26 Talk to us\nc 286 8 76 26 Explore\no 18 160 11\no 462 160 11\nH 44 136 Self-patching\nl 44 156 170 4\nc 44 76 134 24 Cyber protection\nz M340 78L292 214M340 78L388 214M308 168H372\no 340 78 8\no 292 214 8\no 388 214 8\no 340 150 14\nk 70 262 76 26 Patching\nc 152 262 70 26 Vigilant\nc 228 262 62 26 Errors\nc 296 262 76 26 Learning\nc 378 262 54 26 Video`],
      B: ["Explore Database", `b 10 34 180 356\no 170 54 9\nh 28 92 Engineered|for autonomy\nl 28 136 144 4\nb 22 200 156 84\no 40 220 9\nt 58 225 Heals itself\nl 34 246 128 3\nb 22 294 156 84\no 40 314 9\nt 58 319 No downtime\nl 34 340 128 3`],
      notes: ["Tabs, arrows or swipe: all go to the same place", "Show patching happen. Don’t describe it", "The long read is here, only if you ask"]
    },
    "greed": {
      say: "Six stops, and at each one you do something to the car.",
      flow: `a s 0 0 Doors open
b p 1 0 Turn the|car yourself
c q 2 0 Got a|question?
d p 3 0 Light it, open it,|repaint it @A
e p 4 0 Book a private|viewing @B
f e 5 0 Viewing pass in|your calendar
g p 2 1 Ask Greed,|by voice or text
n n 0 1 Hand them|the car first`,
      links: "a>b, b>c, c>d No, c>g Yes, g>d, d>e, e>f",
      A: ["Two finishes, one drag", `t 16 25 GREED\nl 150 20 34 1\nl 198 20 34 1\nl 246 20 34 1\nb 336 8 128 26\nt 348 26 Ask Greed\nh 16 72 Two finishes.|Choose your vice.\nz M64 214C70 190 100 184 140 180 176 150 210 138 256 138 306 138 334 158 362 176 396 180 416 190 418 214Z\no 128 214 25\no 128 214 12\no 356 214 25\no 356 214 12\nv 240 104 240 262\nk 226 176 28 28 ‹ ›\nt 16 284 Metallic black\nt 392 284 Gloss white`],
      B: ["Private viewing", `t 14 30 GREED\nh 14 72 Twelve built.|See one first.\np 14 108 172 96\nb 14 218 172 112\nt 26 240 Next viewing\nH 26 274 14 days\nk 26 290 44 26 SGP\nc 76 290 44 26 MNL\nc 126 290 44 26 TYO\nb 14 346 172 36\nt 26 369 Ask anything\no 168 364 9`],
      notes: ["Nothing reloads and the light stays the same", "Red only ever on the car", "Ask one thing at a time"]
    },
    "aurora-airlines": {
      say: "Every step answers one question and shows what it costs.",
      flow: `a s 0 0 Where to?|Search @B
b p 1 0 Choose|a flight @A
c p 2 0 Compare fares,|extras included
d q 3 0 Plans may|change?
e p 3 1 See what a|change costs
f p 4 0 Pick seats
g e 5 0 Boarding|pass
n n 0 1 The journey is|stressful enough`,
      links: "a>b, b>c, c>d, d>f No, d>e Yes, e>c, f>g",
      A: ["Choose flights", `t 16 25 AURORA\nv 0 38 480 38\nH 16 76 SIN\nz M84 68Q120 48 156 68\nH 166 76 HND\nc 16 92 58 38 1,890\nc 80 92 58 38 2,205\nc 144 92 58 38 2,060\nk 208 92 58 38 1,990\nc 272 92 58 38 1,980\nb 16 144 314 68\nt 28 172 12:20\nz M84 168Q130 152 176 168\nt 186 172 20:02\nt 28 198 Nonstop\nk 242 164 78 28 Choose\nb 16 222 314 68\nt 28 250 06:05\nz M84 246Q130 230 176 246\nt 186 250 13:47\nc 242 242 78 28 Choose\nb 346 92 118 150\nt 358 116 Your trip\nl 358 134 90 5`],
      B: ["Search", `t 14 30 AURORA\nh 14 74 Beyond the|ordinary\nb 14 116 172 200\nk 24 126 64 24 Return\nc 92 126 72 24 One way\nt 26 176 From: Singapore\nv 26 188 174 188\nt 26 208 To: anywhere\nv 26 220 174 220\nt 26 240 7 to 14 Jan\nk 26 268 148 34 Search\nc 14 330 82 28 Check in\nc 102 330 82 28 Baggage`],
      notes: ["Prices by day, so a cheaper one is easy to spot", "Say why a flight is recommended", "One form, four answers"]
    },
    "aztec": {
      say: "Nothing is confirmed until the exact fee has been printed and read.",
      flow: `a s 0 0 Open the|wallet @B
b p 1 0 Choose: send,|add or buy @A
c p 2 0 Type the|amount
d p 3 0 A receipt prints|the exact fee
e q 4 0 Fee|okay?
f e 5 0 Confirm
g p 4 1 Change it. No|money has moved
n n 0 1 Write it first.|One plain|sentence per fee`,
      links: "a>b, b>c, c>d, d>e, e>f Yes, e>g No, g>c",
      A: ["Payments", `t 14 28 Aztec\nl 14 56 60 7\nv 96 0 96 300\nH 112 42 Payments\nk 112 58 74 52 Send\nc 192 58 74 52 Ask\nc 272 58 74 52 Repeat\nb 112 122 234 84\nt 124 144 Maya asked for $12\nc 124 158 76 28 Decline\nk 206 158 82 28 Pay $12\nb 112 216 234 74\nt 124 238 Repeating\nl 124 256 200 2\nb 360 58 106 232\nt 372 80 People\no 384 106 10\nl 402 104 50 1\no 384 140 10\nl 402 138 50 1\no 384 174 10\nl 402 172 50 1`],
      B: ["Wallet", `t 14 30 Wallet\nb 14 44 172 118\nt 26 66 Ready to spend\nh 26 98 $2,148.20\nk 26 114 46 30 Add\nc 78 114 48 30 Send\nc 132 114 46 30 Get\nb 14 174 172 180\nt 26 198 Balances\nt 26 230 Cash\nv 26 244 174 244\nt 26 268 Savings\nv 26 282 174 282\nt 26 306 Crypto\nv 0 366 200 366\no 40 383 6\no 100 383 6\no 160 383 6`],
      notes: ["Say “free” out loud when it is free", "Sky blue always means go", "Cash, cards and crypto: one layout"]
    },
    "clubvivre": {
      say: "Some guests know the chef, most know what they feel like eating. Both end at the same table.",
      flow: `a s 0 0 Dinner|at home
b q 1 0 Know|the chef?
c p 2 0 Pick the|chef @B
d p 2 1 Pick a dish. The|chef comes with it
e p 3 0 Set the table:|guests and date @A
f q 4 0 Chef|accepts?
g e 5 0 They cook|and clear away
h e 4 1 Nothing|is charged
n n 0 1 Write the|booking as|one sentence`,
      links: "a>b, b>c Yes, b>d No, c>e, d>e, e>f, f>g Yes, f>h No",
      A: ["Set the table", `H 20 46 Mei Lin Tan\nt 20 86 Mei cooks 2 dishes\nv 92 91 158 91\nt 20 112 for 4 guests\nv 44 117 112 117\nt 20 138 on Monday, 7:30 pm\nv 42 143 164 143\nt 20 180 $78 per guest\nk 20 196 134 34 Ask for Mei\nl 20 250 180 2\no 346 64 24\nz M296 186C296 120 312 100 346 100S396 120 396 186\nz M256 186H436L462 262H230Z\no 316 216 17\no 316 216 9\no 376 216 17\no 376 216 9\nc 446 12 22 22 ×`],
      B: ["Who’s cooking?", `f 14 24 172 6\nk 14 24 44 6\nh 14 64 Who’s cooking?\nt 14 92 I know the chef\nb 14 106 172 32\nt 26 127 Chef or dish\nt 14 170 Mei Lin\nl 14 184 80 1\no 164 170 18\nv 14 206 186 206\nt 14 238 Luca\nl 14 252 80 1\no 164 238 18\nv 14 274 186 274\nt 14 306 Hana\nl 14 320 80 1\no 164 306 18\nv 14 342 186 342`],
      notes: ["Every underlined word can be tapped", "Price first, then the button", "Search takes a name or a craving"]
    },
    "kahera": {
      say: "Selling has to be faster than writing it down, so the whole sale fits on one screen.",
      flow: `a s 0 0 A customer at|the counter
b p 1 0 Tap the|products @A
c p 2 0 Take|the cash
d p 3 0 Give|the sukli
e q 4 0 Shelf|low?
f e 5 0 Next|customer
g p 4 1 Products says|what to restock @B
n n 1 1 Faster than|the notebook,|or it goes`,
      links: "a>b, b>c, c>d, d>e, e>f No, e>g Yes, g>f",
      A: ["Sell", `t 14 28 Kahera\nk 10 42 76 26 Sell\nl 14 90 60 4\nv 96 0 96 300\nH 112 40 Sell\nb 112 52 200 28\nk 112 88 40 24 All\nc 158 88 62 24 De-lata\nc 226 88 58 24 Gatas\nb 112 122 94 82\np 122 130 74 42\nt 122 194 P18\nf 160 185 46 7\nk 160 185 38 7\nb 218 122 94 82\np 228 130 74 42\nt 228 194 P15\nf 266 185 46 7\nk 266 185 28 7\nb 112 214 94 86\np 122 222 74 42\nt 122 288 P32\nf 160 279 46 7\nk 160 279 26 7\nb 218 214 94 86\np 228 222 74 42\nt 228 288 P20\nf 266 279 46 7\nk 266 279 34 7\nb 326 16 140 274\nt 338 40 This sale\nl 338 62 116 6\nH 338 178 P88\nt 338 206 Cash\nb 338 214 116 26\nk 338 250 116 30 Done`],
      B: ["Products", `t 14 30 Products\nb 14 44 82 58\nt 24 66 Products\nh 24 90 27\nb 104 44 82 58\nt 114 66 Low\nh 114 90 1\nk 14 114 40 26 All\nc 60 114 52 26 Low\nc 118 114 52 26 Out\nk 14 152 172 32 Add product\nb 14 196 172 176\nt 24 216 Product\nt 100 216 Price\nt 146 216 Left\nv 14 226 186 226\nt 24 252 Sardines\nt 100 252 P26\nt 150 252 24\nv 14 268 186 268\nl 24 290 60 1\nl 100 290 26 1\nl 148 290 20 1\nv 14 308 186 308\nl 24 330 60 1\nl 100 330 26 1\nl 148 330 20 1`],
      notes: ["Big targets. One hand is holding the change", "Bars drain as you sell", "What’s low gets its own number"]
    },
    "howely": {
      say: "Visitors build their own list as they read, so the form already knows what they need.",
      flow: `a s 0 0 Stock outgrows|the room
b p 1 0 Follow|the parcel
c p 2 0 Tick the|services @A
d q 3 0 All|covered?
e p 4 0 Booking form,|already filled in @B
f e 5 0 Free|consultation
g p 3 1 See where each|one fits
n n 0 1 One object|to follow, not|a grid of icons`,
      links: "a>b, b>c, c>d, d>e Yes, d>g No, g>c, e>f",
      A: ["Tick what you need", `f 0 0 84 300\nt 14 28 Howely\nl 14 60 48 5\nk 12 258 60 28 Quote\nH 104 46 Tick what you need.\nu 104 72\nt 132 87 Air freight\nb 104 104 18 18\nt 132 119 Sea freight\nb 104 136 18 18\nt 132 151 Courier\nu 280 72\nt 308 87 Warehousing\nb 280 104 18 18\nt 308 119 Distribution\nu 280 136\nt 308 151 3PL fulfilment\nv 104 178 464 178\nb 104 196 360 88\nb 118 216 44 48\nt 176 234 Your setup: 3 of 10\nl 176 252 140 1\nk 354 224 98 32 Plan it`],
      B: ["Booking form", `f 0 0 200 44\nt 14 28 Howely\nh 14 82 Let’s move|something.\nl 14 122 150 2\nb 14 152 172 186\nt 26 174 Name\nb 26 182 148 24\nt 26 230 3 ticked\nu 26 242\nt 54 257 Air freight\nu 26 270\nt 54 285 Warehousing\nu 26 298\nt 54 313 3PL fulfilment\nk 14 350 172 34 Send request`],
      notes: ["The list builds in a bar that stays put", "Tick boxes, because everyone knows them", "Never ask for the same thing twice"]
    },
    "american-club": {
      say: "Rooms first, then the week, and prices last, after one simple question.",
      flow: `a s 0 0 Curious about|the Club
b p 1 0 Look around|the rooms
c p 2 0 See what’s|on this week @B
d q 3 0 A member|already?
e p 4 0 Your options and|the real fee @A
f e 5 0 Book a tour
g e 3 1 Sign in
n n 1 1 People join for|Tuesday evening,|not for the fees`,
      links: "a>b, b>c, c>d, d>e No, d>g Yes, e>f",
      A: ["Membership finder", `t 16 25 The American Club\nk 376 8 88 26 Book a tour\nv 0 42 480 42\nH 16 80 Who are you?\nk 16 98 116 34 Browsing\nc 140 98 100 34 American\nc 248 98 76 34 Other\nc 332 98 92 34 Company\nt 16 164 6 memberships\nz M30 176H214A14 14 0 0 0 228 190V270A14 14 0 0 0 214 284H30A14 14 0 0 0 16 270V190A14 14 0 0 0 30 176Z\nh 34 212 Ordinary\nl 34 226 150 2\nt 34 268 $32,530\nz M258 176H450A14 14 0 0 0 464 190V270A14 14 0 0 0 450 284H258A14 14 0 0 0 244 270V190A14 14 0 0 0 258 176Z\nh 262 212 Service\nl 262 226 150 2\nt 262 268 $19,057.50`],
      B: ["This week", `h 14 40 This week|at the Club\nk 14 82 36 40 24\nc 56 82 36 40 25\nc 98 82 36 40 26\nc 140 82 36 40 27\nc 14 136 48 24 All\nc 68 136 60 24 Dining\nc 134 136 46 24 Kids\np 14 174 172 104\nt 14 304 General meeting\nl 14 318 130 2\nk 14 352 138 32 Add to calendar`],
      notes: ["Only show what this person can join", "One question comes before any price", "Every event goes to a calendar"]
    },
    "nowhere": {
      say: "The search starts from an ordinary week, not from a price.",
      flow: `a s 0 0 Where is|your week?
b p 1 0 Homes ranked|by minutes @A
c p 2 0 Real cash,|after CPF
d q 3 0 Fits|the week?
e p 4 0 View it, then|make an offer @B
f e 5 0 Keys
g p 3 1 Move a pin or|the budget
n n 0 1 Agents see|the fit, never|the income`,
      links: "a>b, b>c, c>d, d>e Yes, d>g No, g>b, e>f",
      A: ["Find a home", `t 16 25 NOWHERE\nv 0 38 480 38\nb 16 50 130 240\nt 28 72 Your week\nb 28 82 106 42\nt 38 108 Work\nb 28 132 106 42\nt 38 158 Parents\nb 28 182 106 42\nt 38 208 School\nc 28 238 106 30 + Add\nh 162 68 27 homes fit\nf 162 80 302 84\nz M162 134C210 100 260 160 320 124S420 110 464 140M260 80C270 120 330 130 336 164\no 224 118 8\no 300 136 8\nk 356 102 18 18\np 162 176 94 60\nt 162 256 4-room\nt 162 278 7.0 h a week\np 266 176 94 60\nt 266 256 3-room\nt 266 278 7.7 h\np 370 176 94 60\nt 370 256 4-room\nt 370 278 8.6 h`],
      B: ["Make an offer", `t 14 30 Make an offer\nb 14 44 172 64\np 24 54 46 44\nt 80 74 Toa Payoh\nl 80 88 80 1\nt 14 138 Your offer\nb 14 148 172 40\nh 26 176 $598,000\nk 14 200 82 32 Asking\nc 104 200 82 32 1% less\nc 14 240 82 32 2% less\nc 104 240 82 32 3% less\nt 14 300 Message\nb 14 310 172 40\nk 14 360 172 32 Send`],
      notes: ["Rank by hours a week, not by distance", "Three pins: work, parents, school", "Show what most offers look like"]
    },
    "helion-energy": {
      say: "From this month’s bill to a free visit, without learning a single unit of power.",
      flow: `a s 0 0 The bill|arrives
b p 1 0 Move the|bill slider @A
c p 2 0 Savings, size,|payback year
d q 3 0 Worth|it?
e p 4 0 Answer three|short steps @B
f e 5 0 Free site|assessment
g p 3 1 Peel back a|roof and see
n n 1 1 Bill first.|Kilowatts|can wait`,
      links: "a>b, b>c, c>d, d>e Yes, d>g No, g>e, e>f",
      A: ["The calculator", `t 16 25 Menu\nt 206 25 HELIO\nk 350 8 114 26 Free visit\nv 0 42 480 42\nH 16 84 Your roof’s numbers\nl 16 100 220 1\nb 16 122 188 168\nt 30 148 Monthly bill\nH 30 186 P8,000\nv 30 216 190 216\nk 62 207 18 18\nk 26 244 72 30 Home\nc 104 244 92 30 Business\nt 226 148 You could save\nH 226 192 P5,570\nt 340 192 a month\nv 226 212 464 212\nt 226 238 Size\nh 226 264 4.3 kWp\nt 350 238 Panels\nh 350 264 8`],
      B: ["Three short steps", `p 0 0 200 130\nh 14 164 Let’s start\nt 14 196 Step 1 of 3\nf 14 206 172 6\nk 14 206 57 6\nt 14 240 What to power?\nc 14 252 82 46 Home\nc 104 252 82 46 Business\nc 14 306 82 46 Industrial\nc 104 306 82 46 Farm\nk 104 362 82 30 Next`],
      notes: ["Everyone knows their bill. Start there", "Pesos big, kilowatts small", "One question on each step"]
    },
    "oracle-charity": {
      say: "Nobody commits to a cause on day one. They commit to one free morning.",
      flow: `a s 0 0 20 paid hours,|not used
b p 1 0 Filter|by cause @A
c p 2 0 Read the plan|for the morning
d q 3 0 Free that|morning?
e p 4 0 Join. The hours|are counted
f e 5 0 Show up, meet|the regulars @B
g e 3 1 Give instead,|and it’s matched
n n 1 1 Sell one|morning,|not a cause`,
      links: "a>b, b>c, c>d, d>e Yes, d>g No, e>f",
      A: ["Causes", `t 16 25 Charity\nk 366 8 98 26 My events\nv 0 42 480 42\nH 16 80 Pick a cause\nk 16 94 40 26 All\nc 62 94 54 26 Food\nc 122 94 70 26 Seniors\nc 198 94 62 26 Youth\nc 266 94 64 26 Nature\nb 16 134 140 156\np 26 144 120 50\nt 26 216 Pack groceries\nt 26 238 18 spots\nk 26 250 120 30 Join\nb 170 134 140 156\np 180 144 120 50\nt 180 216 Cook meals\nt 180 238 12 spots\nk 180 250 120 30 Join\nb 324 134 140 156\np 334 144 120 50\nt 334 216 Kopi and chess\nt 334 238 12 spots\nk 334 250 120 30 Join`],
      B: ["Meet the regulars", `t 14 30 Charity\nh 14 68 Volunteers\nl 14 84 150 3\nb 14 134 172 200\no 100 192 26\nz M56 280C56 236 76 224 100 224S144 236 144 280\nt 26 306 Wei Ling\nl 26 320 110 1\no 84 360 4\no 100 360 4\no 116 360 4`],
      notes: ["Spots left, on every card", "Say what you’ll do, not what it’s for", "A face you’ll know when you arrive"]
    },
    "vocanic": {
      say: "The page moves like a chat: hello, an example, then your turn.",
      flow: `a s 0 0 Hello
b p 1 0 Pick a|tricky message
c p 2 0 Stock reply, then|a human one @A
d q 3 0 See how|it’s done?
e p 3 1 Try the|tools @B
f p 4 0 Meet the|five cities
g e 5 0 Write back
n n 1 1 Would a brand|say it out loud?|If not, cut it`,
      links: "a>b, b>c, c>d, d>f No, d>e Yes, e>f, f>g",
      A: ["Two ways to answer", `t 16 25 VOCANIC\nl 250 20 40 1\nl 306 20 40 1\nl 362 20 40 1\nl 418 20 40 1\nv 0 40 480 40\nH 16 88 Same question.|Two ways to answer.\no 370 78 12\no 432 78 12\nz M352 130C352 104 360 96 370 96S388 104 388 130M414 130C414 104 422 96 432 96S450 104 450 130\nk 16 142 128 26 Late complaint\nc 150 142 72 26 Launch\nc 228 142 72 26 Rumour\nv 16 178 464 178\nb 16 192 140 94\nt 28 214 They ask\nl 28 232 112 3\nb 170 192 140 94\nt 182 214 A brand says\nl 182 232 112 3\nv 180 246 300 230\nb 324 192 140 94\nt 336 214 People say\nl 336 232 112 3`],
      B: ["Working tools", `t 14 30 VOCANIC\nh 14 70 Tools we|needed\nk 14 104 82 30 VSOCIAL\nc 104 104 82 30 iDX\nb 14 148 172 236\nt 26 172 Inbox\nt 126 172 12 open\nb 26 186 120 50\nl 36 202 98 2\nk 54 248 120 50\nl 64 264 98 2\nb 26 310 120 30\nl 36 326 98 1\nb 26 350 148 24`],
      notes: ["Strike out the line nobody would say", "Same customer, same message, both times", "Let them try it, not watch it"]
    }
  };

  /* a hand that is never quite straight, but always the same: every slug draws from its own seed, so the written page and the live one match */
  let seed = 1; const rnd = (a = 1) => { seed = seed * 16807 % 2147483647; return (seed / 2147483647 - .5) * 2 * a; };
  const f = v => +v.toFixed(1), esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const stroke = (x1, y1, x2, y2, over = 1.5) => { const L = Math.hypot(x2 - x1, y2 - y1) || 1, ux = (x2 - x1) / L, uy = (y2 - y1) / L, bow = rnd(Math.min(2.4, L * .012)), a = over + rnd(over * .6), b = over + rnd(over * .6);
    return `M${f(x1 - ux * a)} ${f(y1 - uy * a)}Q${f((x1 + x2) / 2 - uy * bow)} ${f((y1 + y2) / 2 + ux * bow)} ${f(x2 + ux * b)} ${f(y2 + uy * b)}`; };
  const poly = (ps, over) => ps.map((p, i) => stroke(...p, ...ps[(i + 1) % ps.length], over)).join("");
  const box = (x, y, w, h) => poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]]);
  const ring = (x, y, r) => { const a = rnd(.05) * r, b = 1.04 * r; return `M${f(x - r)} ${f(y + a)}C${f(x - r)} ${f(y - b * .6)} ${f(x - r * .5)} ${f(y - r)} ${f(x)} ${f(y - r)}S${f(x + b)} ${f(y - r * .5)} ${f(x + r)} ${f(y)} ${f(x + r * .5)} ${f(y + b)} ${f(x)} ${f(y + r)} ${f(x - r)} ${f(y + r * .5)} ${f(x - r + a)} ${f(y - r * .12)}`; };
  const words = (t, x, y, gap, c, mid) => t.split("|").map((s, i, l) => `<text x="${f(x)}" y="${f(y + (i - (mid ? (l.length - 1) / 2 : 0)) * gap)}"${mid ? ' text-anchor="middle"' : ""}${c ? ` class="${c}"` : ""}>${esc(s)}</text>`).join("");

  /* one screen */
  const wire = ([, art], W, H) => {
    let grey = "", key = "", line = "", type = ""; const big = W > 300;
    art.split("\n").forEach(s => {
      const [, k, rest] = s.match(/^(\w) (.*)/), n = { t: 2, h: 2, H: 2, l: 4, o: 3, u: 2, v: 4, z: 0 }[k] ?? 4;
      if (k === "z") { line += rest; return; }
      const a = rest.split(" "), [x, y, w, h] = a.slice(0, n).map(Number), say = a.slice(n).join(" ");
      if (k === "b") line += box(x, y, w, h);
      if (k === "f") grey += `<rect x="${x}" y="${y}" width="${w}" height="${h}"/>`;
      if (k === "p") { grey += `<rect x="${x}" y="${y}" width="${w}" height="${h}"/>`; line += box(x, y, w, h) + stroke(x, y, x + w, y + h, 0) + stroke(x + w, y, x, y + h, 0); }
      if (k === "k") { key += `<rect x="${x}" y="${y}" width="${w}" height="${h}"/>`; if (say) type += words(say, x + w / 2, y + h / 2 + (big ? 5 : 4.5), 0, "w", 1); }
      if (k === "c") { line += box(x, y, w, h); type += words(say, x + w / 2, y + h / 2 + (big ? 5 : 4.5), 0, "", 1); }
      if ("thH".includes(k)) type += words(say, x, y, k === "H" ? 32 : k === "h" ? (big ? 25 : 22) : 16, k === "t" ? "" : k);
      if (k === "l") for (let i = 0; i < h; i++) { const e = i === h - 1 && h > 1 ? w * .62 : w; let d = `M${x} ${y + i * 12}`; for (let q = 0; q < e; q += 13) d += `q3.2 ${f(-3 + rnd(1))} 6.5 0t6.5 0`; line += d; }
      if (k === "o") line += ring(x, y, w);
      if (k === "v") line += stroke(x, y, w, h, 0);
      if (k === "u") line += box(x, y, 18, 18) + `M${x + 3} ${y + 9}l5 6 11-15`;
    });
    return `<svg viewBox="0 0 ${W} ${H}" class="${big ? "" : "sm"}" aria-hidden="true"><g class="g">${grey}</g><g class="k">${key}</g><path class="l" d="${line}"/>${type}</svg>`;
  };

  /* the chart: left to right on a wide page, top to bottom on a phone. m runs along the flow, c across it */
  const chart = (d, tall) => {
    const nodes = d.flow.split("\n").map(s => { const [, id, kind, m, c, t, tag] = s.match(/^(\w) (\w) (\d) (\d) (.*?)(?: @(\w))?$/); return { id, kind, m: +m, c: +c, t, tag }; });
    const M = Math.max(...nodes.map(n => n.m)) + 1, across = tall ? 180 : 126, along = tall ? 104 : 1260 / M, w = tall ? 152 : 158, h = tall ? 62 : 66;
    const W = tall ? 360 : 1260, H = tall ? along * M : across * 2, at = {};
    nodes.forEach(n => { const q = n.kind === "q", hw = (w + (q ? 6 : 0)) / 2, hh = (h + (q ? 26 : 0)) / 2; at[n.id] = Object.assign(n, { pm: along * (n.m + .5), pc: across * (n.c + .5), hm: tall ? hh : hw, hc: tall ? hw : hh, hw, hh }); });
    const xy = (m, c) => tall ? [c, m] : [m, c], held = (m, c) => nodes.some(n => n.m === m && n.c === c);
    const lines = d.links.split(", ").map(s => {
      const [, i, j, word = ""] = s.match(/^(\w)>(\w) ?(.*)$/), a = at[i], b = at[j], fm = Math.sign(b.pm - a.pm), fc = Math.sign(b.pc - a.pc), gap = 5; let ps, say;
      if (a.c === b.c) { ps = [[a.pm + fm * a.hm, a.pc], [b.pm - fm * (b.hm + gap), b.pc]]; say = tall ? [(ps[0][0] + ps[1][0]) / 2 + 5, a.pc + 10] : [(ps[0][0] + ps[1][0]) / 2, a.pc - 9]; }
      else if (a.m === b.m) { ps = [[a.pm, a.pc + fc * a.hc], [b.pm, b.pc - fc * (b.hc + gap)]]; say = tall ? [a.pm - 16, b.pc - b.hc - 4] : [a.pm + 10, (ps[0][1] + ps[1][1]) / 2 + 5]; }
      else if (a.kind === "q" || held(b.m, a.c)) { ps = [[a.pm, a.pc + fc * a.hc], [a.pm, b.pc], [b.pm - fm * (b.hm + gap), b.pc]]; say = tall ? [a.pm - 9, a.pc + a.hc + 28] : [a.pm + 10, a.pc + a.hc + 22]; }
      else { ps = [[a.pm + fm * a.hm, a.pc], [b.pm, a.pc], [b.pm, b.pc - fc * (b.hc + gap)]]; say = [0, 0]; }
      const P = ps.map(p => xy(...p)), z = P.at(-1), y = P.at(-2), g = Math.atan2(z[1] - y[1], z[0] - y[0]), tip = k => `${f(z[0] - 11 * Math.cos(g + k))} ${f(z[1] - 11 * Math.sin(g + k))}`;
      const [sx, sy] = xy(...say), anchor = tall && a.m === b.m ? "end" : (tall ? a.c === b.c : a.c !== b.c) ? "" : "middle";
      return `<g style="--i:${Math.min(a.m, b.m) + .6}"><path class="l" pathLength="1" d="${P.slice(1).map((p, k) => stroke(...P[k], ...p, 0)).join("").replace(/(?!^)M[-\d.]+ [-\d.]+Q/g, "Q")}"/><path class="tip" d="M${tip(.5)}L${f(z[0])} ${f(z[1])}L${tip(-.5)}"/>${word ? `<text class="on" x="${f(sx)}" y="${f(sy)}"${anchor && ` text-anchor="${anchor}"`}>${word}</text>` : ""}</g>`;
    }).join("");
    const shapes = nodes.map(n => {
      const [x, y] = xy(n.pm, n.pc), { hw, hh, kind } = n, l = x - hw, t = y - hh, i = `style="--i:${n.m}"`;
      if (kind === "n") { const s = 58; return `<g class="note" ${i}><g transform="translate(${f(x)} ${f(y)}) rotate(${f(-3 + rnd(1.5))})"><rect x="${-s - 12}" y="${-s + 6}" width="${s * 2 + 24}" height="${s * 2 - 14}"/>${words(n.t, 0, 5, 20, "", 1)}</g></g>`; }
      const pill = `M${f(l + hh)} ${f(t)}H${f(x + hw - hh)}C${f(x + hw + 2)} ${f(t)} ${f(x + hw + 1)} ${f(y + hh)} ${f(x + hw - hh)} ${f(y + hh)}H${f(l + hh)}C${f(l - 2)} ${f(y + hh)} ${f(l - 1)} ${f(t)} ${f(l + hh)} ${f(t)}Z`;
      const d = kind === "q" ? poly([[x, t], [x + hw, y], [x, y + hh], [l, y]]) : kind === "p" ? box(l, t, hw * 2, hh * 2) : pill, fill = kind === "q" ? `M${x} ${t}L${x + hw} ${y}L${x} ${y + hh}L${l} ${y}Z` : kind === "p" ? `M${l} ${t}h${hw * 2}v${hh * 2}h${-hw * 2}Z` : pill;
      return `<g class="n ${kind}" ${i}><path class="bg" d="${fill}"/><path class="l" d="${d}"/>${words(n.t, x, y + 5, tall ? 18 : 20, "", 1)}${n.tag ? `<g class="tag"><circle cx="${f(l + hw * 2 - 3)}" cy="${f(t + 1)}" r="12"/><text x="${f(l + hw * 2 - 3)}" y="${f(t + 6)}" text-anchor="middle">${n.tag}</text></g>` : ""}</g>`;
    }).join("");
    return `<svg class="${tall ? "tall" : "wide"}" viewBox="0 0 ${W} ${H}" aria-hidden="true">${lines}${shapes}</svg>`;
  };
  /* the same chart in words, for a screen reader */
  const read = d => { const name = {}; d.flow.split("\n").forEach(s => { const [, id, kind, t] = s.match(/^(\w) (\w) \d \d (.*?)(?: @\w)?$/); name[id] = [kind, t.replace(/\|/g, " ")]; });
    return d.links.split(", ").map(s => { const [, a, b, w] = s.match(/^(\w)>(\w) ?(.*)$/); return `${name[a][1]}${w ? ` ${w}:` : ", then"} ${name[b][1]}`; }).join(". ") + "."; };

  const html = slug => {
    const d = DATA[slug]; if (!d) return "";
    seed = [...slug].reduce((n, c) => (n * 31 + c.charCodeAt(0)) % 2147483646, 7) + 1;
    const note = (t, i) => `<p class="fl-note n${i}">${t}</p>`, screen = (k, W, H) => `<figure class="fl-${k}"><div>${wire(d[k], W, H)}</div><figcaption><b>${k}</b>${d[k][0]}</figcaption></figure>`;
    return `<section class="s-part" data-toc="The flow"><h2 class="k-h rv">The flow</h2><p class="rv">${d.say}</p>
      <div class="fl"><div class="fl-chart rv" role="img" aria-label="Flowchart. ${read(d).replace(/"/g, "&quot;")}">${chart(d)}${chart(d, 1)}</div>
      <div class="fl-low rv">${screen("A", 480, 300)}<div class="fl-notes">${d.notes.map((t, i) => note(t, i + 1)).join("")}</div>${screen("B", 200, 400)}</div>
      <p class="fl-cap">Redrawn for this page from the working prototype</p></div></section>`;
  };
  return { html, slugs: Object.keys(DATA) };
})();
