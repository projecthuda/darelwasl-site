# The still lifes

Every picture in `assets/art` is modelled and rendered here, with Blender's Python module, for this site. No photographs, stock models or generated images are used. The sheets, cards, folder tabs and booklets are the firm's own documents, typeset with the site's font; there are no official certificates or seals in them.

```bash
pip install bpy numpy pillow              # Blender as a Python module (5.x)
node textures.checklist.cjs               # typesets the checklist sheets into textures/
node textures.cards.cjs                   # typesets cards, folder tabs and guide covers
python scenes.py hero-d 100 64            # scene, percent of full size, samples -> render/hero-d.png
python grade.py hero-d                    # grades it into assets/art/hero-d.jpg
cd ../../.. && node scripts/images.mjs hero-d   # cuts the responsive sizes in public/img
```

Scenes: `hero-d`, `hero-m`, `doors`, `enfilade`, `enfilade-m`, `cards`, `folders`, `seal`, `stone`, `key`, `books`. Use 25 percent and 20 samples for drafts.

- `kit.py`: materials (paper, card, steel, limestone), the sun, the Najdi screen that casts the diamonds, the logo mark from `public/mark.svg`, camera and render settings.
- `scenes.py`: the scenes.
