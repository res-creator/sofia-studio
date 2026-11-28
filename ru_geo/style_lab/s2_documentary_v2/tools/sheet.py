import sys; from PIL import Image
d, ts, out = sys.argv[1], sys.argv[2].split(','), sys.argv[3]
ims = [Image.open(f'{d}/s_{float(t):.2f}.jpg').resize((960, 540)) for t in ts]
cols = 2; rows = (len(ims) + 1) // 2; s = Image.new('RGB', (960 * cols, 540 * rows))
for i, im in enumerate(ims): s.paste(im, ((i % cols) * 960, (i // cols) * 540))
s.save(out, quality=86)
