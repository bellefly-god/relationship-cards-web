# 卡面插画生成规范

给「关系互动卡」生成关系场景底图。生成后由前端按卡片做参数化构图（裁切位置、翻转、关系图位置），所以**一张底图可以服务同关系的多张卡**。

## 一、先明确一件事：不要按卡片生成

| 做法 | 素材量 | 问题 |
| --- | --- | --- |
| 每张卡一张图 | 217 张 | 风格必漂、审图工作量爆炸、以后加卡被图片卡住 |
| **每个关系一张（推荐）** | **18 张** | 风格可控、扩展不受限，靠构图参数出差异 |
| 每个关系 3 张 | 54 张 | 组合数足够，仍能人工审到统一 |

18 张 × 4 个角落 × 3 档尺寸 × 2 种翻转 ≈ 432 种构图，再叠加 18 种关系图与标题，217 张卡不会重样。

## 二、技术规格（必须满足）

| 项目 | 要求 | 原因 |
| --- | --- | --- |
| 画幅 | 3:2（横版） | 卡片与详情页都是 3:2 |
| 尺寸 | 最短边 ≥ 1440px，建议 2048×1365 | 详情页要 1200 宽，2× 屏需要留余量 |
| 格式 | PNG 或 JPG（质量 90+） | 不要 WebP，压缩由前端统一做 |
| 体积 | 单张 ≤ 3MB | 超过说明细节过多，反而不适合做底图 |
| 文字 | **画面里绝对不能出现文字、字母、数字** | 会和中文字幕打架 |
| 水印 | 无 | |

## 三、构图要求（决定能不能用）

每张图必须留出一块**低细节区域**给标题和关系图，否则文字压上去就糊。

```
┌─────────────────────────┐
│  ░░░ 留白区 40% ░░░      │  ← 纸色/墙面/天空/桌面等
│  ░░░░░░░░░░░░░░░        │
│         ┌──────────┐    │
│         │  主体     │    │  ← 场景主体偏右下或偏左
│         │  40–55%  │    │
└─────────┴──────────┴────┘
```

- 主体（物件）占画面 40–55%，不要铺满
- 留白区要平坦：纯色墙面、桌面、天空、水面，**不要有花纹、不要有强对比**

### ⚠️ 硬规则：不要画人

实测踩过的坑：写「两个背影 + 左上留白 + 主体占 40–55%」时，AI 会把人物压到画面下沿，**头部直接被画框切掉**，出来是两个无头身躯，非常吓人。

原因：留白要求和人物体量要求互相挤压，AI 只能裁掉头。加了 `no faces in close-up` 反而让它更彻底地回避头部。

所以**一律不画完整人物**，用「人留下的痕迹」表达关系：

| 想表达 | 不要画 | 改成画 |
| --- | --- | --- |
| 两个人在一起 | 两个背影 | 两个杯子并排 + 两件外套搭在椅背上 |
| 有人在家 | 一家三口 | 餐桌上多副碗筷、一锅还冒热气的汤 |
| 刚有人离开 | 站起来的人 | 空椅子、搭在椅背的围巾、没喝完的茶 |
| 有孩子在 | 大人牵小孩 | 散落的玩具 + 一大一小两双拖鞋 |

物件不会崩，也不会出现恐怖谷。真要出现人物，只能画成**极小远景剪影**（占画面 <10%），远到看不清身体结构。

## 四、风格锚点（每次生成都带上这段）

```
soft watercolor children's book illustration, gentle paper grain texture,
visible wet-on-wet color bleeding, muted warm palette,
cream paper background (#FBF7F0), low saturation, soft edges,
quiet domestic atmosphere, no text, no letters, no watermark,
flat lighting, no harsh shadows, 3:2 aspect ratio
```

中文理解：柔和水彩、绘本感、纸纹明显、颜色渗化、低饱和暖调、米白纸底、安静日常、平光。

## 五、18 个关系的场景清单

每条都给英文 prompt，直接可用。**统一后缀**（接在每条后面）：

```
, soft watercolor children's book illustration, gentle paper grain,
muted warm palette, cream paper background, low saturation, soft edges,
no people, no human figures, no text, no letters, no watermark,
3:2 aspect ratio, generous empty space in the upper left
```

| # | 关系 | 场景 | Prompt 主体 |
| --- | --- | --- | --- |
| 1 | 情侣 couple | 窗台两杯茶，两件毛衣搭在椅背上 | two cups of tea side by side on a wooden windowsill, two folded sweaters on a chair beside the window, one rust red and one oatmeal, cherry blossom branch outside |
| 2 | 暧昧期 dating | 咖啡店桌角，两杯没喝完的咖啡，窗外下雨 | corner of a cafe table, two half-finished coffee cups, rain on the window, one hand resting near a cup |
| 3 | 夫妻 spouse | 清晨厨房，两个杯子并排，砧板上切了一半的菜 | quiet morning kitchen, two mismatched mugs side by side, half-chopped vegetables on a wooden board |
| 4 | 朋友 friends | 公园长椅，两个背包，树影 | a park bench with two canvas backpacks, dappled tree shadows, late afternoon |
| 5 | 同学 classmates | 教室课桌，摊开的笔记本，窗外操场 | classroom desk with an open notebook and two pens, playground visible through the window |
| 6 | 家人 family | 餐桌俯视，几副碗筷，一锅汤 | overhead view of a family dinner table, several bowls and chopsticks, a pot of soup in the center |
| 7 | 室友 roommates | 宿舍一角，夜灯，晾着的衣服 | corner of a shared dorm room, a small night lamp, clothes drying on a rack, bunk bed edge |
| 8 | 同事 colleagues | 办公室工位，两台显示器，便利贴 | office desk with two monitors, sticky notes, a small potted plant, empty chairs |
| 9 | 闺蜜 close-friends | 床上摊开的零食和手机，揉皱的毯子 | bed with scattered snacks and a phone, a rumpled blanket, two soft pillows, warm lamp light |
| 10 | 挚友 best-friends | 老照片散在桌上，两个旧杯子 | old photographs spread on a table, two worn teacups, a window with sheer curtains |
| 11 | 兄弟姐妹 siblings | 老房子楼梯，两双鞋 | wooden staircase of an old house, two pairs of shoes left on the steps, afternoon light |
| 12 | 亲子 parent-child | 儿童房散落的玩具，一大一小两双拖鞋 | child's room with scattered wooden toys, a pair of small slippers beside a pair of large ones, warm floor light |
| 13 | 队友 teammates | 球场边的水瓶和毛巾，看台 | sideline of a sports court, water bottles and a towel on a bench, empty bleachers |
| 14 | 搭档 partner | 工作台，两份稿纸，台灯 | shared work table, two stacks of drafts, a desk lamp casting warm light |
| 15 | 旅伴 travel-buddies | 车站月台，两个行李箱 | train platform with two suitcases, a departing train window, morning haze |
| 16 | 笔友 pen-pals | 书桌，信纸、钢笔、邮票 | writing desk with letter paper, a fountain pen, stamps and an envelope, soft window light |
| 17 | 邻居 neighbors | 楼道，两扇门，一盆绿植 | apartment hallway with two doors facing each other, a potted plant between them |
| 18 | 新朋友 new-friends | 聚会桌角，两只碰在一起的杯子 | corner of a gathering table, two glasses touching, blurred warm background |

## 六、交付方式

- 文件名：`{关系英文名}.png`，例如 `couple.png`、`travel-buddies.png`
- 一个关系生成 2–3 张候选，我这边挑构图留白最合适的那张
- 放在一个文件夹里给我，我会压成 600/960/1200 三档 WebP 并接入

## 七、验收清单（我会按这个检查）

- [ ] 3:2，最短边 ≥1440
- [ ] 画面里没有任何文字
- [ ] 有一块 ≥35% 的低细节区域（能压住 2 行标题）
- [ ] 画面里没有人体（人只以物件痕迹出现），没有人头被裁切
- [ ] 色调偏暖、低饱和，和现有 6 张放一起不突兀
- [ ] 单张 ≤3MB

## 八、如果一定要每张卡一张图

分三步走，不要一次做 217 张：

1. 先做上面 18 张，验证风格和构图能压住文字
2. 挑 3 个关系各补 3 张，看「同关系多图」会不会打架
3. 确认没问题再按热度扩，优先补情侣、朋友、家人（占卡片量一半以上）

理由：217 张的返工成本不是线性的。风格一旦要调，18 张改一遍是半天，217 张是一周。
