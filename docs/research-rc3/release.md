# AtlasOS research release record

The school research image below is the final frozen AtlasOS artifact for controlled research evaluation. The historical `VERSION` file identifies the separate public source baseline.

## Final school research image

The school research image retains the accepted RC3 base and updates the whiteboard, Atlas Paper touch navigation, and shared product emblem. The Atlas Boot EFI menu, Plymouth and desktop use the book-and-star emblem. Both About screens share one component.

- Image: `AtlasOS-School-Research.iso`
- Size: 3,402,772,480 bytes
- SHA-256: `e45a086c868dcf2a5bcabeb8d9e03a783c329573ac6dd06622827dd7bf324b42`
- Integrated source commit: `4187ddfcc24b25c824fd69c902b762b70b7db8b0`
- Shell: `0.6.5+atlasos.57+research.5`
- Materials: `0.6.5+atlasos.57+research.3`
- Updater: `0.6.5+atlasos.57`
- Atlas Kalem package: `4.3.0+atlasos4+research.2`

### Acceptance scope

- **Physical Lenovo, reported by the project operator.** The operator verified the updated logo, both About screens, whiteboard stroke colors, startup, shutdown and general system operation on one Lenovo test computer.
- **Virtual acceptance, QEMU/OVMF.** Live boot, Ext4/UEFI installation, boot from the installed disk and one normal shutdown passed. The installer kept GRUB active because OVMF did not report Secure Boot state. Atlas Paper pinch zoom and single-finger panning in both reading and lesson modes separately passed with simulated touch in an X11 test using components extracted from the accepted ISO.
- **Pending.** Physical multi-touch acceptance for Atlas Paper, including pen interaction on a real classroom board. The Lenovo check covers the functions named above. Other hardware and classroom performance require their own evidence.

## Historical RC3 baseline

- Image: `AtlasOS-0.6.5-Research-Integrated-RC3.iso`
- Size: 3,402,772,480 bytes
- SHA-256: `96db1f4fd75d6e3cba3c4fe44cfc21ae5776180925066298b9bb450780ff4c86`
- Accepted source commit: `b1d1dece40a65ea2434a1d810b1575448e0e0fd1` (recorded release provenance)
- Shell: `0.6.5+atlasos.57+research.4`
- Materials: `0.6.5+atlasos.57+research.2`
- Updater: `0.6.5+atlasos.57`
- Atlas Kalem package: `4.3.0+atlasos4+research.2`

The operator reported physical Lenovo pre-acceptance, including three consecutive startup/shutdown cycles and the restored Atlas Kalem icon. QEMU evidence is recorded separately. The independent rebuild matched the accepted DEBs byte-for-byte, and verified kernel, package manifest, critical files, UEFI Live and Ext4 installation and boot. Its ISO byte stream has a different hash.

Public captures, when provided, show the environment described in [capture provenance](screenshots.md). The project has not established compatibility across all classroom displays, end-to-end access to all third-party education resources, or comparative research outcomes.
