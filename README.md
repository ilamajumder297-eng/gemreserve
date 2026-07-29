# Gem Tokens - Precious Gemstones on Blockchain

A premium next-gen landing page for tokenized precious gemstones. Own certified colored diamonds, rubies, emeralds & sapphires through blockchain-backed tokens.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open http://localhost:3002
```

## ✨ Features

✅ Tokenized precious gemstones (diamonds, rubies, emeralds, sapphires)  
✅ 20% presale discount  
✅ Physical redemption - redeem tokens for actual gemstones  
✅ "How Redemption Works" section  
✅ "Available Gem Lots" showcase  
✅ Company information & contact details  
✅ Whitepaper placeholder (Coming Soon)  
✅ Smooth scrolling with Lenis  
✅ Scroll-triggered animations with GSAP  
✅ Fully responsive  
✅ TypeScript support  
✅ Premium luxury design  

## 📚 Documentation

See [DOCUMENTATION.md](./DOCUMENTATION.md) for:
- Complete setup guide
- Component architecture
- Animation patterns
- Customization guide
- Deployment instructions

## 🛠️ Tech Stack

- **Next.js 15** - React framework
- **React 19** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Premium styling
- **GSAP + ScrollTrigger** - Scroll animations
- **Lenis** - Smooth scrolling
- **SplitType** - Text animations

## 📁 Project Structure

```
src/
├── app/                      # Next.js app directory
├── components/sections/      # Page sections
│   ├── Hero.tsx             # Gemstone investment hero
│   ├── Features.tsx          # Why invest in gems
│   ├── TechStack.tsx         # Available gem lots
│   ├── Performance.tsx       # Market metrics & redemption
│   └── CTA.tsx              # Presale & company info
├── animations/               # Animation utilities
├── hooks/                    # Custom React hooks
├── lib/                      # Utility functions
├── styles/                   # Global styles
└── assets/                   # Static files
```

## 🎯 Sections

1. **Hero** - "Own Precious Gemstones Powered by Blockchain"
2. **Features** - Why Choose Gem Tokens (benefits & features)
3. **Available Gem Lots** - Curated collection of certified gemstones
4. **Market Metrics** - Investment metrics + "How Redemption Works"
5. **Presale & Company Info** - 20% discount offer + contact details

## 💎 Company Information

**Gem Tokens Global Inc.**
- 📧 Email: info@gemtokens.io
- 📱 Phone: +1 (555) 123-4567
- 📍 Address: 123 Blockchain Avenue, Crypto City, CC 10001
- 📅 Founded: 2024

## 🚀 Build & Deploy

```bash
npm install
npm run build    # Build for production using UTC timezone
npm start        # Start production server using UTC timezone
```

This project is configured to run with `TZ=Etc/UTC` in production.
All application timestamps should be stored in UTC using ISO 8601 or Unix epoch format, with local time zone conversion reserved for UI display only.

### Cloudpanel

Use Node.js 24 and App Port `3080`.
Set these environment variables in Cloudpanel:
- `TZ=Etc/UTC`
- `HOST=0.0.0.0`
- `PORT=3080`
- `DATABASE_HOST=127.0.0.1`
- `DATABASE_PORT=3306`
- `DATABASE_NAME=Gemreserve`
- `DATABASE_USER=Gemreserve2026`
- `DATABASE_PASSWORD=Gemreserve@2026`
- `DATABASE_POOL_SIZE=10`

Then deploy the app to Cloudpanel as a Node.js application.

### Database setup

Create MySQL tables with UTC timestamps before running the app. See `database-schema.sql` for the required schema.

## 📖 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [GSAP Docs](https://gsap.com)
- [Tailwind CSS](https://tailwindcss.com)
- [Lenis](https://github.com/studio-freight/lenis)

## 📝 License

MIT - Feel free to use for personal or commercial projects.

---

Built with ❤️ for precious gemstone investors
