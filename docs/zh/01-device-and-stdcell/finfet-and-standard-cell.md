# FinFET 器件物理与标准单元版图结构

> **导读**
> 2010 年代初以来，几乎所有先进逻辑芯片都是用 FinFET 搭起来的。想看懂今天的 FinFET 标准单元，先抓住结构上的一次大转向：把晶体管沟道竖起来，做成一道立体的硅鳍（`Fin`），再把这套立体几何投影到一张规整的二维版图网格上。本文从第一性原理出发，分六步搭出这幅物理图景，从单个晶体管一路走到完整的多行阵列：
>
> 1. **立体 Fin 为什么取代了平面晶体管（§1）**：平面 MOSFET 的栅长缩到 20–30 nm 附近，栅为什么管不住沟道；用栅从三面箍住一根竖起来的薄硅鳍，为什么能把控制权夺回来；晶体管宽度为什么从此只能按整根 Fin 往上加；
> 2. **Fin 怎么刻出来、栅怎么盖上去（§2）**：绝缘氧化物填充（浅沟槽隔离，`STI`）怎样把一整块连续的硅片分成三段：受栅控制的沟道、埋在下面的 Fin 下半段、衬底；现代金属栅为什么要先画出一条牺牲多晶硅，之后再把它换掉；
> 3. **顺着一根 Fin 从源走到漏（§3）**：电流怎样沿 Fin 的长度方向流动；重新外延长出的源漏区和局部互连层怎样接到 Fin 上；接触栅间距（`CPP`）怎样成为单元宽度的横向基本单位；
> 4. **俯视一个标准单元（§4）**：标准单元是预先设计好的逻辑积木，整颗芯片的版图就是拿这些积木拼起来的。单元怎样坐落在两套正交的全芯片网格上（横向的 Fin、纵向的栅）；栅在行与行之间怎样切断；栅接触落在哪里；单元边缘怎样对齐栅网格；
> 5. **把一行行单元铺满芯片（§5）**：相邻行为什么要上下颠倒交替摆放，好共用电源轨和连续的掺杂阱；阱接触单元（`well-tap`，把每个阱钉到对应电源上）为什么还是少不了；单元之间的边缘隔离怎样一代比一代窄；
> 6. **从平面到 FinFET 再到纳米片（§6）**：晶体管架构怎样从 28–20 nm 平面 CMOS 出发，经过 22/16/14 nm 和 10/7/5/3 nm 级 FinFET，演进到 3/2 nm 级的全环绕栅（Gate-All-Around，`GAA`）纳米片。

---

## 前置知识

1. **Fin 和衬底是同一整块单晶硅片**：Fin 直接在体硅上刻出来，不是叠在一层绝缘体上（那是绝缘体上硅 `SOI` 晶圆的做法）。哪一段受栅控制（$H_{\text{fin}}$）、哪一段埋在下面（亚鳍，`subfin`），由 **STI 氧化层回刻到的高度** 决定，不由材料界面决定。
2. **栅是金属的，版图层却还叫 `poly`**：版图层至今沿用 `poly`（`PO`）这个名字，是因为这张掩模最先画出来的是一根牺牲多晶硅栅；流程往后走，这根多晶硅会被挖掉，换成从三面包住 Fin 的 **高 k 介质 + 金属栅（`HKMG`）**。
3. **全芯片的版图坐标轴是锁死的**：**Fin 一律横着走**，沿标准单元行铺开（X 轴，承载源到漏的电流）；**栅（`poly`）一律竖着走**，按统一的 `CPP` 排布。

---

## 1. 体硅 FinFET 的几何结构，以及平面器件为什么缩不下去

比较剖面之前，先把 **体硅 FinFET（Bulk FinFET）** 的完整立体模样定下来（**Fig. 1**）。在单晶硅片上直接蚀出一排平行沟槽，沟槽之间留下来的那一道道又高又薄的硅脊，就是 **Fin**；橙色的 **金属栅**（`Metal gate`）像一座倒 U 形的桥，从上方跨过这些 Fin。

![体硅 FinFET 立体图：Fin 就是从晶圆本身刻出来的](../../assets/finfet-stdcell/fig_01_finfet_3d_bulk.svg)

### 1.1 MOSFET 怎么开关，以及静电缩放长度

MOSFET 说到底是一只 **静电阀门**（以 **NMOS** 为例；Taur & Ning, 2009；Hu, 2010）：

- 两块重掺杂的 **N+ 源区和漏区** 提供大量自由电子；夹在中间的 **体区**（body）是 **P 型硅**。
- **栅关断（$V_{GS} = 0$）**：P 型体区把电子拦住，源漏之间走不通。
- **栅开启（$V_{GS} > V_T$）**：栅和硅之间隔着一层只有纳米厚的 **栅介质**（老的平面节点用 `SiO₂`/`SiON`，进入 HKMG 时代后换成 **高 k** 介质），栅从不直接碰到硅。栅的电场把电子吸到介质正下方的硅表面，在那里反型出一层薄薄的 N 型 **沟道**，把源和漏接通。

栅对体区的控制全靠电场。栅长进入 30 nm 以下后，栅场只在贴近栅表面的几个纳米以内才压得过漏场。理论分析上，短沟道静电行为用 **自然长度 $\lambda$** 来刻画，也就是漏端电场能伸进沟道多远（Yan, Ourmazd & Lee, 1992；Colinge, 2004）：

$$
\lambda \propto \sqrt{\frac{\varepsilon_{\text{Si}}}{\varepsilon_{\text{ox}}}\, t_{\text{Si}}\, t_{\text{ox}} \cdot g_{\text{wrap}}}
$$

式中，$t_{\text{Si}}$ 是栅要控制的硅厚度（FinFET 里就是 Fin 宽，体硅平面器件里大致是耗尽层深度）；$t_{\text{ox}}$ 是栅介质厚度；$g_{\text{wrap}}$ 是一个简化的几何因子，栅实际控制的面数越多，这个因子越小（单面的平面管 → 三面的 FinFET → 四面的 GAA）。要压住漏致势垒降低（`DIBL`，即漏极电压把本该由栅掌控的能量势垒往下拉）和关态漏电，栅长得满足 $L_g \gtrsim 5\text{–}10\,\lambda$。说白了：硅越薄、栅包的面越多，栅就能做得越短，还照样关得干净。

![剖面 A–A′：平面 MOSFET 与体硅 FinFET 对比](../../assets/finfet-stdcell/fig_02_planar_vs_finfet_section_aa.svg)

沿剖面 **`A–A′`**（顺着栅切，与 Fin 垂直）对照 **Fig. 2(a)** 和 **Fig. 2(b)**，这条缩放边界就一目了然：

- **平面 MOSFET：单面控制（Fig. 2a）**：栅只压在顶面上。体硅平面 CMOS 走到 **20 nm 级节点** 就到了实际尽头（物理栅长 $L_g \approx 20\text{–}30\text{ nm}$）：栅长缩到这个尺度，漏端电场会一直伸到离顶栅很远的深层硅里（图中 `Far from the gate`），关态漏电大到没法接受。
- **体硅 FinFET：三面控制（Fig. 2b）**：把沟道竖起来，做成一道薄硅脊（Hisamoto et al., 2000），现代体硅 FinFET 的金属栅和高 k 衬层就能从 **三面（顶面 + 两侧壁）** 箍住 Fin（Auth et al., 2012）。$W_{\text{fin}}$ 只有几个纳米，受栅控制的那段 Fin 里，每一点都和栅贴得很近，$\lambda$ 大幅缩短，器件又能干净地关断。

### 1.2 Fin 量化、单位占地效率与侧壁对称性

平面工艺里，设计者可以画任意连续的晶体管宽度 $W$。到了 FinFET 工艺，Fin 高 $H_{\text{fin}}$、Fin 间距 $P_{\text{fin}}$ 和 Fin 厚度 $W_{\text{fin}}$（实际 Fin 略呈梯形，取半高处的值）全由代工厂在全局统一定死。每根 Fin 贡献一份固定的有效沟道宽度，等于栅包住的三面周长：

$$
W_{\text{eff, 1-fin}} \approx 2 H_{\text{fin}} + W_{\text{fin}}, \qquad W_{\text{eff}} = N_{\text{fin}} \cdot W_{\text{eff, 1-fin}}
$$

*（实际 Fin 略微上窄下宽，顶角也是圆的，这些只让结果偏几个百分点，所以这个一阶公式在各代节点上都站得住。）* 由此直接引出三条架构层面的后果：

1. **Fin 量化**：驱动能力只能按整数 $N_{\text{fin}} \in \{1, 2, 3, \dots\}$ 往上加，电路里画不出“1.5 根 Fin”。
2. **单位占地的有效宽度（$W_{\text{eff, 1-fin}} / P_{\text{fin}}$）与寄生电容**：平面 CMOS 的 $W_{\text{eff}} / \text{pitch} \le 1$；FinFET 的 Fin 又高又密，等于把竖直方向的高度折进了水平方向的版图面积，16/14 nm 时 $W_{\text{eff, 1-fin}} / P_{\text{fin}} \approx 2$，到 7/5 nm 升到 $\approx 3\text{–}4$。每多一根 Fin，也多一份栅到外延、栅到接触（`MD`，即 §3 讲的源漏沟槽接触）的寄生电容。所以 **fin depopulation**（单管减 Fin：减少 $N_{\text{fin}}$，同时把单根 Fin 做高）压低单元高度的同时，也压低了动态能耗。
3. **侧壁 `(110)` 迁移率与 P/N 等 Fin 数**：一句话概括：在 Fin 里，PMOS 几乎和 NMOS 一样强，所以单元可以给 P 管和 N 管配同样多的 Fin。在标准的 `(001)` 硅片（属于 `{100}` 晶面族）上，沟道沿 $\langle 110 \rangle$ 方向走，高 Fin 主要靠两面竖直的 **`(110)` 侧壁** 导电（$2 H_{\text{fin}} \gg W_{\text{fin}}$）。和 `{100}` 平面沟道相比，`{110}` 晶面上空穴迁移率相对电子迁移率更占优（Yang et al., 2003）。再加上应变 **SiGe** PMOS 源漏（以及 5 nm 级引入的高迁移率 SiGe PMOS 沟道；Yeap et al., 2019），PMOS 和 NMOS 的驱动能力就靠得很近了。FinFET 标准单元因此普遍采用 **相同数量的 P Fin 和 N Fin**（例如 2 根 PMOS Fin + 2 根 NMOS Fin），不再沿用平面 CMOS 里 PMOS 与 NMOS 宽度约 2:1 的配比。

下面这张示意图说明 fin depopulation 换来了什么：两根高 Fin 提供的电流和三根矮 Fin 差不多，单元却矮了两个 fin pitch（图中 `2 fin pitches shorter`）。

![fin depopulation（单管减 Fin）：Fin 更高，每个管子用的 Fin 更少，单元更矮](../../assets/finfet-stdcell/explainer_fin_depopulation.svg)

---

## 2. 沟道、亚鳍和衬底怎么划界，以及 RMG 流程

把 **Fig. 1**（立体）和 **Fig. 2(b)**（`A–A′`）对照着看，体硅 FinFET 的三个基础问题就有了答案：

1. **一整块单晶硅**：Fin 直接从晶圆上刻出来，Fin 和下方衬底之间 **没有任何材料界面**（Fig. 1 中的 `Fin and substrate: one piece of Si`）。
2. **STI 氧化层的高度划定受栅沟道（$H_{\text{fin}}$）**：Fin 刻好以后，先往沟槽里填满绝缘的 **浅沟槽隔离（`STI`）氧化物**，再回刻到标定的深度。埋在 STI 里的下半段不受栅控制，叫 **亚鳍（`subfin`）**；只有露出 STI 的上半段才会衬上高 k 介质（黄）、盖上金属栅（橙），形成三面沟道（红，图中 `Channel`）。
3. **电流为什么不会顺着亚鳍漏进衬底。** 挡住漏电的有两道屏障；此外，晶体连续还留下一个后果：
   - **栅够不着的地方：穿通阻挡层（`PTS`）。** 在 Fin 根部、紧贴 STI 表面以下做一道重掺杂注入（掺杂类型和阱相同，NMOS 下面是 p 型，见 Fig. 2b 的 `Punch-through stopper`），抬高不受栅控制的亚鳍里的势垒，挡住沟道下方的漏电。
   - **往衬底方向：零偏或反偏的结。** 和平面 CMOS 一样，N+ 源漏坐在 P 阱里（P+ 源漏坐在 N 阱里），PN 结处于零偏或反偏，衬底方向不会出现正向的直流导通。
   - **连续的另一面：阱仍然钳着体区电位。** Fin 的体区和下面的 P 阱 / N 阱在电学上始终连通，体区靠阱来偏置。不过 FinFET 的 Fin 很薄，几乎是全耗尽的，**体效应系数**（$V_T$ 对衬底偏置的敏感程度）比平面体硅 CMOS 弱得多。所以周期性摆放的 **阱接触单元（`well-tap`）** 主要用来钳住阱电位，保证结隔离、防止 **闩锁效应（`latch-up`）**，而不是用来调阈值电压。

### 2.1 替换金属栅（`RMG` / 后栅工艺），以及这层为什么还叫 `poly`

量产的 HKMG FinFET 绝大多数走 **后栅 / 替换金属栅（`RMG`）** 流程。这套流程在 45 nm 首次量产（Mistry et al., 2007）：45 nm 时只有金属栅是后做的，高 k 层先沉积好；后来的量产流程普遍把高 k 也挪进栅沟槽里做，也就是高 k 和金属栅全部后做。`poly`（`PO`）这个名字也不只是历史遗留：前道工艺早期，这张掩模确实会画出一根 **牺牲多晶硅虚设栅**（dummy gate），好让高温的源漏外延和退火先做完，再沉积怕高温的功函数金属。

![替换金属栅（后栅）工艺流程](../../assets/finfet-stdcell/fig_rmg_flow.svg)

FinFET 里大多数关键的自对准，都源自第 3 步和第 7 步（图中高亮的 `Sacrificial poly gate` 和 `Poly removal`）：侧墙（`spacer`）和源漏外延都自对准到牺牲多晶硅栅上。层间介质（`ILD`）经化学机械平坦化（`CMP`）磨到露出虚设栅顶部，再用选择性刻蚀把牺牲多晶硅掏空；空出来的栅沟槽有两种去向：有源栅填进 **HKMG**；在选定的单元边界上，则 **当作自对准刻蚀窗口，往下切断 Fin（`CPODE`，§5.2）**，再回填介质。

---

## 3. 沿一根 Fin 的 `B–B′` 剖面：电流路径、凸起源漏外延、`MD` 与 `CPP`

把视角转 $90^\circ$，**顺着一根 NMOS Fin 的长度方向** 纵切（剖面 **`B–B′`**），就能看到两个串联的栅怎样沿 Fin 排开。例如 3-CPP `NAND2` 单元里的两个下拉 NMOS 管：只有两个输入都为高，这两个管子才会把输出拉低（**Fig. 3**；图中单元边界采用 `SDB`，即单个扩散区隔断（`diffusion break`），细节见 §5.2）：

![沿一根 Fin 的 B–B′ 剖面：源、漏、沟道与 CPP](../../assets/finfet-stdcell/fig_03_along_fin_section_bb.svg)

从左往右看 **Fig. 3**，能认出五个物理要素：

1. **电流路径**：两个有源栅都打开时，电子沿 Fin 横向流动：**源区外延 → 栅 1 下的沟道 → 共用源漏外延 → 栅 2 下的沟道 → 漏区外延**（图中依次是 `source`、`shared S/D`、`drain`）。一个晶体管，就是一根栅同时跨过分给这个器件的所有 Fin，这些 Fin 彼此并联。
2. **凸起源漏外延（`Raised S/D epi`）**：裸 Fin 只有几个纳米宽，金属接触直接落在上面，电阻会大得没法用。所以工艺上先把栅之间的 Fin 挖下去一段，再用外延把每段源漏重新长成一块更大的重掺杂晶体。重新长出来的这块区域干两件事：
   - **降低接触电阻**：提供一块宽大、重掺杂的着陆面；
   - **调制沟道应变**，提高载流子迁移率：PMOS 靠 **SiGe** 产生压应变（90 nm 首创；Thompson et al., 2004）；NMOS 用重磷掺杂硅（**`Si:P`**，常写作 `SiP`），主要图的是低接触电阻，附带一点张应力。
3. **沟槽接触（`MD`）与中段互连（`MOL`）叠层**：真实 FinFET 的源漏接触，不是打在单根 Fin 上的点状通孔，而是 **与栅平行的金属沟槽条**（`MD`，metal-to-diffusion）。一根 `MD` 把同一器件的所有并联 Fin 短接在一起，经中段通孔往上接到 **`M0`**（最底层的局部走线），再连到后段（`BEOL`）的 `M1`。浅绿色的介质 **侧墙** 把有源栅和相邻的 `MD` 条隔开。

   Fig. 3 是沿单根 Fin 切开的，所以每根 `MD` 在图上只露出一截柱子；从上往下看，`MD` 其实是一根与栅平行的长条，横跨这个晶体管的每一根 Fin：

   ![俯视图：MD 长条把两根 Fin 短接成一个晶体管](../../assets/finfet-stdcell/explainer_md_top_view.svg)
4. **接触栅间距（Contacted Poly Pitch，`1 CPP`）**：相邻两根栅的中心距定义为 **`1 CPP`**，里面要装下一个栅长 $L_g$、两道侧墙、一个 `MD` 宽度，外加套刻余量。两条绿色虚线边界（`cell boundary`）之间的单元，正好占 **`3 CPP`**。
5. **边界虚设栅与 diffusion break**：单元左右边缘各有不起电学作用的 **虚设栅**（dummy gate），作用是让全局栅光刻保持均匀。边界虚设栅（一根或两根）下面，Fin 被切断并填上氧化物，形成 **diffusion break**（扩散区隔断），把相邻单元隔开（Fig. 3 画的是 **SDB** 形式；§5.2 会对比双 / 单 diffusion break，即 `DDB` 与 `SDB`）。

### 中段互连（`MOL`）层级

`MD` 条和栅接触全挤在一个 `CPP` 里，所以先进 FinFET 节点在前道（`FEOL`，front-end-of-line）晶体管和 `M1`（`BEOL`）之间，专门插进一套 **中段互连（`MOL`）** 叠层：

| 层（中性叫法） | 代表性层名 | 连接对象 | 关键物理作用 |
| :--- | :--- | :--- | :--- |
| **源漏沟槽接触** | `MD` / `CA` / `M0_OD` | 凸起源漏外延 ↔ 源漏通孔 | 把一个源漏端的所有并联 Fin 短接起来；与栅平行走向 |
| **栅接触** | `VG` / `CB` / `MP` | 金属栅 ↔ `M0`（或局部栅连接条） | 把栅电极往上引出；靠间距或自对准接触（`SAC`）介质帽防止与 `MD` 短路 |
| **MOL 通孔** | `VD` / `VCA` | `MD`（某些叠层里也包括栅接触）↔ `M0` | 往上接入 `M0` 的竖直通孔（再往上由 `V0` 连接 `M0` ↔ `M1`；没有 `M0` 的叠层里，`V0` 直接连 `MD` ↔ `M1`） |
| **局部金属（`M0`）** | `M0` / `MINT` | 单元内引脚与电源 followpin | 标准单元内部的超细局部走线（位于 BEOL `M1` 之下） |

---

## 4. 俯视：坐落在全局 Fin 网格和 poly 网格上的 3-CPP 标准单元

把 **Fig. 1**（立体）、**Fig. 2**（`A–A′`）和 **Fig. 3**（`B–B′`）合成一张俯视版图，就得到物理设计里天天打交道的标准单元架构（**Fig. 4**）。图中的 `A–A′` 切线用来示意 Fig. 2（通用 3-Fin 窗口）那种顺着栅切开的剖面方向，`B–B′` 则对应 Fig. 3 那根 SDB 形式的 NMOS Fin；把这些器件连成 `NAND2` 的单元内 `M0`/`M1` 信号走线，为了图面清楚没有画。

![俯视图：3-CPP 单元坐落在 Fin 网格和栅（poly）网格上](../../assets/finfet-stdcell/fig_04_top_view_3cpp_cell.svg)

**Fig. 4** 里能直接读出五条版图基本规则：

1. **两套全局制造网格**：
   - **横向 Fin 网格（`fin pitch`）**：先用自对准双重或四重图形化（`SADP`/`SAQP`，能印出比单次曝光更细线条的技术）在全芯片统一铺满，再用 Fin 切割掩模（fin-cut）有选择地去掉（图中的虚线空置 fin track，`Fin grid (dashed)`）。标准单元高度是 fin pitch 的整数倍（后来有些混合行高流程会把 Fin 网格放宽到按行组定义，见 §6）。这个 8 个 fin pitch 高的例子用了 **2 根有源 PMOS Fin** 和 **2 根有源 NMOS Fin**；**其余 4 条 track** 分别压在上下两条边缘电源轨下面，以及中间放栅接触的 P/N 间隙里。
   - **纵向栅（`poly`）网格（`CPP`）**：按固定 `CPP` 在全芯片统一铺满，再用 **栅切割掩模**（`Gate cut`）在单元上下边界把栅竖向截断（Fig. 4 中标在红色 `VDD` 轨和蓝色 `VSS` 轨下面），免得上下相邻两行的栅连在一起短路。
2. **用 `MD` 沟槽接触短接 Fin**：每根紫色 `MD` 条都和橙色有源栅平行，把两根 PMOS Fin（或两根 NMOS Fin）短接成一个电学端点。
3. **栅接触的位置与 `COAG`**：Fig. 4 里，每个栅接触（深灰方块，`Gate contact`）都落在 P Fin 和 N Fin 之间的空档里。那里 **栅两侧没有 `MD` 沟槽接触**，光刻稍有错位，栅接触也不会和旁边源漏的 `MD` 条短路。**COAG（*Contact Over Active Gate*，有源区上方栅接触）** 靠 **自对准接触（`SAC`）** 集成拿掉了这条限制：把栅和 `MD` 条都往下回刻，再各自盖一顶介质帽，作为选择性刻蚀的停止层，栅接触就能落在有源 Fin 正上方的那段栅上（夹在相邻 `MD` 条之间，见 Fig. 7 卡片 3），不再只能落在中间的 P/N 间隙里。COAG 在 **10/7 nm 密度级** 随 Intel 10 nm 工艺进入量产（Auth et al., 2017），之后也出现在一些代工厂节点上；用不用，仍要看各家代工厂。
4. **骑在单元边界上的共用电源轨**：顶部 `VDD` 轨（红）和底部 `VSS` 轨（蓝）的中心线正好压在单元边界上：每条轨一半属于本行，另一半属于上下相邻、垂直翻转（`FS`）的那一行。
5. **两条库约定（常见，但并非通用）**：
   - **边界对齐**：用 **SDB** 时（Fig. 4、Fig. 6b），单元边界落在共用虚设栅的中心线上；用 **DDB** 时（Fig. 6a），边界落在两根虚设栅的正中间，相对单元边框就表现为 **半个 CPP 的 poly 偏移**（也有些特殊库出于别的原因采用半 CPP 偏移）。
   - **SITE（标准单元放置站点 / 基本网格单元）宽度**：大多数 FinFET 库定义 `1 SITE width = 1 CPP`（于是 3-CPP 单元占 3 个 site），但并不是每个库都强制 1:1。

---

## 5. 多行拼铺与硅上的单元边缘隔离

把视野从单个单元拉远到多行硅阵列，有两种物理拼铺结构直接决定芯片面积和电学可靠性。

### 5.1 背靠背交替行、共用电源轨与连续阱

如果每一行都正着放（DEF 里叫 `N`，也写作 `R0`；N 阱在上、P 阱在下），每条行缝上都会出现 N 阱贴 P 阱、`VDD` 贴 `VSS`，行间白白浪费大量金属间距和阱隔离间距。所以量产阵列会把每个奇数行上下翻转（上下镜像：DEF 里叫 `FS`，OpenAccess 里叫 `MX`），排成 **`N / FS / N`** 背靠背交替（Weste & Harris, 2011；**Fig. 5**）：

![背靠背交替行：共用电源轨、连续阱与阱接触单元](../../assets/finfet-stdcell/fig_05_back_to_back_rows_and_wells.png)

- **合法的交替阵列（Fig. 5a）**：
  - 相邻两行把各自边缘的电源轨（DEF 里叫 followpin）合并成 **共用的 `VDD` 轨和 `VSS` 轨**（图中 `Shared VDD` / `Shared VSS`）。$R$ 行的阵列只需要 **$R + 1$ 条轨，而不是 $2R$ 条**（这个 3 行小样里是 4 条对 6 条，阵列越大越接近省掉一半）。
  - 相邻的同型阱融成宽而 **连续的 N 阱条带和 P 阱条带**，行与行之间不再留阱间隙；有源 Fin 也远离光刻胶定义的阱注入边缘，从而压住 **阱邻近效应（`WPE`）** 引起的阈值电压漂移（Drennan, Kniffin & Locascio, 2006）。
  - 周期性排布的 **阱接触列（`TAP`）** 把每条 N 阱带钳到 `VDD`、每条 P 阱带钳到 `VSS`，防止连续衬底发生 **闩锁效应**（latch-up：`VDD` 与 `VSS` 之间的寄生通路一旦触发就持续导通，可能把电源直接短路）。
- **`FS` 行里放了没翻转的 `R0` 单元（Fig. 5b）**：
  - 会引发 **三种不同的物理失效**：(1) **金属直接短路**（上下两条行边界上都是 `VDD` 碰 `VSS`，图中 `SHORT`）；(2) 紧挨着有源 Fin 冒出一条 **计划外的阱边界**，引起 WPE $V_T$ 漂移；(3) 单元的 N 阱变成 **浮空的 N 阱孤岛**，被困在这一行的 P 阱里，和阱接触单元断开，带来严重的闩锁和功能失效风险（放错的单元自己的 P 阱，仍经体硅 P 衬底连着）。所以布局器只接受 `VDD` 边朝向本行 `VDD` 轨的摆放方向：`N` 行里放 `N`/`FN`，`FS` 行里放 `FS`/`S`。

### 5.2 `DDB` 与 `SDB` / `CPODE`：每条边界正好省下一个 `CPP`

把左右相邻两个标准单元的有源 Fin 隔开，这件事叫 *diffusion break*（扩散区隔断；diffusion 是有源区的传统叫法）。随着 FinFET 节点微缩，diffusion break 从占两根栅演进到只占一根栅。下面这张简化示意图先说明 Fin 为什么非切不可，以及两种做法差在哪：

![单元边缘为什么需要 diffusion break，以及 DDB 与 SDB 的区别](../../assets/finfet-stdcell/explainer_diffusion_break.svg)

接着，**Fig. 6** 把两种方案按完全相同的 `CPP` 比例画在一起：

![单元边缘隔离：同一 CPP 比例下的 DDB 与 SDB / CPODE](../../assets/finfet-stdcell/fig_06_ddb_vs_sdb_cpode.svg)

- **DDB：双扩散区隔断（Fig. 6a，16/14 nm 的典型做法）**：用 **两根相邻的虚设栅**，各自压住一个 Fin 断口、护住断口（TSMC 管这叫 `PODE`，*Poly On Diffusion Edge*），两根虚设栅之间是 STI 氧化物。单元边界落在 `Dummy 1` 和 `Dummy 2` 正中间（半个 CPP 的 poly 偏移）。每条边界的隔离占 **2 CPP**（单元每侧整整 1 CPP），所以带 $N_g$ 个有源栅的单元宽 **$N_g + 2$ CPP**。
- **SDB：单扩散区隔断（Fig. 6b，10/7 nm 级起）**：TSMC 把自家的自对准实现叫 **`CPODE`**（*Continuous Poly On Diffusion Edge*）。版图上，边界虚设 poly 只需多带一层 `CPODE` 标记层，告诉工艺把这根 poly 做成切口，而不是做成栅。RMG 流程（§2.1）掏空牺牲多晶硅以后，这 **一根共用边界虚设 poly** 留下的空沟槽就是刻蚀窗口：一道又深又窄的氧化物切口（宽度 $\le L_g$）就地切断 Fin 和亚鳍。每条边界的隔离降到 **1 CPP**（每个单元边缘 0.5 CPP），带 $N_g$ 个有源栅的单元从 $N_g + 2$ 缩到 **$N_g + 1$ CPP**，单元宽度节省：

$$
\frac{\Delta W}{W} = \frac{1}{N_g + 2}
$$

以 Fig. 3/Fig. 4 里有 2 个有源栅的 `NAND2`（$N_g = 2$）为例，宽度从 4 CPP 缩到 3 CPP（减少 **25%**）；常见的 3–5 栅逻辑单元（$N_g = 3\text{–}5$），单元级宽度缩小 **14%–20%**（模块级能省多少，要看单元构成和布线拥塞）。

SDB 也有代价。SDB 单元边缘少了第二根虚设栅，相邻单元里下一个 diffusion break 离得远还是近，都会让这个单元的阈值电压跟着漂移，速度和漏电也随之改变（一项基于缩比 14 nm 工艺的研究发现，把这种“第二近 diffusion break”（second-DB）效应算进去以后，估算漏电比不算时最多高出 40–50%；Heo et al., 2019）。所以有些库会混用 SDB 和 DDB 单元，布局器还得遵守工艺规定的相邻 SDB 与 DDB 单元之间的最小间距。

---

## 6. 工艺演进：平面 → 多 Fin / 薄 Fin FinFET → GAA 纳米片

沿同一个 **`A–A′`** 剖面把四代器件摆在一起（**Fig. 7**），既能看清 7 nm 和 5 nm 为什么共用同一套体硅 FinFET 底子，也能看清业界怎样过渡到 **全环绕栅（`GAA`）纳米片**：

![晶体管演进（A–A′ 剖面）：从平面 CMOS 到 GAA 纳米片](../../assets/finfet-stdcell/fig_07_planar_to_finfet_to_gaa_evolution.svg)

想在立体上看清 Fig. 7 的卡片 4（`Card 4`），可以看下面这张示意图：一个三片纳米片叠层，从栅的正中间切开。

![GAA 纳米片叠层立体图，沿栅切开](../../assets/finfet-stdcell/explainer_gaa_3d.svg)

| 代际与代表节点 | 栅控面数 | 有源沟道结构 | 单元边缘、图形化与单元高度 | 接触与局部走线 |
| :--- | :---: | :--- | :--- | :--- |
| **1. 平面 CMOS**（28–20 nm HKMG 及更早） | **单面**（仅顶面） | 平坦的表面沟道；版图上宽度 $W$ 可连续画 | 体硅平面器件止步于 20 nm 节点附近（$L_g \approx 20\text{–}30\text{ nm}$）；193 nm 深紫外（`DUV`）光刻 | 经典点状接触（`CA`/`CB`）直接连 M1 |
| **2. 早期体硅 FinFET**（Intel 22 nm；TSMC、Samsung、GlobalFoundries 16–14 nm） | **三面**（顶面 + 两侧壁） | 每个器件通常 **3–4 根 Fin**；高宽比适中（Auth et al., 2012；Natarajan et al., 2014） | 一般用 **DDB（2 CPP）**；DUV + **SADP** 做 Fin/栅网格；约 9T / 7.5T 库（单元高度按金属 track 数计，因库而异） | 栅接触放在 P/N 间隙（§4 第 3 条）；`MD` 沟槽接触 |
| **3. 密度巅峰期 FinFET**（**10/7 nm → 5/4 nm**，外加带 FinFlex 的 TSMC N3） | **三面**（更高、更薄） | **fin depopulation**（单管减 Fin）：7 nm 每管 2–3 根 Fin，到超高密度的 5/3 nm 库降到 **1–2 根**，$H_{\text{fin}}$ 更高、$P_{\text{fin}}$ 更紧（Wu et al., 2016；Yeap et al., 2019） | **SDB / CPODE（1 CPP）** 成为标配；Fin 用 **SAQP**、栅用 **SADP**；极紫外（**EUV**）光刻接手关键切割、接触、通孔和紧间距金属层（7 nm 起引入，到 5 nm 已全面铺开）；约 7.5T–6T 单元（因库而异） | **COAG** 随 Intel 10 nm 引入（Auth et al., 2017），之后也出现在一些代工厂节点上；局部走线主要靠 `MOL`（`MD` + `M0`） |
| **4. GAA 纳米片**（**Samsung 3 nm 级；2 nm 成为主流**：TSMC N2、Samsung SF2、Intel 18A） | **四面（360° 全包）** | 通常是 **3–4 片垂直堆叠的水平硅纳米片**，由 HKMG 整圈包住（Loubet et al., 2017） | 继续用 **SDB + EUV**；**内侧墙**（`inner spacer`）把片间栅金属和源漏外延隔开；**PTS 或底部介质隔离（`BDI`）** 抑制沟道下方漏电 | 片宽 $W_{\text{sheet}}$ 可在库规则范围内选择；横向有源 track、纵向 `CPP` 和交替阱都延续下来 |

### FinFET 为什么在 3 nm 级附近走到头

到了 3 nm 级，业界路线图 **分了岔**：TSMC 用 N3 和配套的 *FinFlex* 库把体硅 FinFET 再续了最后一代（同一颗芯片上，关键路径和非关键路径混用 `3-2`、`2-2`、`2-1` 三种 Fin 配置，覆盖 1 到 3 根 Fin 的单元）；Samsung 则在 2022 年随 3 nm 推出 **GAA 纳米片**，取名 `MBCFET`。到了 **2 nm 级**，业界统一转向 GAA：TSMC N2（纳米片）、Samsung SF2 和 Intel 18A（`RibbonFET`）。推着这次转型走的，是 FinFET 两个相互牵连的极限，以及 GAA 在结构上给出的解法（Kuhn, 2012）：

1. **静电与迁移率的天花板**：体硅 Fin 减薄到约 5 nm（半高处）以后，载流子迁移率下降（载流子撞上 Fin 侧壁发生散射），机械稳定性也变差（又高又薄的 Fin 在工艺过程中可能弯曲，甚至倒伏）；底部不受栅控制的亚鳍，却依然卡着 $L_g$ 能缩到多短。
2. **Fin 量化太粗**：一个晶体管降到 1–2 根 Fin 以后，从 1 根加到 2 根，宽度一步翻倍，涨幅 100%，速度和功耗之间几乎没有细调的余地。
3. **GAA 的结构解法**：把水平纳米片垂直堆起来（通常 3–4 片；片与片在竖直方向留出足够间隙，好让 HKMG 回填进去；横向用 **内侧墙** 和源漏外延绝缘；下方用 **PTS** 或 **`BDI`** 隔离），栅就能 360° 包住每一条沟道，同时 **片宽 $W_{\text{sheet}}$ 可由库在设计规则范围内选择**（Loubet et al., 2017）。

> **展望：背面供电**：大约从 2 nm 级开始，多条路线图引入 **背面供电网络（`BSPDN`）**，把主要的 `VDD`/`VSS` 电源走线挪到晶圆背面，腾出正面的 track 给信号走线，同时减小供电电压降（`IR drop`），Intel 18A 的 `PowerVia` 就是一例。在 BSPDN 下，正面共用的 followpin（§4、§5.1）会跟着演变，但横向有源 track、纵向 `CPP` 网格和 diffusion break 规则这些底层结构，依然是根基。

---

## 术语速查表

| 术语 | 英文全称 / 中文译名 | 物理含义 |
| :--- | :--- | :--- |
| **Fin** | Silicon Fin / 硅鳍 | 直接从体硅晶圆上刻出来的高而薄的硅脊，承载横向的源漏电流 |
| **Subfin** | Sub-fin / 亚鳍 | Fin 埋在 STI 氧化层里的下半段，位于受栅沟道下方 |
| **STI** | Shallow Trench Isolation / 浅沟槽隔离 | 填在 Fin 之间沟槽里的氧化物；回刻到的高度决定受栅高度 $H_{\text{fin}}$ |
| **PTS** | Punch-Through Stopper / 穿通阻挡层 | Fin 根部的重掺杂，挡住栅够不着的下方漏电 |
| **RMG** | Replacement Metal Gate / 替换金属栅 | 后栅流程：先用牺牲多晶硅（`PO`）定出各个自对准结构，再换成 HKMG |
| **HKMG / Poly** | High-k Metal Gate / 高 k 金属栅 | 实际的栅叠层（`high-k` 绝缘层 + 金属栅）；因为走 RMG，版图层仍叫 `poly`（`PO`） |
| **Natural Length ($\lambda$)** | Electrostatic Scaling Length / 自然长度（静电缩放长度） | 漏端电场伸进沟道的特征长度；要求 $L_g \gtrsim 5\text{–}10\,\lambda$ |
| **Raised S/D Epi** | Raised Source/Drain Epitaxy / 凸起源漏外延 | 重新外延长出的重掺杂源漏晶体（PMOS 用 `SiGe` 产生压应变；NMOS 用 `Si:P` 降低电阻） |
| **MD** | Metal-to-Diffusion Trench Contact / 源漏沟槽接触 | 与栅平行的接触条，把一个源漏端的所有并联 Fin 短接在一起 |
| **MOL** | Middle-of-Line / 中段互连 | 夹在 FEOL 晶体管和 BEOL `M1` 之间的局部互连层级（`MD`、栅接触、局部通孔、`M0`） |
| **CPP** | Contacted Poly Pitch / 接触栅间距 | 相邻两根栅的中心距；通常等于 `1 SITE` 宽 |
| **SITE** | Technology Placement Site / 标准单元放置站点（基本网格单元） | 标准单元版图里的基本布局网格模板（通常 `1 CPP` 宽 × 1 行高） |
| **SADP / SAQP** | Self-Aligned Double / Quad Patterning / 自对准双重 / 四重图形化 | 基于侧墙的多重图形化技术，用来印出超紧密的全局 Fin 网格和栅网格 |
| **EUV** | Extreme Ultraviolet Lithography / 极紫外光刻 | 波长 13.5 nm 的光刻，从 7/5 nm 级节点起广泛采用 |
| **Dummy Gate** | Inactive Boundary Gate / 虚设栅 | 单元边缘不参与开关的栅，用来保持全局栅间距光刻的均匀性 |
| **Gate Cut** | Poly / Gate Cut Mask / 栅切割掩模 | 在单元上下边界把竖向栅条切断的掩模，让相邻两行互相隔离 |
| **DDB / SDB (`CPODE`)** | Double / Single Diffusion Break / 双 / 单扩散区隔断 | 单元边缘的 Fin 隔离：用 2 根虚设栅（2 CPP），或用 1 根共用虚设栅加其下的自对准氧化物切口（1 CPP） |
| **COAG** | Contact Over Active Gate / 有源区上方栅接触 | 自对准接触（`SAC`）介质帽方案，让栅接触可以落在有源 Fin 区正上方的那段栅上，不再只能落在 P/N 之间的 STI 间隙上 |
| **Followpin** | Standard-Cell Power Rail / 标准单元电源轨 | 中心压在单元上下边界上的水平 `VDD`/`VSS` 金属条，由交替行共用 |
| **N / FS (`R0` / `MX`)** | Upright / Vertically Flipped Row / 正放行 / 上下翻转行 | 标准的交替行摆放方向（`N`/`R0` 正放，`FS`/`MX` 翻转），让电源轨可以共用、阱可以连成片 |
| **Well-Tap (`TAP`)** | Substrate / Well Tie Cell / 阱接触单元 | 周期性摆放的单元，把 N 阱钳到 `VDD`、P 阱钳到 `VSS`，维持结隔离，防止闩锁 |
| **WPE** | Well-Proximity Effect / 阱邻近效应 | 光刻胶阱边界附近的注入散射引起的阈值电压漂移 |
| **GAA Nanosheet** | Gate-All-Around Nanosheet / 全环绕栅纳米片 | 堆叠的水平硅带（通常 3–4 片），四面都被 HKMG 360° 包住 |
| **Inner Spacer** | Inter-Sheet Dielectric Spacer / 内侧墙 | 堆叠 GAA 里夹在栅金属和源漏外延之间的介质塞，用来减小栅漏电容 $C_{gd}$ |
| **BDI** | Bottom Dielectric Isolation / 底部介质隔离 | GAA 纳米片叠层下方的绝缘层，抑制底部寄生沟道漏电 |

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

> **版权与转载声明**
>
> - **作者**：Bogues Huang
> - **原文链接（含高清矢量 SVG 与英文版）**：[https://stephen-box.github.io/ic-physical-design/zh/01-device-and-stdcell/finfet-and-standard-cell](https://stephen-box.github.io/ic-physical-design/zh/01-device-and-stdcell/finfet-and-standard-cell)
> - **GitHub 仓库**：[https://github.com/Stephen-box/ic-physical-design](https://github.com/Stephen-box/ic-physical-design)
> - **许可协议**：[CC BY-NC-SA 4.0（署名-非商业性使用-相同方式共享 4.0）](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hans)——欢迎非商业性质转载，须保留作者署名、图片脚标及原文链接，并以相同协议共享；禁止商业培训/付费专栏使用及去署名洗稿搬运。
