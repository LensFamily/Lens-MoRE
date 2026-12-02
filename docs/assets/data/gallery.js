window.LENS_MORE = {
  "scenes": [
    {
      "id": "cafe",
      "shortTitle": "Café",
      "title": "Make yourself at home.",
      "description": "A quiet café, reimagined one instruction at a time. Every edit starts from the previous result.",
      "steps": [
        {
          "label": "Start with an image",
          "prompt": "An editorial photograph of a quiet cafe table beside a large wooden-framed window. A single glossy red ceramic coffee mug filled with black coffee sits on a small white saucer on the left half of the honey-colored oak table. The right half of the table is empty. A tiny clear glass vase with three white daisies stands near the window. Through the window is a lush green garden with trees on a sunny summer morning. Soft natural side lighting, tactile wood grain, elegant warm colors, eye-level three-quarter view, beautifully composed lifestyle photography, no people, no text.",
          "image": "assets/images/cafe-step-0.webp",
          "seed": 212020,
          "cfg": 5.0,
          "steps": 50
        },
        {
          "label": "Make the mug blue",
          "prompt": "Change only the red ceramic coffee mug to a rich cobalt blue. Keep the same mug shape, handle, black coffee, white saucer, wooden table, daisies, window and green garden. Preserve the composition and natural lighting.",
          "image": "assets/images/cafe-step-1.webp",
          "seed": 212021,
          "cfg": 2.25,
          "steps": 50
        },
        {
          "label": "Add a croissant",
          "prompt": "Add a golden freshly baked croissant on a small white ceramic plate on the empty right side of the wooden table, next to the blue coffee mug. Keep the blue mug, its white saucer, the daisies, the window and the green garden unchanged. Preserve the camera angle and lighting.",
          "image": "assets/images/cafe-step-2.webp",
          "seed": 212022,
          "cfg": 2.25,
          "steps": 50
        },
        {
          "label": "Let it snow outside",
          "prompt": "Change the garden outside the window into a peaceful winter scene with snow covering the ground and tree branches. Keep the indoor cafe scene unchanged, including the cobalt blue mug, the coffee, both white dishes, the golden croissant, the vase with white daisies and the wooden table. Maintain the same window frame and camera composition.",
          "image": "assets/images/cafe-step-3.webp",
          "seed": 212023,
          "cfg": 2.25,
          "steps": 50
        }
      ],
      "video": "assets/video/cafe.mp4",
      "stepDuration": 5
    },
    {
      "id": "cabin",
      "shortTitle": "Lakeside",
      "title": "A different kind of escape.",
      "description": "A change of color. A new arrival. Another season. Follow a lakeside scene through three consecutive edits.",
      "steps": [
        {
          "label": "Start with an image",
          "prompt": "A beautiful editorial travel photograph of a small wooden cabin with a red pitched roof beside a calm alpine lake. The cabin is on the right bank surrounded by dark evergreen pines. Clear turquoise water fills the foreground, reflecting the cabin and mountains. Pale granite mountains and a blue sky in the background. Sunny summer morning, realistic fine detail, tranquil mood, wide landscape composition, no people, no boats, no text.",
          "image": "assets/images/cabin-step-0.webp",
          "seed": 212120,
          "cfg": 5.0,
          "steps": 50
        },
        {
          "label": "Make the roof green",
          "prompt": "Change the red roof of the wooden cabin to a deep forest green roof. Update the roof color in the water reflection accordingly. Keep the wooden cabin walls, surrounding pine trees, lake, mountains and blue sky unchanged.",
          "image": "assets/images/cabin-step-1.webp",
          "seed": 212121,
          "cfg": 2.25,
          "steps": 50
        },
        {
          "label": "Add a yellow canoe",
          "prompt": "Add one small bright yellow canoe floating on the calm lake in the foreground toward the left. The canoe is empty and casts a realistic reflection. Keep the wooden cabin with its dark green roof, all trees, the mountains and the same lighting and composition.",
          "image": "assets/images/cabin-step-2.webp",
          "seed": 212122,
          "cfg": 2.25,
          "steps": 50
        },
        {
          "label": "Turn summer into winter",
          "prompt": "Transform only the mountains, existing land and trees in this photograph to winter. Every tree along both shores and behind the cabin must have a clear, natural coating of white snow on its branches. Cover the original mountain slopes and the narrow original right-hand grassy bank with snow. Keep all original water regions completely open water: the lake fills the foreground to the bottom edge, with the same shoreline positions and the same visible lakebed. Preserve the exact wooden cabin with its green roof, all windows, the dock, the small right-side wooden fence, and the yellow canoe with its reflection. Retain the green roof and its matching reflection; do not replace the cabin. Update the reflected trees and mountains to match their snow cover. Keep the same composition, mountains, blue sky and realistic photographic lighting. Do not add foreground land, snowbanks, ice, paths, rocks or additional objects; snow belongs only on the existing land and tree branches.",
          "image": "assets/images/cabin-step-3-winter.webp",
          "seed": 312213,
          "cfg": 2.25,
          "steps": 50
        }
      ],
      "video": "assets/video/cabin-winter.mp4",
      "stepDuration": 5
    },
    {
      "id": "cactus-splash",
      "shortTitle": "Water & cactus",
      "title": "An unexpected splash",
      "description": "A fruit becomes a cactus. A small bloom and a new backdrop complete the still life.",
      "category": "Creative edits",
      "sourceDataset": "REDEdit-Bench",
      "sourceNote": "The source image is from REDEdit-Bench. All 3 edits are generated with the same Lens-MoRE checkpoint.",
      "steps": [
        {
          "label": "Original",
          "prompt": "Source image from REDEdit-Bench.",
          "image": "assets/images/sequence-cactus-splash-step-0.webp",
          "modelLabel": "REDEdit-Bench source image",
          "outputNote": "Benchmark source image, displayed at its original aspect ratio with web encoding."
        },
        {
          "label": "A surprising replacement",
          "prompt": "Replace the yellow-green fruit near the center-right of the image with a green cactus with visible spines, occupying approximately the same position and overall area. Remove the fruit skin and stem entirely, and do not add a pot. Keep the cactus suspended within the existing splash, allowing the water to wrap around and contact its surface naturally. Preserve the overall arrangement of airborne droplets and splashing water, making only the local adjustments needed where the water meets the cactus. Retain the dark, blurred gray background, close-up composition, and stronger illumination from the left, with shadows and wet highlights on the cactus consistent with the surrounding water.",
          "seed": 442011,
          "cfg": 2.25,
          "steps": 50,
          "image": "assets/images/sequence-cactus-splash-step-1.webp"
        },
        {
          "label": "A single bloom",
          "prompt": "Add one small vivid magenta cactus flower growing naturally from the top of the suspended green cactus. Preserve its shape and spines, every surrounding water splash and droplet, lighting and dark background. Do not add a pot.",
          "seed": 442012,
          "cfg": 2.25,
          "steps": 50,
          "image": "assets/images/sequence-cactus-splash-step-2.webp"
        },
        {
          "label": "An indigo backdrop",
          "prompt": "Change only the blurred dark gray background to a deep indigo-blue studio backdrop. Preserve the suspended green spiny cactus, its single magenta flower, all water splashes and droplets, lighting and framing.",
          "seed": 442013,
          "cfg": 2.25,
          "steps": 50,
          "image": "assets/images/sequence-cactus-splash-step-3.webp"
        }
      ],
      "video": "assets/video/sequence-cactus-splash.mp4",
      "thumbnail": "assets/images/sequence-cactus-splash-thumb.webp",
      "stepDuration": 5
    },
    {
      "id": "felt-penguin",
      "shortTitle": "Felt penguin",
      "title": "Softness, by design",
      "description": "From a wildlife photograph to a tactile wool miniature, with a soft pastel backdrop.",
      "category": "Creative edits",
      "sourceDataset": "GEditBench-v2",
      "sourceNote": "The source image is from GEditBench-v2. All 2 edits are generated with the same Lens-MoRE checkpoint.",
      "steps": [
        {
          "label": "Original",
          "prompt": "Source image from GEditBench-v2.",
          "image": "assets/images/sequence-felt-penguin-step-0.webp",
          "modelLabel": "GEditBench-v2 source image",
          "outputNote": "Benchmark source image, displayed at its original aspect ratio with web encoding."
        },
        {
          "label": "Needle-felted wool",
          "prompt": "Make the penguin look like a needle-felted wool toy, replacing its smooth feathered appearance with densely matted wool fibers, soft fuzzy edges, and gently rounded felted forms. Preserve its bowed posture, with its head tucked down toward the right side of its white belly, its black back and flippers, the visible orange beak, and orange feet resting on the icy ledge. Reproduce the black-and-white markings and small colored band on the left-side flipper as wool details in their existing locations. Keep the penguin’s overall silhouette, proportions, placement, and contact with the ice, allowing only subtle surface softening needed for the felted material. Leave the pale blue icy background, the upright ice formation at the right edge, the foreground water, and the original framing unchanged. Match the wool toy’s highlights and shadows to the existing light so that it remains naturally integrated into the photographed setting.",
          "seed": 442021,
          "cfg": 2.25,
          "steps": 50,
          "image": "assets/images/sequence-felt-penguin-step-1.webp"
        },
        {
          "label": "A pastel backdrop",
          "prompt": "Give the softly blurred distant background behind the needle-felted penguin a gentle pastel peach-pink to pale blue studio gradient. Keep the original blue-white icy ledge, the narrow ice formation cropped at the right edge, and the foreground water in the same shapes and positions. Retain the existing indistinct water reflections without adding a new sharply defined reflection. Preserve the complete fuzzy black-and-white penguin, its bowed posture, small orange beak and orange feet. This is a background palette edit only.",
          "seed": 512002,
          "cfg": 2.25,
          "steps": 50,
          "image": "assets/images/sequence-felt-penguin-step-2.webp"
        }
      ],
      "video": "assets/video/sequence-felt-penguin.mp4",
      "thumbnail": "assets/images/sequence-felt-penguin-thumb.webp",
      "stepDuration": 5
    },
    {
      "id": "lighthouse",
      "shortTitle": "Lighthouse",
      "title": "A coast, hand painted",
      "description": "Reinterpret a photograph as a painted coastal story, then bring a little color to the horizon.",
      "category": "Creative edits",
      "sourceDataset": "REDEdit-Bench",
      "sourceNote": "The source image is from REDEdit-Bench. All 2 edits are generated with the same Lens-MoRE checkpoint.",
      "steps": [
        {
          "label": "Original",
          "prompt": "Source image from REDEdit-Bench.",
          "image": "assets/images/sequence-lighthouse-step-0.webp",
          "modelLabel": "REDEdit-Bench source image",
          "outputNote": "Benchmark source image, displayed at its original aspect ratio with web encoding."
        },
        {
          "label": "A painted reinterpretation",
          "prompt": "Reinterpret this coastal photograph as a beautiful hand-painted animated-film background, using soft layered paint, warm pastel clouds and clear drawn contours. Preserve the overall composition of the red lighthouse on the left shore and the white beacon with a broad horizontal green band on the right breakwater. Keep the rocky breakwater, open water, distant shore and horizon in their recognizable positions. Allow small architectural details to be simplified or stylized to suit the illustration. Keep the scene free of boats for now.",
          "seed": 532001,
          "cfg": 2.25,
          "steps": 50,
          "image": "assets/images/sequence-lighthouse-step-1.webp"
        },
        {
          "label": "Red sails, far away",
          "prompt": "Add one small distant sailboat with bright red canvas sails to the open water between the two lighthouses, behind the foreground rocks. Keep the hand-painted illustration, both lighthouse silhouettes and colors, the right beacon's horizontal green band, the breakwater, clouds and horizon. Preserve the scale of the scene so the boat reads as a small faraway arrival.",
          "seed": 532002,
          "cfg": 2.25,
          "steps": 50,
          "image": "assets/images/sequence-lighthouse-step-2.webp"
        }
      ],
      "video": "assets/video/sequence-lighthouse.mp4",
      "thumbnail": "assets/images/sequence-lighthouse-thumb.webp",
      "stepDuration": 5
    },
    {
      "id": "wooden-horse",
      "shortTitle": "Wooden horse",
      "title": "Small objects, new stories",
      "description": "Three little wooden persimmons and a softly colored backdrop. A new setting for a hand-carved miniature.",
      "category": "Product",
      "sourceDataset": "GEditBench v2",
      "sourceNote": "The source image is from GEditBench v2. All 2 edits are generated with the same Lens-MoRE checkpoint.",
      "steps": [
        {
          "label": "Original",
          "prompt": "Source image from GEditBench v2.",
          "image": "assets/images/sequence-wooden-horse-step-0.webp",
          "modelLabel": "GEditBench v2 source image",
          "outputNote": "Benchmark source image, displayed at its original aspect ratio with web encoding."
        },
        {
          "label": "Three persimmons",
          "prompt": "Add exactly three small hand-carved wooden persimmon figurines to the empty tabletop on the left side of the horse. Arrange the three miniatures in one short row with a small gap between them so each fruit can be counted. Give each figurine flat chisel-cut facets, visible wood grain, matte orange paint and a carved olive-brown wooden calyx, matching the horse's wooden carving. Keep the horse and all its hooves fully visible. Preserve the horse's original colors, pose, size, and position, the tabletop and the brown background.",
          "seed": 472011,
          "cfg": 2.25,
          "steps": 50,
          "image": "assets/images/sequence-wooden-horse-step-1.webp"
        },
        {
          "label": "A teal backdrop",
          "prompt": "Change only the plain brown studio background behind the carved wooden horse to a softly lit muted teal backdrop. Preserve the exact white carved horse with its original red bridle, red saddlecloth and short red carved tassel, chestnut-brown mane and tail, gold ornaments, and exactly three orange wooden persimmon figurines. Keep the wooden tabletop, lighting and framing unchanged.",
          "seed": 502002,
          "cfg": 2.25,
          "steps": 50,
          "image": "assets/images/sequence-wooden-horse-step-2.webp"
        }
      ],
      "video": "assets/video/sequence-wooden-horse.mp4",
      "thumbnail": "assets/images/sequence-wooden-horse-thumb.webp",
      "stepDuration": 5
    },
    {
      "id": "cat-chair",
      "shortTitle": "Sunlit cat",
      "title": "The best seat in the sun",
      "description": "Move into the sunshine, then change the chair and cushion around a sleeping companion.",
      "category": "Animals",
      "sourceDataset": "GEditBench v2",
      "sourceNote": "The source image is from GEditBench v2. All 3 edits are generated with the same Lens-MoRE checkpoint.",
      "steps": [
        {
          "label": "Original",
          "prompt": "Source image from GEditBench v2.",
          "image": "assets/images/sequence-cat-chair-step-0.webp",
          "modelLabel": "GEditBench v2 source image",
          "outputNote": "Benchmark source image, displayed at its original aspect ratio with web encoding."
        },
        {
          "label": "A seat in the sun",
          "prompt": "Lift the single sleeping tabby from the floor and place it curled on the chair's horizontal seat, directly in front of the existing white cushion. Its entire body, paws and tail must be above the turquoise front seat rail, supported by the seat and lit by sunlight. Restore the floor and its natural shadow between the chair legs so there is one cat total. Retain the tabby's white and gray markings, curled sleeping posture, turquoise chair, white cushion, and surrounding porch.",
          "seed": 472031,
          "cfg": 2.25,
          "steps": 50,
          "image": "assets/images/sequence-cat-chair-step-1.webp"
        },
        {
          "label": "A sage-green chair",
          "prompt": "Recolor the exposed turquoise wood of the central chair to muted sage green. Limit the recoloring to its backrest slats, arms, seat rails and legs. Keep the separate out-of-focus post or chair parts at the extreme right edge turquoise. Preserve the sleeping tabby on the seat, the white cushion, the floor, and the sun and shadows.",
          "seed": 472032,
          "cfg": 2.25,
          "steps": 50,
          "image": "assets/images/sequence-cat-chair-step-2.webp"
        },
        {
          "label": "A softer cushion",
          "prompt": "Recolor only the existing white cushion immediately behind the sleeping tabby on the chair seat to soft blush pink. Retain its original contour, folds, fabric shading and cast shadows. Keep the same cat on the same chair seat with its pose and markings, the sage-green chair and the turquoise structure at the extreme right edge.",
          "seed": 472033,
          "cfg": 2.25,
          "steps": 50,
          "image": "assets/images/sequence-cat-chair-step-3.webp"
        }
      ],
      "video": "assets/video/sequence-cat-chair.mp4",
      "thumbnail": "assets/images/sequence-cat-chair-thumb.webp",
      "stepDuration": 5
    },
    {
      "id": "meadow",
      "shortTitle": "Meadow",
      "title": "A story in the meadow",
      "description": "A sheep takes its place beneath the tree. A little bell and a frosty morning follow.",
      "category": "Nature",
      "sourceDataset": "REDEdit-Bench",
      "sourceNote": "The source image is from REDEdit-Bench. All three edits are generated with the same Lens-MoRE checkpoint.",
      "steps": [
        {
          "label": "Original",
          "prompt": "Source image from REDEdit-Bench.",
          "image": "assets/images/sequence-meadow-step-0.webp",
          "modelLabel": "REDEdit-Bench source image",
          "outputNote": "Benchmark source image, displayed at its original aspect ratio with web encoding."
        },
        {
          "label": "A sheep in the meadow",
          "prompt": "Replace the deer with a sheep.",
          "seed": 432041,
          "cfg": 2.25,
          "steps": 50,
          "image": "assets/images/sequence-meadow-step-1.webp"
        },
        {
          "label": "A tiny bell",
          "prompt": "Add a narrow red fabric collar with one small brass bell around the sheep's neck. Keep the sheep's face, body, legs and position, tree and landscape unchanged.",
          "seed": 432042,
          "cfg": 2.25,
          "steps": 50,
          "image": "assets/images/sequence-meadow-step-2.webp"
        },
        {
          "label": "A frosty morning",
          "prompt": "Cover the grass with a light delicate layer of white morning frost, keeping the same ground contours and tree. Preserve the sheep and its narrow red collar with a small brass bell, its pose and all scene geometry.",
          "seed": 432043,
          "cfg": 2.25,
          "steps": 50,
          "image": "assets/images/sequence-meadow-step-3.webp"
        }
      ],
      "video": "assets/video/sequence-meadow.mp4",
      "thumbnail": "assets/images/sequence-meadow-thumb.webp",
      "stepDuration": 5
    },
    {
      "id": "pumpkin",
      "shortTitle": "Pumpkin",
      "title": "A little Halloween magic",
      "description": "A witch hat and a candlelit smile. Two instructions transform a familiar autumn scene.",
      "category": "Still life",
      "sourceDataset": "REDEdit-Bench",
      "sourceNote": "The source image is from REDEdit-Bench. All 2 edits are generated with the same Lens-MoRE checkpoint.",
      "steps": [
        {
          "label": "Original",
          "prompt": "Source image from REDEdit-Bench.",
          "image": "assets/images/sequence-pumpkin-step-0.webp",
          "modelLabel": "REDEdit-Bench source image",
          "outputNote": "Benchmark source image, displayed at its original aspect ratio with web encoding."
        },
        {
          "label": "A witch hat",
          "prompt": "Put a witch hat on the jack-o-lantern.",
          "seed": 432051,
          "cfg": 2.25,
          "steps": 50,
          "image": "assets/images/sequence-pumpkin-step-1.webp"
        },
        {
          "label": "Light from within",
          "prompt": "Light a candle inside the hollow jack-o-lantern so a soft warm amber light shines from its existing carved eyes and mouth. Preserve the carved face shapes, black witch hat, orange pumpkin, wood table and background.",
          "seed": 432052,
          "cfg": 2.25,
          "steps": 50,
          "image": "assets/images/sequence-pumpkin-step-2.webp"
        }
      ],
      "video": "assets/video/sequence-pumpkin.mp4",
      "thumbnail": "assets/images/sequence-pumpkin-thumb.webp",
      "stepDuration": 5
    },
    {
      "id": "manicure",
      "shortTitle": "Manicure",
      "title": "Winter at your fingertips",
      "description": "Snowflake patterns, burgundy polish and a delicate silver finish. Small details, carried from one edit to the next.",
      "category": "Product",
      "sourceDataset": "REDEdit-Bench",
      "sourceNote": "The source image is from REDEdit-Bench. All 3 edits are generated with the same Lens-MoRE checkpoint.",
      "steps": [
        {
          "label": "Original",
          "prompt": "Source image from REDEdit-Bench.",
          "image": "assets/images/sequence-manicure-step-0.webp",
          "modelLabel": "REDEdit-Bench source image",
          "outputNote": "Benchmark source image, displayed at its original aspect ratio with web encoding."
        },
        {
          "label": "Snowflake nails",
          "prompt": "Add one small, fine white six-branched snowflake centered on each of the four visible pale-pink nails. Leave a clear pink margin around each motif so every line stays completely inside its nail. Keep all original nail contours, tiny nail gems, fingers, and gold star-and-diamond ring.",
          "seed": 452001,
          "cfg": 2.25,
          "steps": 50,
          "image": "assets/images/sequence-manicure-step-1.webp"
        },
        {
          "label": "A deeper shade",
          "prompt": "Recolor only the pale pink polish on the four nail plates to dark burgundy. Keep each small white snowflake wholly within its original nail and preserve its size and position. Preserve the skin tones, gold star-and-diamond ring, flowers, and framing.",
          "seed": 452002,
          "cfg": 2.25,
          "steps": 50,
          "image": "assets/images/sequence-manicure-step-2.webp"
        },
        {
          "label": "A silver finish",
          "prompt": "Recolor only the exposed yellow-gold metal of the existing delicate ring to polished cool silver. Keep the original star-shaped setting, each small clear stone, pavé arrangement, thin band silhouette, and placement. Preserve the nails and rest of the photo.",
          "seed": 452003,
          "cfg": 2.25,
          "steps": 50,
          "image": "assets/images/sequence-manicure-step-3.webp"
        }
      ],
      "video": "assets/video/sequence-manicure.mp4",
      "thumbnail": "assets/images/sequence-manicure-thumb.webp",
      "stepDuration": 5
    },
    {
      "id": "neon",
      "shortTitle": "Neon",
      "title": "After hours",
      "description": "Change the message, recolor its border and let the rain fall.",
      "category": "Design",
      "sourceDataset": "REDEdit-Bench",
      "sourceNote": "The source image is from REDEdit-Bench. All three edits are generated with the same Lens-MoRE checkpoint.",
      "steps": [
        {
          "label": "Original",
          "prompt": "Source image from REDEdit-Bench.",
          "image": "assets/images/sequence-neon-step-0.webp",
          "modelLabel": "REDEdit-Bench source image",
          "outputNote": "Benchmark source image, displayed at its original aspect ratio with web encoding."
        },
        {
          "label": "Closed for the night",
          "prompt": "Change the neon sign text from OPEN to CLOSED.",
          "seed": 432021,
          "cfg": 2.25,
          "steps": 50,
          "image": "assets/images/sequence-neon-step-1.webp"
        },
        {
          "label": "A violet outline",
          "prompt": "Recolor only the three-sided cyan outer tube to vivid violet purple. The six letters C L O S E D must remain glowing orange-yellow, exactly the same color, brightness, and shape as in the input. Retain the sign mounting, glass, crop and perspective.",
          "seed": 452022,
          "cfg": 2.25,
          "steps": 50,
          "image": "assets/images/sequence-neon-step-2.webp"
        },
        {
          "label": "Rain on the window",
          "prompt": "Add small realistic raindrops and a few thin water trails on the window glass in front of the neon sign. Keep the orange word CLOSED completely readable with exactly those six letters. Preserve the violet border, sign perspective and surrounding architecture.",
          "seed": 452023,
          "cfg": 2.25,
          "steps": 50,
          "image": "assets/images/sequence-neon-step-3.webp"
        }
      ],
      "video": "assets/video/sequence-neon.mp4",
      "thumbnail": "assets/images/sequence-neon-thumb.webp",
      "stepDuration": 5
    },
    {
      "id": "great-wall",
      "shortTitle": "Great Wall",
      "title": "A different destination",
      "description": "A new destination, a golden sweater and the last light of the day.",
      "category": "Travel",
      "sourceDataset": "REDEdit-Bench",
      "sourceNote": "The source image is from REDEdit-Bench. All 3 edits are generated with the same Lens-MoRE checkpoint.",
      "steps": [
        {
          "label": "Original",
          "prompt": "Source image from REDEdit-Bench.",
          "image": "assets/images/sequence-great-wall-step-0.webp",
          "modelLabel": "REDEdit-Bench source image",
          "outputNote": "Benchmark source image, displayed at its original aspect ratio with web encoding."
        },
        {
          "label": "A view of the Great Wall",
          "prompt": "Replace the background with the Great Wall, keeping the foreground person unchanged.",
          "seed": 432011,
          "cfg": 2.25,
          "steps": 50,
          "image": "assets/images/sequence-great-wall-step-1.webp"
        },
        {
          "label": "A golden sweater",
          "prompt": "Replace only the existing visible white fabric with fine mustard-yellow knit. Follow the current shoulder and sleeve outline exactly, retaining the same amount of visible white railing. Preserve the exact arm position, hair, wall, and framing.",
          "seed": 452012,
          "cfg": 2.25,
          "steps": 50,
          "image": "assets/images/sequence-great-wall-step-2.webp"
        },
        {
          "label": "Sunset over the wall",
          "prompt": "Change the scene lighting to a warm late-afternoon sunset with a softly peach sky and warm light on the distant Great Wall. Preserve the woman's mustard-yellow sweater, hairstyle, pose, railing and all landscape geometry.",
          "seed": 452013,
          "cfg": 2.25,
          "steps": 50,
          "image": "assets/images/sequence-great-wall-step-3.webp"
        }
      ],
      "video": "assets/video/sequence-great-wall.mp4",
      "thumbnail": "assets/images/sequence-great-wall-thumb.webp",
      "stepDuration": 5
    },
    {
      "id": "cocktail",
      "shortTitle": "Cocktail",
      "title": "A fresh twist",
      "description": "Fresh mint, a blood-orange garnish and a natural cork coaster.",
      "category": "Food",
      "sourceDataset": "GEditBench v2",
      "sourceNote": "The source image is from GEditBench v2. All 3 edits are generated with the same Lens-MoRE checkpoint.",
      "steps": [
        {
          "label": "Original",
          "prompt": "Source image from GEditBench v2.",
          "image": "assets/images/sequence-cocktail-step-0.webp",
          "modelLabel": "GEditBench v2 source image",
          "outputNote": "Benchmark source image, displayed at its original aspect ratio with web encoding."
        },
        {
          "label": "Fresh mint",
          "prompt": "Replace the rosemary in the cocktail with mint leaves.",
          "seed": 432071,
          "cfg": 2.25,
          "steps": 50,
          "image": "assets/images/sequence-cocktail-step-1.webp"
        },
        {
          "label": "A blood-orange garnish",
          "prompt": "Add one thin blood-orange wheel clipped naturally over the right glass rim. Its cut flesh is distinctly ruby red to burgundy across most segments, with translucent crimson backlighting, a thin orange rind and pale pith. Keep all existing mint, ice, yellow drink, glass, coaster and background.",
          "seed": 462022,
          "cfg": 2.25,
          "steps": 50,
          "image": "assets/images/sequence-cocktail-step-2.webp"
        },
        {
          "label": "Natural cork",
          "prompt": "Replace only the dark round coaster under the cocktail glass with a round light natural cork coaster of the same size. Preserve the glass, drink, ice, mint leaves and blood-orange slice.",
          "seed": 462023,
          "cfg": 2.25,
          "steps": 50,
          "image": "assets/images/sequence-cocktail-step-3.webp"
        }
      ],
      "video": "assets/video/sequence-cocktail.mp4",
      "thumbnail": "assets/images/sequence-cocktail-thumb.webp",
      "stepDuration": 5
    },
    {
      "id": "patisserie",
      "shortTitle": "Pâtisserie",
      "title": "The finishing touch",
      "description": "Simplify the garnish, change the glaze and add a fresh finishing touch.",
      "category": "Food",
      "sourceDataset": "REDEdit-Bench",
      "sourceNote": "The source image is from REDEdit-Bench. All three edits are generated with the same Lens-MoRE checkpoint.",
      "steps": [
        {
          "label": "Original",
          "prompt": "Source image from REDEdit-Bench.",
          "image": "assets/images/sequence-patisserie-step-0.webp",
          "modelLabel": "REDEdit-Bench source image",
          "outputNote": "Benchmark source image, displayed at its original aspect ratio with web encoding."
        },
        {
          "label": "Remove the cream",
          "prompt": "Remove only the crossed white cream sticks. Keep the original small pale purple flower and its visible green base exactly where they are on the dessert. Reveal the caramel glaze behind the removed sticks. Keep the round dome, glaze highlights, crumb base, gold support, plate and fork.",
          "seed": 452031,
          "cfg": 2.25,
          "steps": 50,
          "image": "assets/images/sequence-patisserie-step-1.webp"
        },
        {
          "label": "Dark chocolate glaze",
          "prompt": "On the repaired step-1 input, change only the dome’s golden caramel glaze to a deep glossy chocolate-brown glaze. Preserve the exact existing pale purple flower, its petals, position and green base, plus the dessert contour, highlights, crumb base, gold support, plate and fork.",
          "seed": 452032,
          "cfg": 2.25,
          "steps": 50,
          "image": "assets/images/sequence-patisserie-step-2.webp"
        },
        {
          "label": "Three raspberries",
          "prompt": "Add exactly three small distinct red raspberries to the white plate left of the dessert. Arrange them in a clearly separated triangle, one toward the back and two toward the front, with space between each berry and away from the fork. There must be exactly three berries total and no other new garnish. Preserve the chocolate dome, existing pale purple flower, plate, and lighting.",
          "seed": 452033,
          "cfg": 2.25,
          "steps": 50,
          "image": "assets/images/sequence-patisserie-step-3.webp"
        }
      ],
      "video": "assets/video/sequence-patisserie.mp4",
      "thumbnail": "assets/images/sequence-patisserie-thumb.webp",
      "stepDuration": 5
    },
    {
      "id": "birthday",
      "shortTitle": "Birthday",
      "title": "Make a wish",
      "description": "Add the year, light four candles and make a wish.",
      "category": "Food",
      "sourceDataset": "GEditBench v2",
      "sourceNote": "The source image is from GEditBench v2. All three edits are generated with the same Lens-MoRE checkpoint.",
      "steps": [
        {
          "label": "Original",
          "prompt": "Source image from GEditBench v2.",
          "image": "assets/images/sequence-birthday-step-0.webp",
          "modelLabel": "GEditBench v2 source image",
          "outputNote": "Benchmark source image, displayed at its original aspect ratio with web encoding."
        },
        {
          "label": "Hello, 2026",
          "prompt": "Add gold number candles 2026 on the cake.",
          "seed": 432121,
          "cfg": 2.25,
          "steps": 50,
          "image": "assets/images/sequence-birthday-step-1.webp"
        },
        {
          "label": "Four little flames",
          "prompt": "Light the four existing gold number candles 2026 on the cake. Add exactly one small realistic candle flame to the wick of each of the four numbers. Preserve the exact digits 2 0 2 6, their arrangement, the white horse decoration, yellow flowers and chocolate cake.",
          "seed": 432122,
          "cfg": 2.25,
          "steps": 50,
          "image": "assets/images/sequence-birthday-step-2.webp"
        },
        {
          "label": "Time for a wish",
          "prompt": "Dim the room to a cozy evening, keeping the four gold number candles 2026 burning with exactly four small warm flames. Preserve the four readable digits 2 0 2 6, horse decoration, yellow flowers and the cake shape and camera angle.",
          "seed": 432123,
          "cfg": 2.25,
          "steps": 50,
          "image": "assets/images/sequence-birthday-step-3.webp"
        }
      ],
      "video": "assets/video/sequence-birthday.mp4",
      "thumbnail": "assets/images/sequence-birthday-thumb.webp",
      "stepDuration": 5
    },
    {
      "id": "dining",
      "shortTitle": "Dining",
      "title": "An occasion, reimagined",
      "description": "Clear the corner, then bring sage-green details to the table. A fresh take on a festive room.",
      "category": "Interiors",
      "sourceDataset": "REDEdit-Bench",
      "sourceNote": "The source image is from REDEdit-Bench. All 2 edits are generated with the same Lens-MoRE checkpoint.",
      "steps": [
        {
          "label": "Original",
          "prompt": "Source image from REDEdit-Bench.",
          "image": "assets/images/sequence-dining-step-0.webp",
          "modelLabel": "REDEdit-Bench source image",
          "outputNote": "Benchmark source image, displayed at its original aspect ratio with web encoding."
        },
        {
          "label": "Make room",
          "prompt": "Remove the Christmas tree.",
          "seed": 432061,
          "cfg": 2.25,
          "steps": 50,
          "image": "assets/images/sequence-dining-step-1.webp"
        },
        {
          "label": "Sage-green candles",
          "prompt": "Change only the tall slender white taper candles on the dining table to muted sage green wax. Keep every candle's shape, height and location. Preserve the shorter thick white candles, glass holders, tableware and empty corner in the background.",
          "seed": 432062,
          "cfg": 2.25,
          "steps": 50,
          "image": "assets/images/sequence-dining-step-2.webp"
        }
      ],
      "video": "assets/video/sequence-dining.mp4",
      "thumbnail": "assets/images/sequence-dining-thumb.webp",
      "stepDuration": 5
    },
    {
      "id": "timber-house",
      "shortTitle": "Timber house",
      "title": "Warmth in winter",
      "description": "Snow outside, warm light within. Turn a summer house into a welcoming winter retreat.",
      "category": "Architecture",
      "sourceDataset": "GEditBench v2",
      "sourceNote": "The source image is from GEditBench v2. All 2 edits are generated with the same Lens-MoRE checkpoint.",
      "steps": [
        {
          "label": "Original",
          "prompt": "Source image from GEditBench v2.",
          "image": "assets/images/sequence-timber-house-step-0.webp",
          "modelLabel": "GEditBench v2 source image",
          "outputNote": "Benchmark source image, displayed at its original aspect ratio with web encoding."
        },
        {
          "label": "Let it snow",
          "prompt": "Change the season to winter with snow covering everything.",
          "seed": 432091,
          "cfg": 2.25,
          "steps": 50,
          "image": "assets/images/sequence-timber-house-step-1.webp"
        },
        {
          "label": "Welcome home",
          "prompt": "Turn on warm amber lights inside the wooden house so its existing window panes glow softly from within. Preserve the positions and shapes of all windows, wood siding, snow-covered roof, ground, stone foundation and trees.",
          "seed": 432092,
          "cfg": 2.25,
          "steps": 50,
          "image": "assets/images/sequence-timber-house-step-2.webp"
        }
      ],
      "video": "assets/video/sequence-timber-house.mp4",
      "thumbnail": "assets/images/sequence-timber-house-thumb.webp",
      "stepDuration": 5
    },
    {
      "id": "office-walk",
      "shortTitle": "Office walk",
      "title": "A change of direction",
      "description": "Turn around, change the blouse and add a backpack for the walk ahead.",
      "category": "People",
      "sourceDataset": "GEditBench v2",
      "sourceNote": "The source image is from GEditBench v2. All 3 edits are generated with the same Lens-MoRE checkpoint.",
      "steps": [
        {
          "label": "Original",
          "prompt": "Source image from GEditBench v2.",
          "image": "assets/images/sequence-office-walk-step-0.webp",
          "modelLabel": "GEditBench v2 source image",
          "outputNote": "Benchmark source image, displayed at its original aspect ratio with web encoding."
        },
        {
          "label": "A new direction",
          "prompt": "Turn the same woman around so she is walking naturally away from the camera down the same office corridor. Preserve her blonde hair, light-blue blouse, jeans and white sneakers. She still carries the same slim gray tablet tucked under her left forearm, with the tablet's thin edge visible beside her left hip from behind. Keep the original glass wall, pendant lights, wood floor, plants and chairs in place.",
          "seed": 472001,
          "cfg": 2.25,
          "steps": 50,
          "image": "assets/images/sequence-office-walk-step-1.webp"
        },
        {
          "label": "A burgundy blouse",
          "prompt": "Recolor only the woman's existing light-blue blouse to deep burgundy red. Keep the same folds, sleeves and shirt silhouette. Preserve her back-facing stride, blonde hair, jeans, white sneakers, the slim gray tablet carried under her left forearm, and the entire office corridor.",
          "seed": 472002,
          "cfg": 2.25,
          "steps": 50,
          "image": "assets/images/sequence-office-walk-step-2.webp"
        },
        {
          "label": "Ready to go",
          "prompt": "Add a small black leather backpack centered on the back of the burgundy blouse, with two slim straps over her shoulders. Preserve her exact stride, blonde hair, clothing, white sneakers, and the slim gray tablet already under her left forearm, with its edge visible beside the hip. Preserve the framing and all of the office corridor.",
          "seed": 472003,
          "cfg": 2.25,
          "steps": 50,
          "image": "assets/images/sequence-office-walk-step-3.webp"
        }
      ],
      "video": "assets/video/sequence-office-walk.mp4",
      "thumbnail": "assets/images/sequence-office-walk-thumb.webp",
      "stepDuration": 5
    }
  ],
  "edits": [
    {
      "id": "portrait-1",
      "title": "Lettering that follows the fabric",
      "category": "Typography",
      "before": "assets/images/portrait-1-before.webp",
      "after": "assets/images/portrait-1-after.webp",
      "width": 1280,
      "height": 1280,
      "prompt": "Edit the olive script on the beanie's folded front cuff, replacing 'Lens' with 'Lens-1.5'. Preserve the original 'Lens' lettering style while incorporating '-1.5' into a unified design in the same olive tone. Keep the decorative curved underline and adapt its length beneath the complete replacement wording. The new text should conform to the soft rounded hat surface, with the knit grain, stroke texture, and local light and shadow remaining consistent across both the original letters and the added characters. Maintain the cream fabric and the shape and position of the hat. Preserve the rest of the photographed scene, including the woman's face, calm expression, long straight hair, black hoodie and seated upper-body pose, as well as the daylight, window frames, concrete pillar, gray wall scribbles, and partial furnishings behind her.",
      "seed": 61033,
      "steps": 50,
      "cfg": 2.25
    },
    {
      "id": "portrait-2",
      "title": "A new look for the portrait",
      "category": "Restyling",
      "before": "assets/images/portrait-2-before.webp",
      "after": "assets/images/portrait-2-after.webp",
      "width": 1280,
      "height": 1280,
      "prompt": "Turn this image into a tightly framed, front-facing business headshot of the same man against a smooth medium-blue studio background. Exchange the hooded blue sweatshirt for a dark navy jacket, white collared dress shirt, and a neatly tied navy necktie. Uncover his entire curly hairstyle and ears by removing the hood, and lower the raised hand out of the composition. Show only his head, shoulders, and upper chest, with a centered face and level shoulders. Close his mouth into a mild, relaxed smile while preserving his direct gaze. Eliminate the visible grassland and sky, and use soft, balanced lighting across the face and suit. Retain his distinctive face, fair skin, greenish eyes, golden-brown curls, and short reddish-brown beard and mustache, including realistic skin texture and individual strands of hair.",
      "seed": 61095,
      "steps": 50,
      "cfg": 2.25
    },
    {
      "id": "snoopy-stitch",
      "title": "From Snoopy to Stitch",
      "category": "Characters",
      "before": "assets/images/snoopy-reference.webp",
      "after": "assets/images/stitch-selected.webp",
      "width": 1280,
      "height": 1280,
      "beforeLabel": "Reference",
      "afterLabel": "Iterative result",
      "promptLabel": "Editing task",
      "prompt": "Reimagine the woodland camping collection with Stitch characters and branding. Preserve the camping theme, product arrangement and warm outdoor setting, while refining the printed artwork, lettering and canvas materials.",
      "steps": 50,
      "cfg": 2.25,
      "outputNote": "Selected iterative result using Lens-MoRE regional edits, reference artwork transfer, compositing, and local boundary cleanup. This is a curated multi-stage edit, not a single unprocessed model output."
    },
    {
      "id": "teaser-title",
      "title": "A new title, in place",
      "category": "Typography",
      "before": "assets/images/teaser-before.webp",
      "after": "assets/images/teaser-after.webp",
      "width": 1920,
      "height": 1088,
      "prompt": "Edit the supplied cinematic product image by changing only the large white title in the lower-right corner. Replace the entire existing title, \"Microsoft Lens\", with the exact text \"Microsoft-lens-MoRE\". Use precisely this capitalization and both ordinary hyphens: Microsoft-lens-MoRE. Render it as one clean, continuous line, with no extra spaces, missing letters, duplicated characters, quotation marks, or additional words.\n\nMatch the original bold white sans-serif typography, solid white fill, crisp smooth letter edges, baseline, and lower-right alignment. Keep comfortable right and bottom margins. Since the new title is longer, extend the line toward the left and reduce its font size only as much as necessary to keep the complete title legible and inside the image. Completely replace the old lettering without leaving fragments or ghost outlines. Maintain the natural background behind and around the title.\n\nPreserve the original composition and every other visual element: the floating black camera lens, its concentric metallic rings and vivid optical reflections, the illuminated circular pedestal, transparent holographic panels, colorful neon light trails, turquoise alpine lake, green valleys, villages, forests, snow-covered mountains, rocks, and vegetation. Retain the same camera viewpoint, proportions, depth, sunlight, shadows, color grading, material textures, and photorealistic detail. Add no other text, logos, watermarks, or decorative elements.",
      "seed": 61201202,
      "steps": 50,
      "cfg": 2.25
    },
    {
      "id": "cafe-1",
      "title": "Make the mug blue",
      "category": "Color",
      "before": "assets/images/cafe-step-0.webp",
      "after": "assets/images/cafe-step-1.webp",
      "prompt": "Change only the red ceramic coffee mug to a rich cobalt blue. Keep the same mug shape, handle, black coffee, white saucer, wooden table, daisies, window and green garden. Preserve the composition and natural lighting.",
      "seed": 212021,
      "cfg": 2.25,
      "steps": 50
    },
    {
      "id": "cafe-2",
      "title": "Add a croissant",
      "category": "Objects",
      "before": "assets/images/cafe-step-1.webp",
      "after": "assets/images/cafe-step-2.webp",
      "prompt": "Add a golden freshly baked croissant on a small white ceramic plate on the empty right side of the wooden table, next to the blue coffee mug. Keep the blue mug, its white saucer, the daisies, the window and the green garden unchanged. Preserve the camera angle and lighting.",
      "seed": 212022,
      "cfg": 2.25,
      "steps": 50
    },
    {
      "id": "cafe-3",
      "title": "Let it snow outside",
      "category": "Environment",
      "before": "assets/images/cafe-step-2.webp",
      "after": "assets/images/cafe-step-3.webp",
      "prompt": "Change the garden outside the window into a peaceful winter scene with snow covering the ground and tree branches. Keep the indoor cafe scene unchanged, including the cobalt blue mug, the coffee, both white dishes, the golden croissant, the vase with white daisies and the wooden table. Maintain the same window frame and camera composition.",
      "seed": 212023,
      "cfg": 2.25,
      "steps": 50
    },
    {
      "id": "cabin-1",
      "title": "Make the roof green",
      "category": "Color",
      "before": "assets/images/cabin-step-0.webp",
      "after": "assets/images/cabin-step-1.webp",
      "prompt": "Change the red roof of the wooden cabin to a deep forest green roof. Update the roof color in the water reflection accordingly. Keep the wooden cabin walls, surrounding pine trees, lake, mountains and blue sky unchanged.",
      "seed": 212121,
      "cfg": 2.25,
      "steps": 50
    },
    {
      "id": "cabin-2",
      "title": "Add a yellow canoe",
      "category": "Objects",
      "before": "assets/images/cabin-step-1.webp",
      "after": "assets/images/cabin-step-2.webp",
      "prompt": "Add one small bright yellow canoe floating on the calm lake in the foreground toward the left. The canoe is empty and casts a realistic reflection. Keep the wooden cabin with its dark green roof, all trees, the mountains and the same lighting and composition.",
      "seed": 212122,
      "cfg": 2.25,
      "steps": 50
    },
    {
      "id": "cabin-3",
      "title": "Turn summer into winter",
      "category": "Environment",
      "before": "assets/images/cabin-step-2.webp",
      "after": "assets/images/cabin-step-3-winter.webp",
      "prompt": "Transform only the mountains, existing land and trees in this photograph to winter. Every tree along both shores and behind the cabin must have a clear, natural coating of white snow on its branches. Cover the original mountain slopes and the narrow original right-hand grassy bank with snow. Keep all original water regions completely open water: the lake fills the foreground to the bottom edge, with the same shoreline positions and the same visible lakebed. Preserve the exact wooden cabin with its green roof, all windows, the dock, the small right-side wooden fence, and the yellow canoe with its reflection. Retain the green roof and its matching reflection; do not replace the cabin. Update the reflected trees and mountains to match their snow cover. Keep the same composition, mountains, blue sky and realistic photographic lighting. Do not add foreground land, snowbanks, ice, paths, rocks or additional objects; snow belongs only on the existing land and tree branches.",
      "seed": 312213,
      "cfg": 2.25,
      "steps": 50
    }
  ],
  "generations": [
    {
      "id": "mjhq-sofa-2",
      "title": "A room in bloom",
      "category": "Indoor",
      "image": "assets/images/mjhq-sofa-2.webp",
      "prompt": "a red sofa in a room, in the style of vibrant florals, dramatic use of shadows, rug, handcrafted designs, detailed monochrome, romantic chiaroscuro",
      "seed": 412091,
      "cfg": 5.0,
      "steps": 50,
      "width": 1024,
      "height": 1024,
      "dataset": "MJHQ-30K",
      "datasetId": "44891f4c69e3f6c6f18f98b11e9aecaba33ef567",
      "outputNote": "Generated with Lens-MoRE from an original MJHQ-30K prompt. Category: indoor. Dataset ID: 44891f4c69e3f6c6f18f98b11e9aecaba33ef567.\nModel output, displayed with lossless web encoding. No content retouching."
    },
    {
      "id": "mjhq-fox-2",
      "title": "A fox at sunset",
      "category": "Animals",
      "image": "assets/images/mjhq-fox-2.webp",
      "prompt": "A closeup portrait of a red fox in a swedish forrest at sunset life style stock image popular no text prompt trend. pinterest contest winner ",
      "seed": 412001,
      "cfg": 5.0,
      "steps": 50,
      "width": 1024,
      "height": 1024,
      "dataset": "MJHQ-30K",
      "datasetId": "06e4e07a22f3e943b7400510b8a3fcb7a074cfd4",
      "outputNote": "Generated with Lens-MoRE from an original MJHQ-30K prompt. Category: animals. Dataset ID: 06e4e07a22f3e943b7400510b8a3fcb7a074cfd4.\nModel output, displayed with lossless web encoding. No content retouching."
    },
    {
      "id": "mjhq-poppies-2",
      "title": "A field in watercolor",
      "category": "Art",
      "image": "assets/images/mjhq-poppies-2.webp",
      "prompt": "watercolor painting of a poppies field, in the style of david mould, mandy disher, bucolic landscapes, emilia wilk, white and pink, light indigo and yellow, spectacular backdrops, sunset, flashes of sun ",
      "seed": 412021,
      "cfg": 5.0,
      "steps": 50,
      "width": 1024,
      "height": 1024,
      "dataset": "MJHQ-30K",
      "datasetId": "7b0ad839e741852b6d028dbde17df4330c6d6ab6",
      "outputNote": "Generated with Lens-MoRE from an original MJHQ-30K prompt. Category: art. Dataset ID: 7b0ad839e741852b6d028dbde17df4330c6d6ab6.\nModel output, displayed with lossless web encoding. No content retouching."
    },
    {
      "id": "mjhq-portrait-1",
      "title": "In natural light",
      "category": "People",
      "image": "assets/images/mjhq-portrait-1.webp",
      "prompt": "portrait of a young africanamerican woman with long black, wavy hair, Americana, cinematic photography, 8k, Fuji film, wide angle lens, highly detailed ",
      "seed": 412150,
      "cfg": 5.0,
      "steps": 50,
      "width": 1024,
      "height": 1024,
      "dataset": "MJHQ-30K",
      "datasetId": "22195d369c2c6ca4967bdef9e4beec35e1b74352",
      "outputNote": "Generated with Lens-MoRE from an original MJHQ-30K prompt. Category: people. Dataset ID: 22195d369c2c6ca4967bdef9e4beec35e1b74352.\nModel output, displayed with lossless web encoding. No content retouching."
    },
    {
      "id": "mjhq-mango-1",
      "title": "An afternoon treat",
      "category": "Food",
      "image": "assets/images/mjhq-mango-1.webp",
      "prompt": "In a luxurious cafe, there is an appetizing mango cake on a white plate with a gold plate on the table, and there is a hot tea next to it. Overall, this luxurious cafe is so cozy with sunlight shining through. Overall, the lighting is brightly arranged, and it has a bright image, and it is a cafe that seems to be in the Mediterranean Sea.Image is Instagram size ",
      "seed": 412070,
      "cfg": 5.0,
      "steps": 50,
      "width": 1024,
      "height": 1024,
      "dataset": "MJHQ-30K",
      "datasetId": "5433f7f0ef73811aa5b0aa6b251c7dab1c26d7a6",
      "outputNote": "Generated with Lens-MoRE from an original MJHQ-30K prompt. Category: food. Dataset ID: 5433f7f0ef73811aa5b0aa6b251c7dab1c26d7a6.\nModel output, displayed with lossless web encoding. No content retouching."
    },
    {
      "id": "mjhq-winter-fashion-2",
      "title": "Winter in green",
      "category": "Fashion",
      "image": "assets/images/mjhq-winter-fashion-2.webp",
      "prompt": "witchy woman wearing a green coat with long red hair, pagan, witchy aesthetic, winter time with snow and cold weather, trees barren with berries in the snow, next to frozen river. photography ",
      "seed": 412051,
      "cfg": 5.0,
      "steps": 50,
      "width": 1024,
      "height": 1024,
      "dataset": "MJHQ-30K",
      "datasetId": "a98f5afa0cd0caf39b08c95991f8461b3fe17ee5",
      "outputNote": "Generated with Lens-MoRE from an original MJHQ-30K prompt. Category: fashion. Dataset ID: a98f5afa0cd0caf39b08c95991f8461b3fe17ee5.\nModel output, displayed with lossless web encoding. No content retouching."
    },
    {
      "id": "mjhq-lily-2",
      "title": "Lily of the valley",
      "category": "Plants",
      "image": "assets/images/mjhq-lily-2.webp",
      "prompt": "an amazing bouquet of lily of the valley, cinéma, incroyablement détaillé, netteté, détails, photo hyper réaliste, film de grain couleur, objectif Leica SummicronM 35 f2 ASPH, 4k",
      "seed": 412171,
      "cfg": 5.0,
      "steps": 50,
      "width": 1024,
      "height": 1024,
      "dataset": "MJHQ-30K",
      "datasetId": "effb2bc6aa4739d0bc6d80a59adbe7cd4d4425b2",
      "outputNote": "Generated with Lens-MoRE from an original MJHQ-30K prompt. Category: plants. Dataset ID: effb2bc6aa4739d0bc6d80a59adbe7cd4d4425b2.\nModel output, displayed with lossless web encoding. No content retouching."
    },
    {
      "id": "mjhq-rolls-1",
      "title": "A machine out of time",
      "category": "Vehicles",
      "image": "assets/images/mjhq-rolls-1.webp",
      "prompt": "stunning steamunk classic rollsroyce car, Beautiful Lighting, Car Photography, Impressive, HD, 8k octane, HDr ",
      "seed": 412180,
      "cfg": 5.0,
      "steps": 50,
      "width": 1024,
      "height": 1024,
      "dataset": "MJHQ-30K",
      "datasetId": "c76f6908bd44671372264539a6ad0f7a7d5dfa70",
      "outputNote": "Generated with Lens-MoRE from an original MJHQ-30K prompt. Category: vehicles. Dataset ID: c76f6908bd44671372264539a6ad0f7a7d5dfa70.\nModel output, displayed with lossless web encoding. No content retouching."
    },
    {
      "id": "mjhq-owl-1",
      "title": "A little owl",
      "category": "Animals",
      "image": "assets/images/mjhq-owl-1.webp",
      "prompt": "Pixar animation, little brown and white fluffy soft owl toy, sitting, ultra detailed, sky blue and golden details, 8k bright front lighting, fine luster, ultra detail, hyper  detailed 3D rendering s750, ",
      "seed": 412010,
      "cfg": 5.0,
      "steps": 50,
      "width": 1024,
      "height": 1024,
      "dataset": "MJHQ-30K",
      "datasetId": "88cfb1fc0cf84d6d4d8158a0f67421ef6b6dc46d",
      "outputNote": "Generated with Lens-MoRE from an original MJHQ-30K prompt. Category: animals. Dataset ID: 88cfb1fc0cf84d6d4d8158a0f67421ef6b6dc46d.\nModel output, displayed with lossless web encoding. No content retouching."
    },
    {
      "id": "mjhq-hotspring-2",
      "title": "The golden hour",
      "category": "Landscape",
      "image": "assets/images/mjhq-hotspring-2.webp",
      "prompt": "A natural mountain hot spring , a colorful animated movie background , a key visual , a bamboo , a cherry blossom tree , a golden hour , a fantastic digital painting by makoto shinkai and james gurney , trendy on artstation , very detailed5 anime5 dusk5 sunlight4.1 cyan1 white2.4 ",
      "seed": 412111,
      "cfg": 5.0,
      "steps": 50,
      "width": 1024,
      "height": 1024,
      "dataset": "MJHQ-30K",
      "datasetId": "5457014f958c9ee9b9a735767f2976e769ea94f2",
      "outputNote": "Generated with Lens-MoRE from an original MJHQ-30K prompt. Category: landscape. Dataset ID: 5457014f958c9ee9b9a735767f2976e769ea94f2.\nModel output, displayed with lossless web encoding. No content retouching."
    },
    {
      "id": "mjhq-waterfall-2",
      "title": "Water and pigment",
      "category": "Art",
      "image": "assets/images/mjhq-waterfall-2.webp",
      "prompt": "a watercolor painting showing a waterfall or a creek of trees, in the style of traditional british landscapes, hasselblad h6d400c, flowing textures, kieran yanner, steve hillier, bob ross, rough clusters ",
      "seed": 412031,
      "cfg": 5.0,
      "steps": 50,
      "width": 1024,
      "height": 1024,
      "dataset": "MJHQ-30K",
      "datasetId": "e5f2e38eeb8b6c3c5d2dc0f4108d87d379886b2a",
      "outputNote": "Generated with Lens-MoRE from an original MJHQ-30K prompt. Category: art. Dataset ID: e5f2e38eeb8b6c3c5d2dc0f4108d87d379886b2a.\nModel output, displayed with lossless web encoding. No content retouching."
    },
    {
      "id": "mjhq-qipao-2",
      "title": "A vintage portrait",
      "category": "Fashion",
      "image": "assets/images/mjhq-qipao-2.webp",
      "prompt": "vintage portrait of very beautiful asian girl, wavy long hair, dazzling smile, in traditional chinese dress",
      "seed": 412041,
      "cfg": 5.0,
      "steps": 50,
      "width": 1024,
      "height": 1024,
      "dataset": "MJHQ-30K",
      "datasetId": "a1adbedd87ace724dce1f1c5a9209c51d199bd38",
      "outputNote": "Generated with Lens-MoRE from an original MJHQ-30K prompt. Category: fashion. Dataset ID: a1adbedd87ace724dce1f1c5a9209c51d199bd38.\nModel output, displayed with lossless web encoding. No content retouching."
    },
    {
      "id": "mjhq-wildflowers-2",
      "title": "Botanical notes",
      "category": "Plants",
      "image": "assets/images/mjhq-wildflowers-2.webp",
      "prompt": "clip art ,separate elements, print illustration, hand painted watercolor, centered, colorful country flowers and berries, sunflowers, on white background. very detailed, high resolution",
      "seed": 412161,
      "cfg": 5.0,
      "steps": 50,
      "width": 1024,
      "height": 1024,
      "dataset": "MJHQ-30K",
      "datasetId": "05f63704070519a83ea9282f4761064f7f18c77e",
      "outputNote": "Generated with Lens-MoRE from an original MJHQ-30K prompt. Category: plants. Dataset ID: 05f63704070519a83ea9282f4761064f7f18c77e.\nModel output, displayed with lossless web encoding. No content retouching."
    },
    {
      "id": "mjhq-mountain-logo-2",
      "title": "A mountain emblem",
      "category": "Logo",
      "image": "assets/images/mjhq-mountain-logo-2.webp",
      "prompt": "Logo, black mountain silhouette with colored sky, flat 2D shading, isolated white background, hard edges, anime style, minimalism ",
      "seed": 412131,
      "cfg": 5.0,
      "steps": 50,
      "width": 1024,
      "height": 1024,
      "dataset": "MJHQ-30K",
      "datasetId": "714e0a430fb09cc50ad60943d5a651677cb86041",
      "outputNote": "Generated with Lens-MoRE from an original MJHQ-30K prompt. Category: logo. Dataset ID: 714e0a430fb09cc50ad60943d5a651677cb86041.\nModel output, displayed with lossless web encoding. No content retouching."
    },
    {
      "id": "generated-014",
      "title": "Fresh flowers daily",
      "category": "Typography",
      "image": "assets/images/generated-014.webp",
      "width": 1050,
      "height": 1400,
      "prompt": "A charming flower shop storefront window with hand-painted white script lettering on the glass reading \"Fresh Flowers Daily\" in flowing connected cursive with decorative swashes, roses and peonies arranged in buckets visible through the lettering, morning sunlight catching the painted letters",
      "seed": 80974,
      "steps": 50,
      "cfg": 5.0
    },
    {
      "id": "generated-021",
      "title": "Above the clouds",
      "category": "Landscape",
      "image": "assets/images/generated-021.webp",
      "width": 1400,
      "height": 1050,
      "prompt": "Zhangjiajie pillar mountains rising above a sea of clouds at sunrise, golden light painting the sandstone peaks, the surreal Avatar-like floating mountain landscape stretching to the horizon, aerial drone photography capturing immense vertical scale",
      "seed": 81002,
      "steps": 50,
      "cfg": 5.0
    },
    {
      "id": "generated-004",
      "title": "Terraced sunrise",
      "category": "Landscape",
      "image": "assets/images/generated-004.webp",
      "width": 1400,
      "height": 1050,
      "prompt": "Aerial view of Yuanyang rice terraces in Yunnan province at sunrise, thousands of cascading water-filled paddies reflecting golden and pink sky colors, morning mist weaving between terrace layers, lush green hillside with scattered palm trees, drone photography",
      "seed": 80934,
      "steps": 50,
      "cfg": 5.0
    },
    {
      "id": "generated-015",
      "title": "An airborne city",
      "category": "Imagination",
      "image": "assets/images/generated-015.webp",
      "width": 1050,
      "height": 1400,
      "prompt": "A steampunk floating sky-city built on massive gear-driven platforms, brass and copper towers connected by chain bridges, steam-powered airships and hot air balloons docking at various levels, sunset clouds below the city, detailed concept art",
      "seed": 80978,
      "steps": 50,
      "cfg": 5.0
    },
    {
      "id": "generated-011",
      "title": "A moment in flight",
      "category": "Nature",
      "image": "assets/images/generated-011.webp",
      "width": 1400,
      "height": 1050,
      "prompt": "A ruby-throated hummingbird hovering in front of a bright red heliconia flower, wings frozen in a figure-eight pattern showing iridescent feather detail, individual water droplets suspended around the bird, high-speed macro photography with dark background",
      "seed": 80962,
      "steps": 50,
      "cfg": 5.0
    },
    {
      "id": "generated-007",
      "title": "Mountain wildflower honey",
      "category": "Typography",
      "image": "assets/images/generated-007.webp",
      "width": 1400,
      "height": 1400,
      "prompt": "An artisan honey jar with a hand-illustrated vintage botanical label reading \"Mountain Wildflower Honey\" in brown serif letterpress-style typography with decorative flourishes, detailed ink drawings of wildflowers, clover and honeybees surrounding the text, kraft paper label on clear glass jar",
      "seed": 80946,
      "steps": 50,
      "cfg": 5.0
    },
    {
      "id": "generated-016",
      "title": "Alpine reflections",
      "category": "Landscape",
      "image": "assets/images/generated-016.webp",
      "width": 1400,
      "height": 1050,
      "prompt": "Milford Sound in New Zealand at dawn, a perfect mirror reflection of steep fjord walls on glass-still water, waterfalls streaming down thousand-foot cliffs, morning mist hovering above the water surface, panoramic landscape photography",
      "seed": 80982,
      "steps": 50,
      "cfg": 5.0
    },
    {
      "id": "generated-025",
      "title": "Art is everywhere",
      "category": "Typography",
      "image": "assets/images/generated-025.webp",
      "width": 1280,
      "height": 960,
      "prompt": "A straight-on editorial photograph of a large blue construction-site hoarding with a beautiful colorful street-art mural. The mural contains exactly three words, in two centered lines: the first line reads \"ART IS\" in large red capital letters; the second line reads \"EVERYWHERE\" in large yellow capital letters. Spell EVERYWHERE exactly E V E R Y W H E R E, with all ten letters present in the correct order. Use confident clean hand-painted block lettering, generous spacing between every letter, complete readable letter shapes, dark blue outlines and subtle paint drips below the letters. The W, H and E in the middle of EVERYWHERE are three separate clear letters with no shared strokes or overlaps. All text fits comfortably inside the board. Bright red, yellow and blue abstract rays decorate the background without crossing the letters. A glimpse of construction scaffolding above the board, concrete pavement below, natural daylight, crisp paint and metal textures. No other text or lettering anywhere.",
      "seed": 312301,
      "steps": 50,
      "cfg": 5.0
    }
  ]
};
