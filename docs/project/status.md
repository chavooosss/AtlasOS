# AtlasOS project status

## AtlasOS research release

AtlasOS is a frozen classroom research release. Its [technical release record](../research-rc3/release.md) separates the evaluation ISO, system components, and evidence from public source history. The [installation record](../research-rc3/installation.md) identifies the actual installer and validation scope. Hardware compatibility remains device-specific. The ISO is reserved for controlled evaluation.

## Public repository and historical implementation

The root `VERSION` value `0.6.4` identifies the historical implementation and public build scripts in this repository. The public README, official website, and research release record cover the newer evaluated product. Read the [publication record](publication-record.md) for the boundaries of this repository.

The status tables and physical observations below describe early public-source milestones. Each result belongs to its recorded artifact. See the [selected historical 0.6.4 demo](../validation/selected-0.6.4-smartboard-demo.md) and [historical 0.6.3 physical test](../validation/physical-0.6.3-rc1.md).

## Status legend

- **IMPLEMENTED:** code or configuration exists in the current source tree.
- **PARTIAL:** a feature exists but has a documented capability or coverage limit.
- **VM VALIDATED:** evidence exists on a named virtual platform only.
- **PHYSICALLY VALIDATED — USER-REPORTED:** the user reported a result on the documented device; this is not a compatibility guarantee.
- **PLANNED:** not implemented as a current product capability.
- **NOT VALIDATED:** no supporting evidence is established.

## Boot and platform

| Area | Status | Scope |
|---|---|---|
| Rust UEFI Atlas Boot Manager | Implemented; VM validated; physical result user-reported | QEMU/OVMF evidence and one reported physical UEFI path |
| Normal UEFI Live boot | Physically validated — user-reported | Atlas Boot Manager → invisible GRUB backend → kernel/initramfs → Casper Live → Plymouth → Atlas desktop |
| GRUB visibility | Successful path only | Backend failures may expose GRUB diagnostics or a command line |
| Legacy BIOS | Best-effort / non-gating | Historical QEMU evidence does not establish current support; new builds are unsupported/unvalidated for release purposes |
| Secure Boot | Not validated | No support claim |
| Interactive-board compatibility | Not validated broadly | One reported device does not establish model-wide support |

The 0.6.2 record describes the earlier Event A observation and that artifact's result; it remains historical. The 0.6.3 RC owner report is separately scoped in [its physical test record](../validation/physical-0.6.3-rc1.md).

## Desktop and system integration

| Component | Status | Scope |
|---|---|---|
| Atlas home, navigation, settings, and lesson tools | Implemented | Qt 6 / PySide6 QML shell in the packaged Live session |
| Dock, taskbar, and window tracking | Implemented | Behavior and evidence are build/device-specific |
| Audio | Implemented | Uses existing PipeWire/WirePlumber interfaces including wpctl; hardware coverage is limited |
| Network status | Implemented | Reads NetworkManager state through nmcli; this is not a guarantee of network access on every device |
| Power controls | Implemented | Current Live-session actions |
| Display and scaling modes | Partial | Presentation and touch-target behavior do not establish hardware resolution/DPI control |
| Material Center / resource interface | Partial | Local catalog and shortcuts; no official service backend or online content delivery is established |
| Developer Center and diagnostics | Implemented / partial | Bounded information collection and storage-safety rules; not a comprehensive diagnostic suite |

## Planned, not current capabilities

- Installer and first-boot provisioning.
- Grade/class profiles and classroom setup workflows.
- Centralized school device administration.
- Offline educational content preparation.
- Official MEB, EBA, OGM, or MEBİ integration.
- Broad hardware qualification and a Secure Boot validation program.

For build, test, publication, and licensing boundaries, see the [documentation index](../README.md) and the linked records there.

## Release rights and ISO integrity gate

AtlasOS-owned source is covered by root MIT within the documented scope; `atlas-boot` retains its separate `MIT OR Apache-2.0` declaration. Upstream packages, fonts, and icons keep their own terms. The project owner has recorded permission for reviewed Atlas-specific AI-generated logo, UI, boot, and Plymouth artwork; provider/model terms remain unknown and no exclusive-copyright claim is made. The UI concept and branded reference screenshots, startup WAV, and personal/device photos remain excluded. The 0.6.3 RC binary remains historically held pending exact-image package notices, archive component attribution, and applicable source-obligation review; this does not approve or publish a 0.6.4 binary. The historical 0.6.2 ISO is not a public binary candidate. See [AI asset policy](../legal/ai-generated-assets.md), [asset provenance record](../legal/asset-provenance-attestation.md), [asset inventory](../legal/asset-inventory.json), [package policy](../legal/package-distribution-policy.md), the [historical 0.6.2 matrix](../release/release-readiness-matrix.md), and the [G7 decision record](../release/decisions/0004-g7-publication-review.md).
