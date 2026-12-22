# Anatomy sources, licences and adaptations

Everything visible in the 3D scene comes from the two published datasets below or was made for this project.
Both datasets are licensed **CC BY 4.0**: commercial use and modification are allowed, **attribution is required**.

## Credit line to publish with the animation

Place this on the page, or on a credits / legal page linked from it:

> 3D anatomy adapted from the Human Reference Atlas 3D Reference Object Library (K. Browne, H. Schlehlein et al., HuBMAP), based on the
> Visible Human Male, U.S. National Library of Medicine, and from BodyParts3D, © The Database Center for Life Science licensed under
> CC Attribution 4.0 International. Both CC BY 4.0. Modified.

## 1. Human Reference Atlas (HuBMAP): lungs, bronchi, trachea, larynx, body surface

- Browne, Kristen, and Heidi Schlehlein. 2024. "3D Reference Organ for Larynx, Male v1.1." https://doi.org/10.48539/HBM362.HNZB.247. Accessed June 15, 2024.
- Browne, Kristen, and Heidi Schlehlein. 2024. "3D Reference Organ for Lung, Male v1.4." https://doi.org/10.48539/HBM532.KLZD.394. Accessed June 15, 2024.
- Browne, Kristen, and Heidi Schlehlein. 2024. "3D Reference Organ for Main Bronchus, Male v1.1." https://doi.org/10.48539/HBM373.XHXV.928. Accessed June 15, 2024.
- Browne, Kristen. 2024. *3D Reference Organ for Skin, Male v1.4*. https://doi.org/10.48539/HBM953.DCMN.563. Accessed June 15, 2025.
- Browne, Kristen, and Heidi Schlehlein. 2024. *3D Reference Organ for Trachea, Male v1.1*. https://doi.org/10.48539/HBM357.VGJC.676. Accessed June 15, 2024.

Library: https://humanatlas.io/3d-reference-library · Licence: https://creativecommons.org/licenses/by/4.0/
Underlying data: Visible Human Male (Spitzer et al. 1996, https://doi.org/10.1136/jamia.1996.96236280; Ackerman 1998, https://doi.org/10.1109/5.662875).

## 2. BodyParts3D 4.0 (DBCLS): ribs, costal cartilages, sternum, vertebrae, clavicles, scapulae, humeri

BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International.
Licence page: https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html
File: `partof_BP3D_4.0_obj_99.zip`

## What was changed

- **Lungs:** the bronchopulmonary segments were joined into three right and two left lobes, remeshed and smoothed. The fissures were opened
  slightly so they read at screen size, a fine relief (under 1 mm) was added,
  and the paper-thin lower margins of the lower lobes were rounded off, so they end slightly higher than in the source.
- **Airways and trachea:** remeshed from the published surfaces, with a small offset that compensates for smoothing, and cartilage relief raised by about 0.2 mm. No branches were invented.
- **Opened airway (scene 2):** a window was cut in the right intermediate bronchus and its wall thickness was chosen for legibility.
- **Rib cage:** it belongs to a **different individual** than the lungs. It was scaled by up to 13 % per axis, and bones touching the lungs were moved outward.
- **Body surface:** cropped to the chest, simplified and smoothed.

## What was made for this project (not from a dataset)

- **Diaphragm:** a surface draped under the lung bases. It is not a segmented muscle.
- **Mucus:** conceptual shapes. Amount, position and colour are illustrative.
- **Surface patterns:** lobular texture, colour and vessels are procedural and were not taken from imaging.
- **Shade between the lungs:** a soft lighting effect that suggests depth. It does not represent an organ.
- **Breathing, impacts, ripples and graphs:** illustrative motion, not a biomechanical simulation or a recording.

## Limits

The lungs come from one cadaver dataset, so proportions differ from a living, inflated adult lung. The heart and large vessels are left out, which
leaves the mediastinum open. The result has not been reviewed by a clinician. Have one review it before launch.
