from PIL import Image, ImageDraw

def make_icon(size, path):
    img = Image.new("RGB", (size, size), (255, 0, 0))
    draw = ImageDraw.Draw(img)
    w, h = size, size
    # белый треугольник по центру
    pts = [(w*0.36, h*0.25), (w*0.36, h*0.75), (w*0.72, h*0.5)]
    draw.polygon(pts, fill=(255, 255, 255))
    img.save(path, "PNG")
    print("Saved", path)

make_icon(192, "icon-192.png")
make_icon(512, "icon-512.png")
