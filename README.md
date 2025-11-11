# JPG to WebP Converter

A simple, fast, and client-side web application to convert JPG/JPEG images to WebP format.

## Features

- **Client-side conversion**: All processing happens in your browser - no uploads to servers
- **Batch conversion**: Convert multiple images at once
- **Quality control**: Adjustable quality slider (1-100%)
- **Drag and drop**: Easy file upload with drag and drop support
- **File size comparison**: See how much space you save with WebP format
- **Instant download**: Download converted images immediately
- **Responsive design**: Works on desktop and mobile devices

## Usage

1. Open `index.html` in a modern web browser
2. Click the upload area or drag and drop JPG/JPEG files
3. Adjust the quality slider if needed (default: 85%)
4. Click "Convert to WebP" button
5. Download your converted images

## How It Works

The converter uses the HTML5 Canvas API to:
1. Load the JPG image
2. Draw it onto a canvas element
3. Export the canvas as WebP format with specified quality
4. Provide the result as a downloadable file

## Browser Compatibility

Works in all modern browsers that support:
- Canvas API
- WebP format
- File API

Tested on:
- Chrome/Edge (recommended)
- Firefox
- Safari 14+
- Opera

## Benefits of WebP

- **Smaller file sizes**: WebP images are typically 25-35% smaller than JPG
- **Maintained quality**: Good visual quality even with compression
- **Wide support**: Supported by all modern browsers
- **Faster loading**: Smaller files mean faster page loads

## Privacy

This converter runs entirely in your browser. No images are uploaded to any server, ensuring complete privacy of your files.

## License

MIT License - Feel free to use and modify as needed.
