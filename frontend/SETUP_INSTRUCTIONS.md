# Setup Instructions

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn

## Step 1: Install Dependencies

```bash
cd frontend
npm install
```

## Step 2: Start Development Server

```bash
npm run dev
```

The site will be available at `http://localhost:3000`

## Step 3: Customize Content

### Update Personal Information

1. **Contact Details** (src/components/Contact.jsx):
   - Email: yordanosenawagaw@gmail.com
   - Phone: +251 924 726 177

2. **Social Links** (src/components/Hero.jsx & Footer.jsx):
   - GitHub: Update href to your GitHub profile
   - LinkedIn: Update href to your LinkedIn profile

3. **Projects** (src/components/Projects.jsx):
   - Add your GitHub repo links
   - Add live demo links
   - Update project descriptions

### Add Your CV

Place your CV file as `cv.pdf` in the `public` folder.

### Add Project Images

Replace placeholder images in Projects.jsx with your own:
- Add images to `public/images/` folder
- Update image paths in the projects array

## Step 4: Build for Production

```bash
npm run build
```

This creates an optimized build in the `dist` folder.

## Step 5: Deploy

### Option 1: Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Option 2: Netlify
1. Connect your GitHub repo to Netlify
2. Build command: `npm run build`
3. Publish directory: `dist`

### Option 3: GitHub Pages
```bash
npm install gh-pages --save-dev
```

Add to package.json:
```json
"homepage": "https://yourusername.github.io/portfolio",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```

Then run:
```bash
npm run deploy
```

## Customization Tips

### Change Color Scheme

Edit `tailwind.config.js`:
```js
colors: {
  primary: '#your-color',
  secondary: '#your-color',
}
```

### Add More Sections

1. Create new component in `src/components/`
2. Import in `App.jsx`
3. Add to navigation in `Navbar.jsx`

### Modify Animations

Adjust Framer Motion settings in components:
```jsx
initial={{ opacity: 0, y: 50 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.6 }}
```

## Troubleshooting

### Port Already in Use
Change port in `vite.config.js`:
```js
server: {
  port: 3001
}
```

### Build Errors
Clear cache and reinstall:
```bash
rm -rf node_modules package-lock.json
npm install
```

## Support

For issues or questions, contact:
- Email: yordanosenawagaw@gmail.com
- Phone: +251 924 726 177
