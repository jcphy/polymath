// 可調整的預設值。企劃書第 12 節的待確認問題（每次時長、先問還是先讀）在這裡改，
// 也可以在 App 的「設定」裡改（存在本機，會覆蓋這裡的預設）。
export const DEFAULTS = {
  // 一小組最多幾張。設計原則上限是 3，超過會被截到 3。
  setSize: 3,
  // 'ask-first'：先問再解釋（企劃書第 5 節的流程）
  // 'read-first'：先給一小段重點再問
  mode: 'ask-first',
  // 沒有任何已發布內容時，要不要顯示示範卡片。示範卡片不是事實，畫面上會標明。
  showDemoWhenEmpty: true,
};

export const MAX_SET_SIZE = 3;

// 相對於 app/ 的路徑。App 從 repo 根目錄提供服務時，PUBLISH.md 在上一層。
export const PATHS = {
  publish: '../PUBLISH.md',
  root: '../',
  demo: './demo/cards.json',
};
