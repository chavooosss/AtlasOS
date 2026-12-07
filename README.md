# AtlasOS

AtlasOS is an independent, Ubuntu-based Linux project for classroom computers and interactive displays. This repository documents the final frozen AtlasOS school research image, which is kept for controlled evaluation.

[Official website](https://chavooosss.github.io/AtlasOS/) · [Türkçe](README.tr.md) · [Changelog](CHANGELOG.md) · [Report a security issue](SECURITY.md)

![AtlasOS desktop in QEMU/OVMF](website/public/images/product/atlasos/desktop.webp)

[Browse genuine AtlasOS screenshots](website/public/images/product/atlasos/).

## Classroom desktop

- The Qt/QML Atlas Shell puts lessons, files, settings and a dock in one workspace. Classic, Light and Dark themes are available.
- **Materyal Merkezi** organizes shortcuts to educational materials by grade and subject. Access to external resources depends on their providers, connectivity and applicable authorization.
- **Atlas Paper** opens PDFs and offers a lesson view for presenting material. Both views support two-finger zoom and touch navigation.
- **Atlas Media** opens supported local audio and video files.
- **Atlas Browser** opens education resources. Selected resources can use Chrome when Chrome is installed and the applicable site is reachable.
- **Atlas Kalem**, adapted from Pardus Kalem, provides whiteboard and transparent desktop annotation modes.
- Teacher, student and technical roles have different permissions. Maintenance actions require the locally authorized Atlas Technical role.

## Architecture and installation

AtlasOS combines Ubuntu, Xfce/X11, LightDM, Qt/QML and PySide6, an Atlas UEFI boot menu, GRUB, Plymouth and Calamares. AtlasOS supports evaluation from a Live USB and a clean **Ext4/UEFI** disk installation. Calamares checks the target against the running installation media before partitioning. Installation is a disk-writing operation. Review the target and existing backups before proceeding. See the [installation and validation scope](docs/research-rc3/installation.md).

## Updates and recovery

AtlasOS application packages and Ubuntu updates have separate signing trust paths. AtlasOS packages are delivered through a signed repository, with channel enrollment and signed device and release policies where required. Applying updates requires separate technical authorization. The Ubuntu path is limited to approved low-risk package classes. Kernel, GRUB, EFI, initramfs and critical driver updates are outside automatic application scope.

On Ext4, interrupted transactions are checked against persistent records and the package database. Uncertain states block further application and require technical review. See the [architecture and security notes](docs/research-rc3/architecture.md).

## Research and availability

The public repository contains project documentation, website sources and historical public implementation. The implementation history in this repository differs from the complete frozen system documented here. The complete build inputs are maintained separately. The [release record](docs/research-rc3/release.md) identifies the exact image and records the operator’s physical Lenovo checks. Physical multi-touch acceptance for Atlas Paper remains pending. No broad device-compatibility or comparative classroom performance result has been established. The project is independent of Canonical, Ubuntu and the referenced education services.

## License and attribution

The public project files covered by the root license are distributed under [MIT](LICENSE). Third-party software and assets keep their own licenses. Atlas Kalem is derived from [Pardus Kalem](https://github.com/pardus/pardus-pen) and remains GPL-3.0-or-later, with original copyright notices preserved. Ubuntu packages, Calamares, Qt, Xfce, Tabler assets and other components retain their respective terms. See [licenses and distribution obligations](docs/licensing/distribution.md).
