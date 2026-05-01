# V-GRID Command Center - Digital Twin Dashboard

A modern, interactive React/Next.js dashboard for monitoring and controlling the V-GRID thermal sponge robot swarm in industrial environments.

## 🎯 Project Overview

**V-GRID** (Virtual-Grid Swarm) is a decentralized fleet of autonomous "Thermal Sponge" robots designed to hunt, harvest, and recycle industrial waste heat.

### Key Features

- **Interactive Factory Floor Map**: Real-time 2D visualization of machines and robots
- **Machine Intelligence Dashboard**: Detailed heat output and efficiency metrics
- **Robot Fleet Management**: Monitor thermal loads, battery status, and mission progress
- **Impact Metrics**: Live tracking of cost savings and carbon offset
- **Command Center Interface**: Professional monitoring and control dashboard

## 📊 Dashboard Components

### Main Sections

1. **Header** - System status, active robots count, alerts, and quick metrics
2. **Sidebar** - Navigation menu for different dashboard views
3. **Map Visualization** - Interactive factory floor with clickable machines and robots
4. **Impact Gauges** - Real-time display of financial and environmental benefits
5. **Machine Details Panel** - Detailed information on selected machines
6. **Robot Details Panel** - Fleet status and individual robot information

## 🛠️ Tech Stack

- **Frontend Framework**: Next.js 15 with TypeScript
- **Styling**: Tailwind CSS with custom V-GRID theme
- **Visualization**: SVG-based 2D maps, Charts with Recharts
- **State Management**: React Context API
- **Backend Integration**: Supabase-ready (Client SDK installed)
- **Icons**: Lucide React

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- Git

### Installation

```bash
# Clone the repository
git clone https://github.com/Tjxiang1/Technothon.git
cd Technothon

# Install dependencies
npm install

# Create environment file
cp .env.example .env.local
# Edit .env.local with your Supabase credentials
```

### Development

```bash
# Run development server
npm run dev

# Open browser to http://localhost:3000
```

### Production Build

```bash
npm run build
npm start
```

## 📐 Architecture

### Folder Structure

```
src/
├── app/                 # Next.js App Router
│   ├── layout.tsx       # Root layout
│   ├── page.tsx         # Main dashboard page
│   ├── globals.css      # Global styles
│   └── favicon.ico
├── components/          # Reusable React components
│   ├── Header.tsx       # Top navigation bar
│   ├── Sidebar.tsx      # Left navigation panel
│   ├── MapVisualization.tsx  # Factory floor map
│   ├── ImpactGauges.tsx      # Metrics display
│   ├── MachineDetailPanel.tsx # Machine info panel
│   └── RobotDetailPanel.tsx   # Robot info panel
├── context/            # React Context providers
│   └── MockDataContext.tsx    # Mock data for demo
├── lib/                # Utility functions (future)
└── types/              # TypeScript type definitions (future)
```

### Data Flow

```
MockDataProvider (Context)
    ↓
Dashboard (Main Page)
    ├─→ Header (Quick Stats)
    ├─→ Sidebar (Navigation)
    ├─→ MapVisualization (Interactive Map)
    ├─→ ImpactGauges (Metrics & Charts)
    ├─→ MachineDetailPanel (Machine Info)
    └─→ RobotDetailPanel (Robot Info)
```

## 🎨 Design System

### Color Palette (V-GRID Theme)

- **Dark Base**: `#0f0f1e` (vgrid-dark)
- **Cyan Accent**: `#00d4ff` (vgrid-blue)
- **Purple Accent**: `#6b5aff` (vgrid-purple)
- **Green Success**: `#00ff88` (vgrid-green)
- **Orange Warning**: `#ff6b35` (vgrid-orange)

### Visual Effects

- Neon glow text shadows
- Animated gradients on gauges
- Box shadows with color-coded auras
- Smooth transitions and hover states

## 📈 Current Features

### Implemented

✅ Responsive dashboard layout
✅ Interactive machine/robot map
✅ Real-time impact metrics
✅ Detailed information panels
✅ Color-coded status indicators
✅ Mock data with 6 machines and 12 robots

### Planned (Future)

🔄 Live Supabase integration
🔄 3D visualization with Three.js
🔄 Real-time robot tracking
🔄 Energy marketplace interface
🔄 Advanced analytics & trends
🔄 Mobile-responsive design enhancements

## 🔌 Supabase Integration

The dashboard is ready for Supabase integration. To connect your database:

1. Create a Supabase project at https://supabase.com
2. Add your credentials to `.env.local`:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key
   ```
3. Create tables for `machines` and `robots`
4. Replace MockDataContext with actual Supabase queries

See `src/context/MockDataContext.tsx` for data schema.

## 🎮 Usage

### Interacting with the Dashboard

1. **Explore the Map**: Hover over machines and robots to see tooltips
2. **View Details**: Click on any machine or robot to see detailed information
3. **Monitor Impact**: Watch real-time metrics for financial and environmental benefits
4. **Check Status**: Review system health in the header and detail panels

### Mock Data

The dashboard includes realistic mock data for demonstration:

- **6 Machines**: Motors, furnaces, compressors, servers, presses, dryers
- **12 Robots**: Active fleet with various thermal loads and missions

## 📱 Responsive Design

The dashboard is built with Tailwind CSS Grid/Flexbox:

- **Desktop**: Full 4-column layout with sidebar
- **Tablet**: 2-column grid with collapsible sidebar
- **Mobile**: Single column stack (to be enhanced)

## 🔒 Security & Performance

- Server-side rendering with Next.js
- Type-safe TypeScript throughout
- Context API for efficient state management
- CSS-in-JS with Tailwind (no runtime overhead)
- Optimized SVG rendering for maps

## 📝 Configuration Files

- `next.config.js` - Next.js configuration
- `tailwind.config.ts` - Tailwind theme customization
- `tsconfig.json` - TypeScript compiler options
- `.eslintrc.json` - Code quality standards
- `postcss.config.js` - CSS processing pipeline

## 🤝 Contributing

1. Create a feature branch (`git checkout -b feature/featureName`)
2. Commit changes (`git commit -am 'Add feature'`)
3. Push to branch (`git push origin feature/featureName`)
4. Create a Pull Request

## 📊 Metrics & KPIs

The dashboard tracks:

- **Energy**: kW captured, kW generated, efficiency rate
- **Financial**: Monthly savings, cost/benefit analysis
- **Environmental**: CO₂ offset, tree equivalents, impact per robot
- **Operations**: Active robots, system uptime, alert count
- **Fleet**: Robot status, thermal loads, battery levels

## 🎓 Hackathon Context

This dashboard addresses the **Technothon Industrial Track** focusing on:

✅ **Cost & Impact Tracking** - Real-time savings and environmental metrics
✅ **Scalability & Retrofitting** - Easy deployment across factory environments
✅ **Industrial Energy Recovery** - 46% of Malaysian electricity is industrial waste heat
✅ **Innovation** - Autonomous swarm intelligence for thermal harvesting

## 📞 Support & Issues

For issues or questions:

1. Check existing GitHub issues
2. Create a detailed issue with screenshots
3. Include browser console errors

## 📄 License

This project is part of the Technothon Hackathon. See LICENSE file for details.

## 🙌 Acknowledgments

- V-GRID project team
- Technothon organizers
- Contributors and advisors

---

**Happy building! Harness the heat, power the future with V-GRID.** 🔥⚡
