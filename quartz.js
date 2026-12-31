(function () {
  var homeHtml = document.getElementById("article-body").innerHTML;
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var PROJECT_ORDER = [
    "fenrir-rewrite",
    "fenrir-x6871-a16",
    "x6871-fenrir-a15",
    "x6871-orangefox-rust",
    "x6871-cos-17-fixes",
    "x6871-oneui9-fixes",
    "x6871-hakios-staging",
    "gki-5-10-kernel-builder",
    "penumbra",
    "newbies-flasher",
    "transsion-flashable-maker",
    "kpatch-next-module",
    "onepeek",
    "cloud-peek",
    "gofile-rust",
    "ios-emoji-font",
    "winmemorycleaner",
    "antigravity-jailbreak"
  ];

  var NOTES = {
    home: {
      id: "home",
      title: "Sheikh Mehraan",
      group: "",
      meta: "Kashmir - 18 public repos - Updated Dec 31, 2026",
      tags: ["x6871", "mt6895", "mediatek", "rust", "littlekernel"],
      summary: "Developer from Kashmir working on MediaTek bootloaders, bare-metal payloads, Android ROM porting, Rust flashing tools, and utilities around Infinix GT 20 Pro (X6871).",
      links: ["fenrir-rewrite", "fenrir-x6871-a16", "x6871-fenrir-a15", "x6871-orangefox-rust", "x6871-cos-17-fixes", "x6871-oneui9-fixes", "x6871-hakios-staging", "gki-5-10-kernel-builder", "penumbra", "newbies-flasher", "transsion-flashable-maker", "kpatch-next-module", "onepeek", "cloud-peek", "gofile-rust", "ios-emoji-font", "winmemorycleaner", "antigravity-jailbreak", "contact"],
      html: homeHtml
    },
    "fenrir-rewrite": {
      id: "fenrir-rewrite",
      title: "fenrir-rewrite",
      group: "Bootloader, Kernel & ROMs",
      meta: "C, Python, ARM64 & ARM32 Assembly - AGPL-3.0",
      tags: ["mediatek", "littlekernel", "arm64", "arm32", "avb", "mt6895"],
      summary: "Unified MediaTek LittleKernel container toolkit, binary patch engine, vbmeta wrapper, and bare-metal ARM64 and ARM32 payloads.",
      repo: "https://github.com/sheikhmehraann/fenrir-rewrite",
      links: ["home", "fenrir-x6871-a16", "x6871-fenrir-a15", "penumbra"],
      html: [
        "<p>Standalone MediaTek LittleKernel (LK) container toolkit, binary patch engine, and bare-metal ARM64/ARM32 payload framework with zero external Python runtime dependencies.</p>",
        "<div class=\"repo-meta-grid\">",
        "<div class=\"repo-meta-item\"><span class=\"repo-meta-label\">Container</span><span class=\"repo-meta-value\">MTK v1 / v2 + pure-Python ASN.1 DER</span></div>",
        "<div class=\"repo-meta-item\"><span class=\"repo-meta-label\">Targets</span><span class=\"repo-meta-value\">15 ARMv8 devices + 22 ARMv7 families</span></div>",
        "<div class=\"repo-meta-item\"><span class=\"repo-meta-label\">Payloads</span><span class=\"repo-meta-value\">ARM64 stages 1-3 &amp; ARM32 kaeru</span></div>",
        "</div>",
        "<h2 id=\"modules\">Core modules</h2>",
        "<ul>",
        "<li><code>fenrir.container</code> and <code>fenrir.patcher</code> - MediaTek container parser/serializer, AArch64 and ARMv7/Thumb-2 branch encoders, pattern matcher, and <code>override</code>/<code>wrap</code> <code>cert2</code> bypass builders.</li>",
        "<li><code>fenrir.devices</code> and <code>fenrir.avb</code> - Profiles for Nothing Phone 2a/2a Plus, CMF Phone 1, Infinix GT 20 Pro (<code>16.3.0.165</code>), Tecno, Lenovo, Xiaomi, and <code>vbmeta</code> flags=2 re-signing.</li>",
        "<li><code>payloads/arm64</code> and <code>payloads/arm32</code> - Freestanding EL1 payloads and Kconfig-driven ARMv7/Thumb-2 payloads.</li>",
        "</ul>",
        "<div class=\"repo-action-row\"><a class=\"repo-btn\" href=\"https://github.com/sheikhmehraann/fenrir-rewrite\">Open on GitHub</a></div>"
      ].join("")
    },
    "fenrir-x6871-a16": {
      id: "fenrir-x6871-a16",
      title: "Fenrir-X6871-A16",
      group: "Bootloader, Kernel & ROMs",
      meta: "Python, C, ARM64 Assembly - AGPL-3.0 - Release v16.3",
      tags: ["x6871", "mt6895", "mediatek", "littlekernel", "avb", "android-16"],
      summary: "MediaTek LittleKernel payload injector and AVB/verified boot modification framework for Infinix GT 20 Pro (X6871) on Android 16.",
      repo: "https://github.com/sheikhmehraann/Fenrir-X6871-A16",
      links: ["home", "fenrir-rewrite", "x6871-fenrir-a15"],
      html: [
        "<p>Bootloader research framework and payload injection toolkit targeting the Infinix GT 20 Pro (<code>X6871</code> / MediaTek Dimensity 8200 Ultimate <code>MT6895</code>) on Android 16.</p>",
        "<div class=\"repo-meta-grid\">",
        "<div class=\"repo-meta-item\"><span class=\"repo-meta-label\">Target</span><span class=\"repo-meta-value\">Infinix GT 20 Pro (X6871)</span></div>",
        "<div class=\"repo-meta-item\"><span class=\"repo-meta-label\">Platform</span><span class=\"repo-meta-value\">MT6895 / Android 16</span></div>",
        "<div class=\"repo-meta-item\"><span class=\"repo-meta-label\">Stack</span><span class=\"repo-meta-value\">Python, C, ARM64 asm</span></div>",
        "<div class=\"repo-meta-item\"><span class=\"repo-meta-label\">Release</span><span class=\"repo-meta-value\">v16.3</span></div>",
        "</div>",
        "<h2 id=\"what-is-inside\">What is inside</h2>",
        "<ul>",
        "<li><code>payload/</code> - Freestanding AArch64 Stage 1 payload compiled in C and assembly with MMU page-table and fastboot helpers.</li>",
        "<li><code>injector/</code> - MediaTek Container v2 ASN.1 DER <code>cert2</code> override generator (<code>cert_bypass.py</code>), 27 LittleKernel AVB and TEE Root of Trust binary patches, and injection CLI.</li>",
        "<li><code>docs/</code> - Architecture notes, SoC porting guide, and DSU / dm-verity reference.</li>",
        "</ul>",
        "<h2 id=\"related\">Related projects</h2>",
        "<ul>",
        "<li><a class=\"internal\" href=\"#fenrir-rewrite\" data-note=\"fenrir-rewrite\">fenrir-rewrite</a> - Multi-device MediaTek LK container and payload rewrite.</li>",
        "<li><a class=\"internal\" href=\"#x6871-fenrir-a15\" data-note=\"x6871-fenrir-a15\">X6871-Fenrir-A15</a> - Android 14 / 15 LittleKernel patches for the same device.</li>",
        "</ul>",
        "<div class=\"repo-action-row\"><a class=\"repo-btn\" href=\"https://github.com/sheikhmehraann/Fenrir-X6871-A16\">Open on GitHub</a><a class=\"repo-btn secondary-btn\" href=\"https://github.com/sheikhmehraann/Fenrir-X6871-A16/releases\">Releases</a></div>"
      ].join("")
    },
    "x6871-fenrir-a15": {
      id: "x6871-fenrir-a15",
      title: "X6871-Fenrir-A15",
      group: "Bootloader, Kernel & ROMs",
      meta: "Python, Shell, Batch - MIT - Release V1",
      tags: ["x6871", "mt6896", "mediatek", "littlekernel", "xos14", "xos15"],
      summary: "Patched LittleKernel (lk) and bootloader images for Infinix GT 20 Pro (X6871) on XOS 14 and XOS 15.",
      repo: "https://github.com/sheikhmehraann/X6871-Fenrir-A15",
      links: ["home", "fenrir-x6871-a16", "fenrir-rewrite"],
      html: [
        "<p>Patched LittleKernel (<code>lk</code>) and clean boot logo images for the Infinix GT 20 Pro (<code>X6871</code> / <code>MT6896</code>) running Android 14 (XOS 14) and Android 15 (XOS 15 builds <code>165SP05</code> and <code>180SP05</code>).</p>",
        "<div class=\"repo-meta-grid\">",
        "<div class=\"repo-meta-item\"><span class=\"repo-meta-label\">Target</span><span class=\"repo-meta-value\">Infinix GT 20 Pro (X6871)</span></div>",
        "<div class=\"repo-meta-item\"><span class=\"repo-meta-label\">OS Base</span><span class=\"repo-meta-value\">XOS 14 / XOS 15</span></div>",
        "<div class=\"repo-meta-item\"><span class=\"repo-meta-label\">Stack</span><span class=\"repo-meta-value\">Python, Shell, Batch</span></div>",
        "</div>",
        "<h2 id=\"patches\">Key patches</h2>",
        "<ul>",
        "<li>Spoofs verified boot state to <code>green</code> and lock state to <code>LKS_LOCK</code> across <code>lk</code>, <code>bl2_ext</code>, and <code>aee</code> while keeping stock VBMeta intact.</li>",
        "<li>Overrides <code>sec_get_vfy_policy()</code> and fastboot security checks so custom kernels, recoveries, and fastboot streaming stay usable.</li>",
        "<li>Routes Volume Down directly to fastboot, extends USB fastboot idle timeout to 10 minutes, and adds <code>fastboot oem bldr_spoof</code>.</li>",
        "</ul>",
        "<p>For Android 16 on X6871, see <a class=\"internal\" href=\"#fenrir-x6871-a16\" data-note=\"fenrir-x6871-a16\">Fenrir-X6871-A16</a>.</p>",
        "<div class=\"repo-action-row\"><a class=\"repo-btn\" href=\"https://github.com/sheikhmehraann/X6871-Fenrir-A15\">Open on GitHub</a><a class=\"repo-btn secondary-btn\" href=\"https://github.com/sheikhmehraann/X6871-Fenrir-A15/releases\">Releases</a></div>"
      ].join("")
    },
    "x6871-orangefox-rust": {
      id: "x6871-orangefox-rust",
      title: "X6871-OrangeFox-Rust",
      group: "Bootloader, Kernel & ROMs",
      meta: "Rust, GitHub Actions - OrangeFox fox_16.0",
      tags: ["x6871", "mt6895", "rust", "orangefox", "recovery", "android-16"],
      summary: "Pure-Rust rewrite of the Infinix GT 20 Pro (X6871, kernel 6.12) OrangeFox fox_16.0 recovery device tree and tooling.",
      repo: "https://github.com/sheikhmehraann/X6871-OrangeFox-Rust",
      links: ["home", "x6871-cos-17-fixes", "newbies-flasher"],
      html: [
        "<p>Pure-Rust rewrite of the Infinix GT 20 Pro (<code>Infinix-X6871</code>, <code>MT6895</code>, Linux 6.12) custom recovery tree and build tooling targeting OrangeFox <code>fox_16.0</code> (<code>vendor_boot.img</code> v4).</p>",
        "<div class=\"repo-meta-grid\">",
        "<div class=\"repo-meta-item\"><span class=\"repo-meta-label\">Target</span><span class=\"repo-meta-value\">OrangeFox fox_16.0 (vendor_boot v4)</span></div>",
        "<div class=\"repo-meta-item\"><span class=\"repo-meta-label\">Kernel</span><span class=\"repo-meta-value\">Linux 6.12 GKI</span></div>",
        "<div class=\"repo-meta-item\"><span class=\"repo-meta-label\">Workspace</span><span class=\"repo-meta-value\">5 Rust crates + CI workflows</span></div>",
        "</div>",
        "<h2 id=\"crates\">Workspace crates</h2>",
        "<ul>",
        "<li><code>x6871-core</code> and <code>x6871-tool</code> - Shared device spec, SHA-256 verification, OrangeFox tree generator, and invariant validator.</li>",
        "<li><code>x6871-init</code> and <code>mtk-plpath-utils</code> - Rust replacements for <code>init_Infinix-X6871.cpp</code> and <code>mtk_plpath_utils.cpp</code> (preloader parser and <code>/dev/device-mapper</code> ioctls).</li>",
        "<li><code>ko-patcher</code> - Signature-verified AArch64 kernel module patcher for touch and haptics drivers.</li>",
        "</ul>",
        "<div class=\"repo-action-row\"><a class=\"repo-btn\" href=\"https://github.com/sheikhmehraann/X6871-OrangeFox-Rust\">Open on GitHub</a></div>"
      ].join("")
    },
    "x6871-cos-17-fixes": {
      id: "x6871-cos-17-fixes",
      title: "X6871-COS-17-Fixes",
      group: "Bootloader, Kernel & ROMs",
      meta: "C++, Python, SELinux CIL - Android 17",
      tags: ["x6871", "mt6895", "coloros-17", "android-17", "selinux", "aidl"],
      summary: "Native AIDL HALs, binary patches, SELinux Enforcing policies, and EROFS staging tools for porting Hybrid ColorOS 17 onto Infinix GT 20 Pro.",
      repo: "https://github.com/sheikhmehraann/X6871-COS-17-Fixes",
      links: ["home", "x6871-oneui9-fixes", "x6871-orangefox-rust", "transsion-flashable-maker"],
      html: [
        "<p>Porting fixes, native C++ AIDL HAL services, framework/ELF patches, SELinux Enforcing CIL policy rules, and DNA EROFS packing scripts for Hybrid ColorOS 17 (Android 17 / SDK 37) on the Infinix GT 20 Pro (<code>Infinix-X6871</code> / <code>MT6895</code>).</p>",
        "<div class=\"repo-meta-grid\">",
        "<div class=\"repo-meta-item\"><span class=\"repo-meta-label\">Base</span><span class=\"repo-meta-value\">Hybrid ColorOS 17 (Android 17)</span></div>",
        "<div class=\"repo-meta-item\"><span class=\"repo-meta-label\">Vendor</span><span class=\"repo-meta-value\">Stock X6871 A16 (GKI 6.12.38)</span></div>",
        "<div class=\"repo-meta-item\"><span class=\"repo-meta-label\">Security</span><span class=\"repo-meta-value\">SELinux Enforcing (secilc RC=0)</span></div>",
        "</div>",
        "<h2 id=\"subsystems\">Subsystems implemented</h2>",
        "<ul>",
        "<li>Display, refresh, and FOD: strict 60/120/144 Hz refresh rate enforcement, HWC3 backlight, MTK <code>IPictureQuality_AIDL</code> color modes, 480 dpi + centered X6871 punch-hole cutout, Goodix GW9578 optical FOD across lockscreen/AOD/screen-off, and full AMOLED AOD.</li>",
        "<li>Native AIDL HALs: <code>ICharger</code> (live metrics and bypass charging), <code>IOplusTouch</code> V2 with 14 ms Double Tap to Wake, <code>IGameOptHalService</code> V2, <code>ICryptoeng</code> V1, <code>IMBrain</code> V7, and AW8692x 24 kHz RichTap O-Haptics.</li>",
        "<li>System bring-up: 5-second <code>InputReader</code> hang fix, 8 GiB ZRAM / <code>osvelte</code> tuning, NFC, Face Unlock, dual camera stack, and verified EROFS packing across <code>system</code>, <code>system_ext</code>, <code>product</code>, <code>vendor</code>, and <code>odm</code>.</li>",
        "</ul>",
        "<div class=\"repo-action-row\"><a class=\"repo-btn\" href=\"https://github.com/sheikhmehraann/X6871-COS-17-Fixes\">Open on GitHub</a></div>"
      ].join("")
    },
    "x6871-oneui9-fixes": {
      id: "x6871-oneui9-fixes",
      title: "X6871-ONEUI9-Fixes",
      group: "Bootloader, Kernel & ROMs",
      meta: "Python, Shell, SELinux CIL - Android 17",
      tags: ["x6871", "mt6895", "oneui-9", "android-17", "selinux", "vintf"],
      summary: "Minimal boot fixes, cgroup v2 and VINTF compatibility updates, and SELinux Enforcing precompilation for porting OneUI 9.0 onto Infinix GT 20 Pro.",
      repo: "https://github.com/sheikhmehraann/X6871-ONEUI9-Fixes",
      links: ["home", "x6871-cos-17-fixes"],
      html: [
        "<p>Minimal boot fixes for porting Samsung OneUI 9.0 (<code>M076BXXS5CZK4</code>, Android 17 / SDK 37) onto Infinix GT 20 Pro (<code>Infinix-X6871</code>, <code>MT6895</code>, GKI 6.12.38) without modifying donor APKs or JARs.</p>",
        "<div class=\"repo-meta-grid\">",
        "<div class=\"repo-meta-item\"><span class=\"repo-meta-label\">Donor</span><span class=\"repo-meta-value\">OneUI 9.0 (Android 17)</span></div>",
        "<div class=\"repo-meta-item\"><span class=\"repo-meta-label\">Vendor</span><span class=\"repo-meta-value\">Stock X6871 (GKI 6.12.38)</span></div>",
        "<div class=\"repo-meta-item\"><span class=\"repo-meta-label\">Policy</span><span class=\"repo-meta-value\">secilc policyvers 33</span></div>",
        "</div>",
        "<h2 id=\"fixes\">Boot fixes</h2>",
        "<ul>",
        "<li>Clears Samsung-specific <code>_202504</code> attributes in <code>system_ext/etc/selinux/mapping/202504.cil</code> and removes duplicate vendor hwservice contexts so <code>secilc</code> compiles cleanly.</li>",
        "<li>Replaces OneUI Cgroup v1 config with stock X6871 Cgroup v2 and marks absent Samsung HALs optional in <code>compatibility_matrix.device.xml</code>.</li>",
        "<li>Updates <code>system/build.prop</code> for Mali G610 (<code>libMEOW</code>) and stock <code>media_profiles_V1_0.xml</code>.</li>",
        "</ul>",
        "<div class=\"repo-action-row\"><a class=\"repo-btn\" href=\"https://github.com/sheikhmehraann/X6871-ONEUI9-Fixes\">Open on GitHub</a></div>"
      ].join("")
    },
    "x6871-hakios-staging": {
      id: "x6871-hakios-staging",
      title: "X6871-HakiOS-Staging",
      group: "Bootloader, Kernel & ROMs",
      meta: "C, ARM64 Assembly, Python, GitHub Actions",
      tags: ["x6871", "mt6895", "xnu", "hakios", "arm64", "bootloader"],
      summary: "Board definitions, mtkloader entry code, UFS DSU overlay, and macOS GitHub Actions XNU build workflow for Infinix GT 20 Pro.",
      repo: "https://github.com/sheikhmehraann/X6871-HakiOS-Staging",
      links: ["home", "fenrir-rewrite"],
      html: [
        "<p>Board staging files and macOS GitHub Actions pipeline for building <code>xnu-kernel-mtk-helio</code> / HakiOS targets on the Infinix GT 20 Pro (<code>X6871</code> / <code>MT6895</code>).</p>",
        "<div class=\"repo-meta-grid\">",
        "<div class=\"repo-meta-item\"><span class=\"repo-meta-label\">SoC</span><span class=\"repo-meta-value\">MT6895 (soc/mt6895.toml)</span></div>",
        "<div class=\"repo-meta-item\"><span class=\"repo-meta-label\">Loader</span><span class=\"repo-meta-value\">mtkloader_x6871.c + start_x6871.S</span></div>",
        "<div class=\"repo-meta-item\"><span class=\"repo-meta-label\">CI</span><span class=\"repo-meta-value\">macOS 15 + LLVM/LLD + iOS 16.5 SDK</span></div>",
        "</div>",
        "<h2 id=\"layout\">Contents</h2>",
        "<ul>",
        "<li><code>boards/x6871/board.toml</code> and <code>soc/mt6895.toml</code> - Memory map, ramoops, display framebuffer, and connsys EMI layout.</li>",
        "<li><code>mtkloader/</code> and <code>kernel/mtk_ufs_dsu.c</code> - Bare-metal startup assembly, C loader, and UFS DSU storage overlay.</li>",
        "<li><code>tools/</code> - Chainboot helper (<code>chainboot_v4.py</code>), 8x16 font generator, and symbol table generator.</li>",
        "</ul>",
        "<div class=\"repo-action-row\"><a class=\"repo-btn\" href=\"https://github.com/sheikhmehraann/X6871-HakiOS-Staging\">Open on GitHub</a></div>"
      ].join("")
    },
    "gki-5-10-kernel-builder": {
      id: "gki-5-10-kernel-builder",
      title: "gki-5.10-kernel-builder",
      group: "Bootloader, Kernel & ROMs",
      meta: "Shell, GitHub Actions, LLVM 17",
      tags: ["gki", "kernel", "apatch", "anykernel3", "github-actions"],
      summary: "GitHub Actions workflow compiling Android Common Kernel 5.10.270 with APatch root and AnyKernel3 packaging.",
      repo: "https://github.com/sheikhmehraann/gki-5.10-kernel-builder",
      links: ["home", "kpatch-next-module", "ios-emoji-font"],
      html: [
        "<p>Automated GitHub Actions pipeline that builds universal Android Common Kernel 5.10.270 (Rama ACK) using LLVM 17 and Thin LTO, patches the kernel image with APatch (<code>kptools</code>), and packages an AnyKernel3 flashable zip.</p>",
        "<div class=\"repo-meta-grid\">",
        "<div class=\"repo-meta-item\"><span class=\"repo-meta-label\">Kernel</span><span class=\"repo-meta-value\">Android GKI 5.10.270</span></div>",
        "<div class=\"repo-meta-item\"><span class=\"repo-meta-label\">Root</span><span class=\"repo-meta-value\">APatch (KernelPatch)</span></div>",
        "<div class=\"repo-meta-item\"><span class=\"repo-meta-label\">Toolchain</span><span class=\"repo-meta-value\">LLVM 17, Thin LTO, BBR/FQ</span></div>",
        "</div>",
        "<h2 id=\"outputs\">Build outputs</h2>",
        "<ul>",
        "<li>Patched <code>Image</code> and <code>Image.gz</code> binaries.</li>",
        "<li><code>Kernel-5.10.270-Universal.zip</code> (AnyKernel3 recovery zip).</li>",
        "</ul>",
        "<div class=\"repo-action-row\"><a class=\"repo-btn\" href=\"https://github.com/sheikhmehraann/gki-5.10-kernel-builder\">Open on GitHub</a></div>"
      ].join("")
    },
    penumbra: {
      id: "penumbra",
      title: "Penumbra",
      group: "Flashing & MTK Tools",
      meta: "Rust - AGPL-3.0",
      tags: ["rust", "mediatek", "brom", "preloader", "flashing", "tui"],
      summary: "MediaTek flash tool in Rust (antumbra TUI/CLI and penumbra-mtk library) supporting BROM/Preloader exploits, DA/SLA auth, readback, and flashing.",
      repo: "https://github.com/sheikhmehraann/Penumbra",
      links: ["home", "fenrir-rewrite", "transsion-flashable-maker"],
      html: [
        "<p>MediaTek device communication and flashing suite written in Rust (Edition 2024), split into the <code>penumbra-mtk</code> library crate and the <code>antumbra</code> TUI/CLI application.</p>",
        "<div class=\"repo-meta-grid\">",
        "<div class=\"repo-meta-item\"><span class=\"repo-meta-label\">Crates</span><span class=\"repo-meta-value\">penumbra-mtk, antumbra, penumbra-macros</span></div>",
        "<div class=\"repo-meta-item\"><span class=\"repo-meta-label\">Transport</span><span class=\"repo-meta-value\">libusb / nusb / serialport</span></div>",
        "<div class=\"repo-meta-item\"><span class=\"repo-meta-label\">License</span><span class=\"repo-meta-value\">AGPL-3.0-or-later</span></div>",
        "</div>",
        "<h2 id=\"components\">Components</h2>",
        "<ul>",
        "<li><code>core/src/</code> - BROM/Preloader handshake, DA protocol, exploit payloads (<code>brom_defuse.bin</code>, <code>extloader_v5/v6</code>, <code>da_x</code>, <code>da_xml</code>, <code>sla_xml</code>), SLA/auth keyring, and storage read/write.</li>",
        "<li><code>app/src/</code> - Terminal UI built with <code>ratatui</code> alongside CLI commands, theming, and Windows driver/packaging scripts.</li>",
        "</ul>",
        "<div class=\"repo-action-row\"><a class=\"repo-btn\" href=\"https://github.com/sheikhmehraann/Penumbra\">Open on GitHub</a></div>"
      ].join("")
    },
    "newbies-flasher": {
      id: "newbies-flasher",
      title: "Newbies-Flasher",
      group: "Flashing & MTK Tools",
      meta: "Rust, GitHub Actions",
      tags: ["rust", "android", "recovery", "lptools", "vbmeta", "payload-bin", "github-actions"],
      summary: "Pure-Rust Android recovery flashable ZIP builder and static ARM64 update-binary with zero-copy payload.bin decoding, 32-connection downloader, and GoFile upload.",
      repo: "https://github.com/sheikhmehraann/Newbies-Flasher",
      links: ["home", "transsion-flashable-maker", "gofile-rust", "x6871-orangefox-rust"],
      html: [
        "<p>Pure-Rust Android recovery flashable ZIP builder and static ARM64 recovery flasher. Downloads Android archives over 32 concurrent HTTP Range connections, decodes <code>payload.bin</code> (CrAU v2) zero-copy directly from <code>STORED</code> OTA ZIPs, packs dual-slot A/B flashable ZIPs with multi-threaded ZSTD, and uploads to GoFile.</p>",
        "<div class=\"repo-meta-grid\">",
        "<div class=\"repo-meta-item\"><span class=\"repo-meta-label\">Runtime</span><span class=\"repo-meta-value\">Static ARM64 Rust update-binary</span></div>",
        "<div class=\"repo-meta-item\"><span class=\"repo-meta-label\">Pipeline</span><span class=\"repo-meta-value\">Host Rust CLI / GitHub Actions</span></div>",
        "<div class=\"repo-meta-item\"><span class=\"repo-meta-label\">Flashing</span><span class=\"repo-meta-value\">Dual-slot A/B + liblp super cleanup</span></div>",
        "</div>",
        "<h2 id=\"layout\">Repository layout</h2>",
        "<ul>",
        "<li><code>crates/cli</code> - Host CLI (<code>bin/newbies-flasher</code>) for multi-host download, extraction, ZIP building, and latency-probed GoFile upload.</li>",
        "<li><code>crates/flasher</code> - Static ARM64 recovery <code>update-binary</code> (<code>assets/META-INF/com/google/android/update-binary</code>) with <code>lptools</code> syntax and post-flash checks.</li>",
        "<li><code>.github/workflows/</code> - <code>ci.yml</code> (tests, static musl builds, QEMU ARM64 E2E verification) and <code>build.yml</code>.</li>",
        "</ul>",
        "<div class=\"repo-action-row\"><a class=\"repo-btn\" href=\"https://github.com/sheikhmehraann/Newbies-Flasher\">Open on GitHub</a></div>"
      ].join("")
    },
    "transsion-flashable-maker": {
      id: "transsion-flashable-maker",
      title: "Transsion-Flashable-Maker",
      group: "Flashing & MTK Tools",
      meta: "Rust, GitHub Actions - MIT",
      tags: ["rust", "transsion", "infinix", "lptools", "recovery", "android"],
      summary: "Pure-Rust pipeline converting Transsion stock firmware dumps into dual-slot A/B recovery-flashable ZIPs with zero-copy sparse super.img unpacking.",
      repo: "https://github.com/sheikhmehraann/Transsion-Flashable-Maker",
      links: ["home", "newbies-flasher", "x6871-cos-17-fixes", "gofile-rust"],
      html: [
        "<p>Pure-Rust pipeline that converts Transsion (Infinix, Tecno, itel) stock firmware packages (base and regional sparse <code>super.img</code> plus static partitions) into dual-slot A/B recovery-flashable ZIP archives.</p>",
        "<div class=\"repo-meta-grid\">",
        "<div class=\"repo-meta-item\"><span class=\"repo-meta-label\">Unpacker</span><span class=\"repo-meta-value\">Zero-copy parallel liblp over sparse images</span></div>",
        "<div class=\"repo-meta-item\"><span class=\"repo-meta-label\">Merge</span><span class=\"repo-meta-value\">Base + regional (tr_*, vbmeta, tkv)</span></div>",
        "<div class=\"repo-meta-item\"><span class=\"repo-meta-label\">Stack</span><span class=\"repo-meta-value\">Rust (musl + ARM64 recovery binary)</span></div>",
        "</div>",
        "<h2 id=\"layout\">Repository layout</h2>",
        "<ul>",
        "<li><code>crates/cli</code> - Host CLI (<code>bin/transsion-maker</code>) for 32-connection download, extraction, <code>super.img</code> unpack, regional merge, Markdown ROM audit, ZIP build, and streaming GoFile upload.</li>",
        "<li><code>crates/flasher</code> - Static ARM64 recovery <code>update-binary</code> bundled with <code>avbctl</code> and <code>lptools</code>.</li>",
        "<li><code>.github/workflows/</code> - <code>ci.yml</code> (QEMU ARM64 E2E tests), <code>release-rom.yml</code>, and <code>inspect-rom.yml</code>.</li>",
        "</ul>",
        "<div class=\"repo-action-row\"><a class=\"repo-btn\" href=\"https://github.com/sheikhmehraann/Transsion-Flashable-Maker\">Open on GitHub</a><a class=\"repo-btn secondary-btn\" href=\"https://github.com/sheikhmehraann/Transsion-Flashable-Maker/releases\">Releases</a></div>"
      ].join("")
    },
    "kpatch-next-module": {
      id: "kpatch-next-module",
      title: "KPatch-Next-Module",
      group: "Mods, Apps & Utilities",
      meta: "Rust, JavaScript, Vite - GPL-3.0",
      tags: ["rust", "kernelsu", "kernelpatch", "kpm", "android", "webui"],
      summary: "Standalone KernelPatch (0xd09) KPM loader and boot image patcher for KernelSU, rewritten as static ARM64 Rust binaries with a Vite WebUI.",
      repo: "https://github.com/sheikhmehraann/KPatch-Next-Module",
      links: ["home", "gki-5-10-kernel-builder"],
      html: [
        "<p>Standalone KernelPatch (<code>0xd09</code>) KPM loader and boot image patcher for KernelSU, rewritten in static <code>aarch64-unknown-linux-musl</code> Rust with a Vite/Material WebUI.</p>",
        "<div class=\"repo-meta-grid\">",
        "<div class=\"repo-meta-item\"><span class=\"repo-meta-label\">Target</span><span class=\"repo-meta-value\">aarch64-unknown-linux-musl</span></div>",
        "<div class=\"repo-meta-item\"><span class=\"repo-meta-label\">Syscall</span><span class=\"repo-meta-value\">Direct __NR_truncate (45) supercall</span></div>",
        "<div class=\"repo-meta-item\"><span class=\"repo-meta-label\">License</span><span class=\"repo-meta-value\">GPL-3.0</span></div>",
        "</div>",
        "<h2 id=\"structure\">Structure</h2>",
        "<ul>",
        "<li><code>rust/</code> - Static <code>kpatch</code> supercall client (<code>hello</code>, <code>kpver</code>, <code>kver</code>, <code>kpm</code>, <code>rehook</code>, <code>exclude_set</code>) and <code>kpctl</code> boot/service/WebUI runner.</li>",
        "<li><code>module/</code> and <code>webui/</code> - KernelSU/Magisk module tree (<code>kpimg</code>, root-UID <code>0xd09</code>) and compiled WebUI assets.</li>",
        "</ul>",
        "<div class=\"repo-action-row\"><a class=\"repo-btn\" href=\"https://github.com/sheikhmehraann/KPatch-Next-Module\">Open on GitHub</a></div>"
      ].join("")
    },
    onepeek: {
      id: "onepeek",
      title: "OnePeek",
      group: "Mods, Apps & Utilities",
      meta: "Kotlin, Gradle, Xposed API 82/93 & libxposed API 102 - MIT",
      tags: ["lsposed", "libxposed", "xposed", "kotlin", "android", "google-one"],
      summary: "Dual-flavor Xposed module scoped strictly to Google One with a 296-SKU Play Billing scanner, multi-account binding, trial stacking, Plan A flow, and diagnostics.",
      repo: "https://github.com/sheikhmehraann/OnePeek",
      links: ["home"],
      html: [
        "<p>Dual-flavor Xposed module scoped strictly to Google One (<code>com.google.android.apps.subscriptions.red</code>), built as both a universal Xposed API 82/93 APK (LSPosed, JingMatrix Vector, ReLSPosed, LSPatch) and a native libxposed API 102 APK. Adds a floating <code>Offers</code> button for scanning Google Play Billing offers and free trials on the active Play account and launching Google Play's official checkout sheet after confirmation.</p>",
        "<div class=\"repo-meta-grid\">",
        "<div class=\"repo-meta-item\"><span class=\"repo-meta-label\">Language</span><span class=\"repo-meta-value\">Kotlin (Gradle)</span></div>",
        "<div class=\"repo-meta-item\"><span class=\"repo-meta-label\">Flavors</span><span class=\"repo-meta-value\">universal (API 82/93) &amp; api102</span></div>",
        "<div class=\"repo-meta-item\"><span class=\"repo-meta-label\">Catalog</span><span class=\"repo-meta-value\">296 SKUs (Quick / Ultra / Full)</span></div>",
        "</div>",
        "<h2 id=\"how-it-works\">How it works</h2>",
        "<ul>",
        "<li><code>BillingSession.kt</code> and <code>BatchPolicy.kt</code> - Paced Play Billing scanner with bounded concurrency, 15s watchdog timeouts, retry backoff, pre-checkout conflict checks, and post-checkout status re-verification at 30s, 85s, and 150s.</li>",
        "<li><code>TrialStackPolicy.kt</code> and <code>PlanAPolicy.kt</code> - Same-tier multi-trial cart builder with conflict-isolation presets and 3-stage Billing 9.1.0 multi-line item replacement tracking.</li>",
        "<li><code>SkuCatalog.kt</code>, <code>AccountHint.kt</code>, <code>OfferPricing.kt</code>, and <code>HookDiagnostics.kt</code> - 296-SKU catalog, passive <code>Bundle</code> SKU capture, multi-account binding, ISO-8601 duration parsing, and runtime hook diagnostics export.</li>",
        "</ul>",
        "<div class=\"repo-action-row\"><a class=\"repo-btn\" href=\"https://github.com/sheikhmehraann/OnePeek\">Open on GitHub</a><a class=\"repo-btn secondary-btn\" href=\"https://github.com/sheikhmehraann/OnePeek/releases\">Releases</a></div>"
      ].join("")
    },
    "cloud-peek": {
      id: "cloud-peek",
      title: "cloud-peek",
      group: "Mods, Apps & Utilities",
      meta: "TypeScript, Next.js, React, SQLite / Postgres - GPL-3.0",
      tags: ["typescript", "nextjs", "react", "streaming", "stremio", "plugins"],
      summary: "Browser-native streaming front end with Stremio addons, sandboxed web plugins, torrent and local media playback, and a signed HLS/DASH proxy.",
      repo: "https://github.com/sheikhmehraann/cloud-peek",
      links: ["home"],
      html: [
        "<p>Browser-native streaming front end with a CloudStream-inspired provider, repository, and sandboxed web plugin system. Built with Next.js, React, and TypeScript; runs locally on SQLite (<code>node:sqlite</code>) or on Google Cloud Run with Cloud SQL Postgres.</p>",
        "<div class=\"repo-meta-grid\">",
        "<div class=\"repo-meta-item\"><span class=\"repo-meta-label\">Stack</span><span class=\"repo-meta-value\">Next.js, React, TypeScript</span></div>",
        "<div class=\"repo-meta-item\"><span class=\"repo-meta-label\">Storage</span><span class=\"repo-meta-value\">SQLite locally / Postgres on Cloud Run</span></div>",
        "<div class=\"repo-meta-item\"><span class=\"repo-meta-label\">License</span><span class=\"repo-meta-value\">GPL-3.0</span></div>",
        "</div>",
        "<h2 id=\"what-works\">What is inside</h2>",
        "<ul>",
        "<li>Providers and addons: Stremio addon support (Cinemeta, Torrentio, OpenSubtitles v3 enabled on first run), built-in open catalogue providers (Internet Archive, Wikimedia Commons, NASA, TED), custom addon manifests, and sandboxed web plugins.</li>",
        "<li>Playback and proxy: MP4 torrent streaming with Range seeking, on-the-fly ffmpeg remuxing of MKV and AVI releases to fragmented MP4, custom React player over <code>&lt;video&gt;</code> + <code>hls.js</code> + <code>dash.js</code>, SRT-to-WebVTT conversion, and a signed media proxy with SSRF host allowlists.</li>",
        "<li>Local files and library: scans configured local movie folders with Range streaming, tracks watch history and continue-watching progress per profile cookie, and keeps per-browser language, resolution, and subtitle defaults.</li>",
        "</ul>",
        "<div class=\"repo-action-row\"><a class=\"repo-btn\" href=\"https://github.com/sheikhmehraann/cloud-peek\">Open on GitHub</a></div>"
      ].join("")
    },
    "gofile-rust": {
      id: "gofile-rust",
      title: "GoFile-Rust",
      group: "Mods, Apps & Utilities",
      meta: "Rust, reqwest + rustls, egui / eframe",
      tags: ["rust", "gofile", "egui", "cli", "uploader"],
      summary: "Pure-Rust CLI and egui desktop GUI for uploading local files, transferring remote URLs, and copying GoFile links with regional endpoint probing.",
      repo: "https://github.com/sheikhmehraann/GoFile-Rust",
      links: ["home", "newbies-flasher", "transsion-flashable-maker"],
      html: [
        "<p>Pure-Rust CLI and desktop GUI (<code>eframe</code> / <code>egui</code>) for uploading local files and directories, transferring remote URLs, and cloning or streaming GoFile links with zero external runtime binaries.</p>",
        "<div class=\"repo-meta-grid\">",
        "<div class=\"repo-meta-item\"><span class=\"repo-meta-label\">HTTP Stack</span><span class=\"repo-meta-value\">reqwest + rustls + hyper</span></div>",
        "<div class=\"repo-meta-item\"><span class=\"repo-meta-label\">UI</span><span class=\"repo-meta-value\">CLI + egui desktop window</span></div>",
        "<div class=\"repo-meta-item\"><span class=\"repo-meta-label\">Builds</span><span class=\"repo-meta-value\">Static CRT portable executable</span></div>",
        "</div>",
        "<h2 id=\"features\">Key features</h2>",
        "<ul>",
        "<li><code>src/upload.rs</code> and <code>src/api.rs</code> - Zero-copy 1 MiB read-ahead pipeline, exact <code>Content-Length</code> streaming, regional keep-alive probing across 8 GoFile regions, and pause/resume session logs.</li>",
        "<li><code>src/resolvers.rs</code> and <code>src/transfer.rs</code> - Resolves Google Drive, MediaFire, SourceForge, Dropbox, GitHub, and direct HTTP(S) links with 16-connection Range download or zero-disk streaming plus GoFile-to-GoFile server copy.</li>",
        "</ul>",
        "<div class=\"repo-action-row\"><a class=\"repo-btn\" href=\"https://github.com/sheikhmehraann/GoFile-Rust\">Open on GitHub</a></div>"
      ].join("")
    },
    "ios-emoji-font": {
      id: "ios-emoji-font",
      title: "IOS-Emoji-Font",
      group: "Mods, Apps & Utilities",
      meta: "Magisk / KernelSU / APatch, Python, Shell - MIT",
      tags: ["magisk", "kernelsu", "apatch", "android", "fonts"],
      summary: "Systemless module replacing Android system fonts with Apple SF Pro and iOS emoji, plus multilingual metric patch tools.",
      repo: "https://github.com/sheikhmehraann/IOS-Emoji-Font",
      links: ["home", "gki-5-10-kernel-builder"],
      html: [
        "<p>Systemless module for Magisk, KernelSU, and APatch that replaces Android system typography with Apple SF Pro and Apple Color Emoji across <code>/system</code>, <code>/product</code>, <code>/system_ext</code>, and <code>/vendor</code>, with <code>post-fs-data</code> binding and GMS font override handling.</p>",
        "<p>Includes multilingual Noto font files (Devanagari, Gurmukhi, Bengali, Gujarati, Tamil, Telugu, Malayalam, Kannada, Sinhala, Nastaliq Urdu, Arabic, Hebrew) and Python metric-patching scripts.</p>",
        "<div class=\"repo-action-row\"><a class=\"repo-btn\" href=\"https://github.com/sheikhmehraann/IOS-Emoji-Font\">Open on GitHub</a><a class=\"repo-btn secondary-btn\" href=\"https://github.com/sheikhmehraann/IOS-Emoji-Font/releases\">Releases</a></div>"
      ].join("")
    },
    winmemorycleaner: {
      id: "winmemorycleaner",
      title: "WinMemoryCleaner",
      group: "Mods, Apps & Utilities",
      meta: "C#, WPF, Windows NT API - GPL-3.0",
      tags: ["windows", "csharp", "wpf"],
      summary: "Modified fork of Igor Mundstein's WinMemoryCleaner with extra Windows tweaks and tray-only behavior.",
      repo: "https://github.com/sheikhmehraann/WinMemoryCleaner",
      links: ["home"],
      html: [
        "<p>Personal modified fork of Igor Mundstein's open-source WinMemoryCleaner (C# / WPF). Adds native Windows tweak toggles, a compact 2-column settings layout for high-DPI screens, minimize/close-to-tray behavior, and sequential task scheduling.</p>",
        "<div class=\"repo-action-row\"><a class=\"repo-btn\" href=\"https://github.com/sheikhmehraann/WinMemoryCleaner\">Open on GitHub</a><a class=\"repo-btn secondary-btn\" href=\"https://github.com/sheikhmehraann/WinMemoryCleaner/releases\">Releases</a></div>"
      ].join("")
    },
    "antigravity-jailbreak": {
      id: "antigravity-jailbreak",
      title: "Antigravity-Jailbreak",
      group: "Mods, Apps & Utilities",
      meta: "Python, Batch, Markdown - MIT",
      tags: ["antigravity", "agents-md", "python"],
      summary: "System prompt profiles and a Python/Batch switcher for Google Antigravity AGENTS.md files.",
      repo: "https://github.com/sheikhmehraann/Antigravity-Jailbreak",
      links: ["home"],
      html: [
        "<p>Collection of system instruction profiles and a small switcher utility (<code>set-rules.py</code>, <code>set-rules.bat</code>, <code>setup.bat</code>) that syncs rule files across global and workspace <code>AGENTS.md</code> paths for Google Antigravity.</p>",
        "<div class=\"repo-action-row\"><a class=\"repo-btn\" href=\"https://github.com/sheikhmehraann/Antigravity-Jailbreak\">Open on GitHub</a></div>"
      ].join("")
    },
    contact: {
      id: "contact",
      title: "Where to find me",
      group: "",
      meta: "Sheikh Mehraan - Kashmir",
      tags: ["sheikhmehraann", "sheikhmehraan", "mehraann19"],
      summary: "Official links for Sheikh Mehraan across GitHub, Telegram, and email.",
      links: ["home"],
      html: [
        "<p>Reach me on GitHub, Telegram, or email. These are my real accounts:</p>",
        "<ul class=\"contact-list\">",
        "<li>Website: <a href=\"https://sheikhmehraann.github.io/\">sheikhmehraann.github.io</a></li>",
        "<li>GitHub: <a rel=\"me\" href=\"https://github.com/sheikhmehraann\">github.com/sheikhmehraann</a> (<code>@sheikhmehraann</code>)</li>",
        "<li>Telegram: <a rel=\"me\" href=\"https://t.me/mehraann19\">t.me/mehraann19</a> (<code>@mehraann19</code>)</li>",
        "<li>Email: <a href=\"mailto:mehraann.19@gmail.com\">mehraann.19@gmail.com</a></li>",
        "</ul>"
      ].join("")
    }
  };

  var currentNoteId = "home";
  var centerEl = document.querySelector(".center");
  var titleEl = document.getElementById("article-title");
  var metaEl = document.getElementById("content-meta");
  var tagsEl = document.getElementById("article-tags");
  var crumbsEl = document.getElementById("breadcrumbs");
  var bodyEl = document.getElementById("article-body");
  var tocListEl = document.getElementById("toc-list");
  var backlinksListEl = document.getElementById("backlinks-list");
  var progressEl = document.getElementById("reading-progress");
  var popoverEl = document.getElementById("note-popover");

  function escapeHtml(str) {
    return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function getBacklinks(noteId) {
    var list = [];
    Object.keys(NOTES).forEach(function (k) {
      if (k !== noteId && NOTES[k].links.indexOf(noteId) !== -1) {
        list.push(NOTES[k]);
      }
    });
    return list;
  }

  function buildPagerHtml(noteId) {
    var idx = PROJECT_ORDER.indexOf(noteId);
    if (idx === -1) return "";
    var prevId = idx > 0 ? PROJECT_ORDER[idx - 1] : null;
    var nextId = idx < PROJECT_ORDER.length - 1 ? PROJECT_ORDER[idx + 1] : null;
    var parts = ["<nav class=\"note-pager\" aria-label=\"Project navigation\">"];
    if (prevId) {
      parts.push("<a class=\"pager-link prev\" href=\"#" + prevId + "\" data-note=\"" + prevId + "\"><span class=\"pager-dir\">Previous</span><span class=\"pager-title\">" + escapeHtml(NOTES[prevId].title) + "</span></a>");
    }
    if (nextId) {
      parts.push("<a class=\"pager-link next\" href=\"#" + nextId + "\" data-note=\"" + nextId + "\"><span class=\"pager-dir\">Next</span><span class=\"pager-title\">" + escapeHtml(NOTES[nextId].title) + "</span></a>");
    }
    parts.push("</nav>");
    return parts.join("");
  }

  function renderToc() {
    tocListEl.innerHTML = "";
    var headings = bodyEl.querySelectorAll("h2, h3");
    var visibleHeadings = [];
    headings.forEach(function (h) {
      var grp = h.closest(".project-group");
      if (!grp || !grp.classList.contains("hidden-group")) {
        visibleHeadings.push(h);
      }
    });
    if (!visibleHeadings.length) {
      tocListEl.innerHTML = "<li style=\"color:var(--gray);font-size:0.84rem;padding-left:0.75rem\">No sections</li>";
      return;
    }
    visibleHeadings.forEach(function (h, idx) {
      if (!h.id) {
        h.id = "section-" + idx;
      }
      var li = document.createElement("li");
      li.className = h.tagName === "H3" ? "depth-3" : "depth-2";
      var a = document.createElement("a");
      a.href = "#" + h.id;
      a.textContent = h.textContent;
      if (idx === 0) a.classList.add("in-view");
      a.addEventListener("click", function (ev) {
        ev.preventDefault();
        h.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
      });
      li.appendChild(a);
      tocListEl.appendChild(li);
    });
  }

  function renderBacklinks(noteId) {
    backlinksListEl.innerHTML = "";
    var items = getBacklinks(noteId);
    if (!items.length) {
      backlinksListEl.innerHTML = "<li style=\"color:var(--gray);font-size:0.84rem\">No backlinks</li>";
      return;
    }
    items.forEach(function (n) {
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.href = "#" + n.id;
      a.className = "internal";
      a.textContent = n.title;
      a.setAttribute("data-note", n.id);
      li.appendChild(a);
      backlinksListEl.appendChild(li);
    });
  }

  function setActiveExplorer(noteId) {
    var links = document.querySelectorAll(".explorer-link");
    links.forEach(function (a) {
      var match = a.getAttribute("data-note") === noteId;
      a.classList.toggle("active", match);
      if (match) {
        var folder = a.closest(".folder");
        if (folder) {
          folder.classList.add("open");
          var btn = folder.querySelector(".folder-toggle");
          if (btn) btn.setAttribute("aria-expanded", "true");
        }
      }
    });
  }

  function triggerNoteEntrance() {
    if (reducedMotion || !centerEl) return;
    centerEl.classList.remove("note-entering");
    void centerEl.offsetWidth;
    centerEl.classList.add("note-entering");
  }

  function hidePopover() {
    if (popoverTimer) {
      clearTimeout(popoverTimer);
      popoverTimer = null;
    }
    popoverEl.classList.remove("visible");
    popoverEl.setAttribute("aria-hidden", "true");
  }

  function applyCategoryFilter(filter) {
    var tabs = bodyEl.querySelectorAll(".filter-tab");
    tabs.forEach(function (t) {
      var isActive = t.getAttribute("data-filter") === filter;
      t.classList.toggle("active", isActive);
      t.setAttribute("aria-selected", isActive ? "true" : "false");
    });
    var groups = bodyEl.querySelectorAll(".project-group");
    groups.forEach(function (g) {
      var show = filter === "all" || g.getAttribute("data-group") === filter;
      g.classList.toggle("hidden-group", !show);
    });
    renderToc();
    updateScrollState();
  }

  function openNote(noteId, pushHash) {
    hidePopover();
    var note = NOTES[noteId] || NOTES.home;
    currentNoteId = note.id;
    titleEl.textContent = note.title;
    metaEl.textContent = note.meta;

    if (note.id === "home") {
      crumbsEl.innerHTML = "<span>Home</span>";
      document.title = "Sheikh Mehraan (sheikhmehraann / sheikhmehraan)";
    } else if (note.group) {
      crumbsEl.innerHTML = "<a href=\"#home\" data-note=\"home\">Home</a><span>/</span><span>" + note.group + "</span><span>/</span><span>" + note.title + "</span>";
      document.title = note.title + " - Sheikh Mehraan";
    } else {
      crumbsEl.innerHTML = "<a href=\"#home\" data-note=\"home\">Home</a><span>/</span><span>" + note.title + "</span>";
      document.title = note.title + " - Sheikh Mehraan";
    }

    tagsEl.innerHTML = note.tags.map(function (t) {
      return "<li><a class=\"internal tag-link\" href=\"#search\" data-tag=\"" + t + "\">" + t + "</a></li>";
    }).join("");

    bodyEl.innerHTML = note.html + buildPagerHtml(note.id);
    renderToc();
    renderBacklinks(note.id);
    setActiveExplorer(note.id);
    window.scrollTo(0, 0);
    updateScrollState();
    triggerNoteEntrance();

    var explorer = document.getElementById("explorer");
    var mBtn = document.getElementById("mobile-explorer-btn");
    explorer.classList.remove("mobile-open");
    mBtn.setAttribute("aria-expanded", "false");

    if (pushHash) {
      var nextHash = note.id === "home" ? "" : "#" + note.id;
      if (window.location.hash !== nextHash) {
        history.pushState(null, "", nextHash || window.location.pathname);
      }
    }
    if (localGraph) localGraph.setActive(note.id);
    if (globalGraph) globalGraph.setActive(note.id);
  }

  var popoverTimer = null;

  function showPopoverFor(linkEl) {
    var id = linkEl.getAttribute("data-note");
    var note = NOTES[id];
    if (!note || id === currentNoteId) return;
    var tagsHtml = note.tags.slice(0, 4).map(function (t) {
      return "<span class=\"popover-tag\">#" + escapeHtml(t) + "</span>";
    }).join("");
    popoverEl.innerHTML = "<h4>" + escapeHtml(note.title) + "</h4><p class=\"popover-meta\">" + escapeHtml(note.meta) + "</p><p class=\"popover-summary\">" + escapeHtml(note.summary) + "</p><div class=\"popover-tags\">" + tagsHtml + "</div>";

    var rect = linkEl.getBoundingClientRect();
    var popW = 326;
    var left = Math.max(12, Math.min(window.innerWidth - popW - 12, rect.left));
    var placeAbove = rect.bottom + 185 > window.innerHeight && rect.top > 195;
    popoverEl.style.left = left + "px";
    if (placeAbove) {
      popoverEl.style.top = Math.max(12, rect.top - 172) + "px";
    } else {
      popoverEl.style.top = (rect.bottom + 10) + "px";
    }
    popoverEl.setAttribute("aria-hidden", "false");
    popoverEl.classList.add("visible");
  }

  document.addEventListener("mouseover", function (ev) {
    if (window.innerWidth <= 800) return;
    var link = ev.target.closest("article a.internal[data-note], #backlinks a.internal[data-note]");
    if (!link) return;
    if (popoverTimer) clearTimeout(popoverTimer);
    popoverTimer = setTimeout(function () {
      showPopoverFor(link);
    }, 170);
  });

  document.addEventListener("mouseout", function (ev) {
    var link = ev.target.closest("article a.internal[data-note], #backlinks a.internal[data-note]");
    if (link) hidePopover();
  });

  document.addEventListener("click", function (ev) {
    var copyBtn = ev.target.closest("[data-copy-email]");
    if (copyBtn) {
      var addr = copyBtn.getAttribute("data-copy-email");
      var lbl = copyBtn.querySelector(".copy-label");
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(addr).catch(function () {});
      }
      copyBtn.classList.add("copied");
      if (lbl) lbl.textContent = "Copied";
      setTimeout(function () {
        copyBtn.classList.remove("copied");
        if (lbl) lbl.textContent = "Copy email";
      }, 1600);
      return;
    }

    var filterBtn = ev.target.closest(".filter-tab[data-filter]");
    if (filterBtn) {
      applyCategoryFilter(filterBtn.getAttribute("data-filter"));
      return;
    }

    var tagLink = ev.target.closest("[data-tag]");
    if (tagLink) {
      ev.preventDefault();
      hidePopover();
      openSearch(tagLink.getAttribute("data-tag"));
      return;
    }

    var noteLink = ev.target.closest("[data-note]");
    if (noteLink) {
      ev.preventDefault();
      openNote(noteLink.getAttribute("data-note"), true);
    }
  });

  window.addEventListener("popstate", function () {
    var raw = window.location.hash.replace(/^#/, "");
    if (NOTES[raw]) {
      openNote(raw, false);
    } else {
      openNote("home", false);
    }
  });

  var themeBtn = document.getElementById("theme-toggle-btn");
  var themeResetTimer = null;
  themeBtn.addEventListener("click", function () {
    var cur = document.documentElement.getAttribute("saved-theme") === "dark" ? "dark" : "light";
    var next = cur === "dark" ? "light" : "dark";
    document.documentElement.classList.add("theme-transition");
    document.documentElement.setAttribute("saved-theme", next);
    localStorage.setItem("theme", next);
    themeBtn.classList.remove("spin");
    void themeBtn.offsetWidth;
    themeBtn.classList.add("spin");
    if (themeResetTimer) clearTimeout(themeResetTimer);
    themeResetTimer = setTimeout(function () {
      document.documentElement.classList.remove("theme-transition");
      themeBtn.classList.remove("spin");
    }, 300);
    if (localGraph) localGraph.draw();
    if (globalGraph) globalGraph.draw();
  });

  function setReaderMode(on) {
    document.documentElement.setAttribute("reader-mode", on ? "on" : "off");
  }

  document.getElementById("reader-toggle-btn").addEventListener("click", function () {
    var isOn = document.documentElement.getAttribute("reader-mode") === "on";
    setReaderMode(!isOn);
  });

  document.getElementById("reader-exit-btn").addEventListener("click", function () {
    setReaderMode(false);
  });

  document.getElementById("explorer-collapse-btn").addEventListener("click", function () {
    var ex = document.getElementById("explorer");
    var collapsed = ex.classList.toggle("collapsed");
    this.setAttribute("aria-expanded", collapsed ? "false" : "true");
  });

  document.getElementById("mobile-explorer-btn").addEventListener("click", function () {
    var ex = document.getElementById("explorer");
    var open = ex.classList.toggle("mobile-open");
    this.setAttribute("aria-expanded", open ? "true" : "false");
  });

  document.querySelectorAll(".folder-toggle").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var li = btn.closest(".folder");
      var open = li.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  });

  document.getElementById("toc-toggle-btn").addEventListener("click", function () {
    var toc = document.getElementById("toc");
    var collapsed = toc.classList.toggle("collapsed");
    this.setAttribute("aria-expanded", collapsed ? "false" : "true");
  });

  var searchModal = document.getElementById("search-modal");
  var searchInput = document.getElementById("search-input");
  var searchResults = document.getElementById("search-results");
  var searchPreview = document.getElementById("search-preview");
  var searchItems = [];
  var focusedIndex = 0;

  function highlightText(text, query) {
    var safe = escapeHtml(text);
    if (!query) return safe;
    var escaped = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return safe.replace(new RegExp("(" + escaped + ")", "gi"), "<mark>$1</mark>");
  }

  function renderPreview(note, query) {
    if (!note) {
      searchPreview.innerHTML = "<p style=\"color:var(--gray)\">No results found.</p>";
      return;
    }
    var plain = note.html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    var tagsHtml = note.tags.map(function (t) {
      return "<span class=\"internal tag-link\" style=\"background:var(--highlight);padding:0.1rem 0.4rem;border-radius:4px;font-size:0.78rem;margin-right:0.3rem;color:var(--secondary);font-family:var(--codeFont)\">#" + escapeHtml(t) + "</span>";
    }).join("");
    searchPreview.innerHTML = "<h3>" + highlightText(note.title, query) + "</h3><p style=\"color:var(--gray);font-size:0.8rem;font-family:var(--codeFont);margin-bottom:0.6rem\">" + escapeHtml(note.meta) + "</p><div style=\"margin-bottom:0.8rem\">" + tagsHtml + "</div><p>" + highlightText(plain, query) + "</p>";
  }

  function runSearch(rawQuery) {
    var q = (rawQuery || "").trim().toLowerCase();
    searchItems = Object.keys(NOTES).map(function (k) { return NOTES[k]; }).filter(function (n) {
      if (!q) return true;
      var hay = (n.title + " " + n.group + " " + n.summary + " " + n.tags.join(" ") + " " + n.html.replace(/<[^>]+>/g, " ")).toLowerCase();
      return hay.indexOf(q) !== -1;
    });
    focusedIndex = 0;
    searchResults.innerHTML = "";
    if (!searchItems.length) {
      searchResults.innerHTML = "<p style=\"padding:0.75rem;color:var(--gray);font-size:0.9rem\">No matches.</p>";
      renderPreview(null, q);
      return;
    }
    searchItems.forEach(function (n, idx) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "search-result-card" + (idx === 0 ? " focused" : "");
      btn.innerHTML = "<h4>" + highlightText(n.title, q) + "</h4><p>" + highlightText(n.summary, q) + "</p>";
      btn.addEventListener("mouseenter", function () {
        focusedIndex = idx;
        updateFocusCard(q);
      });
      btn.addEventListener("click", function () {
        closeSearch();
        openNote(n.id, true);
      });
      searchResults.appendChild(btn);
    });
    renderPreview(searchItems[0], q);
  }

  function updateFocusCard(q) {
    var cards = searchResults.querySelectorAll(".search-result-card");
    cards.forEach(function (c, i) {
      c.classList.toggle("focused", i === focusedIndex);
    });
    if (cards[focusedIndex]) {
      cards[focusedIndex].scrollIntoView({ block: "nearest" });
    }
    if (searchItems[focusedIndex]) {
      renderPreview(searchItems[focusedIndex], q);
    }
  }

  function openSearch(initial) {
    hidePopover();
    searchModal.classList.add("active");
    searchModal.setAttribute("aria-hidden", "false");
    searchInput.value = initial || "";
    runSearch(searchInput.value);
    setTimeout(function () { searchInput.focus(); }, 30);
  }

  function closeSearch() {
    searchModal.classList.remove("active");
    searchModal.setAttribute("aria-hidden", "true");
  }

  document.getElementById("search-open-btn").addEventListener("click", function () {
    openSearch("");
  });

  searchModal.addEventListener("click", function (ev) {
    if (ev.target === searchModal) closeSearch();
  });

  searchInput.addEventListener("input", function () {
    runSearch(searchInput.value);
  });

  searchInput.addEventListener("keydown", function (ev) {
    if (!searchItems.length) return;
    if (ev.key === "ArrowDown") {
      ev.preventDefault();
      focusedIndex = (focusedIndex + 1) % searchItems.length;
      updateFocusCard(searchInput.value.trim());
    } else if (ev.key === "ArrowUp") {
      ev.preventDefault();
      focusedIndex = (focusedIndex - 1 + searchItems.length) % searchItems.length;
      updateFocusCard(searchInput.value.trim());
    } else if (ev.key === "Enter") {
      ev.preventDefault();
      var target = searchItems[focusedIndex];
      if (target) {
        closeSearch();
        openNote(target.id, true);
      }
    }
  });

  var globalGraphModal = document.getElementById("global-graph-modal");

  function openGlobalGraph() {
    hidePopover();
    globalGraphModal.classList.add("active");
    globalGraphModal.setAttribute("aria-hidden", "false");
    setTimeout(function () {
      if (globalGraph) globalGraph.resize();
    }, 30);
  }

  function closeGlobalGraph() {
    globalGraphModal.classList.remove("active");
    globalGraphModal.setAttribute("aria-hidden", "true");
  }

  document.getElementById("graph-expand-btn").addEventListener("click", openGlobalGraph);
  document.getElementById("global-graph-close-btn").addEventListener("click", closeGlobalGraph);
  globalGraphModal.addEventListener("click", function (ev) {
    if (ev.target === globalGraphModal) closeGlobalGraph();
  });

  document.addEventListener("keydown", function (ev) {
    if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === "k") {
      ev.preventDefault();
      if (searchModal.classList.contains("active")) closeSearch();
      else openSearch("");
    } else if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === "g") {
      ev.preventDefault();
      if (globalGraphModal.classList.contains("active")) closeGlobalGraph();
      else openGlobalGraph();
    } else if (ev.key === "Escape") {
      closeSearch();
      closeGlobalGraph();
      hidePopover();
    }
  });

  function createGraph(canvas, isGlobal) {
    var ctx = canvas.getContext("2d");
    var ids = Object.keys(NOTES);
    var nodes = ids.map(function (id, i) {
      var angle = (i / ids.length) * Math.PI * 2;
      var dist = id === "home" ? 0 : (isGlobal ? 150 : 66) + (i % 3) * (isGlobal ? 38 : 14);
      var baseR = id === "home" ? (isGlobal ? 7.2 : 5.6) : (isGlobal ? 5 : 3.9);
      return {
        id: id,
        label: NOTES[id].title,
        x: Math.cos(angle) * dist,
        y: Math.sin(angle) * dist,
        vx: 0,
        vy: 0,
        baseR: baseR,
        curR: baseR,
        curAlpha: 1
      };
    });

    var byId = {};
    nodes.forEach(function (n) { byId[n.id] = n; });

    var edgeSet = {};
    var edges = [];
    ids.forEach(function (id) {
      NOTES[id].links.forEach(function (t) {
        if (!byId[t]) return;
        var key = id < t ? id + "|" + t : t + "|" + id;
        if (!edgeSet[key]) {
          edgeSet[key] = true;
          edges.push([byId[id], byId[t]]);
        }
      });
    });

    var width = 260;
    var height = 240;
    var dpr = window.devicePixelRatio || 1;
    var activeId = currentNoteId;
    var hovered = null;
    var dragging = null;
    var panning = false;
    var panStartX = 0;
    var panStartY = 0;
    var panX = 0;
    var panY = 0;
    var zoom = 1;
    var moved = false;
    var ticks = 0;

    function colors() {
      var st = getComputedStyle(document.documentElement);
      return {
        light: st.getPropertyValue("--light").trim() || "#faf9f7",
        surface: st.getPropertyValue("--surface").trim() || "#ffffff",
        secondary: st.getPropertyValue("--secondary").trim() || "#264a62",
        tertiary: st.getPropertyValue("--tertiary").trim() || "#4c746b",
        gray: st.getPropertyValue("--gray").trim() || "#6f6f76",
        lightgray: st.getPropertyValue("--lightgray").trim() || "#e6e4e0",
        dark: st.getPropertyValue("--dark").trim() || "#1f1f24"
      };
    }

    function resize() {
      var rect = canvas.parentElement.getBoundingClientRect();
      width = Math.max(rect.width, 200);
      height = Math.max(rect.height, 200);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ticks = 0;
      if (isGlobal) {
        panX = 0;
        panY = 0;
        zoom = 1;
      }
      draw(performance.now());
    }

    function isNeighbor(a, b) {
      if (a.id === b.id) return true;
      for (var i = 0; i < edges.length; i++) {
        if ((edges[i][0] === a && edges[i][1] === b) || (edges[i][1] === a && edges[i][0] === b)) {
          return true;
        }
      }
      return false;
    }

    function screenToWorld(clientX, clientY) {
      var rect = canvas.getBoundingClientRect();
      return {
        x: (clientX - rect.left - width / 2 - panX) / zoom,
        y: (clientY - rect.top - height / 2 - panY) / zoom
      };
    }

    function step() {
      var repel = isGlobal ? 2800 : 880;
      var spring = isGlobal ? 0.012 : 0.018;
      var rest = isGlobal ? 128 : 64;
      var centerPull = 0.012;

      for (var i = 0; i < nodes.length; i++) {
        var a = nodes[i];
        for (var j = i + 1; j < nodes.length; j++) {
          var b = nodes[j];
          var dx = a.x - b.x;
          var dy = a.y - b.y;
          var d2 = dx * dx + dy * dy + 16;
          var f = repel / d2;
          var d = Math.sqrt(d2);
          var fx = (dx / d) * f;
          var fy = (dy / d) * f;
          a.vx += fx;
          a.vy += fy;
          b.vx -= fx;
          b.vy -= fy;
        }
      }

      for (var k = 0; k < edges.length; k++) {
        var s = edges[k][0];
        var t = edges[k][1];
        var edx = t.x - s.x;
        var edy = t.y - s.y;
        var dist = Math.sqrt(edx * edx + edy * edy) || 1;
        var diff = (dist - rest) * spring;
        var ex = (edx / dist) * diff;
        var ey = (edy / dist) * diff;
        s.vx += ex;
        s.vy += ey;
        t.vx -= ex;
        t.vy -= ey;
      }

      var maxX = width * 0.44;
      var maxY = height * 0.42;
      for (var m = 0; m < nodes.length; m++) {
        var n = nodes[m];
        if (n === dragging) {
          n.vx = 0;
          n.vy = 0;
          continue;
        }
        n.vx -= n.x * centerPull;
        n.vy -= n.y * centerPull;
        n.vx *= 0.84;
        n.vy *= 0.84;
        n.x = Math.max(-maxX, Math.min(maxX, n.x + n.vx));
        n.y = Math.max(-maxY, Math.min(maxY, n.y + n.vy));
      }
    }

    function drawPillLabel(text, x, y, c, fontSize) {
      ctx.font = "600 " + fontSize + "px \"Source Sans 3\", sans-serif";
      var metrics = ctx.measureText(text);
      var padX = 5;
      var boxW = metrics.width + padX * 2;
      var boxH = fontSize + 5;
      var bx = x - boxW / 2;
      var by = y - boxH + 3;
      ctx.fillStyle = c.surface;
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(bx, by, boxW, boxH, 4);
      else ctx.rect(bx, by, boxW, boxH);
      ctx.fill();
      ctx.strokeStyle = c.lightgray;
      ctx.lineWidth = 0.8;
      ctx.stroke();
      ctx.fillStyle = c.dark;
      ctx.textAlign = "center";
      ctx.fillText(text, x, y);
    }

    function draw(now) {
      var c = colors();
      var cx = width / 2 + panX;
      var cy = height / 2 + panY;
      var pulse = reducedMotion ? 0 : (Math.sin((now || 0) * 0.0024) + 1) * 0.5;
      ctx.clearRect(0, 0, width, height);

      for (var i = 0; i < edges.length; i++) {
        var a = edges[i][0];
        var b = edges[i][1];
        var activeEdge = hovered && (a === hovered || b === hovered);
        var currentEdge = !hovered && (a.id === activeId || b.id === activeId);
        ctx.beginPath();
        ctx.moveTo(cx + a.x * zoom, cy + a.y * zoom);
        ctx.lineTo(cx + b.x * zoom, cy + b.y * zoom);
        ctx.strokeStyle = activeEdge ? c.tertiary : (currentEdge ? c.secondary : c.lightgray);
        ctx.globalAlpha = hovered ? (activeEdge ? 0.92 : 0.16) : (currentEdge ? 0.55 : 0.72);
        ctx.lineWidth = activeEdge ? 1.6 : 1;
        ctx.stroke();
      }

      for (var j = 0; j < nodes.length; j++) {
        var n = nodes[j];
        var connected = !hovered || isNeighbor(hovered, n);
        var targetAlpha = connected ? 1 : 0.18;
        var targetR = n.baseR * (n === hovered ? 1.38 : (n.id === activeId ? 1.18 : 1));
        n.curAlpha += (targetAlpha - n.curAlpha) * 0.18;
        n.curR += (targetR - n.curR) * 0.2;

        var nx = cx + n.x * zoom;
        var ny = cy + n.y * zoom;

        if (n.id === activeId && !reducedMotion) {
          ctx.globalAlpha = 0.14 + pulse * 0.18;
          ctx.beginPath();
          ctx.arc(nx, ny, n.curR + 3 + pulse * 3.5, 0, Math.PI * 2);
          ctx.strokeStyle = c.tertiary;
          ctx.lineWidth = 1.25;
          ctx.stroke();
        }

        if (n === hovered) {
          ctx.globalAlpha = 0.22;
          ctx.beginPath();
          ctx.arc(nx, ny, n.curR + 5, 0, Math.PI * 2);
          ctx.fillStyle = c.secondary;
          ctx.fill();
        }

        ctx.globalAlpha = n.curAlpha;
        ctx.beginPath();
        ctx.arc(nx, ny, n.curR, 0, Math.PI * 2);
        if (n.id === activeId) ctx.fillStyle = c.tertiary;
        else if (n === hovered) ctx.fillStyle = c.secondary;
        else ctx.fillStyle = n.id === "home" ? c.secondary : c.gray;
        ctx.fill();
      }

      for (var k = 0; k < nodes.length; k++) {
        var ln = nodes[k];
        var showLabel = isGlobal || ln === hovered || ln.id === activeId || ln.id === "home";
        if (!showLabel) continue;
        var lx = cx + ln.x * zoom;
        var ly = cy + ln.y * zoom - ln.curR - 7;
        ctx.globalAlpha = ln.curAlpha;
        if (ln === hovered || ln.id === activeId) {
          drawPillLabel(ln.label, lx, ly, c, isGlobal ? 11.5 : 10.5);
        } else {
          ctx.font = (isGlobal ? "11.5px " : "10.5px ") + "\"Source Sans 3\", sans-serif";
          ctx.fillStyle = c.dark;
          ctx.textAlign = "center";
          ctx.fillText(ln.label, lx, ly);
        }
      }
      ctx.globalAlpha = 1;
    }

    function findNode(ev) {
      var pt = screenToWorld(ev.clientX, ev.clientY);
      var hit = null;
      var best = 18 / zoom;
      for (var i = 0; i < nodes.length; i++) {
        var dx = nodes[i].x - pt.x;
        var dy = nodes[i].y - pt.y;
        var d = Math.sqrt(dx * dx + dy * dy);
        if (d < best) {
          best = d;
          hit = nodes[i];
        }
      }
      return hit;
    }

    canvas.addEventListener("mousemove", function (ev) {
      if (dragging) {
        var pt = screenToWorld(ev.clientX, ev.clientY);
        dragging.x = pt.x;
        dragging.y = pt.y;
        moved = true;
        ticks = Math.min(ticks, 120);
        return;
      }
      if (panning) {
        panX += ev.clientX - panStartX;
        panY += ev.clientY - panStartY;
        panStartX = ev.clientX;
        panStartY = ev.clientY;
        moved = true;
        return;
      }
      var hit = findNode(ev);
      if (hit !== hovered) {
        hovered = hit;
        canvas.style.cursor = hit ? "pointer" : "grab";
      }
    });

    canvas.addEventListener("mouseleave", function () {
      hovered = null;
      dragging = null;
      panning = false;
    });

    canvas.addEventListener("mousedown", function (ev) {
      var hit = findNode(ev);
      moved = false;
      if (hit) {
        dragging = hit;
      } else if (isGlobal) {
        panning = true;
        panStartX = ev.clientX;
        panStartY = ev.clientY;
      }
    });

    if (isGlobal) {
      canvas.addEventListener("wheel", function (ev) {
        ev.preventDefault();
        var factor = ev.deltaY < 0 ? 1.1 : 0.9;
        zoom = Math.max(0.55, Math.min(2.4, zoom * factor));
      }, { passive: false });
    }

    window.addEventListener("mouseup", function () {
      if (dragging && !moved) {
        var clickedId = dragging.id;
        dragging = null;
        if (isGlobal) closeGlobalGraph();
        openNote(clickedId, true);
        return;
      }
      dragging = null;
      panning = false;
    });

    function loop(now) {
      var visible = !document.hidden && (!isGlobal || globalGraphModal.classList.contains("active"));
      if (visible) {
        if (ticks < 160 || dragging) {
          step();
          ticks++;
        }
        draw(now);
      }
      requestAnimationFrame(loop);
    }

    resize();
    requestAnimationFrame(loop);

    return {
      resize: resize,
      draw: function () { draw(performance.now()); },
      setActive: function (id) {
        activeId = id;
        ticks = Math.min(ticks, 130);
        draw(performance.now());
      }
    };
  }

  var localGraph = createGraph(document.getElementById("graph-canvas"), false);
  var globalGraph = createGraph(document.getElementById("global-graph-canvas"), true);

  window.addEventListener("resize", function () {
    localGraph.resize();
    if (globalGraphModal.classList.contains("active")) {
      globalGraph.resize();
    }
  });

  var scrollTicking = false;
  function updateScrollState() {
    var docH = document.documentElement.scrollHeight - window.innerHeight;
    var pct = docH > 0 ? Math.max(0, Math.min(1, window.scrollY / docH)) : 0;
    if (progressEl) {
      progressEl.style.transform = "scaleX(" + pct.toFixed(4) + ")";
    }
    var headings = [];
    bodyEl.querySelectorAll("h2, h3").forEach(function (h) {
      var grp = h.closest(".project-group");
      if (!grp || !grp.classList.contains("hidden-group")) headings.push(h);
    });
    var links = tocListEl.querySelectorAll("a");
    var activeIdx = 0;
    for (var i = 0; i < headings.length; i++) {
      if (headings[i].getBoundingClientRect().top <= 130) {
        activeIdx = i;
      }
    }
    links.forEach(function (a, idx) {
      a.classList.toggle("in-view", idx === activeIdx);
    });
  }

  window.addEventListener("scroll", function () {
    hidePopover();
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(function () {
        updateScrollState();
        scrollTicking = false;
      });
    }
  }, { passive: true });

  var initialHash = window.location.hash.replace(/^#/, "");
  if (initialHash && NOTES[initialHash]) {
    openNote(initialHash, false);
  } else {
    renderToc();
    renderBacklinks("home");
    setActiveExplorer("home");
    updateScrollState();
    triggerNoteEntrance();
  }
})();
