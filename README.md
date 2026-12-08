# SimMetric

**SimMetric** is a web-based live timing and telemetry dashboard for iRacing, built as a personal portfolio project.

The main goal of this project is to create a motorsport-inspired dashboard that displays racing data in a clear and accessible way, while developing my skills in **React, TypeScript, and frontend development**.

The application focuses on real-time race monitoring, including driver positions, lap times, class standings, pit lane activity, fuel monitoring, and lap-by-lap telemetry analysis.

## Technologies

**Frontend**
- React
- TypeScript
- Vite
- CSS
- Recharts

**Backend**
- PHP
- Laravel

**Telemetry Connector**
- C#
- .NET
- iRacing Telemetry SDK

## Screenshots

### Live Timing Dashboard

![SimMetric Live Timing Dashboard](docs/images/quali-demo.png)

### Telemetry Analysis

![SimMetric Telemetry Analysis - Tire Wear](docs/images/telemetry-demo-1.png)

![SimMetric Telemetry Analysis - Lap Times](docs/images/telemetry-demo-2.png)

![SimMetric Telemetry Analysis - Fuel](docs/images/telemetry-demo-3.png)

### Live Timing Demo

![SimMetric Live Timing Demo](docs/images/timing-demo.gif)

## Features

### Live Timing

- Real-time driver positions and standings
- Multiclass support
- Drivers grouped by car class
- Gap and interval information
- Last lap and best lap times
- Sorting by position, last lap time, and best lap time
- Class filtering

### Lap Time Highlighting

Lap times are highlighted using colors commonly found in motorsport timing systems:

- **Purple** — fastest lap in the driver's class
- **Green** — new personal best lap
- **Default** — regular lap time

The `LAST` column tracks new lap results and retains their assigned colors until the next lap is completed.

The `BEST` column highlights the fastest lap within each car class.

### Pit Lane Monitoring

- Detects when a driver enters the pit lane
- Displays the current pit lane duration
- Uses a blue pulsing animation while a driver is in the pit lane
- Displays the last recorded pit lane duration after the driver exits

### Fuel Monitoring

- Displays the current fuel level
- Calculates fuel consumption based on completed laps
- Estimates the number of laps remaining with the available fuel
- Provides fuel usage statistics for race monitoring

Fuel calculations depend on the availability of valid telemetry samples.

### Telemetry Analysis

A dedicated telemetry page provides lap-by-lap performance analysis using interactive charts.

- **Fuel Consumption** — displays fuel usage for each completed lap
- **Lap Times** — visualizes lap times using the motorsport time format (`MM:SS.mmm`)
- **Tire Wear** — displays tire condition for all four wheels
- Interactive charts with tooltips and lap-based data visualization
- Telemetry history collected during the active session

Charts are powered by **Recharts** and updated using telemetry data received from the backend.

Tire wear data availability and update frequency depend on iRacing telemetry.

### Dashboard

- Session information
- Track and air temperature
- Dedicated dashboard sections for timing, fuel, and race monitoring
- Separate telemetry analysis view

## How It Works

SimMetric consists of three main parts:

**1. Telemetry Connector (C# / .NET)**

The connector reads telemetry data from iRacing and prepares it for the backend.

**2. Backend (Laravel)**

The backend acts as a communication layer between the telemetry connector and the frontend.

**3. Frontend (React / TypeScript)**

The frontend receives telemetry snapshots and displays them in an interactive racing dashboard, including live timing, fuel calculations, and telemetry charts.

## Requirements

SimMetric requires an active iRacing session and a running telemetry connector to display real-time racing data.

A standalone demo mode is not currently available.

## Project Purpose

SimMetric is primarily a learning and portfolio project.

I started this project to gain practical experience with React and TypeScript by building something related to one of my interests: simracing and motorsport.

Rather than focusing only on tutorials or small isolated exercises, I wanted to work on an application that involves real-time data, component-based architecture, state management, conditional rendering, and interactive UI elements.

The project also provided an opportunity to work with a multi-technology architecture, connecting a React frontend with a Laravel backend and an external telemetry source.

The current version is a functional prototype demonstrating the project's core features. Development is currently paused.

## AI Assistance

AI tools have been used during the development of this project.

**The C#/.NET telemetry connector was generated with AI assistance and is not code I originally wrote myself.** It serves as the data source for the application, allowing me to focus primarily on frontend development.

I also use AI as a learning and development assistant, including for:

- Understanding React and TypeScript concepts
- Discussing implementation approaches
- Generating and adapting code
- Debugging and reviewing code
- Improving existing functionality
- Learning better development practices

The React frontend is the main part of the project where I focused on practicing frontend development, understanding implementation details, and improving my programming skills.

I believe being transparent about AI usage is important, especially when presenting a project as part of a developer portfolio.

## Project Status

**Prototype - development paused**

The core features, including live timing, pit lane monitoring, fuel calculations, and telemetry charts, have been implemented.

Additional features, UI improvements, and code refactoring may be considered in the future.

## Disclaimer

SimMetric is an unofficial personal project and is not affiliated with or endorsed by iRacing.