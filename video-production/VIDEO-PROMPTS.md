# Video prompts

20 shots, 90 seconds. Nineteen are generated or animated separately, then trimmed and joined in editing. One, 4A, is a real photograph handled only in editing.

## How to use this file

1. Get the approvals listed in `RESEARCH.md` first.
2. Make the character sheets below.
3. For each shot, attach the named file from `refs/`, then paste the **Prompt** and the **Negative prompt**. If your tool has no negative field, leave that part out.
4. Generate 5 to 8 seconds even when the shot needs less, and cut the steadiest part.
5. Choose the take with the steadiest camera. Scrolling exposes wobble that normal playback hides.

## Rules for every shot

- **It will be played backwards.** Visitors scroll up as well as down, so people stay nearly still. A walking person would appear to walk backwards.
- **Babaji's face only ever comes from a real photograph.** No shot asks a model to create it, age it or make it speak.
- **His guru and the boy appear only in silhouette or from behind.** No photograph of either was found.
- **Keep one look.** Use the same model, and the same seed if available, for all shots in a chapter.

## Character and reference sheets

**CS-1. Babaji today.** For checking likeness and guiding retouching only; every shot with his face starts from a real photograph. Attach A1, A2, A3, A5 and A7.

```text
Create a neutral reference sheet of this exact man from the attached photographs. Show front, three-quarter left, three-quarter right and profile views, head and shoulders, plus one full-length standing view. Preserve his face, age, skin texture, eyebrows, nose, build and the plain white cloth cap tied at the back exactly as photographed. White cotton kurta, cream shawl. Even soft daylight, plain mid-grey background. Do not beautify, slim, lighten or make him younger.
```

Reject any sheet a devotee would hesitate over. Get the Ashram's approval before using it anywhere.

**CS-2. The boy, seen from behind.** No likeness is claimed. Do not attach the early portrait.

```text
Reference sheet of an anonymous slim South Indian boy seen strictly from behind, at two ages, about eight and twelve. Short dark hair. Age eight: plain off-white cotton shirt, brown shorts. Age twelve: worn cotton shirt, simple wrapped cloth. Standing and seated cross-legged. Rural Deccan India, 1940s to 1950s. No face and no profile in any view. Even daylight, plain grey background. Photorealistic.
```

**CS-3. The guru, in silhouette.** No likeness is claimed.

```text
Silhouette reference sheet of an anonymous thin elderly Indian wandering ascetic with loose shoulder-length grey hair and beard, modestly draped in one plain coarse cloth. Standing, and seated leaning back. Strong backlight, body as a near-black shape with a thin rim of light, no readable facial features. Warm plain background. Photorealistic.
```

The Ashram's own illustrations show him unclothed. This plan drapes him for a public homepage, and the Ashram should confirm it is comfortable with that.

**CS-4. The place.** Keep S05-banyan-roots-sunlight, S08-grove-path, S08-grove-trees and S10-divine-clock-day together as the location sheet. These are real photographs, so nothing needs generating.

---

## Chapter 01. The boy who watched the sky (10 s)

### Shot 1A. Night sky through the branches

| | |
|---|---|
| In the film | 00:00 to 00:05 (5 s) |
| Method | Text-to-video |
| Reference | None needed |
| Frames | No start frame. Export the last frame for 1B. |
| Into the next shot | Dissolve on matching branch shapes. |

**Prompt**

```text
Looking almost straight up from ground level through the open crown of one old Indian tree at deep blue night. The branches form a dark lace around the edge of frame and a clear field of natural, sparse stars fills the centre. 24mm lens, low angle. The camera rises very slowly, about half a metre in total, so near leaves slide gently past the stars. The only other motion is a light breeze in the outer leaves. Starlight and a trace of warm village lamplight touch the underside of the lowest branches. Quiet wonder, a child's point of view. Open on near black. Photorealistic documentary cinematography, 35mm film texture, restrained contrast, deep forest greens, earth browns and warm gold, natural skin and foliage detail. One continuous take with no cuts. Constant, very slow camera speed from first frame to last, no acceleration. 16:9, 1080p or higher, 30 fps if offered (otherwise 24). Keep the subject inside the centre third so the frame can be cropped to 9:16.
```

**Negative prompt**

```text
milky way spectacle, shooting stars, moon, timelapse, text, captions, logos, watermark, extra fingers, warped hands, distorted or morphing face, invented face, cartoon, illustration, 3D render look, plastic skin, oversaturated colour, orange-teal grade, lens dirt, glowing aura, halo, magic particles, floating symbols, deities, jump cut, scene change, fast motion, camera shake, flicker, modern objects
```

### Shot 1B. The boy beneath the tree

| | |
|---|---|
| In the film | 00:05 to 00:10 (5 s) |
| Method | Image-to-video |
| Reference | Boy sheet CS-2, back view |
| Frames | Start frame: a still made from CS-2. |
| Into the next shot | The warm horizon line matches the road light in 2A. |

**Prompt**

```text
Wide shot from behind at pre-dawn. A boy of about eight, in a plain off-white cotton shirt and brown shorts of 1940s rural Deccan India, sits still on a low boulder at the foot of an old tree, his back fully to camera, head tilted up to the paling sky. He is small, centred, one quarter of frame height. Dry scrub, red earth and low granite hills lie beyond. 35mm lens at the boy's shoulder height, slow push-in of about one metre. Cool blue shade with the first warm line of dawn on the horizon rim-lighting his hair. His only movement is one slow breath. His face is never seen. Photorealistic documentary cinematography, 35mm film texture, restrained contrast, deep forest greens, earth browns and warm gold, natural skin and foliage detail. One continuous take with no cuts. Constant, very slow camera speed from first frame to last, no acceleration. 16:9, 1080p or higher, 30 fps if offered (otherwise 24). Keep the subject inside the centre third so the frame can be cropped to 9:16.
```

**Negative prompt**

```text
face visible, profile, boy turning around, walking, tears, text, captions, logos, watermark, extra fingers, warped hands, distorted or morphing face, invented face, cartoon, illustration, 3D render look, plastic skin, oversaturated colour, orange-teal grade, lens dirt, glowing aura, halo, magic particles, floating symbols, deities, jump cut, scene change, fast motion, camera shake, flicker, modern objects
```

---

## Chapter 02. The yogi at Athvelli (15 s)

### Shot 2A. The road to Athvelli

| | |
|---|---|
| In the film | 00:10 to 00:14 (4 s) |
| Method | Text-to-video |
| Reference | Guru sheet CS-3, optional |
| Frames | No start frame. Export the last frame for 2B. |
| Into the next shot | Continues the same forward glide into 2B. |

**Prompt**

```text
A dry red-earth village track in 1940s to 1950s rural Telangana in late-afternoon backlight, thorn scrub and scattered granite boulders on both sides, heat haze low over the ground. Far away at the centre of frame stands a single thin elderly wanderer with loose grey hair and a plain coarse cloth around him, a small dark silhouette beside a leafless dead tree, too distant for any facial detail. 85mm lens, compressed perspective, slow glide forward at knee height. Dust hangs gold in the light. He stands completely still. Solitary and unhurried. Photorealistic documentary cinematography, 35mm film texture, restrained contrast, deep forest greens, earth browns and warm gold, natural skin and foliage detail. One continuous take with no cuts. Constant, very slow camera speed from first frame to last, no acceleration. 16:9, 1080p or higher, 30 fps if offered (otherwise 24). Keep the subject inside the centre third so the frame can be cropped to 9:16.
```

**Negative prompt**

```text
buildings, electric poles, vehicles, crowd, children, visible face, ornate saffron robes, jewellery, text, captions, logos, watermark, extra fingers, warped hands, distorted or morphing face, invented face, cartoon, illustration, 3D render look, plastic skin, oversaturated colour, orange-teal grade, lens dirt, glowing aura, halo, magic particles, floating symbols, deities, jump cut, scene change, fast motion, camera shake, flicker, modern objects
```

### Shot 2B. The dry tree revives

| | |
|---|---|
| In the film | 00:14 to 00:19 (5 s) |
| Method | First-and-last-frame |
| Reference | Two stills of one tree, bare then in fruit |
| Frames | Generate the bare tree first, then edit that image into the fruiting one. Start frame: bare. End frame: in leaf and fruit. |
| Into the next shot | Leaves fill the top of frame; 2C begins under that canopy. |

**Prompt**

```text
Locked composition of one mature dead tree, grey cracked bark, bare branches, in a dry Deccan clearing in late sun. 50mm lens, eye level, barely perceptible push-in. Life returns from the trunk outward: bark darkens as if damp, small buds open along the branches, fresh green leaves unfurl in slow succession, and small round fruits appear among them. The trunk and branch structure stays exactly the same throughout. Light warms slightly as leaves begin to filter it. Botanical and real, like time-lapse nature photography. A shadowed seated form at the base of the trunk stays in silhouette and does not move. Photorealistic documentary cinematography, 35mm film texture, restrained contrast, deep forest greens, earth browns and warm gold, natural skin and foliage detail. One continuous take with no cuts. Constant, very slow camera speed from first frame to last, no acceleration. 16:9, 1080p or higher, 30 fps if offered (otherwise 24). Keep the subject inside the centre third so the frame can be cropped to 9:16.
```

**Negative prompt**

```text
glowing sap, sparkles, flowers exploding, tree changing shape, visible face, hand gestures, text, captions, logos, watermark, extra fingers, warped hands, distorted or morphing face, invented face, cartoon, illustration, 3D render look, plastic skin, oversaturated colour, orange-teal grade, lens dirt, glowing aura, halo, magic particles, floating symbols, deities, jump cut, scene change, fast motion, camera shake, flicker, modern objects
```

### Shot 2C. The disciple

| | |
|---|---|
| In the film | 00:19 to 00:25 (6 s) |
| Method | Image-to-video |
| Reference | Sheets CS-2 and CS-3; C1 for relative scale only |
| Frames | Start frame: a still composed from both sheets. Export the last frame. |
| Into the next shot | The drift ends behind the dark trunk; the frame goes black-green and opens on 3A. |

**Prompt**

```text
Beneath a leafy tree, two seated figures in full silhouette against low golden sun: on the left an elderly yogi with loose hair leaning back on the trunk, modestly draped in plain cloth, and on the right, facing him a few feet away, a small boy sitting cross-legged with palms joined. Both are dark shapes with a thin rim of light and no facial detail. 50mm lens, low tripod height, slow lateral drift to the right of about one metre, with a dark trunk edge sliding in from the right foreground. Leaf shadows move softly on red earth. Neither figure moves beyond breathing. Deep stillness and trust. Photorealistic documentary cinematography, 35mm film texture, restrained contrast, deep forest greens, earth browns and warm gold, natural skin and foliage detail. One continuous take with no cuts. Constant, very slow camera speed from first frame to last, no acceleration. 16:9, 1080p or higher, 30 fps if offered (otherwise 24). Keep the subject inside the centre third so the frame can be cropped to 9:16.
```

**Negative prompt**

```text
visible facial features, yogi touching boy, speaking, bare body, weapons, animals, text, captions, logos, watermark, extra fingers, warped hands, distorted or morphing face, invented face, cartoon, illustration, 3D render look, plastic skin, oversaturated colour, orange-teal grade, lens dirt, glowing aura, halo, magic particles, floating symbols, deities, jump cut, scene change, fast motion, camera shake, flicker, modern objects
```

---

## Chapter 03. Into the forests of Kerala (12 s)

### Shot 3A. The Western Ghats

| | |
|---|---|
| In the film | 00:25 to 00:29 (4 s) |
| Method | Text-to-video |
| Reference | None. Licensed real footage of Anamudi is an equal choice |
| Frames | No start frame. |
| Into the next shot | Descend into mist: a white-green dissolve to 3B. |

**Prompt**

```text
High aerial over the Western Ghats of Kerala just after sunrise: rounded shola-forested ridges, steep grassland shoulders and layers of valley mist receding to a broad granite summit. 28mm aerial perspective, slow level glide forward, horizon steady. Sun from frame right rakes through the mist. No settlement, road or tea plantation anywhere. Vast, humid, untouched. Mist drifts slowly between ridges. Photorealistic documentary cinematography, 35mm film texture, restrained contrast, deep forest greens, earth browns and warm gold, natural skin and foliage detail. One continuous take with no cuts. Constant, very slow camera speed from first frame to last, no acceleration. 16:9, 1080p or higher, 30 fps if offered (otherwise 24). Keep the subject inside the centre third so the frame can be cropped to 9:16.
```

**Negative prompt**

```text
tea gardens, roads, buildings, snow, alpine peaks, birds in formation, people, text, captions, logos, watermark, extra fingers, warped hands, distorted or morphing face, invented face, cartoon, illustration, 3D render look, plastic skin, oversaturated colour, orange-teal grade, lens dirt, glowing aura, halo, magic particles, floating symbols, deities, jump cut, scene change, fast motion, camera shake, flicker, modern objects
```

### Shot 3B. Small among giants

| | |
|---|---|
| In the film | 00:29 to 00:34 (5 s) |
| Method | Image-to-video |
| Reference | Boy sheet CS-2, back view, aged twelve |
| Frames | Start frame: a still made from CS-2. |
| Into the next shot | The bright canopy dims slowly to night in 3C. |

**Prompt**

```text
Interior of a dense wet evergreen forest in Kerala. Enormous buttressed trunks, hanging lianas, ferns, moss, wet black soil. A thin boy of twelve in a worn cotton shirt and simple wrapped cloth stands with his back to camera at lower centre, one eighth of frame height, one hand resting on a buttress root, looking up. 24mm lens at waist height, slow rise and tilt upward so the trunks tower over him. Soft overcast light with two or three narrow shafts through mist. The boy stays still apart from breathing. Awe, not danger. Photorealistic documentary cinematography, 35mm film texture, restrained contrast, deep forest greens, earth browns and warm gold, natural skin and foliage detail. One continuous take with no cuts. Constant, very slow camera speed from first frame to last, no acceleration. 16:9, 1080p or higher, 30 fps if offered (otherwise 24). Keep the subject inside the centre third so the frame can be cropped to 9:16.
```

**Negative prompt**

```text
face visible, boy walking, snakes, tigers, pine trees, fantasy forest, glowing plants, backpack, text, captions, logos, watermark, extra fingers, warped hands, distorted or morphing face, invented face, cartoon, illustration, 3D render look, plastic skin, oversaturated colour, orange-teal grade, lens dirt, glowing aura, halo, magic particles, floating symbols, deities, jump cut, scene change, fast motion, camera shake, flicker, modern objects
```

### Shot 3C. A night under the trees

| | |
|---|---|
| In the film | 00:34 to 00:37 (3 s) |
| Method | Text-to-video |
| Reference | None needed |
| Frames | No start frame. |
| Into the next shot | The scene falls to black; the portrait in 4A emerges from it. |

**Prompt**

```text
Close, low shot on the forest floor at night: a wide clean leaf laid on damp soil holding three small wild fruits and two earthy edible roots, lit by the unsteady warm light of a small fire just out of frame. Massive roots fall into darkness behind. 65mm lens, shallow depth of field, very slow push-in. Faint smoke crosses the light. No people. Simplicity and sufficiency. Photorealistic documentary cinematography, 35mm film texture, restrained contrast, deep forest greens, earth browns and warm gold, natural skin and foliage detail. One continuous take with no cuts. Constant, very slow camera speed from first frame to last, no acceleration. 16:9, 1080p or higher, 30 fps if offered (otherwise 24). Keep the subject inside the centre third so the frame can be cropped to 9:16.
```

**Negative prompt**

```text
cooked food, packaged food, plates, metal vessels, hands, bananas in bunches, flames in frame, text, captions, logos, watermark, extra fingers, warped hands, distorted or morphing face, invented face, cartoon, illustration, 3D render look, plastic skin, oversaturated colour, orange-teal grade, lens dirt, glowing aura, halo, magic particles, floating symbols, deities, jump cut, scene change, fast motion, camera shake, flicker, modern objects
```

---

## Chapter 04. Sarva Dosha Nivarana Maha Yajna, 1964 (12 s)

### Shot 4A. The early portrait

| | |
|---|---|
| In the film | 00:37 to 00:40 (3 s) |
| Method | Real photograph, animated in editing |
| Reference | B1-young-portrait |
| Frames | The photograph itself, features untouched. |
| Into the next shot | The light pass becomes the first flame of 4B. |

**Editing instruction (no AI)**

Place the portrait on near black. Scale up slowly by 4% over 3 seconds. A soft warm light passes once across the print from left to right, as a separate layer. Keep its sepia tone and paper grain. Restoration may remove dust and scratches only. Do not run face enhancement, colourising or image-to-video on this picture: it is the only early likeness found, and any model would invent detail. Use it only after the Ashram confirms who it shows.

### Shot 4B. The fire is lit

| | |
|---|---|
| In the film | 00:40 to 00:44 (4 s) |
| Method | Text-to-video |
| Reference | S04-yajna-fire-under-trees, for the altar shape only |
| Frames | No start frame. Export the last frame. |
| Into the next shot | Cross-dissolve through smoke, matching the fire position in 4C. |

**Prompt**

```text
Close view of a small stepped square fire altar of plain red brick, marked with simple white rice-flour lines, under trees at first light. Dry wood is stacked inside it; a low flame catches and climbs steadily. 85mm lens, altar height, slow push-in. Background trees are soft shapes in blue-grey dawn, smoke rises straight. An adult hand, seen only to the wrist with a plain white cotton sleeve, rests a wooden ladle at the edge of frame without moving. Warm fire against cool morning. Solemn and simple, 1960s India, undecorated. Photorealistic documentary cinematography, 35mm film texture, restrained contrast, deep forest greens, earth browns and warm gold, natural skin and foliage detail. One continuous take with no cuts. Constant, very slow camera speed from first frame to last, no acceleration. 16:9, 1080p or higher, 30 fps if offered (otherwise 24). Keep the subject inside the centre third so the frame can be cropped to 9:16.
```

**Negative prompt**

```text
faces, crowd, plastic, electric light, marigold arches, banners, explosion, idols, text, captions, logos, watermark, extra fingers, warped hands, distorted or morphing face, invented face, cartoon, illustration, 3D render look, plastic skin, oversaturated colour, orange-teal grade, lens dirt, glowing aura, halo, magic particles, floating symbols, deities, jump cut, scene change, fast motion, camera shake, flicker, modern objects
```

### Shot 4C. The yajna today

| | |
|---|---|
| In the film | 00:44 to 00:49 (5 s) |
| Method | Image-to-video from a real photograph |
| Reference | S04-yajna-fire-under-trees, or S04-yajna-grove-wide |
| Frames | Start frame: the photograph. Motion strength low. |
| Into the next shot | Dissolve from the great tree's trunk to the bark in 5A. |

**Prompt**

```text
Animate this photograph faithfully. Keep every person, tree, altar and colour exactly as in the source image. Motion is limited to: flames flickering gently on the altar, thin smoke drifting up through the branches, light moving softly on the ground, and slight leaf movement. The camera makes a slow 3% push toward the great tree. People remain seated and almost still. Faces must not change. Add nothing. Photorealistic documentary cinematography, 35mm film texture, restrained contrast, deep forest greens, earth browns and warm gold, natural skin and foliage detail. One continuous take with no cuts. Constant, very slow camera speed from first frame to last, no acceleration. 16:9, 1080p or higher, 30 fps if offered (otherwise 24). Keep the subject inside the centre third so the frame can be cropped to 9:16.
```

**Negative prompt**

```text
new people, people standing up, removed people, added decoration, text, captions, logos, watermark, extra fingers, warped hands, distorted or morphing face, invented face, cartoon, illustration, 3D render look, plastic skin, oversaturated colour, orange-teal grade, lens dirt, glowing aura, halo, magic particles, floating symbols, jump cut, scene change, fast motion, camera shake, flicker
```

---

## Chapter 05. The breath of trees, 1967 (10 s)

### Shot 5A. Touch a tree

| | |
|---|---|
| In the film | 00:49 to 00:54 (5 s) |
| Method | Text-to-video |
| Reference | None. A7 for sleeve colour if needed |
| Frames | No start frame. |
| Into the next shot | Follow the aerial root upward into the root curtain of 5B. |

**Prompt**

```text
Close shot of the trunk of an old banyan: grey-brown ridged bark, soft moss, one hanging aerial root. An elderly man's open palm in a plain white cotton sleeve rests flat on the bark, already in contact from the first frame. 100mm macro lens, shallow focus, slow drift upward along the trunk. Morning sun flickers through leaves across the hand. The fingers settle slightly with one breath. Skin texture is natural and unretouched. Calm contact, nothing mystical. Photorealistic documentary cinematography, 35mm film texture, restrained contrast, deep forest greens, earth browns and warm gold, natural skin and foliage detail. One continuous take with no cuts. Constant, very slow camera speed from first frame to last, no acceleration. 16:9, 1080p or higher, 30 fps if offered (otherwise 24). Keep the subject inside the centre third so the frame can be cropped to 9:16.
```

**Negative prompt**

```text
face, jewellery, light emanating from hand, veins glowing, roots moving, tattoo, text, captions, logos, watermark, extra fingers, warped hands, distorted or morphing face, invented face, cartoon, illustration, 3D render look, plastic skin, oversaturated colour, orange-teal grade, lens dirt, glowing aura, halo, magic particles, floating symbols, deities, jump cut, scene change, fast motion, camera shake, flicker, modern objects
```

### Shot 5B. Before the banyan

| | |
|---|---|
| In the film | 00:54 to 00:59 (5 s) |
| Method | Image-to-video from a real photograph |
| Reference | S05-banyan-arms-open |
| Frames | Start frame: the photograph, extended left and right to 16:9, with S05-banyan-roots-sunlight as a texture guide. Get the original without poster graphics. |
| Into the next shot | Light blooms to warm white, then narrows to a lamp flame in 6A. |

**Prompt**

```text
Animate this photograph faithfully. The man in white stands with both arms raised before a curtain of banyan roots, small in frame, and stays in exactly that pose; his face, cap, clothing and proportions do not change. Motion is limited to: sunbeams shifting very slowly through haze, dust drifting in the light, gentle leaf movement and a faint stir in the hem of his garment. Slow 3% push-in with slight parallax between the near tree and the roots behind him. Photorealistic documentary cinematography, 35mm film texture, restrained contrast, deep forest greens, earth browns and warm gold, natural skin and foliage detail. One continuous take with no cuts. Constant, very slow camera speed from first frame to last, no acceleration. 16:9, 1080p or higher, 30 fps if offered (otherwise 24). Keep the subject inside the centre third so the frame can be cropped to 9:16.
```

**Negative prompt**

```text
walking, lowering arms, talking, added people, stronger light rays, text, captions, logos, watermark, extra fingers, warped hands, distorted or morphing face, invented face, cartoon, illustration, 3D render look, plastic skin, oversaturated colour, orange-teal grade, lens dirt, glowing aura, halo, magic particles, floating symbols, jump cut, scene change, fast motion, camera shake, flicker
```

---

## Chapter 06. The first ashram, 1973 (8 s)

### Shot 6A. A lamp at the doorway

| | |
|---|---|
| In the film | 00:59 to 01:03 (4 s) |
| Method | Text-to-video |
| Reference | None. Symbolic, not the actual building |
| Frames | No start frame. |
| Into the next shot | Match-cut on the flame: one becomes many in 6B. |

**Prompt**

```text
A single small clay oil lamp burns on the worn stone threshold of a modest old house in a Secunderabad lane at dusk, early 1970s. Half-open plain wooden door, lime-washed wall, warm darkness inside. 50mm lens just above floor level, slow push toward the lamp until the flame sits at the centre of frame. Blue dusk outside, gold within. The flame moves gently. No people, no signs. Humble beginning. Photorealistic documentary cinematography, 35mm film texture, restrained contrast, deep forest greens, earth browns and warm gold, natural skin and foliage detail. One continuous take with no cuts. Constant, very slow camera speed from first frame to last, no acceleration. 16:9, 1080p or higher, 30 fps if offered (otherwise 24). Keep the subject inside the centre third so the frame can be cropped to 9:16.
```

**Negative prompt**

```text
signboard, lettering, people, grand temple, arch, electric bulb, scooters, cars, text, captions, logos, watermark, extra fingers, warped hands, distorted or morphing face, invented face, cartoon, illustration, 3D render look, plastic skin, oversaturated colour, orange-teal grade, lens dirt, glowing aura, halo, magic particles, floating symbols, deities, jump cut, scene change, fast motion, camera shake, flicker, modern objects
```

### Shot 6B. A street of lamps

| | |
|---|---|
| In the film | 01:03 to 01:07 (4 s) |
| Method | Image-to-video from a real photograph |
| Reference | S06-lamps-padmarao-nagar |
| Frames | Start frame: the photograph after upscaling. Only 720 px wide, so ask for the original. Motion strength low. |
| Into the next shot | Flames fall out of focus into gold, which becomes the flowers of 7A. |

**Prompt**

```text
Animate this photograph faithfully. Long rows of small clay lamps burn along the ground between seated people at night. Keep the rows, people, trees and buildings exactly as they are. Motion is limited to: tiny independent flame flicker, thin warm smoke, and a slow glide forward over the lamps of about half a metre. People stay seated; faces do not change. Photorealistic documentary cinematography, 35mm film texture, restrained contrast, deep forest greens, earth browns and warm gold, natural skin and foliage detail. One continuous take with no cuts. Constant, very slow camera speed from first frame to last, no acceleration. 16:9, 1080p or higher, 30 fps if offered (otherwise 24). Keep the subject inside the centre third so the frame can be cropped to 9:16.
```

**Negative prompt**

```text
fireworks, flying sparks, new people, water, reflections, text, captions, logos, watermark, extra fingers, warped hands, distorted or morphing face, invented face, cartoon, illustration, 3D render look, plastic skin, oversaturated colour, orange-teal grade, lens dirt, glowing aura, halo, magic particles, floating symbols, jump cut, scene change, fast motion, camera shake, flicker
```

---

## Chapter 07. Sai Baba at Padmarao Nagar, 1982 (6 s)

### Shot 7A. Installed in marble

| | |
|---|---|
| In the film | 01:07 to 01:13 (6 s) |
| Method | Image-to-video from a real photograph |
| Reference | S07-sai-idol-wide, cropped to the idol |
| Frames | Start frame: a clear, unobstructed photo of the idol if supplied. Motion strength at its lowest. |
| Into the next shot | Smoke crosses the frame and clears on open earth in 8A. |

**Prompt**

```text
Animate this photograph faithfully. A garlanded white marble idol of Shirdi Sai Baba is seated in an ornate silver alcove framed with flowers. The idol is stone: it must stay perfectly rigid, with no change to face, eyes or posture. Motion is limited to: lamp flicker on the silver, a thread of incense smoke, and a slow 5% push toward the idol, centred and symmetrical. Reverent, quiet, warm. Photorealistic documentary cinematography, 35mm film texture, restrained contrast, deep forest greens, earth browns and warm gold, natural skin and foliage detail. One continuous take with no cuts. Constant, very slow camera speed from first frame to last, no acceleration. 16:9, 1080p or higher, 30 fps if offered (otherwise 24). Keep the subject inside the centre third so the frame can be cropped to 9:16.
```

**Negative prompt**

```text
idol blinking, idol moving, idol smiling, rays of light, petals raining, added people, text, captions, logos, watermark, extra fingers, warped hands, distorted or morphing face, invented face, cartoon, illustration, 3D render look, plastic skin, oversaturated colour, orange-teal grade, lens dirt, glowing aura, halo, magic particles, floating symbols, jump cut, scene change, fast motion, camera shake, flicker
```

---

## Chapter 08. Sai Geetha Ashram, 1987 (10 s)

### Shot 8A. One sapling

| | |
|---|---|
| In the film | 01:13 to 01:17 (4 s) |
| Method | Text-to-video |
| Reference | None needed |
| Frames | No start frame. Export the last frame as the start of 8B. |
| Into the next shot | The sapling stays fixed in frame as the world grows around it. |

**Prompt**

```text
Low close shot on open red Telangana earth in soft early sun. One young sapling with six or seven fresh leaves stands in a small watered hollow, at the centre of a flat open plot with scattered scrub and very few trees behind. 50mm lens at ground level, slow push-in. Water sinks into the soil; the leaves stir. 1980s rural India. No people. Patient hope. Photorealistic documentary cinematography, 35mm film texture, restrained contrast, deep forest greens, earth browns and warm gold, natural skin and foliage detail. One continuous take with no cuts. Constant, very slow camera speed from first frame to last, no acceleration. 16:9, 1080p or higher, 30 fps if offered (otherwise 24). Keep the subject inside the centre third so the frame can be cropped to 9:16.
```

**Negative prompt**

```text
people, hands, plastic pot, tools, fence, lush garden, text, captions, logos, watermark, extra fingers, warped hands, distorted or morphing face, invented face, cartoon, illustration, 3D render look, plastic skin, oversaturated colour, orange-teal grade, lens dirt, glowing aura, halo, magic particles, floating symbols, deities, jump cut, scene change, fast motion, camera shake, flicker, modern objects
```

### Shot 8B. The ground becomes a grove

| | |
|---|---|
| In the film | 01:17 to 01:23 (6 s) |
| Method | First-and-last-frame |
| Reference | S08-grove-path |
| Frames | Start frame: last frame of 8A. End frame: S08-grove-path, with the poster edge removed and extended to 16:9. |
| Into the next shot | Sunlight flares between the leaves and becomes the sunlight of 9A. |

**Prompt**

```text
The camera holds low and centred as years pass in one smooth transformation. The sapling thickens and rises out of the top of frame; more trees grow on both sides; red earth settles into a straight, swept path; foliage closes overhead into a deep green tunnel with sunlight on the ground. The camera then glides slowly forward down the path, about one metre. Growth is continuous and organic, with natural light throughout. Finish precisely on the supplied end frame, a real tree-lined path. Photorealistic documentary cinematography, 35mm film texture, restrained contrast, deep forest greens, earth browns and warm gold, natural skin and foliage detail. One continuous take with no cuts. Constant, very slow camera speed from first frame to last, no acceleration. 16:9, 1080p or higher, 30 fps if offered (otherwise 24). Keep the subject inside the centre third so the frame can be cropped to 9:16.
```

**Negative prompt**

```text
buildings rising, people appearing, seasons flashing, strobing light, flowers everywhere, fantasy forest, text, captions, logos, watermark, extra fingers, warped hands, distorted or morphing face, invented face, cartoon, illustration, 3D render look, plastic skin, oversaturated colour, orange-teal grade, lens dirt, glowing aura, halo, magic particles, floating symbols, deities, jump cut, scene change, fast motion, camera shake, flicker, modern objects
```

---

## Chapter 09. A fire lit from the sun, 1991 (5 s)

### Shot 9A. From the sun, a fire

| | |
|---|---|
| In the film | 01:23 to 01:28 (5 s) |
| Method | Text-to-video |
| Reference | None. Use a real close-up of the Kund if supplied |
| Frames | No start frame. Export the last frame. |
| Into the next shot | Match the flame's position to the clock face in 10A. |

**Prompt**

```text
Macro view of dry wood shavings and small sticks in the dark hollow of a simple stone fire pit. A single intense patch of natural sunlight rests on the centre of the wood. A thread of white smoke rises, an ember glows, then one small clear flame stands up and steadies. 100mm macro lens, slow push-in, background in near darkness. No hands, no instrument and no source other than sunlight. Quiet, inevitable. Photorealistic documentary cinematography, 35mm film texture, restrained contrast, deep forest greens, earth browns and warm gold, natural skin and foliage detail. One continuous take with no cuts. Constant, very slow camera speed from first frame to last, no acceleration. 16:9, 1080p or higher, 30 fps if offered (otherwise 24). Keep the subject inside the centre third so the frame can be cropped to 9:16.
```

**Negative prompt**

```text
magnifying glass, lens, mirror, matches, hands, lightning, laser beam, explosion, text, captions, logos, watermark, extra fingers, warped hands, distorted or morphing face, invented face, cartoon, illustration, 3D render look, plastic skin, oversaturated colour, orange-teal grade, lens dirt, glowing aura, halo, magic particles, floating symbols, deities, jump cut, scene change, fast motion, camera shake, flicker, modern objects
```

---

## Chapter 10. The grove today (2 s)

### Shot 10A. Above the grove

| | |
|---|---|
| In the film | 01:28 to 01:30 (2 s) |
| Method | Real drone footage, or image-to-video |
| Reference | S10-drone-grove-a, with S10-divine-clock-day for detail |
| Frames | Best: the Ashram's original drone file. Otherwise use S10-drone-grove-a with both corner logos removed. Generate 5 s and keep the calmest 2 s. |
| Into the next shot | The final frame holds; the website headline appears over it. |

**Prompt**

```text
Animate this aerial photograph faithfully. A dense green grove fills the frame and a tall clock monument flanked by two conch-blowing figures rises from the treetops. Keep the clock, its hands, the figures and the tree positions exactly as in the source. The camera rises slowly and settles to complete stillness in the final second. Warm late-afternoon light, soft haze on the horizon. Leave calm, uncluttered canopy in the lower left for a headline. Photorealistic documentary cinematography, 35mm film texture, restrained contrast, deep forest greens, earth browns and warm gold, natural skin and foliage detail. One continuous take with no cuts. Constant, very slow camera speed from first frame to last, no acceleration. 16:9, 1080p or higher, 30 fps if offered (otherwise 24). Keep the subject inside the centre third so the frame can be cropped to 9:16.
```

**Negative prompt**

```text
clock hands spinning, changed numerals, redesigned tower, extra buildings, birds, text, captions, logos, watermark, extra fingers, warped hands, distorted or morphing face, invented face, cartoon, illustration, 3D render look, plastic skin, oversaturated colour, orange-teal grade, lens dirt, glowing aura, halo, magic particles, floating symbols, jump cut, scene change, fast motion, camera shake, flicker
```
