# Pingo Agency Dashboard

A modern social media dashboard for Pingo Agency with light and dark mode support, built with React, Tailwind CSS, and Recharts.

## Features

- 🎨 **Light & Dark Mode**: Toggle between light and dark themes with persistent storage
- 📊 **Interactive Charts**: Account insights and audience analytics using Recharts
- 📱 **Responsive Design**: Fully responsive layout that works on all devices
- 🎯 **Real-time Metrics**: Weekly follower, following, like, and comment statistics
- 👥 **User Management**: Profile cards and comment management
- 📈 **Post Analytics**: Recent posts table with engagement metrics
- 🔧 **Modern Tech Stack**: React 19, Tailwind CSS v4, Heroicons, Vite

## Components

- **Sidebar**: Navigation with social media accounts and settings
- **TopBar**: Browser controls, search, theme toggle, and user profile
- **MetricsCards**: Weekly performance indicators with trend arrows
- **AccountInsightChart**: Interactive line chart with tabs and time range selector
- **AudienceChart**: Donut chart showing gender distribution
- **UserProfileAndComments**: User profile card and recent comments
- **RecentPostsTable**: Table of recent posts with engagement data
- **TopPosts**: Featured posts display

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start development server**:
   ```bash
   npm run dev
   ```

3. **Build for production**:
   ```bash
   npm run build
   ```

## Tech Stack

- **React 19**: Latest React with hooks and modern patterns
- **Tailwind CSS v4**: Utility-first CSS framework with dark mode
- **Recharts**: Composable charting library for React
- **Heroicons**: Beautiful hand-crafted SVG icons
- **Vite**: Fast build tool and development server

## Theme System

The dashboard includes a comprehensive theme system:

- **Theme Context**: Manages light/dark mode state
- **Persistent Storage**: Remembers user's theme preference
- **System Preference**: Automatically detects system theme
- **Smooth Transitions**: Elegant theme switching animations

## Layout Structure

```
┌─────────────────────────────────────────────────────────┐
│ TopBar (Browser controls, search, theme toggle)         │
├─────────────┬───────────────────────────────────────────┤
│             │ Header (Dashboard title & greeting)       │
│             ├───────────────────────────────────────────┤
│             │ MetricsCards (4 performance cards)        │
│             ├───────────────────────────────────────────┤
│ Sidebar     │ ChartsRow (Account Insight + Audience)    │
│ (Navigation)├───────────────────────────────────────────┤
│             │ ContentRow (Recent Posts + User Profile)  │
│             ├───────────────────────────────────────────┤
│             │ TopPosts (Featured posts)                 │
└─────────────┴───────────────────────────────────────────┘
```

## Customization

The dashboard is highly customizable:

- **Colors**: Purple theme with configurable accent colors
- **Layout**: Responsive grid system with flexible components
- **Data**: Easy to integrate with real APIs and data sources
- **Components**: Modular design for easy extension

## License

MIT License - feel free to use this project for your own social media dashboard needs!
