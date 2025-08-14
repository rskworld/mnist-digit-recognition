import os
from PIL import Image, ImageDraw

def generate_favicon():
    """Generates and saves a simple favicon.ico file."""
    output_dir = 'static'
    os.makedirs(output_dir, exist_ok=True)

    # Create a 32x32 image with a white background
    img = Image.new('RGB', (32, 32), 'white')
    draw = ImageDraw.Draw(img)

    # Draw a simple 'M' for MNIST
    draw.line([(8, 24), (8, 8)], fill='black', width=4)
    draw.line([(8, 8), (16, 18)], fill='black', width=4)
    draw.line([(16, 18), (24, 8)], fill='black', width=4)
    draw.line([(24, 8), (24, 24)], fill='black', width=4)

    favicon_path = os.path.join(output_dir, 'favicon.ico')

    # Save as favicon.ico
    try:
        img.save(favicon_path, format='ICO', sizes=[(32, 32)])
        print(f"Favicon saved successfully to {favicon_path}")
    except Exception as e:
        print(f"Error saving favicon: {e}")

if __name__ == '__main__':
    generate_favicon()
