# Valentine's Day Website 💝

A beautiful, personalized Valentine's Day website created with Next.js and Tailwind CSS to share heartfelt messages, photos, and videos with someone special.

## Features ✨

- **Beautiful Hero Section** with animated floating hearts
- **Photo Gallery** to showcase special memories
- **Video Section** for meaningful moments
- **Message Cards** highlighting what makes them special
- **Smooth Animations** and romantic design
- **Fully Responsive** - looks great on all devices

## Quick Start 🚀

### 1. Install Dependencies

```bash
npm install
```

### 2. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the website.

### 3. Add Your Personal Content

#### Adding Photos
1. Create a folder: `public/images/`
2. Add your photos to this folder (e.g., `photo1.jpg`, `photo2.jpg`, etc.)
3. Update the photo gallery section in `app/page.tsx`:

```tsx
// Replace the placeholder cards with actual images
<div className="relative aspect-square rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105">
  <Image
    src="/images/photo1.jpg"
    alt="Special memory"
    fill
    className="object-cover"
  />
</div>
```

#### Adding Videos
1. Create a folder: `public/videos/`
2. Add your videos to this folder (e.g., `video1.mp4`, `video2.mp4`)
3. Update the video section in `app/page.tsx`:

```tsx
// Replace the placeholder with actual video
<video 
  controls 
  className="w-full h-full rounded-2xl"
>
  <source src="/videos/video1.mp4" type="video/mp4" />
</video>
```

#### Customizing Messages

Edit the messages in `app/page.tsx`:

- **Opening Message** (lines ~75-90): Edit the introductory paragraphs
- **Message Cards** (lines ~185-235): Customize the 4 cards with your own messages
- **Final Message** (lines ~245-265): Personalize the closing message

## Customization Tips 🎨

### Change Colors
Edit `tailwind.config.ts` to customize the color scheme:
```typescript
colors: {
  'rose-pink': '#FF6B9D',    // Main pink color
  'soft-pink': '#FFE5EC',    // Light pink background
  'deep-rose': '#C9184A',    // Dark rose for text
  'cream': '#FFF8F0',        // Cream background
}
```

### Add More Sections
You can easily add more sections by copying the existing section structure:
```tsx
<section className="py-20 px-6 bg-white">
  <div className="max-w-4xl mx-auto">
    {/* Your content here */}
  </div>
</section>
```

## Deployment 🌐

### Deploy to Vercel (Recommended)

1. Push your code to a GitHub repository
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Vercel will automatically detect Next.js and deploy it

### Deploy to Netlify

```bash
npm run build
```

Then drag and drop the `.next` folder to Netlify.

## Project Structure 📁

```
val/
├── app/
│   ├── page.tsx          # Main page with all content
│   ├── layout.tsx        # Root layout
│   └── globals.css       # Global styles
├── public/
│   ├── images/           # Your photos (create this folder)
│   └── videos/           # Your videos (create this folder)
├── tailwind.config.ts    # Tailwind configuration
├── next.config.js        # Next.js configuration
└── package.json          # Dependencies
```

## Making it Personal 💖

Here are some ideas to make it even more special:

1. **Add audio**: Include a favorite song or a voice message
2. **Timeline**: Create a timeline of your memories together
3. **Interactive elements**: Add hover effects or clickable elements with hidden messages
4. **Countdown**: Add a countdown to a special date
5. **Quotes**: Include favorite quotes or inside jokes

## Technologies Used 🛠️

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations (if you want to add more complex animations)

## Tips for Success 🌟

1. **Test on mobile**: Make sure to check how it looks on different devices
2. **Optimize images**: Compress large photos before adding them
3. **Personal touch**: The more personal and specific your messages, the better
4. **Keep it sincere**: Authenticity matters more than fancy effects

## Support

If you encounter any issues or need to customize further, the code is well-commented and easy to modify!

---

Made with ♥ on Valentine's Day 2026

Happy Valentine's Day! 🌹
