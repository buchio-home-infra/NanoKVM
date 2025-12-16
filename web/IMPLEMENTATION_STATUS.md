# KVM Switch Feature Implementation Status

**Date:** 2025-12-13
**Branch:** `feature/kvm-switch-dev` (based on `v2.3.0`)

## ✅ Completed

1.  **UI Component (`KvmSwitch`)**
    - Created at `web/src/pages/desktop/menu/kvm-switch/index.tsx`.
    - Uses `ArrowLeftRight` icon.
    - Displays a submenu with 4 host buttons.
    - Integrated into the main menu (`web/src/pages/desktop/menu/index.tsx`).

2.  **Configuration**
    - Created `web/public/kvm-hosts.json` to allow customizing host names without rebuilding.
    - `KvmSwitch` component fetches this JSON on mount.

3.  **Local Development Setup**
    - Updated `web/LOCAL_SETUP.md` with instructions for:
        - Running locally with mock server (`npm run mocked`).
        - Building for production (`npm run build`).
        - Deploying to NanoKVM via SCP.

4.  **Build Fixes**
    - Fixed lint errors (unused variables).
    - Resolved missing dependencies/imports.

5.  **Script Execution**
    - Updated `web/public/kvm-hosts.json` structure to support `script` field.
    - Updated `KvmSwitch` component to trigger `runScript` API on host switch.

## 🚧 Pending / Next Steps

1.  **Manual Setup on Device**
    - Create shell scripts (e.g., `switch_to_1.sh`) in `/etc/kvm/scripts/` on the NanoKVM device.
    - Ensure scripts have execution permissions (`chmod +x`).

2.  **Mock Server Update (Optional)**
    - Add a request handler in `web/src/mocks/handlers.ts` to intercept `POST /api/vm/script/run`.

## 📝 How to Resume

1.  **Clone & Setup:**
    ```bash
    git checkout feature/kvm-switch-dev
    cd web
    npm install
    ```

2.  **Start Development:**
    ```bash
    npm run mocked
    ```
    Access at `http://localhost:3002`.

3.  **Deploy:**
    Refer to `web/LOCAL_SETUP.md` for deployment instructions.
