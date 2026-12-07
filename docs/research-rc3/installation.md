# Installation and evaluation

The final school research image is an amd64 UEFI image for controlled evaluation. It starts a Live session and includes Calamares for a clean Ext4 installation. The EFI System Partition uses FAT32. Exact image information is in the [release record](release.md).

1. Obtain the approved evaluation image from the project operator and verify its SHA-256.
2. Back up the intended target before writing installer media or changing a disk. Confirm the USB device before writing the ISO.
3. Start the compatible computer in UEFI mode and use Live first to check display, input, network and audio.
4. Open Calamares on approved hardware and inspect the partition summary and target. The installer media is protected by device and backing-device checks. Stop if the disk identity is uncertain.
5. After installation, detach the installer media and verify disk boot, role login and local classroom materials. Enrollment for signed Testing updates is a separate technical operation.

Stock physical installation is guarded in a VM. Any Calamares image captured in a controlled VM QA session describes that test method. See [release scope](release.md). Compatibility with other boards and PCs is assessed separately.
