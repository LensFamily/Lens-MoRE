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
          "label": "Turn summer into autumn",
          "prompt": "Turn the scene into early autumn by adding warm golden and orange foliage among the trees along the lake shore. Keep some evergreen pines dark green. Preserve the cabin with its deep green roof, the yellow canoe, the turquoise lake and the mountains. Keep the composition unchanged and reflect the autumn colors naturally in the water.",
          "image": "assets/images/cabin-step-3.webp",
          "seed": 212123,
          "cfg": 2.25,
          "steps": 50
        }
      ],
      "video": "assets/video/cabin.mp4",
      "stepDuration": 5
    }
  ],
  "edits": [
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
      "title": "Turn summer into autumn",
      "category": "Environment",
      "before": "assets/images/cabin-step-2.webp",
      "after": "assets/images/cabin-step-3.webp",
      "prompt": "Turn the scene into early autumn by adding warm golden and orange foliage among the trees along the lake shore. Keep some evergreen pines dark green. Preserve the cabin with its deep green roof, the yellow canoe, the turquoise lake and the mountains. Keep the composition unchanged and reflect the autumn colors naturally in the water.",
      "seed": 212123,
      "cfg": 2.25,
      "steps": 50
    },
    {
      "id": "portrait-1",
      "title": "Lettering that follows the fabric",
      "category": "Typography",
      "before": "assets/images/edit-1-before.webp",
      "after": "assets/images/edit-1-after.webp",
      "prompt": "Replace the olive-green word 'Lens' on the front of the cream knit beanie with the exact text 'Lens-1.5'. Keep the replacement across the same folded cuff, using the existing bold cursive style and preserving the prominent curved underline beneath the lettering. Extend the inscription naturally to include the hyphen, numeral 1, decimal point, and numeral 5, with spacing that keeps the complete text readable on the hat. Make the added characters follow the curvature and ribbed texture of the fabric, matching the original olive color and the surface appearance of the existing lettering. Confine the requested change to this hat inscription. Preserve the beanie's cream color and shape, the woman's face and expression, her long hair and black hoodie, and the window-lit interior with its existing wall marks and furnishings.",
      "seed": 60984,
      "steps": 50,
      "cfg": 2.25,
      "model_id": "YangQiee/lensmore-p",
      "source_file": "1/variant_01/sample_03.png"
    },
    {
      "id": "portrait-2",
      "title": "A new look for the portrait",
      "category": "Restyling",
      "before": "assets/images/edit-2-before.webp",
      "after": "assets/images/edit-2-after.webp",
      "prompt": "Transform the outdoor hoodie portrait into a formal studio headshot of the same man. Replace the blue hoodie with a dark navy suit jacket, a crisp white collared shirt, and a neatly knotted navy tie. Remove the raised hood and the hand holding the neckline, leaving both hands outside the frame and his full curly hair and ears exposed. Change his broad toothy grin to a restrained, closed-mouth smile while keeping his gaze directed at the camera. Replace the grassland and pale sky with an even medium-blue studio backdrop. Frame him more tightly from the upper chest upward, with his head centered and his shoulders level in a straight, front-facing pose. Use soft, balanced portrait lighting instead of the strong outdoor sunlight. Preserve his identity, fair skin, greenish eyes, light brown curls, and ginger-brown beard and mustache, retaining natural skin and hair texture.",
      "seed": 61048,
      "steps": 50,
      "cfg": 2.25,
      "model_id": "YangQiee/lensmore-p",
      "source_file": "3/variant_01/sample_03.png"
    },
    {
      "id": "portrait-435",
      "title": "A studio portrait, reimagined",
      "category": "Restyling",
      "before": "assets/images/edit-435-before.webp",
      "after": "assets/images/edit-435-after.webp",
      "prompt": "Turn this balcony portrait into a formal head-and-shoulders photograph by replacing the woman's loose white blouse with a black suit jacket, a crisp white pointed-collar dress shirt, and a neatly knotted black tie. Replace the balcony railing, distant trees, apartment buildings, and pastel sky completely with a plain, vivid red studio backdrop. Center the same woman in an upright, front-facing composition, showing her full shoulder-length dark hairstyle with space above it and both suited shoulders at the bottom. Keep both arms and hands outside the new crop. Use soft, even frontal portrait lighting while retaining natural facial texture. Preserve her recognizable facial features, dark eyes, straight black hair with its existing part, and original warm, toothy smile. The jacket lapels should frame the white collar symmetrically, with the black tie centered below her chin. Preserve a photographic appearance and her existing visible earrings; do not reshape her face, smooth her skin, add makeup or accessories, or introduce details into the red background.",
      "seed": 61110,
      "steps": 50,
      "cfg": 2.25,
      "model_id": "YangQiee/lensmore-p",
      "source_file": "4/variant_01/sample_01.png"
    }
  ],
  "generations": [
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
      "id": "generated-027",
      "title": "A palace under the stars",
      "category": "Landscape",
      "image": "assets/images/generated-027.webp",
      "width": 1400,
      "height": 1050,
      "prompt": "The Potala Palace in Lhasa under a canopy of stars with the Milky Way arching overhead, Tibetan prayer wheels and butter lamps in the foreground casting warm golden light, the massive white and red palace walls glowing in moonlight, night photography",
      "seed": 81026,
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
      "id": "generated-012",
      "title": "Chapter one",
      "category": "Typography",
      "image": "assets/images/generated-012.webp",
      "width": 1400,
      "height": 1050,
      "prompt": "An old Remington typewriter with a sheet of cream-colored paper rolled into the carriage, the typed words \"Chapter One: The Beginning\" visible in slightly uneven Courier typeface with characteristic ink density variations, some letters slightly misaligned, warm desk lamp lighting",
      "seed": 80966,
      "steps": 50,
      "cfg": 5.0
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
      "id": "generated-025",
      "title": "Art is everywhere",
      "category": "Typography",
      "image": "assets/images/generated-025.webp",
      "width": 1400,
      "height": 1050,
      "prompt": "Construction site hoarding covered in unauthorized street art with \"ART IS EVERYWHERE\" spray-painted in large freehand capital letters using multiple overlapping colors of red, yellow and blue, paint drips running down from each letter, chaotic beautiful urban canvas",
      "seed": 81018,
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
      "id": "generated-022",
      "title": "Color in the rainforest",
      "category": "Nature",
      "image": "assets/images/generated-022.webp",
      "width": 1400,
      "height": 1400,
      "prompt": "A red-eyed tree frog perched on a bright red bromeliad flower in the Costa Rican cloud forest, its neon green body contrasting with blue-striped flanks and orange feet, water droplets on its smooth skin, extreme macro with ring flash lighting",
      "seed": 81006,
      "steps": 50,
      "cfg": 5.0
    },
    {
      "id": "generated-026",
      "title": "A garden from above",
      "category": "Nature",
      "image": "assets/images/generated-026.webp",
      "width": 1400,
      "height": 1050,
      "prompt": "Top-down view of a koi pond, dozens of ornamental koi fish in vivid red white orange and gold patterns swimming through crystal-clear emerald water, fallen cherry blossom petals floating on the surface, Japanese garden aerial photography",
      "seed": 81022,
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
    }
  ]
};
