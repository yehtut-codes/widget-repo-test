# Deployment Guide

This widget can be deployed to various platforms. Here are the most popular options:

## Option 1: Vercel (Recommended - Free & Easy)

### Prerequisites
- Install Vercel CLI: `npm i -g vercel`
- Create account at [vercel.com](https://vercel.com)

### Deploy Steps
```bash
npm run build
npx vercel --prod
```

### Configuration
Create `vercel.json` in project root:
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite"
}
```

## Option 2: Netlify (Free & Easy)

### Deploy Steps
1. Build: `npm run build`
2. Drag & drop `dist` folder to [netlify.com/drop](https://app.netlify.com/drop)
3. Or connect GitHub repo at [netlify.com](https://netlify.com)

### Configuration
Create `netlify.toml`:
```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

## Option 3: GitHub Pages

### Deploy Steps
```bash
npm install --save-dev gh-pages
```

Add to package.json scripts:
```json
"deploy": "gh-pages -d dist"
```

Then run:
```bash
npm run build
npm run deploy
```

## Option 4: Firebase Hosting

### Deploy Steps
```bash
npm install -g firebase-tools
firebase login
firebase init hosting
firebase deploy
```

### Configuration
Update `firebase.json`:
```json
{
  "hosting": {
    "public": "dist",
    "ignore": ["firebase.json", "**/.*", "**/node_modules/**"],
    "rewrites": [{
      "source": "**",
      "destination": "/index.html"
    }]
  }
}
```

## Option 5: Railway

### Deploy Steps
1. Install Railway CLI: `npm install -g @railway/cli`
2. Login: `railway login`
3. Deploy: `railway up`

## Option 6: Surge.sh (Simple Static Hosting)

### Deploy Steps
```bash
npm install -g surge
npm run build
cd dist
surge
```

## Widget URLs After Deployment

Once deployed, your widget will be accessible at:
- **Vercel**: `https://your-app.vercel.app`
- **Netlify**: `https://your-app.netlify.app`
- **GitHub Pages**: `https://username.github.io/widget-repo-test`
- **Firebase**: `https://your-project.web.app`

## Embedding After Deployment

Replace `http://localhost:5173` in examples with your deployed URL:

```html
<iframe 
  src="https://your-deployed-widget.com/?width=400px&height=300px&title=My%20Widget"
  width="400" 
  height="300" 
  frameborder="0">
</iframe>
```

## Custom Domain (Optional)

Most platforms support custom domains:
- Point your domain's DNS to the platform
- Configure custom domain in platform settings
- Enable HTTPS (usually automatic)

## Environment Variables

If you need environment variables, create `.env.production`:
```
VITE_API_URL=https://your-api.com
VITE_WIDGET_VERSION=1.0.0
```

## Build Optimization

For production optimization, update `vite.config.js`:
```javascript
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom']
        }
      }
    }
  }
})
```