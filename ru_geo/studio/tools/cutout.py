"""Cut a real object out of a licensed photo (rembg, U^2-Net / ISNet on CPU) → RGBA PNG for <CutoutCard/> or 3D cards.
Usage: python3 -I tools/cutout.py <in.jpg> <out.png> [model=isnet-general-use|u2net] [--trim]
--trim crops to the object's bounding box (+2% margin). Record the source photo + licence in footage.json / CREDITS."""
import sys
from PIL import Image
from rembg import remove, new_session
src, out = sys.argv[1], sys.argv[2]
model = next((a for a in sys.argv[3:] if not a.startswith('--')), 'isnet-general-use')
im = Image.open(src).convert('RGB')
o = remove(im, session=new_session(model), alpha_matting=False)
if '--trim' in sys.argv:
    bb = o.getchannel('A').point(lambda v: 255 if v > 12 else 0).getbbox()
    if bb:
        m = int(0.02 * max(o.size)); o = o.crop((max(0, bb[0] - m), max(0, bb[1] - m), min(o.width, bb[2] + m), min(o.height, bb[3] + m)))
o.save(out); print('cutout', out, o.size)
