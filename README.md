# Pixel Art Quiz Game (像素风问答游戏) 🎮

这是一个使用 **React + Vite** 构建的像素艺术风格问答游戏。游戏通过 **Google Apps Script** 从 **Google Sheet** 获取题目，并将玩家的得分记录回表格中。

## 🚀 快速开始

### 1. 安装依赖
```bash
npm install
```

### 2. 配置环境变量
在根目录下创建一个 `.env` 文件，并根据你的脚本 ID 添加 Google Apps Script URL：
```env
VITE_GOOGLE_APP_SCRIPT_URL=https://script.google.com/macros/s/你的脚本ID/exec
```
*(请参阅下方的“后端设置”获取此 URL)*

### 3. 本地运行
```bash
npm run dev
```

---

## 🛠️ 后端设置 (Google Sheets + Apps Script)

本项目使用 Google Sheets 作为数据库。请仔细按照以下步骤操作：

### 第 1 步：创建 Google Sheet
1. 新建一个 Google Sheet 表格。
2. 将第一个工作表（Tab）重命名为 **`题目`**。
3. 创建第二个工作表（Tab）并命名为 **`回答`**。

### 第 2 步：设置表头
**工作表 1：`题目`** (Questions)
请将以下表头精确复制到第 1 行：
| ID | Question | Option A | Option B | Option C | Option D | Answer |
|---|---|---|---|---|---|---|
| (A列) | (B列) | (C列) | (D列) | (E列) | (F列) | (G列) |
*(注意：代码默认答案在 G 列)*

**工作表 2：`回答`** (Responses)
请将以下表头精确复制到第 1 行：
| ID | 闯关次数 | 总分 | 最高分 | 第一次通关分数 | 花了幾次通關 | 最近遊玩時間 |
|---|---|---|---|---|---|---|

### 第 3 步：添加 Google Apps Script
1. 在 Google Sheet 中，点击菜单栏的 **扩展程序 (Extensions)** > **Apps Script**。
2. 删除 `Code.gs` 中的所有代码，并将本项目中 `backend/Code.gs` 的内容粘贴进去。
3. 点击 **保存** 图标 (💾)。

### 第 4 步：部署
1. 点击右上角的 **部署 (Deploy)** 按钮 > **新建部署 (New deployment)**。
2. 点击“选择类型”旁的齿轮图标 (⚙️)，选择 **Web 应用 (Web app)**。
3. 填写信息：
    - **说明**：`v1` (或任意名称)
    - **执行身份 (Execute as)**：`我 (Me)`
    - **谁可以访问 (Who has access)**：**`所有人 (Anyone)`** (关键：必须选“所有人”，否则游戏无法获取数据)。
4. 点击 **部署 (Deploy)**。
5. **复制“Web App URL”**。这就是你需要填入 `.env` 文件中的 `VITE_GOOGLE_APP_SCRIPT_URL`。

---

## 🌏 测试数据 (中国地理)

复制以下行并粘贴到你的 **`题目`** 工作表中（从第 2 行开始）：

| ID | Question | A | B | C | D | Answer |
|---|---|---|---|---|---|---|
| geo1 | 中国的首都位于哪里？ | 上海 | 北京 | 广州 | 西安 | B |
| geo2 | “天府之国”指的是中国的哪个省份？ | 云南 | 贵州 | 四川 | 湖南 | C |
| geo3 | 中国最长的河流是？ | 黄河 | 长江 | 珠江 | 黑龙江 | B |
| geo4 | 以下哪个城市不属于“四大火炉”？ | 重庆 | 武汉 | 南京 | 哈尔滨 | D |
| geo5 | 中国海拔最高的盆地是？ | 柴达木盆地 | 塔里木盆地 | 准噶尔盆地 | 四川盆地 | A |
| geo6 | 桂林山水甲天下，它是属于哪个自治区的风景？ | 西藏 | 新疆 | 宁夏 | 广西 | D |
| geo7 | 中国最大的岛屿是？ | 海南岛 | 台湾岛 | 崇明岛 | 舟山岛 | B |
| geo8 | 可以在哪里看到“兵马俑”？ | 开封 | 洛阳 | 西安 | 成都 | C |
| geo9 | “五岳归来不看山”中的“五岳”之首泰山位于？ | 山东 | 山西 | 河南 | 河北 | A |
| geo10 | 中国面积最大的省级行政区是？ | 西藏 | 内蒙古 | 新疆 | 青海 | C |

---

## ⚠️ 常见问题排查
- **CORS 错误 / 网络错误**：请确保部署设置中的“谁可以访问”已设置为 **`所有人 (Anyone)`**。
- **题目无法加载**：请检查工作表名称是否严格命名为 **`题目`**。

---

## 🚀 部署到 GitHub Pages

1. **初始化 Git**：
   ```bash
   git init
   git add .
   git commit -m "init"
   ```
2. **连接仓库**（替换为您的仓库地址）：
   ```bash
   git remote add origin https://github.com/您的用户名/pixel-quiz.git
   git branch -M main
   git push -u origin main
   ```
3. **一键部署**：
   ```bash
   npm run deploy
   ```
