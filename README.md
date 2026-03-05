# MyDr - AI-Powered Medical Diagnostic Platform

<div align="center">
  <h3>Advanced Medical Assistance at Your Fingertips</h3>
  <p>An enterprise-grade healthcare application featuring AI-powered diagnostics and personalized health recommendations</p>
  <p><em>✨ Crafted by Mr.Dr. by GS</em></p>
</div>

---

## 🌟 Features

### Core Functionality
- **🏠 Landing Page**: Professional hero section with trust indicators and feature highlights
- **🔐 Authentication System**: Secure login and registration with split-screen design
- **📋 Multi-Step Health Assessment**: 
  - Patient Demographics (Age, Gender, Height, Weight, Temperature)
  - Advanced Symptom Selector (130+ medical symptoms)
  - Comprehensive Medical History Form
- **🤖 AI Diagnostic Dashboard**: 
  - Risk level assessment (Low/Moderate/High)
  - Predicted condition with confidence score
  - Personalized recovery plans
  - Medication recommendations
  - Health metrics (BMI, temperature monitoring)

### Technical Highlights
- **React 18** with functional components and hooks
- **Tailwind CSS** for responsive, professional styling
- **Framer Motion** for smooth, clinical animations
- **React Router DOM** for seamless navigation
- **Context API** for state management
- **Lucide React** icons for clean, medical iconography
- **WCAG Accessibility** compliant

---

## 🎨 Design System

### Color Palette
- **Primary Trust Blue**: `#2563eb` (Tailwind blue-600)
- **Status Colors**:
  - Low Risk: Emerald (`#10b981`)
  - Moderate Risk: Amber (`#f59e0b`)
  - High Risk: Rose (`#f43f5e`)
- **Backgrounds**: Clean white with subtle slate borders
- **Typography**: Inter font family with strict hierarchy

### Visual Language
- Clinical and professional aesthetic
- Card-based data presentation
- Lots of whitespace for clarity
- Subtle animations (non-distracting)
- Mobile-first responsive design

---

## 📦 Installation

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn package manager

### Setup Instructions

1. **Navigate to the project directory:**
   ```bash
   cd /Users/gugansaravanan/Downloads/MrDr
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   The application will automatically open at `http://localhost:3000`

---

## 🚀 Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 📁 Project Structure

```
MrDr/
├── public/
├── src/
│   ├── components/
│   │   ├── Navigation.jsx       # Top navigation bar
│   │   ├── Footer.jsx          # Footer with branding
│   │   └── SymptomSelector.jsx # Advanced symptom picker
│   ├── context/
│   │   ├── AuthContext.jsx     # Authentication state
│   │   └── AssessmentContext.jsx # Health assessment state
│   ├── pages/
│   │   ├── Home.jsx            # Landing page
│   │   ├── Login.jsx           # Login page
│   │   ├── Register.jsx        # Registration page
│   │   ├── Assessment.jsx      # Multi-step assessment
│   │   └── Results.jsx         # AI diagnostic results
│   ├── utils/
│   │   └── symptoms.js         # 130+ symptom database
│   ├── App.jsx                 # Main app component
│   ├── main.jsx               # Entry point
│   └── index.css              # Global styles
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

---

## 🔒 Security & Privacy

### Data Protection
- All user data is stored locally in browser `localStorage`
- No sensitive data transmitted without encryption
- HIPAA-compliant design principles
- Secure form validation and sanitization

### Medical Disclaimer
**IMPORTANT**: This application provides informational guidance based on algorithmic predictions, NOT medical diagnoses. Always consult certified healthcare professionals for medical advice.

---

## 🎯 Key Components

### 1. **SymptomSelector Component**
- Searchable dropdown with 130+ symptoms
- Multi-select capability
- Real-time filtering
- Tag-based selected symptom display
- Fully accessible (ARIA labels, keyboard navigation)

### 2. **Assessment Wizard**
- 3-step progressive disclosure
- Visual progress indicator
- Step-by-step validation
- Contextual error messages
- Smooth transitions between steps

### 3. **Results Dashboard**
- Prominent medical disclaimer
- Risk level visualization with color coding
- Confidence score with animated progress bar
- Two-column action plan (recommendations + medications)
- Health metrics sidebar
- When-to-seek-help warnings

---

## 🌐 Routes

| Route | Component | Protected | Description |
|-------|-----------|-----------|-------------|
| `/` | Home | No | Landing page |
| `/home` | Home | No | Landing page |
| `/login` | Login | No | User authentication |
| `/register` | Register | No | New user registration |
| `/assessment` | Assessment | Yes | Multi-step health form |
| `/results` | Results | Yes | AI diagnostic results |

---

## 🎨 Customization

### Changing Colors
Edit `tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      trustBlue: {
        // Modify these values
        600: '#2563eb',
        700: '#1d4ed8',
      }
    }
  }
}
```

### Modifying Symptoms
Edit `src/utils/symptoms.js` to add/remove symptoms from the database.

### Backend Integration
Replace the mock API call in `src/pages/Assessment.jsx`:
```javascript
// Replace this mock call
const mockResults = { ... }

// With actual API call
const response = await axios.post('YOUR_API_ENDPOINT', payload);
setResults(response.data);
```

---

## 🔧 Technical Stack

| Technology | Purpose | Version |
|------------|---------|---------|
| React | UI Framework | ^18.3.1 |
| Vite | Build Tool | ^5.1.4 |
| Tailwind CSS | Styling | ^3.4.1 |
| Framer Motion | Animations | ^11.0.3 |
| React Router | Routing | ^6.22.0 |
| Lucide React | Icons | ^0.344.0 |
| Axios | HTTP Client | ^1.6.7 |

---

## 📱 Responsive Design

The application is fully responsive and optimized for:
- 📱 Mobile devices (320px+)
- 📱 Tablets (768px+)
- 💻 Laptops (1024px+)
- 🖥️ Desktops (1280px+)

---

## ♿ Accessibility

- WCAG 2.1 AA compliant
- Proper semantic HTML
- ARIA labels on interactive elements
- Keyboard navigation support
- High contrast ratios
- Screen reader friendly
- Focus indicators

---

## 🐛 Known Issues & Future Enhancements

### Coming Soon
- [ ] Backend API integration
- [ ] Real ML model for predictions
- [ ] PDF report generation
- [ ] Email sharing functionality
- [ ] User dashboard with history
- [ ] Multi-language support
- [ ] Dark mode

---

## 👨‍💻 Development

### Code Style
- Functional components with hooks
- Consistent naming conventions
- Comprehensive comments
- Modular, reusable code
- Proper error handling

### Best Practices
- Input sanitization
- Form validation
- Loading states
- Error boundaries
- Optimized re-renders

---

## 📄 License

This project is proprietary and confidential.

---

## 🤝 Support

For issues or questions:
- 📧 Email: support@mydr.health
- 🔗 GitHub Issues: [Create an issue](https://github.com/yourrepo/issues)

---

## 🙏 Acknowledgments

- Font: Inter & Orbitron (Google Fonts)
- Icons: Lucide React
- Inspiration: Modern healthcare platforms

---

<div align="center">
  <p><strong>✨ Proudly crafted by Mr.Dr. by GS ✨</strong></p>
  <p><em>Advanced AI Medical Assistance at Your Fingertips</em></p>
</div>
