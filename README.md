# QUOTABLE - Random Stoic Quote Generator

## 📖 Project Overview

QUOTABLE is a web application that generates random Stoic quotes paired with beautiful background images. Users can view inspirational quotes, copy them to clipboard, and save them as shareable images.

## ✨ Features

- **Random Quote Generation**: Fetches new Stoic quotes from an external API
- **Dynamic Backgrounds**: Automatically loads random images for each quote
- **Quote Copying**: One-click copy functionality for easy sharing
- **Image Export**: Convert quotes to downloadable PNG images
- **Responsive Design**: Works well on both desktop and mobile devices
- **Modal Popup**: Clean interface for previewing and downloading quote images

## 🛠️ Technologies Used

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **APIs**: 
  - Stoic Quotes API: `https://stoic.tekloon.net/stoic-quote`
  - Random Images: `https://picsum.photos/200`
- **Libraries**: 
  - html2canvas (for converting HTML to images)
  - CORS Anywhere (for bypassing CORS restrictions)

## 📁 File Structure

```
quotable/
├── index.html          # Main HTML structure
├── styles.css          # Styling and layout
└── scripts.js          # Application functionality
```

## 🚀 Installation & Setup

1. **Clone or download the project files**
   - Ensure all three files (`index.html`, `styles.css`, `scripts.js`) are in the same directory

2. **Open the application**
   - Simply open `index.html` in a web browser
   - Alternatively, serve the files using a local server for full functionality

## 🎯 How to Use

1. **View a Quote**: The app automatically loads a random quote and background image on startup

2. **Get New Quote**: Click the "NEW QUOTE" button to refresh both the quote and background image

3. **Copy Quote**: Click "COPY" to copy the current quote and author to your clipboard

4. **Save as Image**: 
   - Click "SAVE QUOTE" to generate an image of the quote with its background
   - A popup will appear with a preview of the image
   - Click "DOWNLOAD" to save the image to your device
   - Click "CLOSE" to dismiss the popup

## 🔧 Code Overview

### HTML Structure (`index.html`)
- Clean semantic HTML with proper dialog elements
- Structured sections for quote display and controls
- External script integration for html2canvas functionality

### CSS Styling (`styles.css`)
- CSS custom properties for maintainability
- Responsive design with flexible units
- Overlay effects for better text readability
- Modal styling for image preview

### JavaScript Functionality (`scripts.js`)
- **DOMContentLoaded event listener** for proper initialization
- **API integration** for fetching quotes and images
- **Base64 image conversion** for background images
- **html2canvas implementation** for image generation
- **Clipboard API usage** for copy functionality
- **Dialog controls** for modal management

## 🌐 API Endpoints

- **Quotes**: `https://stoic.tekloon.net/stoic-quote`
- **Images**: `https://picsum.photos/200` (dynamically resized)

## 🐛 Known Issues & Limitations

1. **CORS Restrictions**: The application uses a CORS proxy which may have rate limits
2. **Image Quality**: Background images are fixed at 200px width from the API
3. **Browser Compatibility**: Clipboard API may not work in all browsers

## 🔮 Potential Enhancements

- Add quote categories or filtering options
- Implement social media sharing
- Add favorite quotes functionality
- Improve image quality and customization options
- Add loading indicators for better UX

## 📝 License

This project is open source and available under the [MIT License](https://opensource.org/licenses/MIT).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit issues or pull requests for improvements.

---

**Note**: This application requires an internet connection to fetch quotes and images from external APIs.