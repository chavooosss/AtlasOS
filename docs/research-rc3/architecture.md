# Research Integrated RC3 architecture

| Layer | Role |
| --- | --- |
| Ubuntu, Linux, X11, Xfce and LightDM | System services, desktop session and login |
| Atlas Boot, GRUB, Plymouth | UEFI entry path, kernel boot and splash |
| Atlas Shell, Qt/QML and PySide6 | Classroom navigation, dock, settings, roles and applications |
| Calamares and Ext4 | Clean UEFI installation, target validation and disk layout |
| APT, dpkg, Polkit and Atlas Updater | Update planning, trust checks, technical authorization and package application |

AtlasOS uses a separate technical role for maintenance. The graphical approval is backed by an independent installed-account and session check. Update checks, policy activation, package application and recovery use scoped authorization. Installation identity applies to authorized update access.

The AtlasOS channel verifies signed repository metadata, package digests and independent device and release policy documents. Ubuntu uses its archive trust chain, package plans and separate application authorization. Release sequence and expiry checks, a shared transaction lock and persistent transaction evidence protect update integrity. An ambiguous partial dpkg operation is escalated for technical review. Ext4 provides a single-root system and the recovery mechanism does not promise snapshot rollback.

The research build avoids automatically applying kernel, bootloader, EFI, initramfs and critical driver updates. The documented package acceptance is narrower than a full distribution upgrade.
