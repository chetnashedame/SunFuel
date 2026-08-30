# ⚡ SunFuel

> A modern EV charging platform for discovering charging stations, starting charging sessions, tracking live charging activity, and managing charging history.

## Overview

SunFuel is a full-stack electric vehicle charging application built with React, TypeScript, Vite, Spring Boot, and PostgreSQL.

The application provides an end-to-end EV charging experience:

- 🔐 User registration and authentication
- 📍 Charging station discovery
- 🗺️ Location-based station search
- ⚡ Start and stop charging sessions
- 🔴 Active charging session tracking
- 📊 Charging history
- ❤️ Favorite charging stations
- 🚗 Google Maps directions
- 👤 User profile
- 🛡️ Session-based authentication

## Tech Stack

### Frontend

- React
- TypeScript
- Vite
- CSS
- Browser Geolocation API
- Google Maps links

### Backend

- Java
- Spring Boot
- Spring Security
- Spring Data JPA
- Maven
- PostgreSQL
- Flyway database migrations

### Infrastructure

- Docker Compose
- REST APIs
- HTTP-only session cookies

## Architecture

```text
SunFuel
│
├── frontend/
│   ├── React + TypeScript
│   ├── Vite
│   └── CSS
│
├── backend/
│   ├── Spring Boot
│   ├── Authentication
│   ├── Charging Stations
│   ├── Charging Sessions
│   ├── Users
│   └── Flyway Migrations
│
└── docker-compose.yml
