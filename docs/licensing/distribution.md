# License scope and distribution checks

The root MIT license covers the public AtlasOS project files within its scope. The ISO combines independently licensed components. Preserve package-specific notices, copyright files and any license exceptions. Include the actual modified source and build scripts for components where the applicable license requires corresponding source. A pointer to unmodified upstream alone does not account for AtlasOS changes.

| Component | Attribution and distribution treatment |
| --- | --- |
| Atlas Kalem / Pardus Kalem | Based on Pardus Kalem, copyright Ali Rıza KESKİN and contributors. GPL-3.0-or-later. See the [packaging notice](pardus-pen-copyright.txt) and [GPL text](GPL-3.0.txt). Retain license, changes and the corresponding source matching the released package, including build scripts. |
| Ubuntu and Canonical | Ubuntu is the distribution base. Preserve individual package licenses, source obligations and attribution. The Ubuntu name identifies the base. Check the Canonical policy and clear any remaining branding or redistribution conditions before ISO distribution. |
| Linux, GRUB, Calamares, Xfce, LightDM, Qt and PySide6 | Preserve each shipped package's notices and source requirements. Match the exact build using the frozen package manifest. |
| Tabler assets | Retain the relevant MIT notice with distributed assets. See the [notice retained with Atlas Kalem](TABLER-LICENSE.txt). |
| Third-party services and proprietary software | External education links do not represent an affiliation. A Chrome integration does not grant redistribution rights for proprietary binaries or provider content. |
| AtlasOS artwork and audio | The Eşik cue has a recorded procedural synthesis source and no external sample input in the accepted provenance review. Keep file-level provenance and distribution notices for the other artwork, fonts and audio with any future ISO offer. |

For third-party visuals in the public gallery, see the [capture attribution and terms](../research-rc3/screenshots.md). GeoGebra capture terms apply separately from the project MIT license.
The public documentation preview does not distribute the RC3 ISO or private source. A future binary release requires a package-by-package license and source manifest, a working source-delivery method and an asset/trademark review.

[GNU GPL v3](https://www.gnu.org/licenses/gpl-3.0.html) · [Canonical intellectual property policy](https://canonical.com/legal/intellectual-property-policy) · [Pardus Kalem upstream](https://github.com/pardus/pardus-pen)
