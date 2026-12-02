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
