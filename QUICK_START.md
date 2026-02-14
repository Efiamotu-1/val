# Quick Start Guide 🚀

Follow these simple steps to get your Valentine's website running!

## Step 1: Install Dependencies ⚙️

Open your terminal in this folder and run:

```bash
npm install
```

This will download all the necessary packages.

## Step 2: Start the Development Server 🖥️

```bash
npm run dev
```

Then open your browser and go to: **http://localhost:3000**

You should see your beautiful Valentine's website!

## Step 3: Personalize Your Content 💝

### To Add Photos:

1. Create folders for your media:
   ```bash
   mkdir -p public/images public/videos
   ```

2. Copy your photos into `public/images/`

3. Open `app/page.tsx` and find the photo gallery section (around line 105)

4. Replace the placeholder with:
   ```tsx
   <div className="relative aspect-square rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105">
     <Image
       src="/images/your-photo.jpg"
       alt="Description"
       fill
       className="object-cover"
     />
   </div>
   ```

### To Add Videos:

1. Copy your videos into `public/videos/`

2. In `app/page.tsx`, find the video section (around line 145)

3. Replace the placeholder with:
   ```tsx
   <video controls className="w-full h-full rounded-2xl">
     <source src="/videos/your-video.mp4" type="video/mp4" />
   </video>
   ```

### To Customize Messages:

Open `app/page.tsx` and edit:
- **Hero message** (line 30-35)
- **Opening paragraph** (line 75-90)
- **Message cards** (line 185-235)
- **Final message** (line 250-260)

## Step 4: Build for Production 📦

When you're ready to share:

```bash
npm run build
npm start
```

## Need Help? 🆘

Check the full `README.md` for detailed instructions on:
- Deploying to Vercel or Netlify
- Customizing colors and styles
- Adding more sections
- And more!

---

**Pro Tip**: Save your changes and the browser will automatically refresh to show them!

Happy Valentine's Day! 💖
