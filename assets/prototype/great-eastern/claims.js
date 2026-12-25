/* Every claim in the prototype. All pages read this one list, so names, costs and statuses always agree.
   pts: outline of the damage on a 1600 x 1400 photo. sure: how confident the AI is, in percent.
   paid: the day a resolved claim was paid. Its unsure items were rejected. */
window.GE_CLAIMS = [
  { id: "O3490", type: "vehicles", what: "Hyundai Sonata", ref: "SKA318J", who: "Jack How", policy: "GE-AUTO-2025-4877", date: "2025-07-15", status: "waiting",
    photo: "claim-490", view: "Rear left corner", alt: "Rear left corner of a dark blue car with a broken tail light and a crushed boot lid",
    note: "Another car hit the back left corner at a junction. Nobody was hurt. The car still drives, but the tail light is out.",
    finds: [
      { id: "light", name: "Tail light broken", fix: "Replace the tail light", why: "The cover is broken right across and out of shape.", sure: 97, cost: 340, pts: "10,650 880,640 1200,650 1590,700 1580,850 1380,900 1270,1080 1130,1180 1060,1250 1040,1370 800,1385 700,1200 560,1260 400,1200 310,1050 180,960 20,800" },
      { id: "boot", name: "Boot lid crushed", fix: "Replace the boot lid", why: "The metal is folded in at the corner above the light.", sure: 93, cost: 620, pts: "840,400 1000,380 1260,330 1590,330 1590,420 1450,560 1200,590 1050,520 880,470" },
      { id: "wing", name: "Paint chipped on the side", fix: "Repaint the chip", why: "It's away from the impact, so it may be older. Please check.", sure: 61, cost: 150, pts: "40,480 100,400 180,350 240,365 230,420 110,520 40,545" }
    ] },
  { id: "O3491", type: "vehicles", what: "Opel Astra", ref: "SKW341A", who: "Jerome L.", policy: "GE-AUTO-2025-4883", date: "2025-07-16", status: "review",
    photo: "claim-491", view: "Rear left corner", alt: "Red hatchback on a tow truck with a crushed rear panel and a torn bumper",
    note: "Hit from the side while parked on the street. The driver left a note. The car was towed because the bumper rubs on the tyre.",
    finds: [
      { id: "panel", name: "Rear panel crushed", fix: "Replace and paint the rear panel", why: "The metal is folded above the wheel, too deep to push out.", sure: 96, cost: 1450, pts: "330,230 450,190 680,170 850,130 830,230 960,330 760,500 700,540 600,450 420,440 300,400" },
      { id: "bumper", name: "Bumper torn", fix: "Replace the rear bumper", why: "It has come off its clips and split at the bottom.", sure: 95, cost: 780, pts: "780,540 980,360 1120,360 1170,420 1240,440 1260,560 1240,800 1130,860 1040,850 1010,760 930,740" },
      { id: "light", name: "Rear light may be cracked", fix: "Replace the rear light", why: "Glare hides part of the cover. Please check.", sure: 72, cost: 260, pts: "840,190 1060,190 1190,200 1200,310 1080,350 940,310" }
    ] },
  { id: "O3492", type: "vehicles", what: "Toyota Hybrid", ref: "SGH492L", who: "Abraham Saw", policy: "GE-AUTO-2025-4891", date: "2025-07-17", status: "waiting",
    photo: "claim-492", view: "Front right corner", alt: "Front right corner of a green car, with a broken corner light, a scuffed bumper and peeling paint on the bonnet",
    note: "Touched a pillar while parking, at under 15 km/h. The corner light broke and the bumper is scraped. Nobody else was involved.",
    finds: [
      { id: "light", name: "Corner light broken", fix: "Replace the corner light", why: "The lens is cracked and a piece is missing.", sure: 94, cost: 280, pts: "554,743 603,726 911,711 1039,923 985,958 714,940 603,866" },
      { id: "bumper", name: "Bumper scuffed", fix: "Repair and repaint the bumper corner", why: "Paint is scraped off below the light. The panel isn't bent.", sure: 91, cost: 120, pts: "487,970 603,975 812,1085 1000,1110 985,1185 800,1190 591,1095" },
      { id: "bonnet", name: "Paint peeling on the bonnet", fix: "Repaint the bonnet edge", why: "This looks like old wear, not this accident. Please check.", sure: 58, cost: 180, pts: "1596,185 1526,194 1415,239 1398,300 1440,386 1551,455 1596,440" }
    ] },
  { id: "O3493", type: "vehicles", what: "Honda Civic", ref: "SYY229P", who: "Dejonte K.", policy: "GE-AUTO-2025-4902", date: "2025-07-17", status: "closed", paid: "2025-07-24",
    photo: "claim-493", view: "Front, bonnet up", alt: "Front of a grey car with a bent bonnet and the headlight pushed out of place",
    note: "Ran into the back of a van in slow traffic. Nobody was hurt.",
    finds: [
      { id: "light", name: "Headlight broken", fix: "Replace the headlight", why: "It has been pushed back and the housing is broken.", sure: 97, cost: 890, pts: "70,420 330,370 700,560 1280,640 1290,1010 820,1010 330,1040 200,800" },
      { id: "bonnet", name: "Bonnet bent", fix: "Replace the bonnet", why: "The metal is folded up along the front edge.", sure: 96, cost: 980, pts: "560,10 1590,10 1590,480 1250,400 1010,290 700,160" },
      { id: "bumper", name: "Bumper mount broken", fix: "Replace the bumper mounts", why: "The brackets under the light have snapped.", sure: 88, cost: 440, pts: "600,1130 1000,1090 1560,1140 1590,1390 620,1390" }
    ] },
  { id: "O3494", type: "vehicles", what: "Kia Carens", ref: "SNB787C", who: "Lester E.", policy: "GE-AUTO-2025-4915", date: "2025-08-07", status: "waiting",
    photo: "claim-494", view: "Left side", alt: "A burnt-out family car at the side of a road",
    note: "Smoke came from the engine on the way home. Everyone got out before the fire spread. The fire service attended.",
    finds: [
      { id: "fire", name: "Car burnt out", fix: "Write off and pay the car's value", why: "Fire reached every panel and the cabin. It can't be repaired.", sure: 99, cost: 14500, pts: "0,840 180,850 500,680 700,650 1340,640 1400,680 1540,900 1550,1180 1380,1200 1180,1270 960,1240 200,1180 5,1170" }
    ] },

  { id: "H1204", type: "homeowners", what: "Burst pipe", ref: "HO-4821", who: "Sarah Lim", policy: "HO-4821", date: "2025-08-02", status: "waiting",
    photo: "claim-H1204", view: "Kitchen wall", alt: "A grey wall with peeling paint and a long crack running across it",
    note: "A pipe burst inside the kitchen wall overnight. The paint is coming off and the wall has cracked.",
    finds: [
      { id: "crack", name: "Crack across the wall", fix: "Open the wall, fix it and fill the crack", why: "It runs from the left edge past the middle of the wall.", sure: 95, cost: 1280, pts: "0,740 70,790 160,860 460,890 640,970 900,970 1090,1025 1080,1050 880,1040 640,1020 440,950 200,925 0,905" },
      { id: "paint", name: "Paint coming off", fix: "Strip, dry and repaint the wall", why: "Water got behind the paint and lifted it.", sure: 92, cost: 640, pts: "460,530 500,485 650,495 740,580 780,740 735,800 765,915 650,925 500,860 480,740 510,640" },
      { id: "old", name: "Worn patch on the right", fix: "Repaint the patch", why: "It is away from the leak, so it may be older. Please check.", sure: 57, cost: 160, pts: "1365,915 1440,885 1570,930 1520,980 1385,970" }
    ] },
  { id: "H1205", type: "homeowners", what: "Storm damage to the roof", ref: "HO-4790", who: "Marcus Tan", policy: "HO-4790", date: "2025-07-29", status: "review",
    photo: "claim-H1205", view: "Roof, close up", alt: "Grey roof shingles with two missing from the middle",
    note: "Strong wind lifted part of the roof. Rain came into the upstairs bedroom.",
    finds: [
      { id: "gap", name: "Shingles missing", fix: "Replace the missing shingles", why: "Two are gone and the layer below is showing.", sure: 98, cost: 460, pts: "1180,405 1350,530 1115,607 1290,742 697,918 515,780 785,680 665,562" },
      { id: "worn", name: "Worn shingles nearby", fix: "Replace the worn shingles", why: "The surface is thin, which may be age, not wind. Please check.", sure: 63, cost: 220, pts: "50,330 370,245 500,440 180,530" }
    ] },
  { id: "H1206", type: "homeowners", what: "Roof fire", ref: "HO-4655", who: "Priya Nair", policy: "HO-4655", date: "2025-07-21", status: "closed", paid: "2025-08-04",
    photo: "claim-H1206", view: "Front of the house", alt: "White house with its roof burnt through to the timbers",
    note: "A fire started in the loft and burnt through the roof. Everyone got out.",
    finds: [
      { id: "roof", name: "Roof burnt through", fix: "Rebuild the top of the roof", why: "The timbers are black and open to the sky.", sure: 99, cost: 31500, pts: "80,890 320,770 520,745 640,775 850,720 1070,805 1280,830 1380,880 1070,870 860,860 640,900 520,870 300,850" },
      { id: "tiles", name: "Roof tiles damaged", fix: "Replace the tiles on the front slope", why: "Heat has cracked and moved the tiles below the fire.", sure: 91, cost: 9200, pts: "470,905 640,905 830,920 860,935 850,1065 480,1045" },
      { id: "stack", name: "Chimney blackened", fix: "Check and clean the chimney", why: "Smoke marks only. It still stands straight.", sure: 66, cost: 1400, pts: "645,655 830,655 840,770 650,765" }
    ] },
  { id: "H1207", type: "homeowners", what: "Break-in", ref: "HO-4901", who: "David Wong", policy: "HO-4901", date: "2025-08-05", status: "waiting",
    photo: "claim-H1207", view: "Back door", alt: "Old wooden door with two broken glass panes and a black lock",
    note: "The back door was forced while the family was away. A laptop and jewellery are missing.",
    finds: [
      { id: "low", name: "Lower pane smashed", fix: "Replace the glass", why: "Only sharp pieces are left in the frame.", sure: 97, cost: 240, pts: "935,765 1080,780 1380,800 1530,880 1525,1390 970,1390 1010,1180 970,1000" },
      { id: "top", name: "Upper pane smashed", fix: "Replace the glass", why: "Most of the glass is gone, close to the lock.", sure: 95, cost: 210, pts: "440,10 740,10 745,405 345,405 350,260 440,130" },
      { id: "lock", name: "Lock may be forced", fix: "Replace the lock and handle", why: "The handle is scraped, but the wear could be old. Please check.", sure: 74, cost: 320, pts: "30,110 140,110 170,480 190,560 170,640 150,1150 30,1150 15,640" }
    ] },

  { id: "B0891", type: "building-owners", what: "Shop unit fire", ref: "Unit B-0104", who: "Meridian Corp Facilities", policy: "GE-BLD-0104", date: "2025-08-01", status: "review",
    photo: "claim-B0891", view: "Inside the unit", alt: "Inside of a burnt shop unit with a fallen ceiling and burnt stock on the floor",
    note: "A fire started after closing time. Nobody was inside. The unit next door has smoke damage.",
    finds: [
      { id: "walls", name: "Inner walls destroyed", fix: "Clear and rebuild the inner walls", why: "The panels have bent and come away from the frame.", sure: 97, cost: 38400, pts: "520,340 780,330 1000,470 1180,520 1180,850 800,960 560,1050 500,700" },
      { id: "roof", name: "Ceiling fallen in", fix: "Replace the ceiling and its frame", why: "The metal frame has dropped on the left side.", sure: 94, cost: 22600, pts: "10,20 780,20 860,230 1080,230 1190,480 900,430 510,290 60,240" },
      { id: "stock", name: "Burnt stock on the floor", fix: "Pay for the lost stock", why: "The AI can not tell how much was there. Please check the stock list.", sure: 69, cost: 8900, pts: "0,1000 400,1090 560,1070 1180,870 1590,820 1590,1000 900,1090 300,1230 20,1190" }
    ] },
  { id: "B0892", type: "building-owners", what: "Flooded garage", ref: "Unit B-0310", who: "Skyline Properties", policy: "GE-BLD-0310", date: "2025-07-26", status: "waiting",
    photo: "claim-B0892", view: "Garage entrance", alt: "Brown flood water beside a brick building, with sandbags against its garage door",
    note: "Heavy rain flooded the road and water reached the garage. Sandbags kept some of it out.",
    finds: [
      { id: "door", name: "Garage door under water", fix: "Replace the garage door", why: "The bottom has been standing in flood water.", sure: 93, cost: 4200, pts: "990,20 1425,10 1370,850 1230,740 1010,660 930,660" },
      { id: "power", name: "Power box near the water", fix: "Test it and replace the wiring", why: "The cable runs down to the wet ground.", sure: 90, cost: 1850, pts: "1385,460 1505,460 1510,640 1465,760 1440,930 1385,930 1410,760 1380,640" },
      { id: "side", name: "Side door may be wet", fix: "Dry and repaint the side door", why: "The bushes hide the bottom of the door. Please check.", sure: 64, cost: 380, pts: "760,70 860,70 845,520 765,540" }
    ] },
  { id: "B0893", type: "building-owners", what: "Cracked outside wall", ref: "Unit B-0088", who: "Harbourfront REIT", policy: "GE-BLD-0088", date: "2025-07-15", status: "closed", paid: "2025-08-01",
    photo: "claim-B0893", view: "North wall", alt: "Pale wall with a long crack from top to bottom",
    note: "A crack opened along the north wall. An engineer checked it and the wall was repaired.",
    finds: [
      { id: "main", name: "Long crack, top to bottom", fix: "Strengthen and seal the wall", why: "It is widest in the middle, where two cracks meet.", sure: 98, cost: 18400, pts: "1290,0 1350,5 1210,130 1130,420 1130,600 1010,770 1010,930 900,1010 885,1395 805,1395 820,980 930,890 930,740 1050,590 1040,410 1120,110" },
      { id: "side", name: "Smaller cracks on the left", fix: "Fill and paint", why: "Thin cracks that branch off the main one.", sure: 92, cost: 3500, pts: "590,870 700,910 740,980 805,980 805,1025 720,1030 570,1240 330,1280 80,1255 10,1310 0,1240 90,1200 400,1205 540,1215 680,1020" }
    ] },
  { id: "B0894", type: "building-owners", what: "Damaged lift lobby", ref: "Unit B-1502", who: "Union Tower Mgmt", policy: "GE-BLD-1502", date: "2025-08-04", status: "waiting",
    photo: "claim-B0894", view: "Lift lobby, level 15", alt: "Two lift doors with broken brick and bare concrete around them",
    note: "The wall tiles fell off around both lifts overnight. Nobody was hurt. The lifts are closed until the wall is safe.",
    finds: [
      { id: "mid", name: "Wall broken between the lifts", fix: "Rebuild and tile the wall", why: "The tiles are gone and bricks are missing.", sure: 96, cost: 6800, pts: "620,220 985,220 985,1350 620,1350" },
      { id: "left", name: "Bricks loose on the left", fix: "Fix the bricks and tile again", why: "The edge beside the left door has broken away.", sure: 91, cost: 3900, pts: "10,60 600,50 600,190 105,210 105,1340 10,1340" },
      { id: "panel", name: "Call buttons may be loose", fix: "Refit the button panel", why: "The lights are on, but the wall behind is broken. Please check.", sure: 62, cost: 450, pts: "880,620 965,620 965,955 880,955" }
    ] },

  { id: "M3021", type: "manufacturers", what: "Conveyor breakdown", ref: "Loader PL-07", who: "A-Star Industries", policy: "GE-MFG-0007", date: "2025-08-03", status: "waiting",
    photo: "claim-M3021", view: "Top of the loader", alt: "Yellow loading conveyor with a join across its black belt",
    note: "The belt came apart at the join during the night shift. Loading has stopped since.",
    finds: [
      { id: "join", name: "Belt join pulled apart", fix: "Replace the belt", why: "The metal clips at the join are open.", sure: 94, cost: 2750, pts: "490,775 560,780 990,870 975,930 560,860 495,835" },
      { id: "roll", name: "Rollers on the right may be worn", fix: "Replace the worn rollers", why: "They look uneven, but shadow hides some. Please check.", sure: 71, cost: 640, pts: "1130,590 1220,610 970,1010 870,1330 700,1390 720,1280 880,980" }
    ] },
  { id: "M3022", type: "manufacturers", what: "Warehouse fire", ref: "Warehouse WH-02", who: "Novatech Plastics", policy: "GE-MFG-0002", date: "2025-07-30", status: "review",
    photo: "claim-M3022", view: "Inside the warehouse", alt: "Inside of a burnt-out warehouse with rubble on the floor and light through the roof",
    note: "Stored packaging caught fire. Nobody was hurt. The building is empty until the engineer has been.",
    finds: [
      { id: "block", name: "Inner block destroyed", fix: "Take down and rebuild the block", why: "The walls are broken through on two sides.", sure: 98, cost: 72000, pts: "540,480 930,310 1000,560 1290,620 1240,1110 540,1100" },
      { id: "roof", name: "Holes in the roof", fix: "Replace the roof panels", why: "Daylight shows where panels are missing.", sure: 95, cost: 41500, pts: "620,10 1200,10 1250,140 950,310 760,180" },
      { id: "store", name: "Small store on the left", fix: "Clean and repaint", why: "It is standing, and too dark to see more. Please check.", sure: 59, cost: 5200, pts: "190,860 430,850 420,1090 200,1100" }
    ] },
  { id: "M3023", type: "manufacturers", what: "Crushed stock", ref: "Warehouse WH-11", who: "Greenline Foods", policy: "GE-MFG-0011", date: "2025-07-18", status: "closed", paid: "2025-07-28",
    photo: "claim-M3023", view: "Fallen boxes", alt: "Pile of crushed cardboard food boxes",
    note: "A tall stack fell over in the warehouse. The food inside could not be sold.",
    finds: [
      { id: "front", name: "Front box crushed", fix: "Pay for the lost stock", why: "The corner is split and the box has lost its shape.", sure: 95, cost: 9800, pts: "585,725 1310,580 1400,985 775,1190" },
      { id: "open", name: "Box burst open", fix: "Pay for the lost stock", why: "The top has torn along one side.", sure: 93, cost: 7450, pts: "430,375 1040,620 585,725 80,875 80,600" },
      { id: "top", name: "Box on top", fix: "Pay for the lost stock", why: "It is dented but still closed.", sure: 55, cost: 2100, pts: "90,20 1070,60 1070,500 310,390 80,470" }
    ] },
  { id: "M3024", type: "manufacturers", what: "Loading door hit", ref: "Warehouse WH-05", who: "Orion Metal Works", policy: "GE-MFG-0005", date: "2025-08-06", status: "review",
    photo: "claim-M3024", view: "Loading door", alt: "Large wooden loading door with split and loose boards",
    note: "A forklift reversed into the loading door. Nobody was hurt. The door no longer closes.",
    finds: [
      { id: "brace", name: "Support boards loose", fix: "Replace the support boards", why: "They have come away from the door at the bottom left.", sure: 93, cost: 980, pts: "200,1290 600,830 790,830 780,960 640,970 330,1290" },
      { id: "bar", name: "Middle bar split", fix: "Replace the bar", why: "It has cracked along its length.", sure: 90, cost: 420, pts: "835,960 1400,970 1400,1035 835,1035" },
      { id: "wall", name: "Mark on the wall", fix: "Repair the wall", why: "It may be from an older knock. Please check.", sure: 60, cost: 190, pts: "50,890 135,880 135,1070 55,1060" }
    ] }
];
