# Local Setup and Run Guide

This directory contains the NanoKVM web UI source code.

## Prerequisites

- Node.js (v18 or later recommended)
- `npm` or `pnpm`

## Installation

Dependencies have been installed. If you need to reinstall context:

```bash
cd web
npm install
# or
pnpm install
```

## Running Development Server

To start the development server with hot reload:

```bash
npm run dev
```

The server will typically start at `http://localhost:5173`.

## Building for Production

To build the application:

```bash
npm run build
```

The output will be in the `dist` directory.

## running with Mock Server (Recommended for UI Dev)

To run the application with a mock backend (useful for UI development without a real device):

```bash
npm run mocked
```

This starts the server properly configured to intercept API calls.
You can login with receiving **any** username/password.

**Note:** The real default credentials for NanoKVM are:
- Username: `admin`
- Password: `admin`

## Previewing Production Build

To preview the built application locally:

```bash
npm run preview
```

This serves the `dist` folder at `http://localhost:4173`.
