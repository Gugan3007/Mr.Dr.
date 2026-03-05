# 🚀 Quick Start Guide - MyDr

Get your MyDr healthcare platform up and running in minutes!

## Step 1: Install Dependencies

Open your terminal in the project directory and run:

```bash
npm install
```

This will install all necessary packages:
- React & React DOM
- Tailwind CSS
- Framer Motion
- React Router
- Lucide React icons
- Axios

## Step 2: Start Development Server

```bash
npm run dev
```

Your application will start at: `http://localhost:3000`

## Step 3: Explore the Application

### 🏠 Landing Page (`/`)
- Beautiful hero section with gradient background
- Feature highlights
- Trust indicators (Data Security, HIPAA Compliant, AI-Powered)
- Call-to-action buttons

### 🔐 Authentication
1. Click "Get Started" or "Sign up now"
2. Fill in your information on the Register page
3. Or use Login page if you already have an account

### 📋 Health Assessment (`/assessment`)
After logging in, complete the 3-step assessment:

**Step 1: Demographics**
- Age (1-120)
- Gender (Male/Female/Other)
- Height in cm (50-300)
- Weight in kg (10-500)
- Temperature in °F (95-108)

**Step 2: Symptoms**
- Search through 130+ medical symptoms
- Select multiple symptoms
- Use the advanced symptom picker with real-time filtering

**Step 3: Medical History**
- Symptom duration
- Existing conditions (optional)
- Current medications (optional)
- Additional notes (optional)

### 🤖 View Results (`/results`)
- Risk level assessment (Low/Moderate/High)
- Predicted condition with confidence score
- Personalized recommendations
- Recovery protocol
- Health metrics (BMI, temperature)
- When to seek immediate help

## Common Features

### Navigation
- Responsive navbar that adapts to mobile/desktop
- User profile display when logged in
- Quick access to all pages

### Design Elements
- Smooth page transitions with Framer Motion
- Professional medical color scheme
- Card-based layouts
- Mobile-first responsive design

## Tips for Testing

1. **Test Registration:**
   - Name: John Doe
   - Email: john@example.com
   - Password: test123

2. **Test Assessment:**
   - Age: 25
   - Gender: Male
   - Height: 170 cm
   - Weight: 70 kg
   - Temperature: 100.4°F
   - Symptoms: Fever, Headache, Cough
   - Duration: 3-5 days

3. **View Results:**
   - Check the AI predictions
   - Review recommendations
   - Explore health metrics

## Building for Production

When ready to deploy:

```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

To preview the production build:

```bash
npm run preview
```

## Troubleshooting

### Port Already in Use
If port 3000 is occupied:
1. Stop the process using port 3000
2. Or modify `vite.config.js` to use a different port:
   ```javascript
   server: {
     port: 3001
   }
   ```

### Styles Not Loading
If Tailwind CSS isn't working:
1. Ensure `tailwind.config.js` is in the root directory
2. Check that `index.css` imports Tailwind directives
3. Restart the development server

### Module Not Found
If you see module errors:
1. Delete `node_modules` folder
2. Delete `package-lock.json`
3. Run `npm install` again

## Next Steps

1. **Backend Integration:**
   - Connect to your MERN backend
   - Replace mock API calls in `Assessment.jsx`
   - Implement actual ML predictions

2. **Customize:**
   - Change colors in `tailwind.config.js`
   - Add/modify symptoms in `src/utils/symptoms.js`
   - Adjust branding in components

3. **Deploy:**
   - Build for production
   - Deploy to Vercel, Netlify, or your hosting platform

## Important Notes

⚠️ **Medical Disclaimer**: This is an informational tool, not a medical diagnostic system. Always consult healthcare professionals.

🔒 **Data Privacy**: Currently stores data locally. For production, implement proper backend security.

✨ **Branding**: Look for "Mr.Dr. by GS" footer branding at the bottom of each page!

---

Enjoy building with MyDr! 🏥💙
