# FinFET Device Physics and Standard-Cell Layout Structure

> **Overview**
> Since the early 2010s, almost every advanced logic chip has been built from FinFETs. Understanding a modern FinFET standard cell starts with one structural shift: turning the transistor channel upright into a three-dimensional silicon ridge, then projecting that geometry onto a regular two-dimensional layout grid. This article builds that physical picture from first principles in six steps, moving from a single transistor up to a full multi-row array:
>
> 1. **Why 3D Fins Replaced Planar Transistors (§1)**: why flat MOSFETs lose gate control near a 20–30 nm gate length, how wrapping a thin vertical silicon fin on three sides restores control, and why transistor width now grows only in whole fins;
> 2. **How a Fin Is Carved and Gated (§2)**: how an insulating oxide fill (shallow trench isolation, `STI`) divides one continuous silicon wafer into gated channel, buried lower fin, and substrate, and why modern metal gates are built by first patterning—and later replacing—a sacrificial polysilicon strip;
> 3. **Inside One Fin from Source to Drain (§3)**: how current flows lengthwise along a fin, how regrown source/drain regions and local interconnect layers connect to it, and how gate-to-gate pitch (`CPP`) sets the horizontal unit of cell width;
> 4. **Looking Down at a Single Standard Cell (§4)**: how a standard cell—the pre-designed logic block that chip layouts are tiled from—sits on two orthogonal chip-wide grids (horizontal fins and vertical gates), how gates are cut between rows, where gate contacts land, and how cell edges align to the gate grid;
> 5. **Tiling Rows Across a Chip (§5)**: why neighboring rows alternate upside-down to share power rails and continuous doped wells, why well-tap cells (which tie each well to its supply) remain necessary, and how cell-to-cell edge isolation shrinks across generations;
> 6. **From Planar to FinFET to Nanosheets (§6)**: how transistor architecture evolves from 28–20 nm planar CMOS through 22/16/14 nm and 10/7/5/3 nm-class FinFETs to 3/2 nm-class Gate-All-Around (`GAA`) nanosheets.

---

## Prerequisites

1. **The fin and the substrate are one continuous single-crystal silicon wafer**: Fins are etched directly into bulk silicon rather than stacked on an insulator (as in silicon-on-insulator, `SOI`, wafers). **STI oxide recess height**—not a material interface—defines which portion is gated ($H_{\text{fin}}$) and which portion remains buried (`subfin`).
2. **The gate is metal, yet the layer is still called `poly`**: Layout layers still carry the name `poly` (`PO`) because the mask first patterns a sacrificial polysilicon gate; downstream in the flow, that polysilicon is removed and replaced by a **high-k dielectric + metal gate (`HKMG`)** that wraps the fin on three sides.
3. **Global layout axes are locked across the entire die**: **Fins run horizontally** along standard-cell rows (X axis, carrying source-to-drain current), while **gates (`poly`) run vertically** at uniform `CPP`.

---

## 1. Bulk FinFET Geometry and Why Planar Scaling Stalls

Before comparing cross-sections, anchor the full three-dimensional picture of a **Bulk FinFET** (**Fig. 1**). Parallel trenches are etched directly into a single-crystal silicon wafer; the tall, ultra-thin silicon ridges left standing between trenches are the **fins**, and the orange **metal gate** straddles them from above like an inverted U-shaped bridge.

![Bulk FinFET in 3D — the fin is carved out of the wafer itself](../assets/finfet-stdcell/fig_01_finfet_3d_bulk.svg)

### 1.1 How a MOSFET Switches—and the Electrostatic Scaling Length

A MOSFET is an **electrostatic valve** (taking an **NMOS** device as the reference case; Taur & Ning, 2009; Hu, 2010):

- Two heavily doped **N+ source and drain** regions supply abundant free electrons; the **body** between them is **P-type silicon**.
- **Gate OFF ($V_{GS} = 0$)**: The P-type body blocks electrons from moving between source and drain.
- **Gate ON ($V_{GS} > V_T$)**: Separated from the silicon by a nanometer-thin **gate dielectric** (`SiO₂`/`SiON` in older planar nodes; **high-k** dielectric from the HKMG era onward), the gate never touches the silicon directly. Its electric field pulls electrons to the silicon surface directly beneath the dielectric, inverting a thin N-type **channel** that connects source to drain.

Because the gate governs the body strictly through an electric field, at sub-30 nm gate lengths it only out-competes the drain field within a few nanometers of the gate surface. Analytically, short-channel electrostatics are characterized by the **natural length $\lambda$**—the distance over which drain electric fields penetrate into the channel (Yan, Ourmazd & Lee, 1992; Colinge, 2004):

$$
\lambda \propto \sqrt{\frac{\varepsilon_{\text{Si}}}{\varepsilon_{\text{ox}}}\, t_{\text{Si}}\, t_{\text{ox}} \cdot g_{\text{wrap}}}
$$

where $t_{\text{Si}}$ is the thickness of silicon the gate must control (the fin width in a FinFET, or roughly the depletion depth in a bulk planar device), $t_{\text{ox}}$ is the gate-dielectric thickness, and $g_{\text{wrap}}$, a simplified geometric factor, shrinks as the effective number of gate-controlled sides increases (1-side planar → 3-side FinFET → 4-side GAA). Suppressing drain-induced barrier lowering (`DIBL`—the drain voltage pulling down the energy barrier that the gate is supposed to control) and off-state leakage requires keeping gate length $L_g \gtrsim 5\text{–}10\,\lambda$. In plain terms: the thinner the silicon and the more sides the gate wraps, the shorter the gate can be while still switching off cleanly.

![Section A–A′: Planar MOSFET vs. Bulk FinFET](../assets/finfet-stdcell/fig_02_planar_vs_finfet_section_aa.svg)

Comparing **Fig. 2(a)** and **Fig. 2(b)** along cross-section **`A–A′`** (cut along the gate, perpendicular to the fins) illustrates this scaling boundary:

- **Planar MOSFET — 1-sided control (Fig. 2a)**: The gate sits only on the top surface. Bulk planar CMOS reached its practical end at the **20 nm-class node** (physical gate length $L_g \approx 20\text{–}30\text{ nm}$): at that length, the drain field reaches deep silicon far from the top gate, causing unacceptable off-state leakage.
- **Bulk FinFET — 3-sided control (Fig. 2b)**: Turning the channel upright into a thin silicon ridge (Hisamoto et al., 2000) lets the metal gate and high-k liner of a modern bulk FinFET grip the fin on **three sides (top + both sidewalls)** (Auth et al., 2012). Because $W_{\text{fin}}$ is only a few nanometers, every point inside the gated fin stays tightly coupled to the gate, dramatically shrinking $\lambda$ and restoring clean turn-off.

### 1.2 Fin Quantization, Footprint Efficiency, and Sidewall Symmetry

Planar designers can draw any continuous transistor width $W$. In a FinFET process, fin height $H_{\text{fin}}$, fin pitch $P_{\text{fin}}$, and fin thickness $W_{\text{fin}}$ (specified at mid-height on real slightly trapezoidal fins) are fixed globally by the foundry. Each fin provides one quantum of effective channel width equal to its three-sided gated perimeter:

$$
W_{\text{eff, 1-fin}} \approx 2 H_{\text{fin}} + W_{\text{fin}}, \qquad W_{\text{eff}} = N_{\text{fin}} \cdot W_{\text{eff, 1-fin}}
$$

*(Real fins are slightly tapered with rounded top corners; these shift the result by only a few percent, so the first-order formula holds across nodes.)* Three direct architectural consequences follow:

1. **Fin quantization**: Drive strength scales only in whole integers $N_{\text{fin}} \in \{1, 2, 3, \dots\}$; a circuit cannot draw "1.5 fins."
2. **Effective width per footprint ($W_{\text{eff, 1-fin}} / P_{\text{fin}}$) and parasitic capacitance**: Planar CMOS yields $W_{\text{eff}} / \text{pitch} \le 1$, whereas tall, tightly pitched FinFETs fold vertical height into horizontal layout area, reaching $W_{\text{eff, 1-fin}} / P_{\text{fin}} \approx 2$ at 16/14 nm, rising to $\approx 3\text{–}4$ at 7/5 nm. Each added fin also adds gate-to-epitaxy and gate-to-contact (`MD`, the S/D trench contact of §3) parasitic capacitance, so **fin depopulation** (reducing $N_{\text{fin}}$ while growing taller fins) cuts dynamic energy alongside cell height.
3. **Sidewall `(110)` mobility and equal P/N fin counts**: In short: inside a fin, PMOS becomes nearly as strong as NMOS, so cells can use the same number of P and N fins. On standard `(001)` (`{100}`-family) silicon wafers with channels oriented along $\langle 110 \rangle$, a tall fin's conduction is dominated by its two vertical **`(110)` sidewalls** ($2 H_{\text{fin}} \gg W_{\text{fin}}$). Compared with `{100}` planar channels, `{110}` surfaces favor hole mobility relative to electron mobility (Yang et al., 2003). Combined with strained **SiGe** PMOS source/drain (and high-mobility SiGe PMOS channels introduced at the 5 nm class; Yeap et al., 2019), PMOS and NMOS drive strengths move much closer together—which is why FinFET standard cells commonly use **equal P and N fin counts** (e.g., 2 PMOS fins + 2 NMOS fins) rather than the ~2:1 PMOS-to-NMOS width ratio of planar CMOS.

The sketch below shows what fin depopulation buys: two taller fins deliver about the same current as three shorter ones, and the cell gets two fin pitches shorter.

![Fin depopulation: taller fins, fewer fins per transistor, shorter cells](../assets/finfet-stdcell/explainer_fin_depopulation.svg)

---

## 2. How Channel, Subfin, and Substrate Are Delimited—and the RMG Flow

Reading **Fig. 1** (3D) and **Fig. 2(b)** (`A–A′`) together resolves three foundational questions about Bulk FinFETs:

1. **Monolithic silicon crystal**: Fins are etched directly out of the wafer; there is **no material interface** between a fin and the substrate beneath it.
2. **STI oxide height sets the gated channel ($H_{\text{fin}}$)**: After fin etching, the trenches are filled with insulating **shallow trench isolation (`STI`) oxide** and recessed to a calibrated depth. The lower section buried inside STI is the ungated **subfin**; only the upper fin protruding above STI is lined by high-k dielectric (yellow) and metal gate (orange), creating the 3-sided channel (red).
3. **Why current does not leak through the subfin into the substrate.** Two barriers block leakage, and one consequence of crystal continuity remains:
   - **Below the gate's reach — the punch-through stopper (`PTS`).** A heavily doped implant at the fin base, just beneath the STI level (same doping type as the well—p-type under NMOS, as shown in Fig. 2b), raises the potential barrier in the ungated subfin and blocks sub-channel leakage.
   - **Into the substrate — zero- or reverse-biased junctions.** As in planar CMOS, N+ source/drain sits in a P-well (and P+ S/D in an N-well), so zero- or reverse-biased PN junctions prevent forward DC conduction into the substrate.
   - **The flip side of continuity — the well still clamps the body potential.** Because the fin body stays electrically continuous with the P-well / N-well underneath, the body is biased through the well. Note that thin FinFET fins are nearly fully depleted, so their **body-effect coefficient** ($V_T$ sensitivity to substrate bias) is much weaker than in planar bulk CMOS; periodic **well-tap cells** are therefore used primarily to clamp well potential for junction isolation and **latch-up** protection rather than threshold tuning.

### 2.1 Replacement Metal Gate (`RMG` / Gate-Last) and Why the Layer Is Still Called `Poly`

Production HKMG FinFETs overwhelmingly use a **gate-last / replacement metal gate (`RMG`)** flow pioneered at 45 nm (Mistry et al., 2007—at 45 nm only the metal gate came last, over a high-k layer deposited first; later production flows generally moved the high-k into the gate trench as well, i.e., full high-k + metal-gate last). The `poly` (`PO`) mask is not merely a historical label: it genuinely patterns a **sacrificial polysilicon dummy gate** early in front-end processing so that high-temperature source/drain epitaxy and annealing can complete before sensitive work-function metals are deposited.

![Replacement-metal-gate flow](../assets/finfet-stdcell/fig_rmg_flow.svg)

Most critical self-alignments in a FinFET stem from Step 3 and Step 7: spacers and S/D epitaxy self-align to the sacrificial polysilicon gate. After interlayer-dielectric (`ILD`) chemical-mechanical planarization (`CMP`) exposes the tops of the dummy gates, a selective etch removes the sacrificial polysilicon; the open gate trenches are then either filled with **HKMG** (for active gates) or—at selected cell boundaries—used as a **self-aligned etch window to cut the fin (`CPODE`, §5.2)** and refilled with dielectric.

---

## 3. Section `B–B′` Along One Fin: Current Path, Raised S/D Epitaxy, `MD`, and `CPP`

Rotating $90^\circ$ to cut **lengthwise along a single NMOS fin** (Section **`B–B′`**) reveals how two gates in series—such as the two pull-down NMOS transistors of a 3-CPP `NAND2` cell (which pull the output low only when both inputs are high)—are arranged along the fin (**Fig. 3**; shown with single-diffusion-break (`SDB`) boundaries, detailed in §5.2):

![Section B–B′ along one fin: source, drain, channel and CPP](../assets/finfet-stdcell/fig_03_along_fin_section_bb.svg)

Tracing **Fig. 3** from left to right highlights five physical elements:

1. **Current path**: When both active gates turn ON, electrons travel horizontally along the fin: **Source epitaxy → Channel under Gate 1 → Shared S/D epitaxy → Channel under Gate 2 → Drain epitaxy**. One transistor is a single gate crossing all fins assigned to that device in parallel.
2. **Raised source/drain epitaxy (`Raised S/D epi`)**: A bare fin is only a few nanometers wide, so landing a metal contact directly on it would yield excessive resistance. The process therefore recesses the fin between gates and regrows each source/drain segment epitaxially as a larger, heavily doped crystal. The regrown region performs two jobs:
   - it **lowers contact resistance** by providing a wide, heavily doped landing surface;
   - it **modulates channel strain** to raise carrier mobility—compressive strain from **SiGe** for PMOS (pioneered at 90 nm; Thompson et al., 2004), while heavily phosphorus-doped silicon (**`Si:P`**, often written `SiP`) serves NMOS (mainly for low contact resistance, with modest tensile stress).
3. **Trench contact (`MD`) and Middle-of-Line (`MOL`) stack**: Real FinFET source/drain contacts are not point vias on individual fins; they are **gate-parallel metal trench bars (`MD`, metal-to-diffusion)** that strap all parallel fins of a device together and route upward through middle-of-line vias to **`M0`** (lowest local routing), before connecting up to back-end-of-line (`BEOL`) `M1`. Dielectric **spacers** (light green) insulate active gates from neighboring `MD` bars.

   Because Fig. 3 slices along a single fin, each `MD` appears there only as a pillar; seen from above, it is a bar running parallel to the gates across every fin of the transistor:

   ![Top view of MD bars strapping two fins into one transistor](../assets/finfet-stdcell/explainer_md_top_view.svg)
4. **Contacted Poly Pitch (`1 CPP`)**: Center-to-center spacing between adjacent gates defines **`1 CPP`**—budgeting one gate length $L_g$, two spacers, one `MD` width, and overlay margin. The cell between the dashed green boundaries spans exactly **`3 CPP`**.
5. **Boundary dummy gates and diffusion breaks**: Electrically inactive **dummy gates** at the left and right cell edges preserve uniform global gate lithography. Beneath the boundary dummy gate(s), the fin is cut and filled with oxide (**diffusion break**) to isolate abutting cells (shown in **SDB** form in Fig. 3; §5.2 compares double vs. single diffusion breaks, `DDB` vs. `SDB`).

### Middle-of-Line (`MOL`) Interconnect Hierarchy

Because `MD` bars and gate contacts sit packed inside a single `CPP`, advanced FinFET nodes insert a dedicated **Middle-of-Line (`MOL`)** layer stack between the front-end-of-line (`FEOL`) transistors and `M1` (`BEOL`):

| Layer (Neutral Term) | Representative Layer Names | Connects What | Key Physical Role |
| :--- | :--- | :--- | :--- |
| **S/D Trench Contact** | `MD` / `CA` / `M0_OD` | Raised S/D epi ↔ S/D via | Straps all parallel fins of one S/D terminal; runs parallel to gates |
| **Gate Contact** | `VG` / `CB` / `MP` | Metal gate ↔ `M0` (or local gate bar) | Connects gate electrode upward; protected from `MD` shorts by spacing or self-aligned-contact (`SAC`) dielectric caps |
| **MOL Vias** | `VD` / `VCA` | `MD` (and, in some stacks, gate contacts) ↔ `M0` | Vertical vias into `M0` (`V0` then connects `M0` ↔ `M1`, or `MD` ↔ `M1` where `M0` is absent) |
| **Local Metal (`M0`)** | `M0` / `MINT` | Intra-cell pins & power followpins | Ultra-fine local routing inside standard cells (below BEOL `M1`) |

---

## 4. Top View: A 3-CPP Standard Cell on the Global Fin and Poly Grids

Combining **Fig. 1** (3D), **Fig. 2** (`A–A′`), and **Fig. 3** (`B–B′`) into one top-down layout produces the standard-cell architecture seen in physical design (**Fig. 4**; note that its `A–A′` cut line illustrates the cross-section plane of Fig. 2's generic 3-fin window, while `B–B′` matches Fig. 3's SDB-style NMOS fin; the intra-cell `M0`/`M1` signal routing that wires the devices into a `NAND2` is omitted for clarity):

![Top view: a 3-CPP cell sitting on the fin grid and the gate (poly) grid](../assets/finfet-stdcell/fig_04_top_view_3cpp_cell.svg)

Five layout fundamentals appear directly in **Fig. 4**:

1. **Dual global manufacturing grids**:
   - **Horizontal fin grid (`fin pitch`)**: Patterned uniformly across the die via self-aligned double or quadruple patterning (`SADP`/`SAQP`—techniques that print lines finer than a single lithography exposure can), then selectively removed with fin-cut masks (dashed unused tracks). Standard-cell height is an integer multiple of fin pitch (while some later hybrid-height flows relax fin grids to row groups, §6): this 8-fin-pitch example uses **2 active PMOS fins** and **2 active NMOS fins**, while the **remaining 4 tracks** sit beneath the two edge power rails and inside the central P/N gap hosting the gate contacts.
   - **Vertical gate (`poly`) grid (`CPP`)**: Patterned uniformly across the die at constant `CPP`, then segmented vertically at the top and bottom cell borders by **gate-cut masks** (marked beneath the red `VDD` and blue `VSS` rails in Fig. 4) so gates of vertically adjacent rows do not short together.
2. **Fin strapping by `MD` trench contacts**: Each purple `MD` bar runs parallel to the orange active gates and shorts both PMOS fins (or both NMOS fins) together into one electrical terminal.
3. **Gate-contact placement and `COAG`**: In Fig. 4, each gate contact (charcoal square) lands in the open gap between P-fins and N-fins—where **no `MD` trench contacts flank the gate**—so slight lithography misalignment cannot short a gate contact to an adjacent source/drain `MD` bar. **COAG (*Contact Over Active Gate*)** removes this restriction through **self-aligned contact (`SAC`)** integration—recessing both gates and `MD` bars and capping them with selective dielectric etch-stop caps—so a gate contact can land on the gate directly over the active fins (between neighboring `MD` bars, as in Fig. 7, Card 3) rather than only over the central P/N gap. COAG entered volume production at the **10/7 nm density class** with Intel's 10 nm process (Auth et al., 2017) and has since appeared at some foundry nodes; adoption remains foundry-dependent.
4. **Edge-centered shared power rails**: The top `VDD` rail (red) and bottom `VSS` rail (blue) are centered directly on the cell borders—half of each rail belongs to the current row, and the other half belongs to the adjacent vertically flipped (`FS`) row.
5. **Two library conventions (common, not universal)**:
   - **Boundary alignment**: With **SDB** (Fig. 4, Fig. 6b), the cell boundary sits on the center of the shared dummy gate; with **DDB** (Fig. 6a), the boundary falls midway between two dummy gates, appearing as a **half-CPP poly offset** relative to the cell border (some specialty libraries also adopt half-CPP offsets for other reasons).
   - **Site width**: Most FinFET libraries define `1 SITE width = 1 CPP` (making a 3-CPP cell 3 sites wide), though not every library mandates a 1:1 ratio.

---

## 5. Multi-Row Tiling and Cell-Edge Isolation in Silicon

Zooming out from a single cell to a multi-row silicon array highlights two physical tiling structures that directly govern chip area and electrical reliability.

### 5.1 Back-to-Back Alternating Rows, Shared Rails, and Continuous Wells

Stacking every row upright (`N` in DEF, also written `R0`; N-well on top / P-well on bottom) places N-well against P-well and `VDD` against `VSS` at every row seam, wasting large inter-row metal and well-isolation spacing. Production arrays therefore flip every odd row vertically (mirrored top-to-bottom: `FS` in DEF, `MX` in OpenAccess), giving an **`N / FS / N`** back-to-back alternation (Weste & Harris, 2011; **Fig. 5**):

![Back-to-Back Alternating Rows: Shared Power Rails, Continuous Wells, and Well-Taps](../assets/finfet-stdcell/fig_05_back_to_back_rows_and_wells.png)

- **Legal alternating array (Fig. 5a)**:
  - Adjacent rows merge their edge power rails (called followpins in DEF) into **shared `VDD` and `VSS` rails**, requiring only **$R + 1$ rails instead of $2R$** for an $R$-row array (4 vs. 6 rails in this 3-row snippet, approaching a 50% reduction in large arrays).
  - Adjacent like-doped wells fuse into wide, **continuous N-well and P-well stripes**, eliminating inter-row well gaps and keeping active fins away from photoresist well-implant edges to suppress **well-proximity effect (`WPE`)** threshold-voltage shifts (Drennan, Kniffin & Locascio, 2006).
  - Periodic **well-tap columns (`TAP`)** clamp every N-well band to `VDD` and every P-well band to `VSS`, protecting the continuous substrate against **latch-up** (a parasitic path between `VDD` and `VSS` that, once triggered, keeps conducting and can short the supply).
- **Unflipped `R0` cell on an `FS` row (Fig. 5b)**:
  - Triggers **three distinct physical failures**: (1) a **direct metal short** (`VDD` contacting `VSS` on both row borders); (2) an **unintended well boundary** immediately adjacent to active fins, inducing WPE $V_T$ shift; and (3) a **floating N-well island** isolated inside the row's P-well and disconnected from well-taps, creating severe latch-up and functional failure risks (the misplaced cell's P-well remains tied through the bulk P-substrate). This is why placers only accept orientations whose `VDD` edge faces the row's `VDD` rail: `N`/`FN` in `N` rows, `FS`/`S` in `FS` rows.

### 5.2 `DDB` vs. `SDB` / `CPODE`: Saving Exactly One `CPP` per Boundary

Isolating the active fins of two horizontally abutting standard cells (a *diffusion break*—"diffusion" being the traditional name for the active region) evolved from two-gate to one-gate breaks as FinFET nodes scaled. The simplified sketch below first shows why the fin must be cut at all and how the two schemes differ:

![Why cell edges need a diffusion break, and how DDB and SDB differ](../assets/finfet-stdcell/explainer_diffusion_break.svg)

**Fig. 6** then draws both schemes at exactly the same `CPP` scale:

![Cell-Edge Isolation: DDB vs. SDB / CPODE at Identical CPP Scale](../assets/finfet-stdcell/fig_06_ddb_vs_sdb_cpode.svg)

- **DDB — Double Diffusion Break (Fig. 6a, typical at 16/14 nm)**: Uses **two adjacent dummy gates**, each sitting on one cut fin end to protect it (TSMC calls this `PODE`, *Poly On Diffusion Edge*) with STI oxide between them. The cell boundary sits midway between Dummy 1 and Dummy 2 (a half-CPP poly offset). Isolation consumes **2 CPP** per boundary (1 full CPP on each side of a cell), so a cell with $N_g$ active gates spans **$N_g + 2$ CPP**.
- **SDB — Single Diffusion Break (Fig. 6b, 10/7 nm class onward)**: TSMC calls its self-aligned implementation **`CPODE`** (*Continuous Poly On Diffusion Edge*); in layout, the boundary dummy poly simply carries a `CPODE` marker layer telling the process to turn that poly into a cut instead of a gate. After sacrificial polysilicon removal in the RMG flow (§2.1), the emptied trench of that **one shared boundary dummy poly** serves as the etch window: a deep, narrow oxide cut (width $\le L_g$) severs the fin and subfin right there. Isolation drops to **1 CPP** per boundary (0.5 CPP per cell edge), shrinking a cell with $N_g$ active gates from $N_g + 2$ to **$N_g + 1$ CPP**—a cell-width saving of:

$$
\frac{\Delta W}{W} = \frac{1}{N_g + 2}
$$

For the 2-active-gate `NAND2` in Fig. 3/Fig. 4 ($N_g = 2$), width shrinks from 4 CPP to 3 CPP (**25%** reduction); for typical 3-to-5-gate logic cells ($N_g = 3\text{–}5$), cell-level width shrinks by **14%–20%** (while block-level savings depend on cell mix and routing congestion).

SDB is not free: without a second dummy gate at its edge, an SDB cell's threshold voltage—and thus its speed and leakage—shifts with how far away the next diffusion break sits in the abutting cell (in one scaled-14 nm study, accounting for this “second-DB” effect raised the estimated leakage by as much as 40–50% compared with ignoring it; Heo et al., 2019). Some libraries therefore mix SDB and DDB cells, and the placer must also honor a process-specific minimum spacing between neighboring SDB and DDB cells.

---

## 6. Technology Evolution: Planar → Multi-Fin / Thin-Fin FinFET → GAA Nanosheet

Comparing all four generations along the same **`A–A′`** cross-section summarizes both why 7 nm and 5 nm share the same Bulk FinFET foundation and how the industry transitions to **Gate-All-Around (`GAA`) nanosheets** (**Fig. 7**):

![Transistor Evolution (Section A–A′): Planar CMOS to GAA Nanosheet](../assets/finfet-stdcell/fig_07_planar_to_finfet_to_gaa_evolution.svg)

To picture Card 4 of Fig. 7 in three dimensions, the sketch below cuts a three-sheet stack through the middle of its gate:

![A GAA nanosheet stack in 3D, cut along the gate](../assets/finfet-stdcell/explainer_gaa_3d.svg)

| Generation & Representative Nodes | Gate Control | Active Channel Structure | Cell Edge, Patterning & Height | Contacts & Local Routing |
| :--- | :---: | :--- | :--- | :--- |
| **1. Planar CMOS** (28–20 nm HKMG & older) | **1 side** (top only) | Flat surface channel; continuous drawn width $W$ | Bulk planar ends near 20 nm node ($L_g \approx 20\text{–}30\text{ nm}$); 193 nm deep-UV (`DUV`) lithography | Classic point contacts (`CA`/`CB`) directly to M1 |
| **2. Early Bulk FinFET** (22 nm Intel; 16–14 nm TSMC, Samsung, GlobalFoundries) | **3 sides** (top + sidewalls) | Typically **3–4 fins** per device; moderate aspect ratio (Auth et al., 2012; Natarajan et al., 2014) | **DDB (2 CPP)** typical; DUV + **SADP** fin/gate grids; ~9T / 7.5T libraries (cell height in metal tracks; library-dependent) | Gate contact in P/N gap (§4, item 3); `MD` trench contacts |
| **3. Peak-Density FinFET** (**10/7 nm → 5/4 nm**, + TSMC N3 with FinFlex) | **3 sides** (taller, thinner) | **Fin depopulation**: 2–3 fins at 7 nm down to **1–2 fins** in ultra-dense 5/3 nm libraries with taller $H_{\text{fin}}$ and tighter $P_{\text{fin}}$ (Wu et al., 2016; Yeap et al., 2019) | **SDB / CPODE (1 CPP)** becomes standard; **SAQP** fins with **SADP** gates; extreme-UV (**EUV**) lithography takes over critical cuts, contacts, vias and tight metal layers (7 nm+, "full-fledged" at 5 nm); ~7.5T–6T cells (library-dependent) | **COAG** introduced with Intel's 10 nm (Auth et al., 2017) and has since appeared at some foundry nodes; `MOL` (`MD` + `M0`) dominates local routing |
| **4. GAA Nanosheet** (**3 nm-class Samsung; 2 nm mainstream**: TSMC N2, Samsung SF2, Intel 18A) | **4 sides (360° wrap)** | Typically **3–4 vertically stacked horizontal silicon nanosheets** wrapped fully by HKMG (Loubet et al., 2017) | **SDB + EUV** continue; **inner spacers** isolate inter-sheet gate metal from S/D epi; **PTS or bottom dielectric isolation (`BDI`)** suppresses sub-channel leakage | Selectable sheet width $W_{\text{sheet}}$ within library rules; horizontal active tracks, vertical `CPP`, and alternating wells persist |

### Why FinFET Runs Out of Headroom Around the 3 nm Class

At the 3 nm class, industry roadmaps **bifurcated**: TSMC extended Bulk FinFET one final generation with N3 and its *FinFlex* libraries (mixing `3-2`, `2-2` and `2-1` fin configurations—spanning 1- to 3-fin cells—across critical and non-critical paths on the same die), while Samsung introduced **GAA nanosheets** at 3 nm in 2022 under the name `MBCFET`. The industry then converged on GAA at the **2 nm class**: TSMC N2 (nanosheet), Samsung SF2 and Intel 18A (`RibbonFET`). Two coupled FinFET limits—and GAA's structural answer—drive that transition (Kuhn, 2012):

1. **Electrostatic and mobility ceiling**: Thinning a bulk fin to ~5 nm (at mid-height) degrades carrier mobility (carriers scatter off the fin walls) and mechanical stability (tall, thin fins can bend or collapse during processing), yet the ungated bottom subfin still limits how short $L_g$ can shrink.
2. **Coarse fin quantization**: Once a transistor drops to 1–2 fins, stepping from 1 fin to 2 fins doubles width in a single 100% jump, leaving poor granularity for speed-versus-power optimization.
3. **GAA's structural answer**: Vertically stacked horizontal nanosheets (typically 3–4 sheets separated vertically by enough spacing for HKMG backfill, insulated laterally from S/D epitaxy by **inner spacers**, and isolated below by **PTS** or **`BDI`**) let the gate wrap every channel 360° while allowing **library-selectable sheet widths $W_{\text{sheet}}$** within design-rule bounds (Loubet et al., 2017).

> **Outlook — Backside Power Delivery**: Beginning around the 2 nm class, several roadmaps introduce **backside power delivery networks (`BSPDN`)**, moving primary `VDD`/`VSS` power routing to the wafer backside, freeing front-side tracks for signal routing and cutting supply-voltage (IR) drop (for example, Intel 18A's `PowerVia`). While front-side shared followpins (§4, §5.1) evolve under BSPDN, the underlying horizontal active tracks, vertical `CPP` grid, and diffusion-break rules remain foundational.

---

## Quick Technical Glossary

| Term | Full Name / Meaning | Concise Physical Meaning |
| :--- | :--- | :--- |
| **Fin** | Silicon Fin | Tall, thin silicon ridge etched directly from the bulk wafer; carries horizontal S/D current |
| **Subfin** | Sub-fin | Lower fin section buried inside STI oxide below the gated channel |
| **STI** | Shallow Trench Isolation | Oxide filling trenches between fins; its recess level defines gated height $H_{\text{fin}}$ |
| **PTS** | Punch-Through Stopper | Heavy doping at the fin base blocking leakage beneath the gate's reach |
| **RMG** | Replacement Metal Gate | Gate-last flow: sacrificial polysilicon (`PO`) defines self-aligned structures, then is replaced by HKMG |
| **HKMG / Poly** | High-k Metal Gate | Physical gate stack (`high-k` insulator + metal gate), still layered as `poly` (`PO`) due to RMG |
| **Natural Length ($\lambda$)** | Electrostatic Scaling Length | Characteristic penetration length of drain field into the channel; requires $L_g \gtrsim 5\text{–}10\,\lambda$ |
| **Raised S/D Epi** | Raised Source/Drain Epitaxy | Regrown heavily doped S/D crystal (`SiGe` for PMOS compressive strain; `Si:P` for low-resistance NMOS) |
| **MD** | Metal-to-Diffusion Trench Contact | Gate-parallel contact bar strapping all parallel fins of one S/D terminal together |
| **MOL** | Middle-of-Line | Local interconnect tier (`MD`, gate contacts, local vias, `M0`) between FEOL transistors and BEOL `M1` |
| **CPP** | Contacted Poly Pitch | Center-to-center spacing between adjacent gates; commonly equals `1 SITE` width |
| **SITE** | Technology Placement Site | Elementary placement grid template in standard-cell layouts (typically `1 CPP` wide × 1 row tall) |
| **SADP / SAQP** | Self-Aligned Double / Quad Patterning | Spacer-based multipatterning techniques printing ultra-tight global fin and gate grids |
| **EUV** | Extreme Ultraviolet Lithography | 13.5 nm wavelength lithography adopted broadly from 7/5 nm-class nodes onward |
| **Dummy Gate** | Inactive Boundary Gate | Non-switching gate at cell edges preserving uniform global gate-pitch lithography |
| **Gate Cut** | Poly / Gate Cut Mask | Mask severing vertical gate stripes at cell top/bottom borders so adjacent rows stay isolated |
| **DDB / SDB (`CPODE`)** | Double / Single Diffusion Break | Cell-edge fin isolation via 2 dummy gates (2 CPP) vs. 1 shared dummy gate over a self-aligned oxide cut (1 CPP) |
| **COAG** | Contact Over Active Gate | Self-aligned-contact (`SAC`) cap scheme permitting gate contacts to land on the gate directly over active fin regions rather than only over the P/N STI gap |
| **Followpin** | Standard-Cell Power Rail | Horizontal `VDD`/`VSS` strip centered along the cell top/bottom border, shared across alternating rows |
| **N / FS (`R0` / `MX`)** | Upright / Vertically Flipped Row | Standard alternating row poses (`N`/`R0` upright, `FS`/`MX` flipped) enabling shared rails and continuous wells |
| **Well-Tap (`TAP`)** | Substrate / Well Tie Cell | Periodic cell clamping N-well to `VDD` and P-well to `VSS` to maintain junction isolation and prevent latch-up |
| **WPE** | Well-Proximity Effect | Threshold-voltage shift caused by implant scattering near photoresist well boundaries |
| **GAA Nanosheet** | Gate-All-Around Nanosheet | Stacked horizontal silicon ribbons (typically 3–4) wrapped 360° on all four sides by HKMG |
| **Inner Spacer** | Inter-Sheet Dielectric Spacer | Dielectric plug between stacked GAA gate metal and S/D epitaxy reducing gate-to-drain capacitance $C_{gd}$ |
| **BDI** | Bottom Dielectric Isolation | Insulating layer beneath a GAA nanosheet stack suppressing parasitic bottom-channel leakage |

---

## References

1. D\. Hisamoto et al., "FinFET—A Self-Aligned Double-Gate MOSFET Scalable to 20 nm," *IEEE Transactions on Electron Devices*, vol. 47, no. 12, pp. 2320–2325, Dec. 2000.
2. R\.-H. Yan, A. Ourmazd, and K. F. Lee, "Scaling the Si MOSFET: From Bulk to SOI to Bulk," *IEEE Transactions on Electron Devices*, vol. 39, no. 7, pp. 1704–1710, July 1992.
3. J\.-P. Colinge, "Multiple-Gate SOI MOSFETs," *Solid-State Electronics*, vol. 48, no. 6, pp. 897–905, June 2004.
4. Y\. Taur and T. H. Ning, *Fundamentals of Modern VLSI Devices*, 2nd ed., Cambridge University Press, 2009.
5. C\. Hu, *Modern Semiconductor Devices for Integrated Circuits*, Prentice Hall, 2010.
6. N\. H. E. Weste and D. M. Harris, *CMOS VLSI Design: A Circuits and Systems Perspective*, 4th ed., Addison-Wesley, 2011.
7. M\. Yang et al., "High Performance CMOS Fabricated on Hybrid Substrate with Different Crystal Orientations," *Proc. IEEE IEDM*, 2003.
8. S\. E. Thompson et al., "A 90-nm Logic Technology Featuring Strained-Silicon," *IEEE Transactions on Electron Devices*, vol. 51, no. 11, pp. 1790–1797, Nov. 2004.
9. P\. G. Drennan, M. L. Kniffin, and D. R. Locascio, "Implications of Proximity Effects for Analog Design," *Proc. IEEE CICC*, pp. 169–176, 2006.
10. K\. Mistry et al., "A 45nm Logic Technology with High-k+Metal Gate Transistors, Strained Silicon, 9 Cu Interconnect Layers, 193nm Dry Patterning, and 100% Pb-free Packaging," *Proc. IEEE IEDM*, 2007.
11. K\. J. Kuhn, "Considerations for Ultimate CMOS Scaling," *IEEE Transactions on Electron Devices*, vol. 59, no. 7, pp. 1813–1828, July 2012.
12. C\. Auth et al., "A 22nm High Performance and Low-Power CMOS Technology Featuring Fully-Depleted Tri-Gate Transistors, Self-Aligned Contacts and High Density MIM Capacitors," *Proc. Symp. VLSI Technology*, 2012.
13. S\. Natarajan et al., "A 14nm Logic Technology Featuring 2nd-Generation FinFET, Air-Gapped Interconnects, Self-Aligned Double Patterning and a 0.0588 µm² SRAM Cell Size," *Proc. IEEE IEDM*, 2014.
14. S\.-Y. Wu et al., "A 7nm CMOS Platform Technology Featuring 4th Generation FinFET Transistors with a 0.027 µm² High Density 6-T SRAM Cell for Mobile SoC Applications," *Proc. IEEE IEDM*, 2016.
15. C\. Auth et al., "A 10nm High Performance and Low-Power CMOS Technology Featuring 3rd Generation FinFET Transistors, Self-Aligned Quad Patterning, Contact Over Active Gate and Cobalt Local Interconnects," *Proc. IEEE IEDM*, 2017.
16. N\. Loubet et al., "Stacked Nanosheet Gate-All-Around Transistor to Enable Scaling Beyond FinFET," *Proc. Symp. VLSI Technology*, 2017.
17. G\. Yeap et al., "5nm CMOS Production Technology Platform Featuring Full-Fledged EUV, and High Mobility Channel FinFETs with Densest 0.021 µm² SRAM Cells for Mobile SoC and High Performance Computing Applications," *Proc. IEEE IEDM*, 2019.
18. S\. Heo, A. B. Kahng, M. Kim, and L. Wang, "Diffusion Break-Aware Leakage Power Optimization and Detailed Placement in Sub-10nm VLSI," *Proc. ASP-DAC*, 2019.
---

> **Author & License**
>
> - **Author**: Bogues Huang
> - **Canonical URL**: [https://stephen-box.github.io/ic-physical-design/01-device-and-stdcell/finfet-and-standard-cell](https://stephen-box.github.io/ic-physical-design/01-device-and-stdcell/finfet-and-standard-cell)
> - **GitHub Repository**: [https://github.com/Stephen-box/ic-physical-design](https://github.com/Stephen-box/ic-physical-design)
> - **License**: [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) — Non-commercial reposting is welcome with attribution, intact figure credits, and a link to the original. Commercial reuse and uncredited scraping are prohibited.
