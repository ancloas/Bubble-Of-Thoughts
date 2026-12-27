---
title: "IntenZone End User License Agreement (EULA)"
shortTitle: "End User License Agreement"
description: "The licence terms for installing and using IntenZone, including the system-level changes it makes."
product: "IntenZone"
version: "1.1"
effective: "2026-12-25"
order: 1
---
PLEASE READ THIS AGREEMENT CAREFULLY BEFORE USING INTENZONE.

By selecting "I accept", you agree to be bound by this Agreement. If you do not agree, do not accept and do not use this software.

## 1. Grant of license

Bubble Of Thoughts ("Licensor") grants you a limited, non-exclusive, non-transferable, revocable licence to install and use Intenzone ("Software") for your own personal, non-commercial use, on devices you own or control.

## 2. Restrictions

You may not:

a) copy, modify, merge, distribute or sublicense the Software;

b) reverse engineer, decompile, disassemble or attempt to derive the source code of the Software;

c) use the Software for any commercial purpose or public display;

d) remove or alter any proprietary notices, labels or marks;

e) transfer, sell, rent, lease or lend the Software to any third party;

f) use the Software to build a similar or competing product or service.

## 3. Intellectual property

Intenzone, including its source code, design, algorithms, gamification system, credit mechanism, user interface, graphics and underlying concepts, remains the exclusive intellectual property of Bubble Of Thoughts.

Nothing in this Agreement transfers any intellectual property rights to you. You acquire only the limited right to use the Software as stated here.

## 4. System-level behaviour — please read

This section describes what the Software does to the device it runs on. It is not buried in a general disclaimer, because these behaviours are the whole point of the product and you are entitled to know about them before you install it.

a) Administrator privileges. The Software requires and requests elevated (administrator) rights on Windows in order to change system network settings. It cannot enforce anything without them.

b) Domain Name System changes. While the Software is running, it directs your machine's DNS resolution through a local resolver operated by the Software. This affects all applications on the device, not only web browsers. The Software is considered running even when its window is hidden in the system tray and when it was started automatically at sign-in.

c) Local root certificate authority. The Software generates a private root certificate authority and installs it into the Windows trusted root store so that blocked pages can be redirected to a local page. This means the Software is technically capable of intercepting any local HTTPS traffic. It is designed only to redirect domains you have chosen to block, and it performs no interception, logging or analysis of traffic to any other domain.

d) Background running, system tray and cleanup. Closing the main window with the X button hides the window to the Windows notification area (system tray); it does not quit the Software. While hidden, the Software keeps running in the background, including its local DNS resolver, blocking, and local activity recording described in the Privacy Notice. To actually stop the Software, use "Quit IntenZone" from the tray menu (or decline the first-run consent screen). On a normal quit, the Software restores your original DNS configuration. While it is running, it also keeps your original DNS server configured as a secondary server so that ordinary internet access remains available if the process is terminated involuntarily. While the Software is running, it also starts a hidden recovery helper process and creates a temporary per-user Windows Task Scheduler logon task named "IntenZoneDnsRepair". If the Software is terminated involuntarily (for example, by Task Manager, a power loss or a system crash), the helper restores stale DNS after an unexpected exit, or the repair task restores it at the next sign-in; the repair task is normally removed on a clean quit.

e) Auto-start at sign-in. The Software can optionally start automatically when you sign in to Windows. This is off by default and is enabled only through the "Start IntenZone at sign-in" toggle in the app. When enabled, the Software creates a per-user Windows Task Scheduler logon task named "IntenZone" and starts with elevated privileges at sign-in. Turning the toggle off deletes that task. You can also remove the "IntenZone" task directly in Windows Task Scheduler.

f) Updates and network access. After you accept these documents, the Software periodically checks for updates by sending its current version over HTTPS to its update service at https://autoupdate-server-intenzone.onrender.com/check_update. The response contains version metadata, a signed manifest and release notes, which are shown to you before any update is installed. If you choose to update, the Software downloads the update executable from the official GitHub release host, verifies its digital signature and SHA-256 hash, and runs a local PowerShell helper that replaces the executable in place once the app exits. The update check sends only the current version; it does not send your name, activity history, zones, intentions or other personal data. Like any HTTPS request, the update service and GitHub receive your IP address and standard request metadata. See the Privacy Notice for details. No update is installed without your action.

g) Uninstalling. Removing the Software does not automatically remove the local root certificate from the Windows trusted root store or enabled Task Scheduler entries. See the documentation for how to remove the certificate named "IntenzoneCA" and any remaining "IntenZone" or "IntenZoneDnsRepair" task.

## 5. Privacy

Intenzone operates primarily on your local machine. It does not collect or store telemetry or analytics and does not transmit your personal data to external servers. The only outbound network activity is the update check and optional update download described in section 4(f) and the Privacy Notice; the update check sends only the current app version. See the Privacy Notice for the full description.

All data — focus sessions, credit balance, zones, blocked domains, onboarding preferences and activity history — is stored locally at:

```text
C:\\Users\\<YourName>\\AppData\\Local\\BubbleOfThoughts\\Intenzone\\
```

You may delete that folder at any time to remove all application data. If you enabled auto-start, also turn it off in the app (or delete the "IntenZone" task in Task Scheduler), and remove the "IntenzoneCA" certificate if desired.

The Software will not introduce a new category of off-device data transmission without updating this Agreement and the Privacy Notice and asking for your acceptance where required.

## 6. Disclaimer of warranties

THE SOFTWARE IS PROVIDED "AS IS" WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NON-INFRINGEMENT.

THE LICENSOR DOES NOT WARRANT THAT THE SOFTWARE WILL BE ERROR-FREE OR UNINTERRUPTED, OR THAT ITS BLOCKING WILL BE COMPLETE. NO FOCUS TOOL CAN PREVENT EVERY DISTRACTION.

## 7. Limitation of liability

IN NO EVENT SHALL BUBBLE OF THOUGHTS BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY OR CONSEQUENTIAL DAMAGES ARISING OUT OF OR IN CONNECTION WITH THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGES.

THE LICENSOR'S TOTAL LIABILITY SHALL NOT EXCEED THE AMOUNT YOU PAID FOR THE SOFTWARE.

## 8. Termination

This licence is effective until terminated. It terminates automatically if you fail to comply with any term of this Agreement. On termination you must destroy all copies of the Software in your possession, and you should remove the local root certificate described in section 4(c) and any auto-start task described in section 4(e).

## 9. Governing law

This Agreement is governed by and construed in accordance with the laws of India. Disputes arising under it are subject to the exclusive jurisdiction of the courts of Madhya Pradesh, India.

## 10. Entire agreement

This Agreement, together with the Terms and Conditions and the Privacy Notice, is the entire agreement between you and Bubble Of Thoughts concerning Intenzone and supersedes all prior agreements.

## Version history

- **v1.0** · 2026-11-09 — First published version.

- **v1.1** · 2026-12-25 — Disclose background/tray running, optional auto-start at sign-in, update checks and in-place updates, the original-DNS secondary safety fallback, and the temporary DNS recovery helper/task.
