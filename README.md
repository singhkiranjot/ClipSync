# ClipSync
A cross-platform clipboard synchronization tool built with TypeScript, designed for direct device-to-device syncing over a local network (LAN) without requiring a central cloud relay server.

Status: Early development — starting with local desktop clipboard read/write, change detection, and echo-loop prevention before adding direct LAN sync, encryption, and the Android companion app.

Features & Roadmap
In Progress / Initial Milestone
Clipboard Adapter: Read from and write to the host desktop OS clipboard.

Change Watcher & Echo-Loop Guard: Detect local clipboard changes while suppressing bounce-back loops when remote updates are written to the clipboard.

Core Data Models: Typed structures for clipboard items and sync messages.

Planned Milestones
Local Network (LAN) Discovery & Direct Sync: Discover devices on the same Wi-Fi network (such as mDNS) and sync directly between paired devices without a central server.

Payload Encryption & Pairing: Encrypt clipboard payloads before transmission and pair devices (such as via QR code and shared keys) stored securely on each device.

Desktop Tray App: Run quietly in the background (Windows, macOS, Linux) with quick toggles and status indicators.

Android Companion App: Sync with paired desktop devices over LAN while respecting Android background and clipboard constraints.

Architecture Overview
ClipSync is structured as a modular, event-driven pipeline:

Clipboard Adapter: Isolates OS clipboard reads and writes behind a clean interface.

Change Watcher & Loop Guard: Tracks clipboard state, detects new local copies, and prevents remote writes from triggering outbound sync loops.

Security Layer: Handles payload encryption/decryption and pairing secrets.

Sync Layer: Manages direct local-network connections and message routing between paired devices.
