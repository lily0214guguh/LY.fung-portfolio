# LY.DESIGN Portfolio

基於 Figma 設計稿實作的 React 個人作品集頁面，採用組件化架構與 CSS Modules。

## 技術棧

- React 19 + Vite
- CSS Modules（組件級樣式封裝）
- CSS 變數（設計 token）

## 組件結構

```
src/
├── App.jsx
├── components/
│   ├── Logo/
│   ├── Navbar/
│   ├── Hero/
│   │   └── DecorativeCircles
│   ├── Divider/
│   ├── AboutSection/
│   │   ├── ProfileColumn
│   │   ├── SkillsColumn
│   │   └── SkillPill
│   ├── Button/          # 共用 CTA
│   ├── Tag/             # Hero 標籤
│   └── SectionHeader/   # SUMMARY / EDUCATION / SKILLS 標題
└── styles/
    └── global.css
```

## 啟動

```bash
npm install
npm run dev
```

## 響應式斷點

- **≤768px**：導覽列漢堡選單、Hero 垂直堆疊、技能網格 2 欄
- **≤900px**：About 區塊改為單欄
- **≤600px**：分隔線隱藏中央標籤
