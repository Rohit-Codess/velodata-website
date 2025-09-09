# Velodata - Premier Recruitment & Data Analytics Solutions

A modern, responsive website for Velodata, a leading recruitment consultancy and data analytics firm based in Bangalore, India. Built with cutting-edge web technologies to deliver an exceptional user experience.

## 🚀 Live Demo

Visit our website: [Velodata](https://velodata.com)

## 📋 About Velodata

Velodata is a premier recruitment and data analytics consultancy specializing in:

- **Permanent Hiring**: Full-time talent acquisition across industries
- **Contract Staffing**: Flexible workforce solutions
- **Big Data Analytics**: Advanced data insights and reporting
- **Statutory Compliance**: Legal compliance and documentation
- **Background Verification**: Comprehensive candidate screening
- **HR Outsourcing**: Complete HR management solutions

## 🛠️ Tech Stack

- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Routing**: React Router v6
- **Development**: ESLint + TypeScript

## ✨ Features

### 🎨 Modern Design
- Responsive design optimized for all devices
- Professional UI with data-themed animations
- Infinite auto-scrolling hero sections
- Interactive service cards and testimonials

### 🔍 SEO Optimized
- Comprehensive meta tags and Open Graph support
- Structured data with JSON-LD schema
- Social media optimization
- Local SEO for Bangalore market

### 📱 Mobile-First
- Universal infinite scrolling (mobile + desktop)
- Touch-friendly navigation
- Optimized mobile layouts
- Progressive Web App features

### 🎯 Performance
- Vite for lightning-fast builds
- Optimized images and assets
- Lazy loading and code splitting
- 60fps smooth animations

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── about/          # About page components
│   ├── career/         # Career page components
│   ├── contact/        # Contact page components
│   ├── faq/           # FAQ components
│   ├── home/          # Home page components
│   ├── service/       # Service components
│   └── testimonial/   # Testimonial components
├── pages/             # Main page components
│   ├── About.tsx      # Company information
│   ├── Careers.tsx    # Job openings and culture
│   ├── Contact.tsx    # Contact form and info
│   ├── FAQ.tsx        # Frequently asked questions
│   ├── Home.tsx       # Landing page with hero
│   └── Services.tsx   # Service offerings
├── common/layout/     # Layout components
│   ├── Footer.tsx     # Site footer
│   └── Navbar.tsx     # Navigation bar
├── data/             # Static data and content
├── types/            # TypeScript type definitions
└── assets/           # Static assets and images
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/velodata/website.git
cd velodata-website
```

2. **Install dependencies**
```bash
npm install
# or
yarn install
```

3. **Start development server**
```bash
npm run dev
# or
yarn dev
```

4. **Open your browser**
Navigate to `http://localhost:5173`

## 🛠️ Available Scripts

```bash
# Development server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview

# Run ESLint for code quality
npm run lint

# Type checking
npm run type-check
```

## 🎨 Key Components

### Infinite Scrolling Hero
- Smooth 60fps animations using Framer Motion
- Dual-ref system for mobile and desktop compatibility
- Seamless content duplication for infinite loops

### Data Visualization Elements
- Animated charts and graphs
- Floating data icons with physics-based animations
- Interactive service cards with hover effects

### Contact System
- Multi-step contact form with validation
- Real-time form submission feedback
- Integrated contact information display

## 📊 Performance Metrics

- **Lighthouse Score**: 90+ across all categories
- **First Contentful Paint**: < 1.5s
- **Largest Contentful Paint**: < 2.5s
- **Cumulative Layout Shift**: < 0.1

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📱 Responsive Breakpoints

- **Mobile**: 320px - 768px
- **Tablet**: 768px - 1024px
- **Desktop**: 1024px+
- **Large Desktop**: 1440px+

## 🚀 Deployment

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy to Vercel
vercel --prod
```

### Build for Static Hosting
```bash
# Create production build
npm run build

# The dist/ folder contains all static files
# Upload to your preferred hosting service
```

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the root directory:

```env
VITE_API_BASE_URL=https://api.velodata.com
VITE_CONTACT_EMAIL=info@velodata.in
VITE_GOOGLE_ANALYTICS_ID=GA_MEASUREMENT_ID
```

### Customization
- **Colors**: Modify `tailwind.config.js` for brand colors
- **Animations**: Adjust Framer Motion settings in components
- **Content**: Update data in `src/data/index.ts`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is proprietary and confidential. © 2024 Velodata. All rights reserved.

## 📞 Support

For technical support or inquiries:

- **Email**: tech@velodata.in
- **Website**: [velodata.com](https://velodata.com)
- **LinkedIn**: [Velodata Company Page](https://linkedin.com/company/velodata)

## 🏆 Credits

Built with ❤️ by the Velodata development team.

---

**Velodata** - Connecting talent with opportunity through data-driven insights.
