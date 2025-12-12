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

## Deploy to NanoKVM (Update UI only)

To apply your changes to the actual NanoKVM device:

1. **Build the project**
   ```bash
   npm run build
   ```
   This creates the `dist` directory with the compiled assets.

2. **Transfer files via SCP**
   Replace `<NanoKVM_IP>` with your device's IP address.
   Accessing via SSH is required (enable it in NanoKVM Web Settings > Network > SSH).

   ```bash
   # Backup existing UI (Just in case)
   ssh root@<NanoKVM_IP> "cp -r /kvmapp/server/web /kvmapp/server/web.bak"

   # Upload new files
   scp -r dist/* root@<NanoKVM_IP>:/kvmapp/server/web/
   ```

3. **Verify**
   Reload the NanoKVM web page in your browser.
   If changes are not reflected:
   - Perform a hard refresh (Ctrl+F5 or Cmd+Shift+R).
   - Restart the NanoKVM service:
     ```bash
     ssh root@<NanoKVM_IP> "/etc/init.d/S95nanokvm restart"
     ```
