# Project Spec: Support-Me-Block (隨插即用贊助積木)

## 📌 Overview
**Support-Me-Block** 是一個極輕量、美觀且「隨插即用」的贊助元件。只需在任何網頁中引入 `support-me.js` 並加入一個自定義標籤 `<support-me />`，即可完成贊助按鈕/卡片的建置。

## 🎯 核心目標 (Core Objectives)
- **極致便利**: 無需安裝 npm 套件，直接透過 `<script>` 引用即可。
- **效能優先**: 不使用 React/Vue 等框架，採用原生 Vanilla JS + Web Components。
- **樣式隔離**: 使用 Shadow DOM 確保元件樣式不會影響主網站，也不受主網站 CSS 干擾。
- **高度客製化**: 透過 Attribute 即可設定主題顏色、文字、收款帳號等。
- **頂級美學**: 預設採用 Glassmorphism (玻璃擬態) 設計，具備流暢的微動效 (Micro-animations)。

## 🛠️ 技術架構 (Technical Stack)
- **Language**: Vanilla JavaScript (ES6+).
- **Component**: Web Components (Custom Elements API).
- **Styles**: CSS-in-JS (within Shadow DOM) or Shadow CSS.
- **Icon**: Inline SVG (to avoid external requests).
- **Deployment**: Single `support-me.js` file.

## 🏗️ 功能規格 (Features)
- [ ] **多樣化佈局**: 支援「浮動按鈕 (Floating)」與「區塊式 (Inline)」兩種模式。
- [ ] **動態設定**: 支援 `data-theme`, `data-text`, `data-url` 等屬性。
- [ ] **互動回饋**: 滑鼠懸停 (Hover) 時的發光與縮放效果。
- [ ] **支付集成**: 支援跳轉至常見平台 (Stripe, Ko-fi, Buy Me a Coffee, PayPal)。

## 🎨 設計規範 (Design)
- **Background**: `rgba(255, 255, 255, 0.1)` with `backdrop-filter: blur(10px)`.
- **Border**: Thin 1px border with slight gradient.
- **Typography**: System fonts (Sans-serif) with high readability.
- **Animations**: `cubic-bezier` transitions for premium feel.

## 🚀 路線圖 (Roadmap)
- [ ] **Phase 1: 基礎元件**: 建立 Web Component 架構與 Shadow DOM 初始化。
- [ ] **Phase 2: 樣式設計**: 實作玻璃擬態 UI 與響應式佈局。
- [ ] **Phase 3: 功能邏輯**: 實作 Attribute 監聽與點擊跳轉邏輯。
- [ ] **Phase 4: 優化與測試**: 壓縮 JS 大小，確保跨瀏覽器相容性。
