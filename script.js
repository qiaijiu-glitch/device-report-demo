import { postureAnnotations, postureAnnotationMap } from "./posture-annotations.js";

const tabs = [
  { id: "composition", label: "身体成分" },
  { id: "posture", label: "体态评估" },
  { id: "girth", label: "身体围度" },
  { id: "shoulder", label: "肩部功能" },
  { id: "report1", label: "报告1" },
  { id: "report2", label: "报告2" },
  { id: "report3", label: "报告3" },
];

const metrics = [
  { name: "体重", value: "73.2", unit: "kg", change: "↑ 6.2", status: "超标准", statusType: "high", pointer: 62, limits: ["58", "85"], trend: [70.7, 63.2, 64.7, 65.1, 69.5, 69.2] },
  { name: "体脂肪", value: "12.3", unit: "kg", change: "↓ 1.4", status: "低标准", statusType: "low", pointer: 28, limits: ["8", "14"], trend: [10.8, 11.4, 10.9, 12.1, 12.5, 12.3] },
  { name: "肌肉量", value: "56.2", unit: "kg", change: "↑ 0.9", status: "标准", statusType: "normal", pointer: 54, limits: ["45", "68"], trend: [51.5, 53.2, 55.1, 55.7, 56.4, 56.2] },
  { name: "骨骼肌", value: "19.2", unit: "kg", change: "↓ 0.3", status: "低标准", statusType: "low", pointer: 31, limits: ["18", "25"], trend: [18.4, 18.9, 19.1, 18.8, 19.4, 19.2] },
  { name: "去脂体重", value: "36.2", unit: "kg", change: "↓ 5.6", status: "标准", statusType: "normal", pointer: 48, limits: ["30", "45"], trend: [34.1, 34.8, 35.2, 35.6, 36.1, 36.2] },
  { name: "无机盐", value: "8.2", unit: "kg", change: "↑ 0.4", status: "超标准", statusType: "high", pointer: 74, limits: ["5", "8"], trend: [7.1, 7.4, 7.7, 7.8, 8.1, 8.2] },
  { name: "蛋白质", value: "12.5", unit: "kg", change: "↑ 0.2", status: "标准", statusType: "normal", pointer: 56, limits: ["10", "14"], trend: [11.8, 12.0, 12.1, 12.4, 12.6, 12.5] },
  { name: "总水分", value: "45.6", unit: "kg", change: "↑ 1.2", status: "超标准", statusType: "high", pointer: 71, limits: ["34", "44"], trend: [42.1, 43.0, 43.4, 44.0, 45.2, 45.6] },
  { name: "代谢年龄", value: "27", unit: "岁", change: "↓ 1", status: "", statusType: "tip", pointer: 39, limits: ["24", "32"], trend: [29, 28, 28, 27, 27, 27] },
  { name: "基础代谢", value: "1225.9", unit: "kcal/d", change: "↕ 0.0", status: "低标准", statusType: "low", pointer: 32, limits: ["1160", "1450"], trend: [1201, 1218, 1220, 1224, 1226, 1225.9] },
  { name: "内脏脂肪等级", value: "11.0", unit: "kg", change: "↑ 2.6", status: "超标准", statusType: "high", pointer: 76, limits: ["4", "10"], trend: [8.2, 8.8, 9.4, 10.1, 10.8, 11] },
  { name: "细胞内液", value: "16.8", unit: "kg", change: "↕ 0.0", status: "标准", statusType: "normal", pointer: 52, limits: ["14", "20"], trend: [15.9, 16.1, 16.5, 16.6, 16.9, 16.8] },
  { name: "细胞外液", value: "11.7", unit: "kg", change: "↓ 0.2", status: "", statusType: "tip", pointer: 46, limits: ["9", "13"], trend: [11.1, 11.3, 11.4, 11.6, 11.8, 11.7] },
];

const obesityCards = [
  { name: "体脂率", value: "45.0", unit: "%", change: "↑ 3.1", status: "超标准", statusType: "high", pointer: 82, limits: ["18", "28"], trend: [33, 36, 38, 40, 43, 45] },
  { name: "BMI", value: "16.5", unit: "kg/m²", change: "↓ 0.8", status: "正常", statusType: "normal", pointer: 50, limits: ["18.5", "24"], trend: [18.1, 17.8, 17.2, 16.9, 16.7, 16.5] },
  { name: "腰臀比", value: "0.53", unit: "%", change: "↓ 0.02", status: "低标准", statusType: "low", pointer: 27, limits: ["0.6", "0.8"], trend: [0.57, 0.56, 0.55, 0.54, 0.53, 0.53] },
];

const compositionIcons = {
  titles: {
    "人体成分概览": "./assets/composition/标题图标/人体成分概览.svg",
    "肥胖分析": "./assets/composition/标题图标/肥胖分析.svg",
    "身体参数": "./assets/composition/标题图标/身体参数.svg",
    "节段分析": "./assets/composition/标题图标/节段分析.svg",
    "调节建议": "./assets/composition/标题图标/调节建议.svg",
  },
  cardArrow: "./assets/composition/卡片里的图标/卡片展开的图标.svg",
  statusMark: "./assets/composition/卡片里的图标/结果前面的图标.svg",
  pointer: "./assets/composition/卡片里的图标/位置箭头.svg",
  changes: {
    up: "./assets/composition/卡片里的图标/数据变化/上升2.svg",
    down: "./assets/composition/卡片里的图标/数据变化/下降2.svg",
    flat: "./assets/composition/卡片里的图标/数据变化/不变1.svg",
  },
  segmentFigure: "./assets/composition/节段分析/节段人物插图.svg",
  segmentDot: "./assets/composition/节段分析/标注点图标.svg",
};

const modelSwitchIcons = {
  left: "./assets/top-icons/左切换.svg",
  right: "./assets/top-icons/右切换.svg",
};
const shoulderStateFigures = {
  abduction: {
    left: { normal: "./assets/shoulder/states/abduction-left-normal.svg", limited: "./assets/shoulder/states/abduction-left-limited.svg", excess: "./assets/shoulder/states/abduction-left-excess.svg" },
    right: { normal: "./assets/shoulder/states/abduction-right-normal.svg", limited: "./assets/shoulder/states/abduction-right-limited.svg", excess: "./assets/shoulder/states/abduction-right-excess.svg" },
  },
  flexion: {
    left: { normal: "./assets/shoulder/states/flexion-left-normal.svg", limited: "./assets/shoulder/states/flexion-left-limited.svg", excess: "./assets/shoulder/states/flexion-left-excess.svg" },
    right: { normal: "./assets/shoulder/states/flexion-right-normal.svg", limited: "./assets/shoulder/states/flexion-right-limited.svg", excess: "./assets/shoulder/states/flexion-right-excess.svg" },
  },
};

const postureIssues = postureAnnotations;
const postureOrderMap = new Map(postureIssues.map((item, index) => [item.id, index]));

const girthItems = [
  { id: "neck", name: "颈围", value: 34.6, statusType: "normal", segment: "upper", line: 12, width: 30, view: "front", trend: [35.0, 34.9, 34.8, 34.7, 34.6, 34.6] },
  { id: "left_upper_arm", name: "左上臂围", value: 26.4, statusType: "normal", segment: "upper", line: 35, width: 22, view: "left", trend: [26.8, 26.8, 26.7, 26.6, 26.5, 26.4] },
  { id: "right_upper_arm", name: "右上臂围", value: 26.1, statusType: "normal", segment: "upper", line: 35, width: 22, view: "right", trend: [26.7, 26.6, 26.5, 26.4, 26.3, 26.1] },
  { id: "chest", name: "胸围", value: 88.5, statusType: "warn", segment: "upper", line: 30, width: 56, view: "front", trend: [90.8, 90.1, 89.7, 89.2, 88.8, 88.5] },
  { id: "high_waist", name: "高腰围", value: 74.1, statusType: "warn", segment: "waist", line: 43, width: 44, view: "front", trend: [75.1, 74.9, 74.7, 74.5, 74.3, 74.1] },
  { id: "mid_waist", name: "中腰围", value: 72.3, statusType: "warn", segment: "waist", line: 49, width: 44, view: "front", trend: [73.5, 73.2, 72.9, 72.7, 72.5, 72.3] },
  { id: "low_waist", name: "低腰围", value: 75.4, statusType: "warn", segment: "waist", line: 55, width: 48, view: "front", trend: [76.5, 76.2, 75.9, 75.8, 75.6, 75.4] },
  { id: "hip", name: "臀围", value: 95.1, statusType: "warn", segment: "lower", line: 58, width: 56, view: "back", trend: [96.0, 95.8, 95.6, 95.4, 95.2, 95.1] },
  { id: "left_thigh", name: "左大腿围", value: 54.8, statusType: "warn", segment: "lower", line: 73, width: 36, view: "left", trend: [55.7, 55.5, 55.3, 55.1, 54.9, 54.8] },
  { id: "left_thigh_min", name: "左大腿最小围", value: 49.3, statusType: "normal", segment: "lower", line: 78, width: 30, view: "left", trend: [49.9, 49.8, 49.7, 49.6, 49.5, 49.3] },
  { id: "right_thigh", name: "右大腿围", value: 54.5, statusType: "warn", segment: "lower", line: 73, width: 36, view: "right", trend: [55.5, 55.3, 55.1, 54.9, 54.7, 54.5] },
  { id: "right_thigh_min", name: "右大腿最小围", value: 49.0, statusType: "normal", segment: "lower", line: 78, width: 30, view: "right", trend: [49.6, 49.5, 49.4, 49.3, 49.2, 49.0] },
  { id: "left_calf", name: "左小腿围", value: 33.2, statusType: "normal", segment: "lower", line: 90, width: 34, view: "front", trend: [33.7, 33.6, 33.5, 33.4, 33.3, 33.2] },
  { id: "right_calf", name: "右小腿围", value: 33.0, statusType: "normal", segment: "lower", line: 90, width: 34, view: "front", trend: [33.5, 33.4, 33.3, 33.2, 33.1, 33.0] },
].map((item) => ({ ...item, change: +(item.trend.at(-1) - item.trend[4]).toFixed(1), status: item.statusType === "normal" ? "正常" : "轻度偏大" }));

const girthHistoryDates = [
  "2024-08-24 15:05",
  "2024-09-21 14:45",
  "2024-10-19 15:10",
  "2024-11-16 14:22",
  "2024-12-21 14:30",
  "2025-01-21 15:16",
];

const shoulderTests = {
  abduction: {
    label: "外展上举",
    reference: "150°-180°",
    limited: "<150°",
    normal: "150°-180°",
    excess: ">180°",
    left: { label: "左手", value: 143.2, change: -6.2, status: "活动度受限", statusType: "mid" },
    right: { label: "右手", value: 179.2, change: 6.2, status: "正常", statusType: "normal" },
    items: [
      {
        title: "外展上举-左手",
        status: "活动度受限",
        statusType: "mid",
        analysis: "肩关节活动受限，多由肌肉紧张，锁骨肩胛骨活动度不足，头颈肩胛不在中立位等原因引起。会影响正常运动模式（导致运动损伤），以及引起相关病理问题（如肩周炎、含胸驼背、颈椎酸痛等现象），长期忽视易导致各类肩关节疾病的发生。",
      },
    ],
  },
  flexion: {
    label: "前屈上举",
    reference: "120°-180°",
    limited: "<120°",
    normal: "120°-180°",
    excess: ">180°",
    left: { label: "左手", value: 193.6, change: -6.2, status: "活动度过大", statusType: "high" },
    right: { label: "右手", value: 193.8, change: 6.2, status: "活动度过大", statusType: "high" },
    items: [
      {
        title: "前屈上举-左手",
        status: "活动度过大",
        statusType: "high",
        analysis: "肩关节活动度过大，多由韧带松弛导致（女性多见），如经常肩部柔韧性训练，也会出现活动过大的现象。",
      },
      {
        title: "前屈上举-右手",
        status: "活动度过大",
        statusType: "high",
        analysis: "肩关节活动度过大，多由韧带松弛导致（女性多见），如经常肩部柔韧性训练，也会出现活动过大的现象。",
      },
    ],
  },
};

let activeTab = "composition";
let activeMetricIndex = 0;
let modalItems = metrics;
let postureView = "front";
let selectedPostureIndex = Math.max(0, postureIssues.findIndex((item) => item.id === "head-tilt"));
postureView = postureIssues[selectedPostureIndex]?.view || "front";
let postureFilter = "all";
let postureTransitionFromView = null;
let postureArrowFlash = null;
let postureListOpen = true;
let postureDetailOpen = false;
let postureDetailTab = "overview";
let postureDefinitionOpen = false;
let girthView = "front";
let selectedGirthIndex = 0;
let girthUnit = "cm";
let girthSegment = "all";
let girthScreen = "overview";
let girthCompareMode = "model";
let girthCompareIndex = 4;
let girthListOpen = true;
let girthTransitionFromView = null;
let girthArrowFlash = null;
let postureListNeedsAlign = false;
let shoulderMode = "abduction";
let selectedShoulderSide = "left";
let shoulderHistoryOpen = false;
let shoulderConclusionOpen = true;
let reportMenuOpen = false;
let compositionSegmentMode = "fat";
let compositionCompareIndex = 4;
let userPopoverOpen = false;
let girthAnnotationListenerBound = false;
let lastRenderedReport = activeTab;
const compositionScoreHistory = [68, 71, 73, 75, 79, 80];

const tabContent = document.querySelector("#tabContent");
const reportTabs = document.querySelector("#reportTabs");
const modal = document.querySelector("#metricModal");
const phoneShell = document.querySelector(".phone-shell");
const SHELL_DESIGN_WIDTH = 430;
const SHELL_DESIGN_HEIGHT = 765;

function syncShellScale() {
  const root = document.documentElement;
  const viewportWidth = window.innerWidth || SHELL_DESIGN_WIDTH;
  const viewportHeight = window.innerHeight || SHELL_DESIGN_HEIGHT;
  const isPortraitViewport = viewportHeight > viewportWidth;
  const shouldFitViewport = window.matchMedia("(pointer: coarse)").matches || (isPortraitViewport && viewportWidth <= 1200);
  const scale = shouldFitViewport
    ? Math.min(viewportWidth / SHELL_DESIGN_WIDTH, viewportHeight / SHELL_DESIGN_HEIGHT)
    : 1;

  root.style.setProperty("--shell-scale", `${Math.max(scale, 0.72).toFixed(4)}`);
}

function syncOverlayFrames() {
  if (!phoneShell) return;
  const shellRect = phoneShell.getBoundingClientRect();
  const root = document.documentElement;
  root.style.setProperty("--shell-top", `${shellRect.top}px`);
  root.style.setProperty("--shell-left", `${shellRect.left}px`);
  root.style.setProperty("--shell-width", `${shellRect.width}px`);
  root.style.setProperty("--shell-height", `${shellRect.height}px`);

  const tabsRect = reportTabs?.getBoundingClientRect();
  if (tabsRect) {
    root.style.setProperty("--report-menu-top", `${tabsRect.bottom + 6}px`);
  }
}

syncShellScale();
window.addEventListener("resize", () => {
  syncShellScale();
  syncOverlayFrames();
});
window.visualViewport?.addEventListener("resize", () => {
  syncShellScale();
  syncOverlayFrames();
});

function statusClass(type) {
  return `status-${type || "normal"}`;
}

function metricCurrentValue(item) {
  return Number(item.value);
}

function metricChangeText(item, compareIndex = compositionCompareIndex) {
  const currentIndex = item.trend.length - 1;
  const diff = metricCurrentValue(item) - item.trend[compareIndex];
  if (Math.abs(diff) < 0.05) return "↕ 0.0";
  return `${diff > 0 ? "↑" : "↓"} ${Math.abs(diff).toFixed(item.unit === "岁" ? 0 : diff < 1 ? 1 : 1)}`;
}

function metricChangeMeta(item, compareIndex = compositionCompareIndex) {
  const current = metricCurrentValue(item);
  const diff = current - item.trend[compareIndex];
  if (Math.abs(diff) < 0.05) {
    return { icon: compositionIcons.changes.flat, text: "0.0", dir: "flat" };
  }
  return {
    icon: diff > 0 ? compositionIcons.changes.up : compositionIcons.changes.down,
    text: `${Math.abs(diff).toFixed(item.unit === "岁" ? 0 : 1)}`,
    dir: diff > 0 ? "up" : "down",
  };
}

function segmentStatusProgress(type) {
  if (type === "high") return 0.82;
  if (type === "low") return 0.22;
  return 0.52;
}

function renderSegmentedProgress({
  value = 0,
  markerColor = "#ff7aa8",
  segments = [],
  className = "",
  showLabels = false,
}) {
  const safeValue = Math.max(0, Math.min(100, value));
  const labels = showLabels
    ? `<div class="segmented-progress-labels">
        ${segments.map((segment) => `<span style="color:${segment.color}">${segment.label || ""}</span>`).join("")}
      </div>`
    : "";

  return `
    <div class="segmented-progress ${className}" style="--progress-value:${safeValue}; --marker-fill:${markerColor};" aria-hidden="true">
      ${labels}
      <div class="segmented-progress-track">
        ${segments.map((segment) => `
          <span
            class="segmented-progress-segment"
            style="--segment-grow:${segment.ratio ?? 1}; --segment-color:${segment.color};"
            data-label="${segment.label || ""}"
          ></span>
        `).join("")}
        <i class="segmented-progress-marker"></i>
      </div>
    </div>
  `;
}

function renderSegmentedSlider({
  value = 0,
  thumbColor = "#ff7f97",
  className = "",
  segments = [],
}) {
  const safeValue = Math.max(0, Math.min(100, value));
  return `
    <div class="segmented-slider ${className}" style="--slider-value:${safeValue}; --slider-thumb:${thumbColor};" aria-hidden="true">
      <div class="segmented-slider-track">
        ${segments.map((segment) => `
          <span
            class="segmented-slider-segment"
            style="--segment-grow:${segment.ratio ?? 1}; --segment-color:${segment.color};"
          ></span>
        `).join("")}
        <i class="segmented-slider-thumb"></i>
      </div>
    </div>
  `;
}

function metricCard(item, index, source = "metrics") {
  const changeMeta = metricChangeMeta(item);
  const obesityMarkerColor = item.statusType === "normal" ? "#2fff82" : item.statusType === "low" ? "#90a4ff" : "#ff707d";
  const bar = source === "obesity"
    ? renderSegmentedProgress({
        value: item.pointer,
        markerColor: obesityMarkerColor,
        className: `segmented-progress--obesity status-${item.statusType}`,
        segments: [
          { color: "#90a4ff", ratio: 1, label: "低标准" },
          { color: "#2fff82", ratio: 1, label: "标准" },
          { color: "#ff707d", ratio: 1, label: "超标准" },
        ],
      })
    : "";
  return `
    <button class="metric-card" type="button" data-card-source="${source}" data-card-index="${index}">
      <span class="metric-head"><span>${item.name}</span><i><img src="${compositionIcons.cardArrow}" alt="" /></i></span>
      <span class="metric-value"><strong>${item.value}</strong><span>${item.unit}</span></span>
      <span class="metric-change ${item.change ? "" : "is-empty"}"><img src="${changeMeta.icon}" alt="" /><em>${changeMeta.text}</em></span>
      ${item.status && source !== "obesity" ? `<span class="metric-status ${statusClass(item.statusType)}">${item.status}</span>` : ""}
      ${bar}
    </button>
  `;
}

function sectionTitle(icon, text) {
  const iconSrc = compositionIcons.titles[text];
  return `<h2 class="section-title"><span>${iconSrc ? `<img class="title-icon" src="${iconSrc}" alt="" />` : `<span class="glyph">${icon}</span>`}${text}</span></h2>`;
}

function renderComposition() {
  const suggestionCards = [
    {
      title: "体重",
      unit: "kg",
      diff: -10.1,
      status: "过量",
      statusType: "high",
      measured: 70.7,
      ideal: 60.6,
      min: 55,
      max: 75,
      measuredLabel: "测量值",
      idealLabel: "理想值",
      measuredColor: "#ff7f97",
      idealColor: "#35ff8f",
    },
    {
      title: "体脂肪",
      unit: "kg",
      diff: 0.3,
      status: "标准",
      statusType: "normal",
      measured: 13.2,
      ideal: 13.5,
      min: 10,
      max: 16,
      measuredLabel: "测量值",
      idealLabel: "理想值",
      measuredColor: "#35ff8f",
      idealColor: "#35ff8f",
    },
    {
      title: "肌肉量",
      unit: "kg",
      diff: 6.2,
      status: "不足",
      statusType: "tip",
      measured: 36.1,
      ideal: 42.3,
      min: 30,
      max: 48,
      measuredLabel: "测量值",
      idealLabel: "理想值",
      measuredColor: "#90a4ff",
      idealColor: "#4ef7d4",
    },
  ];
  const segmentCopy = compositionSegmentMode === "fat"
    ? {
        tabs: ["节段脂肪", "节段肌肉"],
        limbs: [
          ["左上肢", "8.5", "kg", "超标准", "high"],
          ["左下肢", "4.2", "kg", "标准", "normal"],
          ["右上肢", "3.4", "kg", "低标准", "low"],
          ["右下肢", "4.0", "kg", "标准", "normal"],
          ["躯干", "13.6", "kg", "超标准", "high"],
        ],
      }
    : {
        tabs: ["节段脂肪", "节段肌肉"],
        limbs: [
          ["左上肢", "2.9", "kg", "标准", "normal"],
          ["左下肢", "8.8", "kg", "标准", "normal"],
          ["右上肢", "3.1", "kg", "标准", "normal"],
          ["右下肢", "8.6", "kg", "低标准", "low"],
          ["躯干", "22.4", "kg", "低标准", "low"],
        ],
      };
  tabContent.innerHTML = `
    ${sectionTitle("†", "人体成分概览")}
    <div class="card-grid">${metrics.slice(0, 8).map((item, index) => metricCard(item, index)).join("")}</div>

    ${sectionTitle("⌁", "肥胖分析")}
    <div class="card-grid card-grid-obesity">${obesityCards.map((item, index) => metricCard(item, index, "obesity")).join("")}</div>

    ${sectionTitle("♣", "身体参数")}
    <div class="card-grid card-grid-params">${metrics.slice(8).map((item, index) => metricCard(item, index + 8)).join("")}</div>

    ${sectionTitle("✣", "节段分析")}
    <div class="segment-panel">
      <div class="segment-toggle">
        <button class="${compositionSegmentMode === "fat" ? "is-active" : ""}" type="button" data-segment-mode="fat">${segmentCopy.tabs[0]}</button>
        <button class="${compositionSegmentMode === "muscle" ? "is-active" : ""}" type="button" data-segment-mode="muscle">${segmentCopy.tabs[1]}</button>
      </div>
      <div class="body-map">
        <div class="limb-list">
          ${limbCard(...segmentCopy.limbs[0])}
          ${limbCard(...segmentCopy.limbs[1])}
        </div>
        <div class="human" aria-label="人体节段示意">
          <img class="segment-figure" src="${compositionIcons.segmentFigure}" alt="节段人物插图" />
          <i class="limb-dot dot-left-arm ${statusClass(segmentCopy.limbs[0][4])}"></i>
          <i class="limb-dot dot-right-arm ${statusClass(segmentCopy.limbs[2][4])}"></i>
          <i class="limb-dot dot-trunk ${statusClass(segmentCopy.limbs[4][4])}"></i>
          <i class="limb-dot dot-left-leg ${statusClass(segmentCopy.limbs[1][4])}"></i>
          <i class="limb-dot dot-right-leg ${statusClass(segmentCopy.limbs[3][4])}"></i>
          <i class="segment-link link-left-arm"></i>
          <i class="segment-link link-right-arm"></i>
          <i class="segment-link link-left-leg"></i>
          <i class="segment-link link-right-leg"></i>
        </div>
        <div class="limb-list">
          ${limbCard(...segmentCopy.limbs[2])}
          ${limbCard(...segmentCopy.limbs[3])}
        </div>
      </div>
      <div class="segment-center-card">${limbCard(...segmentCopy.limbs[4])}</div>
    </div>

    ${sectionTitle("☯", "调节建议")}
    <div class="suggest-grid">
      ${suggestionCards.map((item) => suggestCard(item)).join("")}
    </div>
  `;
}

function limbCard(name, value, unit, status, type) {
  const sliderSegments = type === "high"
    ? [
        { color: "rgba(255, 112, 125, 0.35)", ratio: 1 },
        { color: "rgba(255, 112, 125, 0.72)", ratio: 1 },
        { color: "rgba(255, 112, 125, 0.98)", ratio: 1 },
        { color: "rgba(255, 255, 255, 0.26)", ratio: 0.9 },
      ]
    : type === "low"
      ? [
          { color: "rgba(144, 164, 255, 0.35)", ratio: 1 },
          { color: "rgba(144, 164, 255, 0.72)", ratio: 1 },
          { color: "rgba(144, 164, 255, 0.98)", ratio: 1 },
        ]
      : [
          { color: "rgba(47, 255, 130, 0.35)", ratio: 1 },
          { color: "rgba(47, 255, 130, 0.72)", ratio: 1 },
          { color: "rgba(47, 255, 130, 0.98)", ratio: 1 },
        ];
  return `
    <div class="limb-card">
      <span>${name}</span>
      <strong>${value} <em>${unit}</em></strong>
      ${renderSegmentedSlider({
        value: segmentStatusProgress(type) * 100,
        thumbColor: type === "high" ? "#ff707d" : type === "low" ? "#90a4ff" : "#2fff82",
        className: `segmented-slider--limb status-${type}`,
        segments: sliderSegments,
      })}
      <span class="metric-status ${statusClass(type)}">${status}</span>
    </div>
  `;
}

function suggestChartMeta({ measured, ideal, min, max }) {
  const chart = {
    width: 244,
    height: 122,
    plotTop: 22,
    plotHeight: 70,
    measuredX: 78,
    idealX: 172,
  };
  const safeMin = Math.min(min, max);
  const safeMax = Math.max(min, max);
  const range = Math.max(safeMax - safeMin, 0.0001);
  const clamp = (value) => Math.max(safeMin, Math.min(safeMax, value));
  const valueToY = (value) => {
    const ratio = (clamp(value) - safeMin) / range;
    return chart.plotTop + chart.plotHeight - ratio * chart.plotHeight;
  };

  return {
    ...chart,
    measuredY: valueToY(measured),
    idealY: valueToY(ideal),
    gridLines: [0.18, 0.5, 0.82].map((ratio) => chart.plotTop + chart.plotHeight * ratio),
  };
}

function formatSignedValue(value) {
  return `${value > 0 ? "+" : value < 0 ? "-" : ""}${Math.abs(value).toFixed(1)}`;
}

function suggestCard(item) {
  const chart = suggestChartMeta(item);
  const diffText = `${formatSignedValue(item.diff)} ${item.unit}`;
  const gradientId = `suggest-gradient-${Math.abs([...item.title].reduce((sum, char) => sum + char.charCodeAt(0), 0))}`;
  const measuredLabelClass = chart.measuredY < chart.idealY ? "is-top" : "is-bottom";
  const idealLabelClass = chart.idealY < chart.measuredY ? "is-top" : "is-bottom";
  return `
    <article class="suggest-card indicator-card">
      <div class="indicator-card-header">
        <h4>${item.title}</h4>
        <span class="indicator-badge ${statusClass(item.statusType)}">${item.status}</span>
      </div>
      <strong class="indicator-diff"><span>${diffText.split(" ")[0]}</span><em>${item.unit}</em></strong>
      <div class="indicator-chart">
        <svg viewBox="0 0 ${chart.width} ${chart.height}" aria-hidden="true">
          <defs>
            <linearGradient id="${gradientId}" x1="${chart.measuredX}" y1="${chart.measuredY}" x2="${chart.idealX}" y2="${chart.idealY}" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="${item.measuredColor}" />
              <stop offset="100%" stop-color="${item.idealColor}" />
            </linearGradient>
          </defs>
          ${chart.gridLines.map((y) => `<line class="indicator-grid-line" x1="18" y1="${y}" x2="${chart.width - 18}" y2="${y}"></line>`).join("")}
          <line class="indicator-link-line" x1="${chart.measuredX}" y1="${chart.measuredY}" x2="${chart.idealX}" y2="${chart.idealY}" stroke="url(#${gradientId})"></line>
          <circle class="indicator-point-ring" cx="${chart.measuredX}" cy="${chart.measuredY}" r="5.6"></circle>
          <circle class="indicator-point-fill" cx="${chart.measuredX}" cy="${chart.measuredY}" r="5.1" fill="${item.measuredColor}"></circle>
          <circle class="indicator-point-ring" cx="${chart.idealX}" cy="${chart.idealY}" r="5.6"></circle>
          <circle class="indicator-point-fill" cx="${chart.idealX}" cy="${chart.idealY}" r="5.1" fill="${item.idealColor}"></circle>
        </svg>
        <div class="indicator-label indicator-label--measured ${measuredLabelClass}" style="left:${(chart.measuredX / chart.width) * 100}%; top:${(chart.measuredY / chart.height) * 100}%;">
          <span>${item.measuredLabel}：</span><b style="color:${item.measuredColor}">${item.measured}</b>
        </div>
        <div class="indicator-label indicator-label--ideal ${idealLabelClass}" style="left:${(chart.idealX / chart.width) * 100}%; top:${(chart.idealY / chart.height) * 100}%;">
          <span>${item.idealLabel}：</span><b style="color:${item.idealColor}">${item.ideal}</b><em>✦</em>
        </div>
      </div>
    </article>
  `;
}

function renderPlaceholder(tabId) {
  const copy = {
    posture: ["体态评估", "这里保留与身体成分一致的设备端深色样式，顶部 Tab 可切换。"],
    girth: ["身体围度", "围度数据页面已接入 Tab 交互，可继续补充卡片与趋势内容。"],
    shoulder: ["肩部功能", "肩部功能页保持当前配色与卡片体系，便于后续扩展。"],
    report1: ["报告1", "这是用于演示超过四个报告时的扩展报告页面。"],
    report2: ["报告2", "从下拉列表选择后，顶部导航会自动定位到当前报告。"],
    report3: ["报告3", "选中的报告会出现在导航可视区域的中间位置。"],
  }[tabId];

  tabContent.innerHTML = `
    <section class="placeholder-panel">
      <div>
        <h3>${copy[0]}</h3>
        <p>${copy[1]}</p>
      </div>
    </section>
  `;
}

function getVisibleTabs() {
  const visibleCount = 4;
  const activeIndex = tabs.findIndex((tab) => tab.id === activeTab);
  const maxStart = Math.max(tabs.length - visibleCount, 0);
  const start = Math.min(Math.max(Math.round(activeIndex - (visibleCount - 1) / 2), 0), maxStart);
  return tabs.slice(start, start + visibleCount);
}

function renderReportTabs() {
  const visibleTabs = getVisibleTabs();
  reportTabs.innerHTML = `
    <div class="tab-track">
      ${visibleTabs.map((tab) => `
        <button class="tab ${tab.id === activeTab ? "is-active" : ""}" type="button" data-visible-report="${tab.id}">${tab.label}</button>
      `).join("")}
    </div>
    <button class="tab-more ${reportMenuOpen ? "is-open" : ""}" type="button" data-report-menu aria-expanded="${reportMenuOpen}" aria-label="选择报告"></button>
    ${reportMenuOpen ? renderReportMenu() : ""}
  `;
}

function syncUserPopover() {
  const popover = document.querySelector("[data-user-popover]");
  const trigger = document.querySelector("[data-user-toggle]");
  if (!popover || !trigger) return;
  popover.hidden = !userPopoverOpen;
  trigger.classList.toggle("is-open", userPopoverOpen);
}

function renderReportMenu() {
  return `
    <div class="report-menu-scrim" data-report-menu-close></div>
    <section class="report-menu" aria-label="全部报告">
      <header>
        <strong>全部</strong>
        <button type="button" data-report-menu aria-label="收起报告列表"></button>
      </header>
      <div class="report-menu-list">
        ${tabs.map((tab) => `
          <button class="${tab.id === activeTab ? "is-active" : ""}" type="button" data-report-option="${tab.id}">
            <span>${tab.label}</span>
            ${tab.id === activeTab ? "<i>✓</i>" : ""}
          </button>
        `).join("")}
      </div>
    </section>
  `;
}

function postureIcon(name, variant = "abnormal") {
  const src = postureAnnotationMap[name]?.illustrations?.[variant];
  return src
    ? `<span class="posture-thumb has-image" aria-hidden="true"><img src="${src}" alt="" /></span>`
    : `<span class="posture-thumb posture-${name}" aria-hidden="true"><i></i><b></b></span>`;
}

function postureIllustrationVariant(item) {
  return item.severity === "normal" ? "normal" : "abnormal";
}

function postureCardTag(item) {
  return item.status;
}

function postureLabelClass(item) {
  if (item.severity === "normal") return "status-normal";
  if (item.severity === "abnormal") return "status-high";
  return "status-warn";
}

function postureSeverityWeight(item) {
  if (item.severity === "abnormal") return 0;
  if (item.severity === "mild") return 1;
  return 2;
}

function postureBodyOrder(item) {
  return postureOrderMap.get(item.id) ?? 999;
}

function postureCardToneClass(item) {
  return postureLabelClass(item);
}

function postureLegRow(source, fallbackLabel, unit) {
  const raw = `${source ?? ""}`.trim();
  const compact = raw.replace(unit, "").trim();
  const match = compact.match(/^(\S+)\s+(.+)$/);
  return {
    label: match?.[1] || fallbackLabel,
    value: match?.[2] || compact || "--",
  };
}

function postureValueMagnitude(item) {
  const source = typeof item.value === "string" ? item.value : `${item.value}`;
  const numeric = Number.parseFloat(source);
  return Number.isFinite(numeric) ? Math.abs(numeric) : 0;
}

function getSortedPostureIssues(items = postureIssues) {
  return items
    .slice()
    .sort((a, b) => postureSeverityWeight(a) - postureSeverityWeight(b) || postureBodyOrder(a) - postureBodyOrder(b));
}

function getVisiblePostureIssues(filter = postureFilter) {
  return getSortedPostureIssues(filter === "all" ? postureIssues : postureIssues.filter((item) => item.view === filter));
}

function postureDetailStatus(item) {
  return item.status;
}

function postureDetailDescription(item) {
  return item.severity === "normal" ? "此项评估项目无异常" : item.riskText;
}

function postureDefinitionMeta(item) {
  return {
    text: item.definitionText || "评估该部位与标准姿态之间的偏移程度",
    range: item.normalRange || "见标准参考区间",
  };
}

function renderPostureDefinition(item) {
  const meta = postureDefinitionMeta(item);
  return `
    <div class="posture-definition">
      <div class="posture-definition-toggle" data-posture-definition-toggle>
        <span>定义说明</span>
      </div>
      <div class="posture-definition-body posture-definition-body--full">
        <div class="posture-definition-copy">
          <h4>定义</h4>
          <p>${meta.text}</p>
          <h4>正常范围</h4>
          <p>${meta.range}</p>
        </div>
      </div>
    </div>
  `;
}

function postureImpactItems(item) {
  if (item.name.includes("头")) return ["颈部紧张", "肩颈疼痛", "头痛", "体态失衡"];
  if (item.name.includes("肩")) return ["肩颈酸痛", "肩部紧张", "手臂代偿", "体态失衡"];
  if (item.name.includes("骨盆")) return ["腰背疲劳", "骨盆不稳", "步态受限", "体态失衡"];
  return ["下肢负担", "步态异常", "关节代偿", "体态失衡"];
}

function renderPosture() {
  const selected = postureIssues[selectedPostureIndex];
  const viewLabel = { front: "正视图", right: "右视图", back: "后视图", left: "左视图" }[postureView];
  const visibleIssues = getVisiblePostureIssues();

  tabContent.innerHTML = `
    <div class="posture-layout">
      <section class="posture-score score-summary-card">
        <div class="score-ring posture-ring" aria-label="体态评估 80 分">
          <svg viewBox="0 0 120 72" role="img">
            <defs>
              <linearGradient id="postureScoreGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#2f6bff"></stop>
                <stop offset="100%" stop-color="#a657ff"></stop>
              </linearGradient>
            </defs>
            <path class="ring-bg" pathLength="100" d="M 14 58 A 46 46 0 0 1 106 58"></path>
            <path class="ring-progress posture-ring-progress" pathLength="100" d="M 14 58 A 46 46 0 0 1 106 58"></path>
          </svg>
          <div><strong>80</strong><span>分</span></div>
        </div>
        <div class="posture-score-meta score-copy score-copy-static">
          <time class="score-datetime posture-score-datetime" datetime="2025-01-21T15:16">检测时间：2025-01-21 15:16</time>
          <p class="posture-update-note">*体态评估分数规则已于 {date} 更新!</p>
        </div>
      </section>

      <div class="section-switch-tabs section-switch-tabs--five posture-page-tabs">
        ${[
          ["all", "全部"],
          ["front", "正视图"],
          ["left", "左视图"],
          ["right", "右视图"],
          ["back", "后视图"],
        ].map(([view, label]) => `<button class="${postureFilter === view ? "is-active" : ""}" type="button" data-posture-filter="${view}">${label}</button>`).join("")}
      </div>

      <div class="posture-content-grid">
        <section class="posture-list-panel">
          <div class="posture-issue-list">
            ${visibleIssues.map((item, index) => postureIssueCard(item, postureIssues.indexOf(item), postureIssues.indexOf(item) === selectedPostureIndex)).join("")}
          </div>
        </section>

        <div class="posture-model-stack">
          <section class="posture-viewer">
            <button class="viewer-arrow left ${postureArrowFlash === "left" ? "is-flash" : ""}" type="button" data-view-step="-1" aria-label="上一个视角"><img src="${modelSwitchIcons.left}" alt="" /></button>
            <button class="viewer-arrow right ${postureArrowFlash === "right" ? "is-flash" : ""}" type="button" data-view-step="1" aria-label="下一个视角"><img src="${modelSwitchIcons.right}" alt="" /></button>
            <div class="viewer-stage" data-posture-3d-stage aria-label="${viewLabel}人体模型 3D 视图">
              <div class="grid-floor"></div>
              <div class="posture-model-canvas" data-posture-3d-canvas></div>
            </div>
            ${postureDetailOpen ? renderPostureDetailOverlay(selected) : ""}
          </section>
        </div>
      </div>
      <p class="posture-footnote">*报告内容仅供参考，不作为诊断或医疗依据</p>
    </div>
  `;
  requestAnimationFrame(() => {
    window.syncPostureModelViewer?.({ view: postureView, previousView: postureTransitionFromView, annotation: selected });
    postureTransitionFromView = null;
    if (postureListNeedsAlign) {
      const list = tabContent.querySelector(".posture-issue-list");
      const activeCard = tabContent.querySelector(".posture-issue-card.is-active");
      if (list && activeCard) {
        const targetTop = activeCard.offsetTop - list.clientHeight / 2 + activeCard.clientHeight / 2;
        list.scrollTo({ top: Math.max(0, targetTop), behavior: "auto" });
      }
      postureListNeedsAlign = false;
    }
  });
}

function renderPostureDetailOverlay(selected) {
  const currentStatusClass = postureLabelClass(selected);
  const meta = postureDefinitionMeta(selected);
  const leftLeg = postureLegRow(selected.value, "左腿", selected.unit);
  const rightLeg = postureLegRow(selected.subValue, "右腿", selected.unit);
  return `
    <div class="posture-detail-overlay">
      <section class="posture-detail-sheet posture-detail-sheet--overlay">
        <button class="posture-detail-close" type="button" data-close-posture-detail aria-label="关闭详情">×</button>
        <h2 class="posture-detail-title">${selected.name}</h2>
        <div class="posture-detail-body">
          <div class="posture-detail-hero ${selected.name === "腿型" ? "is-leg" : ""}">
            ${selected.name === "腿型" ? `
              <div class="posture-detail-leg-reading">
                <div class="posture-detail-leg-row">
                  <span>${leftLeg.label}</span>
                  <strong>${leftLeg.value}<em>${selected.unit}</em></strong>
                  <b class="${currentStatusClass}">${postureDetailStatus(selected)}</b>
                </div>
                <div class="posture-detail-leg-row">
                  <span>${rightLeg.label}</span>
                  <strong>${rightLeg.value}<em>${selected.unit}</em></strong>
                </div>
              </div>
            ` : `
              <div class="posture-detail-hero-reading">
                <strong>${selected.value}<em>${selected.unit}</em></strong>
                <b class="${currentStatusClass}">${postureDetailStatus(selected)}</b>
              </div>
            `}
            <p class="posture-detail-result">${selected.resultText}</p>
          </div>

          <div class="posture-detail-meta">
            <p><strong>定义:</strong> ${meta.text}</p>
            <p><strong>正常范围:</strong> ${meta.range}</p>
          </div>

          <section class="posture-detail-compare-grid ${selected.severity === "normal" ? "is-single" : ""}">
            <figure class="posture-compare-card">
              ${postureIcon(selected.name, "normal")}
              <figcaption>正常</figcaption>
            </figure>
            ${selected.severity === "normal" ? "" : `<figure class="posture-compare-card is-abnormal">
              ${postureIcon(selected.name, "abnormal")}
              <figcaption>异常</figcaption>
            </figure>`}
          </section>

          <section class="posture-detail-risk-card">
            <h3>风险提示</h3>
            <p>${postureDetailDescription(selected)}</p>
          </section>
        </div>

        <div class="posture-detail-pager">
          <button type="button" data-posture-detail-step="-1">上一项</button>
          <button type="button" data-posture-detail-step="1">下一项</button>
        </div>
      </section>
    </div>
  `;
}

function renderGirth() {
  const selected = girthItems[selectedGirthIndex];
  const filteredItems = girthSegment === "all" ? girthItems : girthItems.filter((item) => item.segment === girthSegment);
  tabContent.innerHTML = `
    <p class="report-datetime">检测时间：2025-01-21 15:16</p>
    <p class="girth-update-note">* 身体围度算法已于 {date} 更新！</p>
    <section class="girth-overview-shell">
      <section class="girth-top-meta-panel girth-top-meta-panel--overview">
        <div class="girth-top-meta girth-top-meta--above">
          <p>选择对比日期：</p>
          <button type="button" class="girth-inline-date" data-girth-date-toggle>${girthHistoryDates[girthCompareIndex]}⌄</button>
          <button class="girth-inline-compare ${girthScreen === "compare" ? "is-open" : ""}" type="button" data-girth-compare>${girthScreen === "compare" ? "收起详细对比" : "查看详细对比"} <i>›</i></button>
        </div>
        ${renderGirthDateMenu("is-overview")}
      </section>
      <div class="girth-main-area">
      ${girthScreen === "overview" ? `<div class="section-switch-tabs section-switch-tabs--four girth-view-filter">
        <button class="${girthSegment === "all" ? "is-active" : ""}" type="button" data-girth-segment="all">全部</button>
        <button class="${girthSegment === "upper" ? "is-active" : ""}" type="button" data-girth-segment="upper">上半身</button>
        <button class="${girthSegment === "waist" ? "is-active" : ""}" type="button" data-girth-segment="waist">腰腹</button>
        <button class="${girthSegment === "lower" ? "is-active" : ""}" type="button" data-girth-segment="lower">下半身</button>
      </div>
      <section class="girth-main-panel girth-main-panel--compact">
        <div class="girth-list">
        <div class="girth-cards">
          ${filteredItems.map((item) => girthDataCard(item, girthItems.indexOf(item))).join("")}
        </div>
        </div>

        <div class="girth-model-card">
          <button class="viewer-arrow left ${girthArrowFlash === "left" ? "is-flash" : ""}" type="button" data-girth-view-step="-1" aria-label="上一个视角"><img src="${modelSwitchIcons.left}" alt="" /></button>
          <button class="viewer-arrow right ${girthArrowFlash === "right" ? "is-flash" : ""}" type="button" data-girth-view-step="1" aria-label="下一个视角"><img src="${modelSwitchIcons.right}" alt="" /></button>
          <div class="girth-model-stage" data-girth-3d-stage aria-label="身体围度人体模型 3D 视图">
            <div class="grid-floor"></div>
            <div class="girth-model-canvas" data-girth-3d-canvas></div>
          </div>
        </div>
      </section>` : `
      <section class="girth-subpage girth-subpage--compare-panel">
        ${renderGirthCompareInline()}
      </section>`}
      </div>
    </section>

    <p class="posture-footnote">*为保证数据准确性，需穿着紧身衣服、扎起头发<br />*报告内容仅供参考，不作为诊断或医疗依据</p>
  `;
  requestAnimationFrame(() => {
    syncVisibleGirthViewers();
    if (girthScreen === "compare" && girthCompareMode === "trend") {
      setupGirthMetricScroller();
    }
  });
}

function handleGirthTabClick(event) {
  const target = event.target;

  const closeDateMenu = () => {
    const menu = tabContent.querySelector("[data-girth-date-menu]");
    if (menu && !target.closest("[data-girth-date-menu]") && !target.closest("[data-girth-date-toggle]")) {
      menu.classList.remove("is-open");
    }
  };

  const girthIndex = target.closest("[data-girth-index], [data-girth-line]");
  if (girthIndex) {
    event.preventDefault();
    event.stopPropagation();
    closeDateMenu();
    selectedGirthIndex = Number(girthIndex.dataset.girthIndex ?? girthIndex.dataset.girthLine);
    girthView = "front";
    if (girthScreen === "overview") {
      refreshGirthOverviewSelection();
    } else {
      renderGirth();
    }
    return true;
  }

  const girthViewStep = target.closest("[data-girth-view-step]");
  if (girthViewStep) {
    event.preventDefault();
    event.stopPropagation();
    closeDateMenu();
    const step = Number(girthViewStep.dataset.girthViewStep);
    girthArrowFlash = step < 0 ? "left" : "right";
    setTimeout(() => {
      if (girthArrowFlash === (step < 0 ? "left" : "right")) {
        girthArrowFlash = null;
        if (activeTab === "girth") renderGirth();
      }
    }, 1200);
    const views = ["front", "right", "back", "left"];
    const current = views.indexOf(girthView);
    girthTransitionFromView = girthView;
    girthView = views[(current + step + views.length) % views.length];
    renderGirth();
    return true;
  }

  const compareButton = target.closest("[data-girth-compare]");
  if (compareButton) {
    event.preventDefault();
    event.stopPropagation();
    closeDateMenu();
    girthScreen = girthScreen === "compare" ? "overview" : "compare";
    renderGirth();
    return true;
  }

  const girthSegmentButton = target.closest("[data-girth-segment]");
  if (girthSegmentButton) {
    event.preventDefault();
    event.stopPropagation();
    closeDateMenu();
    girthSegment = girthSegmentButton.dataset.girthSegment;
    girthView = "front";
    const filteredItems = getVisibleGirthItems();
    if (!filteredItems.some((item) => girthItems.indexOf(item) === selectedGirthIndex)) {
      selectedGirthIndex = girthItems.indexOf(filteredItems[0] || girthItems[0]);
    }
    renderGirth();
    return true;
  }

  const girthCompareModeButton = target.closest("[data-girth-compare-mode]");
  if (girthCompareModeButton) {
    event.preventDefault();
    event.stopPropagation();
    closeDateMenu();
    girthCompareMode = girthCompareModeButton.dataset.girthCompareMode;
    renderGirth();
    return true;
  }

  const dateToggle = target.closest("[data-girth-date-toggle]");
  if (dateToggle) {
    event.preventDefault();
    event.stopPropagation();
    const menu = tabContent.querySelector("[data-girth-date-menu]");
    if (menu) menu.classList.toggle("is-open");
    return true;
  }

  const girthDateOption = target.closest("[data-girth-date-value]");
  if (girthDateOption) {
    event.preventDefault();
    event.stopPropagation();
    girthCompareIndex = girthHistoryDates.indexOf(girthDateOption.dataset.girthDateValue);
    renderGirth();
    return true;
  }

  const girthMetricOption = target.closest("[data-girth-metric-value]");
  if (girthMetricOption) {
    event.preventDefault();
    event.stopPropagation();
    closeDateMenu();
    selectedGirthIndex = Number(girthMetricOption.dataset.girthMetricValue);
    if (girthScreen === "compare" && girthCompareMode === "trend") {
      refreshGirthTrendSelection(true);
    } else {
      girthView = "front";
      renderGirth();
    }
    return true;
  }

  const girthCompareLine = target.closest("[data-girth-compare-line]");
  if (girthCompareLine) {
    event.preventDefault();
    event.stopPropagation();
    closeDateMenu();
    selectedGirthIndex = Number(girthCompareLine.dataset.girthCompareLine);
    girthView = "front";
    if (girthScreen === "compare") {
      refreshGirthCompareSelection();
    } else {
      renderGirth();
    }
    return true;
  }

  closeDateMenu();
  return false;
}


function getGirthAnnotationState(visibleItems = girthItems, selected = girthItems[selectedGirthIndex], forceFrontAll = false) {
  return {
    selectedId: selected?.id || null,
    visibleIds: visibleItems.map((item) => item.id),
    values: Object.fromEntries(girthItems.map((item) => [item.id, girthCurrentValue(item)])),
    showLabels: false,
    forceFrontAll,
  };
}

function getVisibleGirthItems() {
  return girthSegment === "all" ? girthItems : girthItems.filter((item) => item.segment === girthSegment);
}

function syncCurrentGirthViewers() {
  const visibleItems = getVisibleGirthItems();
  window.syncGirthModelViewers?.({
    view: girthView,
    previousView: girthTransitionFromView,
    annotations: getGirthAnnotationState(visibleItems, girthItems[selectedGirthIndex], girthView === "front"),
  });
  girthTransitionFromView = null;
}

function syncVisibleGirthViewers() {
  if (girthScreen === "overview") {
    const visibleItems = getVisibleGirthItems();
    window.syncGirthModelViewers?.({
      view: girthView,
      previousView: girthTransitionFromView,
      annotations: getGirthAnnotationState(visibleItems, girthItems[selectedGirthIndex], girthSegment === "all"),
    });
  } else {
    window.syncGirthModelViewers?.({
      view: girthView,
      previousView: girthTransitionFromView,
      annotations: getGirthAnnotationState(girthItems, girthItems[selectedGirthIndex], true),
    });
  }
  girthTransitionFromView = null;
}

function refreshGirthOverviewSelection() {
  const cards = Array.from(tabContent.querySelectorAll("[data-girth-index]"));
  cards.forEach((card) => {
    const active = Number(card.dataset.girthIndex) === selectedGirthIndex;
    card.classList.toggle("is-active", active);
  });
  syncCurrentGirthViewers();
}

function refreshGirthCompareSelection() {
  const selected = girthItems[selectedGirthIndex];
  const compareValue = girthCompareValue(selected);
  const currentValue = girthCurrentValue(selected);

  const compareName = tabContent.querySelector("[data-girth-compare-name]");
  if (compareName) compareName.textContent = selected.name;

  const compareDelta = tabContent.querySelector("[data-girth-compare-delta]");
  if (compareDelta) compareDelta.textContent = girthDeltaText(selected);

  const previousValue = tabContent.querySelector("[data-girth-compare-value='previous']");
  if (previousValue) previousValue.textContent = `${compareValue.toFixed(1)} cm`;

  const latestValue = tabContent.querySelector("[data-girth-compare-value='current']");
  if (latestValue) latestValue.textContent = `${currentValue.toFixed(1)} cm`;

  refreshGirthTrendSelection();
  syncVisibleGirthViewers();
}

function updateGirthMetricScrollerState() {
  const pills = Array.from(tabContent.querySelectorAll("[data-girth-metric-value]"));
  pills.forEach((pill) => {
    const index = Number(pill.dataset.girthMetricValue);
    const distance = Math.abs(index - selectedGirthIndex);
    const ringDistance = Math.min(distance, girthItems.length - distance);
    pill.classList.toggle("is-active", index === selectedGirthIndex);
    pill.classList.toggle("is-near", ringDistance === 1);
    pill.classList.toggle("is-far", ringDistance >= 2);
  });
}

function refreshGirthTrendSelection(keepScrollPosition = false) {
  const selected = girthItems[selectedGirthIndex];
  const chart = tabContent.querySelector("[data-girth-trend-chart]");
  if (chart) {
    chart.innerHTML = `
      <svg viewBox="0 0 320 170" preserveAspectRatio="none">
        <line x1="24" y1="20" x2="24" y2="145"></line>
        <line x1="24" y1="145" x2="310" y2="145"></line>
        ${girthTrendSvg(selected.trend)}
      </svg>
      <div class="trend-labels"><span>08-24<br />2024</span><span>09-21<br />2024</span><span>10-19<br />2024</span><span>11-16<br />2024</span><span>12-21<br />2024</span><span>01-21<br />2025</span></div>
    `;
  }
  const scroller = tabContent.querySelector("[data-girth-metric-scroller]");
  if (scroller) {
    scroller.outerHTML = renderGirthMetricCarousel();
    setupGirthMetricScroller();
  } else {
    updateGirthMetricScrollerState();
  }
}

function setupGirthMetricScroller() {
  const scroller = tabContent.querySelector("[data-girth-metric-scroller]");
  if (!scroller || scroller.dataset.bound === "true") return;

  scroller.dataset.bound = "true";
  let isPointerDown = false;
  let dragStartX = 0;

  scroller.addEventListener("pointerdown", (event) => {
    isPointerDown = true;
    dragStartX = event.clientX;
    scroller.classList.add("is-dragging");
    scroller.setPointerCapture?.(event.pointerId);
  });

  const endDrag = (event) => {
    if (!isPointerDown) return;
    isPointerDown = false;
    scroller.classList.remove("is-dragging");
    scroller.releasePointerCapture?.(event.pointerId);
    const delta = event.clientX - dragStartX;
    if (Math.abs(delta) >= 28) {
      selectedGirthIndex = (selectedGirthIndex + (delta < 0 ? 1 : -1) + girthItems.length) % girthItems.length;
      refreshGirthTrendSelection(true);
      return;
    }
    updateGirthMetricScrollerState();
  };

  scroller.addEventListener("pointerup", endDrag);
  scroller.addEventListener("pointercancel", endDrag);
  scroller.addEventListener("pointerleave", (event) => {
    if (!isPointerDown) return;
    endDrag(event);
  });

  updateGirthMetricScrollerState();
}

function bindGirthAnnotationSelection() {
  if (girthAnnotationListenerBound) return;
  girthAnnotationListenerBound = true;
  window.addEventListener("girth-annotation-select", (event) => {
    const id = event.detail?.id;
    const nextIndex = girthItems.findIndex((item) => item.id === id);
    if (nextIndex < 0) return;
    selectedGirthIndex = nextIndex;
    girthView = "front";
    if (document.body.dataset.activeReport === "girth" && girthScreen === "overview") {
      refreshGirthOverviewSelection();
    } else if (document.body.dataset.activeReport === "girth") {
      refreshGirthCompareSelection();
    }
  });
}

bindGirthAnnotationSelection();

function girthDataCard(item, index, options = {}) {
  const currentValue = girthCurrentValue(item);
  const value = girthUnit === "cm" ? currentValue : currentValue / 2.54;
  const unit = girthUnit === "cm" ? "cm" : "inch";
  const active = index === selectedGirthIndex;
  return `
    <button class="girth-data-card ${active ? "is-active" : ""} ${options.rank ? "is-top-ranked" : ""}" type="button" data-girth-index="${index}">
      <span class="girth-card-title"><span>${item.name}</span><i>›</i></span>
      <span class="girth-card-value"><strong>${value.toFixed(1)}</strong><em>${unit}</em><b>${girthDeltaText(item, false)}</b></span>
    </button>
  `;
}

function renderGirthCompareInline() {
  return `
    <section class="girth-subpage girth-subpage--inline">
      <div class="girth-compare-switch">
        <button class="${girthCompareMode === "model" ? "is-active" : ""}" type="button" data-girth-compare-mode="model">模型对比</button>
        <button class="${girthCompareMode === "trend" ? "is-active" : ""}" type="button" data-girth-compare-mode="trend">围度趋势</button>
      </div>
      ${girthCompareMode === "model" ? renderGirthCompareModelView() : renderGirthCompareTrendView()}
    </section>
  `;
}

function renderGirthCompareModelView() {
  const selected = girthItems[selectedGirthIndex];
  const currentValue = girthCurrentValue(selected);
  const compareValue = girthCompareValue(selected);
  return `
      <div class="compare-date-row">
        <span class="compare-date-current"><b>${girthHistoryDates[girthCompareIndex]}</b></span>
        <i>VS</i>
        <span class="compare-date-current"><b>2025-01-21 15:16</b></span>
      </div>
      <div class="girth-compare-focus girth-compare-focus--values">
        <div class="girth-compare-side compare-side-compare">
          <strong data-girth-compare-value="previous">${compareValue.toFixed(1)} cm</strong>
        </div>
        <div class="girth-focus-copy">
          <span data-girth-compare-name>${selected.name}</span>
          <em data-girth-compare-delta>${girthDeltaText(selected)}</em>
        </div>
        <div class="girth-compare-side compare-side-current">
          <strong data-girth-compare-value="current">${currentValue.toFixed(1)} cm</strong>
        </div>
      </div>
      ${renderGirthModelCompare()}
  `;
}

function renderGirthModelCompare() {
  return `
    <div class="girth-compare-viewport">
      <button class="girth-compare-view-step left ${girthArrowFlash === "left" ? "is-flash" : ""}" type="button" data-girth-view-step="-1" aria-label="上一个视角"><img src="${modelSwitchIcons.left}" alt="" /></button>
      <div class="girth-compare-models">
        <figure data-girth-3d-stage aria-label="对比日期身体围度模型 3D 视图">
          <div class="girth-model-canvas girth-model-canvas--compare" data-girth-3d-canvas></div>
        </figure>
        <figure data-girth-3d-stage aria-label="本次身体围度模型 3D 视图">
          <div class="girth-model-canvas girth-model-canvas--compare" data-girth-3d-canvas></div>
        </figure>
      </div>
      <button class="girth-compare-view-step right ${girthArrowFlash === "right" ? "is-flash" : ""}" type="button" data-girth-view-step="1" aria-label="下一个视角"><img src="${modelSwitchIcons.right}" alt="" /></button>
    </div>
  `;
}

function renderGirthTrend() {
  const selected = girthItems[selectedGirthIndex];
  const rows = [
    ["2025-01-21 15:16", selected.value, selected.change],
    ["2024-12-21 14:30", selected.trend[4], -1.5],
    ["2024-11-16 14:22", selected.trend[3], -1.1],
    ["2024-10-19 15:10", selected.trend[2], -0.9],
    ["2024-09-21 14:45", selected.trend[1], -1.8],
    ["2024-08-24 15:05", selected.trend[0], 0],
  ];
  tabContent.innerHTML = `
    <section class="girth-subpage trend-page">
      <header class="subpage-header">
        <button type="button" data-girth-back>‹</button>
        <h2>围度趋势</h2>
        <button class="metric-select" type="button" data-trend-next>${selected.name}⌄</button>
      </header>
      <button class="trend-date" type="button">2024-12-21 14:30⌄</button>
      <div class="trend-unit">cm</div>
      <div class="girth-trend-chart">
        <svg viewBox="0 0 320 170" preserveAspectRatio="none">
          <line x1="24" y1="20" x2="24" y2="145"></line>
          <line x1="24" y1="145" x2="310" y2="145"></line>
          ${girthTrendSvg(selected.trend)}
        </svg>
        <div class="trend-labels"><span>08-24<br />2024</span><span>09-21<br />2024</span><span>10-19<br />2024</span><span>11-16<br />2024</span><span>12-21<br />2024</span><span>01-21<br />2025</span></div>
      </div>
      <div class="trend-table">${rows.map(([date, value, change]) => `<button type="button"><span>${date}</span><b>${Number(value).toFixed(1)} cm</b><em>${change ? `↓ ${Math.abs(Number(change)).toFixed(1)}` : "-"}</em></button>`).join("")}</div>
      <p class="posture-footnote">趋势图显示近6次测量记录，点击数据可查看详情</p>
    </section>
  `;
}

function renderGirthCompareTrendView() {
  const selected = girthItems[selectedGirthIndex];
  return `
    ${renderGirthMetricCarousel()}
    <div class="trend-unit">cm</div>
    <div class="girth-trend-chart" data-girth-trend-chart>
      <svg viewBox="0 0 320 170" preserveAspectRatio="none">
        <line x1="24" y1="20" x2="24" y2="145"></line>
        <line x1="24" y1="145" x2="310" y2="145"></line>
        ${girthTrendSvg(selected.trend)}
      </svg>
      <div class="trend-labels"><span>08-24<br />2024</span><span>09-21<br />2024</span><span>10-19<br />2024</span><span>11-16<br />2024</span><span>12-21<br />2024</span><span>01-21<br />2025</span></div>
    </div>
  `;
}

function girthTrendSvg(values) {
  const min = Math.min(...values) - 1;
  const max = Math.max(...values) + 1;
  const points = values.map((value, index) => {
    const x = 42 + index * 50;
    const y = 30 + ((max - value) / (max - min)) * 95;
    return { x, y, value };
  });
  const d = points.map((point, index) => `${index ? "L" : "M"} ${point.x} ${point.y}`).join(" ");
  return `<path class="trend-fill" d="${d} L ${points.at(-1).x} 145 L ${points[0].x} 145 Z"></path><path class="trend-line" d="${d}"></path>${points.map((point) => `<circle cx="${point.x}" cy="${point.y}" r="4"></circle><text x="${point.x - 12}" y="${point.y - 10}">${point.value.toFixed(1)}</text>`).join("")}`;
}

function renderGirthMetricCarousel() {
  const radius = 2;
  const items = Array.from({ length: radius * 2 + 1 }, (_, slotIndex) => {
    const offset = slotIndex - radius;
    const index = (selectedGirthIndex + offset + girthItems.length) % girthItems.length;
    return { item: girthItems[index], index, offset };
  });

  return `
    <div class="girth-metric-carousel" aria-label="切换围度项目" data-girth-metric-scroller>
      ${items.map(({ item, index, offset }) => `
        <button
          type="button"
          class="girth-metric-pill ${offset === 0 ? "is-active" : ""}"
          data-girth-metric-value="${index}"
        >
          ${item.name}
        </button>
      `).join("")}
    </div>
  `;
}

function girthCurrentValue(item) {
  return item.trend[item.trend.length - 1];
}

function girthCompareValue(item) {
  return item.trend[girthCompareIndex];
}

function girthChangeValue(item) {
  return girthCurrentValue(item) - girthCompareValue(item);
}

function girthDeltaText(item, withUnit = true) {
  const delta = girthChangeValue(item);
  if (delta === 0) return "—";
  const arrow = delta > 0 ? "↑" : "↓";
  return `${arrow} ${Math.abs(delta).toFixed(1)}${withUnit ? " cm" : ""}`;
}

function renderGirthDateMenu(extraClass = "") {
  return `
    <div class="date-menu girth-date-menu ${extraClass}" data-girth-date-menu>
      ${girthHistoryDates.slice(0, -1).reverse().map((date) => `<button class="${girthHistoryDates[girthCompareIndex] === date ? "is-selected" : ""}" type="button" data-girth-date-value="${date}">${date}</button>`).join("")}
    </div>
  `;
}

function compositionCompareDateLabel() {
  return girthHistoryDates[compositionCompareIndex];
}

function compositionScoreChangeText() {
  const currentIndex = compositionScoreHistory.length - 1;
  const diff = compositionScoreHistory[currentIndex] - compositionScoreHistory[compositionCompareIndex];
  return `${diff >= 0 ? "↑" : "↓"} ${Math.abs(diff)}`;
}

function getGirthTopChangeIndexes() {
  return girthItems
    .map((item, index) => ({ index, delta: Math.abs(girthChangeValue(item)) }))
    .sort((a, b) => b.delta - a.delta)
    .slice(0, 3)
    .map((item) => item.index);
}

function renderShoulder() {
  const test = shoulderTests[shoulderMode];
  const shoulderIllustration = shoulderMode === "abduction"
    ? "assets/shoulder/abduction.svg"
    : "assets/shoulder/flexion.svg";

  tabContent.innerHTML = `
    <section class="shoulder-page">
      <p class="report-datetime">2025-01-21 15:16</p>
      <div class="shoulder-mode-tabs shoulder-mode-tabs-compact">
        <button class="${shoulderMode === "abduction" ? "is-active" : ""}" type="button" data-shoulder-mode="abduction">外展上举</button>
        <button class="${shoulderMode === "flexion" ? "is-active" : ""}" type="button" data-shoulder-mode="flexion">前屈上举</button>
      </div>

      <section class="shoulder-measure-card">
        <h3>测量结果</h3>
        <div class="shoulder-measure-top">
          <div class="shoulder-measure-side left ${test.left.statusType}">
            <strong>左手</strong>
            <div class="shoulder-measure-reading">
              <em>${test.left.value.toFixed(1)}°</em>
              <b class="${statusClass(test.left.statusType)}">${test.left.status}</b>
            </div>
            <p>${test.left.change >= 0 ? "↑" : "↓"} ${Math.abs(test.left.change).toFixed(1)}°</p>
            <img class="shoulder-overview-art" src="${shoulderFigureSource(shoulderMode, "left", test.left.statusType)}" alt="" />
          </div>
          <i class="shoulder-measure-divider" aria-hidden="true"></i>
          <div class="shoulder-measure-side right ${test.right.statusType}">
            <strong>右手</strong>
            <div class="shoulder-measure-reading">
              <em>${test.right.value.toFixed(1)}°</em>
              <b class="${statusClass(test.right.statusType)}">${test.right.status}</b>
            </div>
            <p>${test.right.change >= 0 ? "↑" : "↓"} ${Math.abs(test.right.change).toFixed(1)}°</p>
            <img class="shoulder-overview-art" src="${shoulderFigureSource(shoulderMode, "right", test.right.statusType)}" alt="" />
          </div>
        </div>
        <div class="shoulder-overview-scale shoulder-measure-scale">
          <div class="shoulder-overview-scale-labels">
            <span class="limited">受限 ${test.limited}</span>
            <span class="normal">正常 ${test.normal}</span>
            <span class="excess">过大 ${test.excess}</span>
          </div>
          <div class="shoulder-overview-scale-bar">
            <i class="limited"></i>
            <i class="normal"></i>
            <i class="excess"></i>
            ${shoulderScaleMarkers(test)}
          </div>
          <div class="shoulder-overview-scale-values">
            <span class="${test.left.statusType}">${test.left.value.toFixed(1)}°</span>
            <span class="${test.right.statusType}">${test.right.value.toFixed(1)}°</span>
          </div>
        </div>
      </section>

      <section class="shoulder-range-card">
        <div class="shoulder-card-title-row">
          <div>
            <h3>活动度范围示意</h3>
          </div>
        </div>
        <div class="shoulder-hero-card shoulder-hero-card-image ${shoulderMode === "flexion" ? "is-flexion" : ""}">
          <div class="grid-floor"></div>
          <img class="shoulder-hero-illustration" src="${shoulderIllustration}" alt="${test.label}活动度范围示意图" />
        </div>
        <p class="shoulder-note">注：图示为${test.label}的正常、受限与过大范围示意</p>
      </section>

      <section class="shoulder-summary-card">
        <h3><span class="glyph">◧</span>评估结论</h3>
        <div class="shoulder-summary-list">
          ${buildShoulderConclusionItems(test).map((item) => shoulderConclusionItem(item.title, item.status, item.statusType, item.analysis)).join("")}
        </div>
        <p class="shoulder-suggestion"><span>建议：</span>具体原因请找专业人士做进一步筛查。</p>
      </section>
    </section>
  `;
}

function shoulderStatusKey(type) {
  if (type === "normal") return "normal";
  if (type === "high") return "excess";
  return "limited";
}

function shoulderFigureSource(mode, side, type) {
  return shoulderStateFigures[mode][side][shoulderStatusKey(type)];
}

function shoulderScaleMarkers(test) {
  const leftPosition = shoulderScalePosition(test.left.value);
  const rightPosition = shoulderScalePosition(test.right.value);
  const overlap = Math.abs(leftPosition - rightPosition) < 6;
  const leftOffset = overlap ? -7 : 0;
  const rightOffset = overlap ? 7 : 0;
  return `
    <span class="shoulder-overview-marker left" style="left:calc(${leftPosition}% + ${leftOffset}px)"></span>
    <span class="shoulder-overview-marker right" style="left:calc(${rightPosition}% + ${rightOffset}px)"></span>
  `;
}

function buildShoulderConclusionItems(test) {
  const sides = [
    { side: "左手", ...test.left },
    { side: "右手", ...test.right },
  ].filter((item) => item.statusType !== "normal");

  if (!sides.length) {
    return [{
      title: "左手、右手肩关节正常",
      status: "正常",
      statusType: "normal",
      analysis: "双侧肩关节活动度均处于正常参考范围，可继续保持当前活动习惯和训练状态。",
    }];
  }

  const groups = new Map();
  sides.forEach((item) => {
    const key = `${item.statusType}|${item.status}`;
    if (!groups.has(key)) {
      groups.set(key, {
        status: item.status,
        statusType: item.statusType,
        sides: [],
        analysis: item.statusType === "high"
          ? "肩关节活动度过大，多由韧带松弛导致（女性多见），如经常肩部柔韧性训练，也会出现活动过大的现象。"
          : "肩关节活动受限，多由肌肉紧张，锁骨肩胛骨活动度不足，头颈肩胛不在中立位等原因引起。会影响正常运动模式（导致运动损伤），以及引起相关病理问题（如肩周炎、含胸驼背、颈椎酸痛等现象），长期忽视易导致各类肩关节疾病的发生。",
      });
    }
    groups.get(key).sides.push(item.side);
  });

  return Array.from(groups.values()).map((item) => ({
    title: `${item.sides.length > 1 ? item.sides.join("、") : item.sides[0]}肩关节${item.status}`,
    status: item.status,
    statusType: item.statusType,
    analysis: item.analysis,
  }));
}

function shoulderSideCard(side, key) {
  const arrow = side.change >= 0 ? "↑" : "↓";
  return `
    <button class="shoulder-side-card ${key} ${side.statusType} ${selectedShoulderSide === key ? "is-active" : ""}" type="button" data-shoulder-side="${key}">
      <span class="side-name">${side.label}</span>
      <span class="side-status ${statusClass(side.statusType)}">${side.status}</span>
      <strong>${side.value.toFixed(1)}°</strong>
      <em>${arrow} ${Math.abs(side.change).toFixed(1)}°</em>
      <small>正常参考：${shoulderTests[shoulderMode].reference}</small>
      <span class="shoulder-mini-figure ${key} ${side.statusType}"></span>
    </button>
  `;
}

function renderShoulderHistory(test) {
  return `
    <section class="shoulder-history">
      <button type="button" data-shoulder-history-close aria-label="关闭历史">×</button>
      <h3>${test.label}历史对比</h3>
      <div class="history-bars">
        <span><b style="height:${Math.min(test.left.value / 2.1, 92)}%"></b><em>左手<br />${test.left.value.toFixed(1)}°</em></span>
        <span><b style="height:${Math.min(test.right.value / 2.1, 92)}%"></b><em>右手<br />${test.right.value.toFixed(1)}°</em></span>
        <span><b style="height:86%"></b><em>上次<br />173.0°</em></span>
      </div>
    </section>
  `;
}

function shoulderOverviewCard(side, key) {
  return `
    <button class="shoulder-overview-item ${side.statusType} ${selectedShoulderSide === key ? "is-active" : ""}" type="button" data-shoulder-side="${key}">
      <div class="shoulder-overview-copy">
        <div class="shoulder-overview-head">
          <strong>${key === "left" ? "左手" : "右手"}</strong>
          <b class="${statusClass(side.statusType)}">${side.status}</b>
        </div>
        <p>${side.statusType === "normal" ? "在正常范围内" : side.statusType === "high" ? "高于正常范围" : "低于正常范围"}</p>
      </div>
      <span class="shoulder-overview-figure ${key} ${side.statusType}"></span>
    </button>
  `;
}

function shoulderDetailCard(side, key) {
  const trendArrow = side.change >= 0 ? "↑" : "↓";
  const marker = shoulderScalePosition(side.value);
  const test = shoulderTests[shoulderMode];
  return `
    <button class="shoulder-detail-card ${side.statusType} ${selectedShoulderSide === key ? "is-active" : ""}" type="button" data-shoulder-side="${key}">
      <div class="shoulder-detail-head">
        <span>${side.label}</span>
        <b class="${statusClass(side.statusType)}">${side.status}</b>
      </div>
      <div class="shoulder-detail-value">
        <strong>${side.value.toFixed(1)}°</strong>
        <em>${trendArrow} ${Math.abs(side.change).toFixed(1)}°</em>
      </div>
      <div class="shoulder-scale">
        <div class="shoulder-scale-labels">
          <span class="limited">受限<br />${test.limited}</span>
          <span class="normal">正常<br />${test.normal}</span>
          <span class="excess">过大<br />${test.excess}</span>
        </div>
        <div class="shoulder-scale-bar">
          <i class="limited"></i>
          <i class="normal"></i>
          <i class="excess"></i>
          <span class="shoulder-scale-marker" style="left:${marker}%"></span>
        </div>
        <p class="shoulder-scale-value ${side.statusType}">${side.value.toFixed(1)}°</p>
      </div>
    </button>
  `;
}

function shoulderScalePosition(value) {
  const min = 90;
  const max = 210;
  const clamped = Math.max(min, Math.min(max, value));
  return ((clamped - min) / (max - min)) * 100;
}

function shoulderConclusionItem(title, status, type, analysis) {
  return `
    <article class="shoulder-summary-item">
      <div class="shoulder-summary-head">
        <h4>${title}</h4>
      </div>
      <p><span>分析：</span>${analysis}</p>
    </article>
  `;
}

function postureHotspots(view) {
  return "";
}

function postureIssueCard(item, index, active) {
  const isLegCard = item.name === "腿型";
  const toneClass = postureCardToneClass(item);
  const leftLeg = postureLegRow(`左腿 ${item.value}`, "左腿", item.unit);
  const rightLeg = postureLegRow(item.subValue, "右腿", item.unit);
  return `
    <article class="posture-issue-card ${toneClass} ${isLegCard ? "is-leg-card" : ""} ${active ? "is-active" : ""}">
      <button class="posture-issue-main" type="button" data-posture-index="${index}">
        <span class="issue-main ${isLegCard ? "issue-main--leg" : ""}">
          <span class="issue-head">
            <span class="issue-title">${item.name}</span>
            <span class="issue-head-actions">
              <span class="posture-card-info posture-card-arrow" aria-hidden="true"><img src="${compositionIcons.cardArrow}" alt="" /></span>
            </span>
          </span>
          ${isLegCard
            ? `
              <span class="issue-leg-grid">
                <span class="issue-leg-row">
                  <span class="issue-leg-name">${leftLeg.label}</span>
                  <strong>${leftLeg.value}<em>${item.unit}</em></strong>
                </span>
                <span class="issue-leg-row">
                  <span class="issue-leg-name">${rightLeg.label}</span>
                  <strong>${rightLeg.value}<em>${item.unit}</em></strong>
                </span>
                <b class="issue-chip issue-chip--leg ${toneClass}">${postureCardTag(item)}</b>
              </span>
            `
            : `
              <span class="issue-value-row">
                <strong>${item.value}<em>${item.unit}</em></strong>
                <b class="issue-chip ${toneClass}">${postureCardTag(item)}</b>
              </span>
            `}
        </span>
      </button>
      <button class="posture-card-hitarea" type="button" data-posture-info="${index}" aria-label="查看${item.name}详情"></button>
    </article>
  `;
}

function renderTab() {
  if (activeTab === "girth" && lastRenderedReport !== "girth") {
    girthScreen = "overview";
  }
  document.body.dataset.activeReport = activeTab;
  renderReportTabs();

  if (activeTab === "composition") {
    renderComposition();
  } else if (activeTab === "posture") {
    renderPosture();
  } else if (activeTab === "girth") {
    renderGirth();
  } else if (activeTab === "shoulder") {
    renderShoulder();
  } else {
    renderPlaceholder(activeTab);
  }

  syncStaticScoreCard();
  syncUserPopover();
  syncOverlayFrames();
  lastRenderedReport = activeTab;
}

function getModalItem(source, index) {
  modalItems = source === "obesity" ? obesityCards : metrics;
  activeMetricIndex = Number(index);
  return modalItems[activeMetricIndex];
}

function openModal(source, index) {
  const item = getModalItem(source, index);
  updateModal(item);
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
}

const compositionCardDescriptions = {
  "体重": "体重是身体水分、蛋白质、无机盐和体脂肪的总和。",
  "去脂体重": "去脂体重是体重扣除脂肪的部分。",
  "肌肉量": "肌肉量是人体的瘦组织群，包括了骨骼肌、平滑肌和心肌。",
  "总水分": "身体水分在人体成分中占的含量最多，占体重的50%~70%，身体水分分布于人体细胞和体液中，其中大部分存在于肌肉细胞中。",
  "体脂肪": "体脂肪是皮下脂肪、内脏脂肪和肌肉之间脂肪的总和。",
  "无机盐": "人体是由有机物、无机物和水组成的，人体里的无机物叫无机盐，无机盐大约占人体重量的5%。",
  "蛋白质": "蛋白质是含氮的固态物质，存在于人体所有细胞内，参与细胞构成。是肌肉量的主要成分。",
  "骨骼肌": "骨骼肌又称横纹肌，附着在骨骼上的肌肉，肌肉中的一种，此处计算的是骨骼肌的含量。",
  "体脂率": "体脂肪率是指体脂肪占体重的比率。",
  "BMI": "BMI主要用于评估外观肥胖度，国际上常作为衡量人体胖瘦程度的标准。",
  "腰臀比": "腰臀比是腰围和臀围的比值，是判定中心性肥胖的重要指标。",
  "基础代谢": "基础代谢指人体在清醒而安静的状况下，不受运动、食物、神经紧张、外界温度变化等影响时一天消耗的总能量。",
  "代谢年龄": "代谢年龄是指身体及其健康相关的代谢功能的表现。",
  "细胞内液": "*细胞内/外液数据是判断健康状态的重要指标，当细胞外液超标准或细胞内液低标准时说明存在健康风险，需向专家咨询。",
  "细胞外液": "*细胞内/外液数据是判断健康状态的重要指标，当细胞外液超标准或细胞内液低标准时说明存在健康风险，需向专家咨询。",
};

function updateModal(item) {
  document.querySelector("[data-modal-name]").textContent = item.name;
  document.querySelector("[data-modal-value]").textContent = item.value;
  document.querySelector("[data-modal-unit]").textContent = item.unit;
  document.querySelector("[data-modal-change]").textContent = item.change || "↑ 0.0";
  document.querySelector("[data-modal-status]").textContent = item.status || "标准";
  document.querySelector("[data-low-limit]").textContent = item.limits[0];
  document.querySelector("[data-high-limit]").textContent = item.limits[1];
  document.querySelector("[data-modal-pointer]").style.left = `${item.pointer}%`;
  document.querySelector("[data-modal-desc]").textContent = compositionCardDescriptions[item.name] || `${item.name}：暂无说明。`;
  drawTrend(item.trend);
}

function drawTrend(values) {
  const width = 640;
  const height = 220;
  const padX = 36;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = Math.max(max - min, 1);
  const points = values.map((value, index) => {
    const x = padX + (index * (width - padX * 2)) / (values.length - 1);
    const y = 28 + ((max - value) / range) * 130;
    return { x, y, value };
  });
  const line = points.map((point, index) => `${index ? "L" : "M"} ${point.x} ${point.y}`).join(" ");
  const area = `${line} L ${points.at(-1).x} ${height} L ${points[0].x} ${height} Z`;
  document.querySelector("[data-chart-line]").setAttribute("d", line);
  document.querySelector("[data-chart-area]").setAttribute("d", area);
  document.querySelector("[data-chart-points]").innerHTML = points
    .map((point) => `<circle cx="${point.x}" cy="${point.y}" r="4"></circle><text x="${point.x - 18}" y="${point.y - 14}">${point.value}</text>`)
    .join("");
}

function handleReportTabsClick(event) {
  const menuButton = event.target.closest(".tab-more, .report-menu header [data-report-menu]");
  if (menuButton) {
    event.preventDefault();
    event.stopPropagation();
    reportMenuOpen = !reportMenuOpen;
    renderReportTabs();
    return;
  }

  if (event.target.closest("[data-report-menu-close]")) {
    event.preventDefault();
    event.stopPropagation();
    reportMenuOpen = false;
    renderReportTabs();
    return;
  }

  const option = event.target.closest("[data-report-option]");
  if (option) {
    event.preventDefault();
    event.stopPropagation();
    activeTab = option.dataset.reportOption;
    reportMenuOpen = false;
    renderTab();
    return;
  }

  const button = event.target.closest("[data-visible-report]");
  if (button) {
    event.preventDefault();
    event.stopPropagation();
    activeTab = button.dataset.visibleReport;
    reportMenuOpen = false;
    renderTab();
  }
}

document.addEventListener("click", handleReportTabsClick, true);

document.addEventListener("click", (event) => {
  if (event.target.closest("[data-user-toggle]")) {
    userPopoverOpen = !userPopoverOpen;
    syncUserPopover();
    return;
  }

  if (event.target.closest("[data-user-close]")) {
    userPopoverOpen = false;
    syncUserPopover();
    return;
  }

  if (userPopoverOpen && !event.target.closest("[data-user-popover]")) {
    userPopoverOpen = false;
    syncUserPopover();
  }
});

tabContent.addEventListener("click", (event) => {
  const card = event.target.closest("[data-card-index]");
  if (card) {
    openModal(card.dataset.cardSource, card.dataset.cardIndex);
    return;
  }

  const segmentModeButton = event.target.closest("[data-segment-mode]");
  if (segmentModeButton) {
    compositionSegmentMode = segmentModeButton.dataset.segmentMode;
    renderComposition();
    return;
  }

  const postureInfo = event.target.closest("[data-posture-info]");
  if (postureInfo) {
    postureTransitionFromView = postureView;
    selectedPostureIndex = Number(postureInfo.dataset.postureInfo);
    postureView = postureIssues[selectedPostureIndex].view;
    postureDetailOpen = true;
    postureDetailTab = "overview";
    postureDefinitionOpen = false;
    postureListNeedsAlign = true;
    renderPosture();
    return;
  }

  const issue = event.target.closest("[data-posture-index]");
  if (issue) {
    postureTransitionFromView = postureView;
    selectedPostureIndex = Number(issue.dataset.postureIndex);
    postureView = postureIssues[selectedPostureIndex].view;
    postureDetailOpen = false;
    postureListNeedsAlign = true;
    renderPosture();
    return;
  }

  const postureViewButton = event.target.closest("[data-posture-view]");
  if (postureViewButton) {
    postureTransitionFromView = postureView;
    postureView = postureViewButton.dataset.postureView;
    postureFilter = postureView;
    const firstVisible = postureIssues.findIndex((item) => item.view === postureView);
    if (firstVisible >= 0) selectedPostureIndex = firstVisible;
    postureDetailOpen = false;
    postureListNeedsAlign = true;
    renderPosture();
    return;
  }

  const postureFilterButton = event.target.closest("[data-posture-filter]");
  if (postureFilterButton) {
    postureFilter = postureFilterButton.dataset.postureFilter;
    if (postureFilter === "all") {
      postureTransitionFromView = postureView;
      postureView = "front";
    } else {
      postureTransitionFromView = postureView;
      postureView = postureFilter;
      const firstVisible = getVisiblePostureIssues(postureFilter)[0];
      if (firstVisible) selectedPostureIndex = postureIssues.indexOf(firstVisible);
    }
    postureDetailOpen = false;
    postureListNeedsAlign = true;
    renderPosture();
    return;
  }

  const viewStep = event.target.closest("[data-view-step]");
  if (viewStep) {
    postureArrowFlash = Number(viewStep.dataset.viewStep) < 0 ? "left" : "right";
    setTimeout(() => {
      if (postureArrowFlash === (Number(viewStep.dataset.viewStep) < 0 ? "left" : "right")) {
        postureArrowFlash = null;
        if (activeTab === "posture") renderPosture();
      }
    }, 1200);
    const views = ["front", "right", "back", "left"];
    const current = views.indexOf(postureView);
    postureTransitionFromView = postureView;
    postureView = views[(current + Number(viewStep.dataset.viewStep) + views.length) % views.length];
    if (postureFilter !== "all") postureFilter = postureView;
    const firstVisible = getVisiblePostureIssues(postureFilter === "all" ? postureView : postureFilter)[0];
    if (firstVisible) selectedPostureIndex = postureIssues.indexOf(firstVisible);
    renderPosture();
    return;
  }

  if (event.target.closest("[data-toggle-posture-list]")) {
    postureListOpen = !postureListOpen;
    renderPosture();
    return;
  }

  const openGirthDateMenu = tabContent.querySelector("[data-girth-date-menu].is-open");
  if (openGirthDateMenu && !event.target.closest("[data-girth-date-menu]") && !event.target.closest("[data-girth-date-toggle]")) {
    openGirthDateMenu.classList.remove("is-open");
  }

  const openGirthMetricMenu = tabContent.querySelector("[data-girth-metric-menu].is-open");
  if (openGirthMetricMenu && !event.target.closest("[data-girth-metric-menu]") && !event.target.closest("[data-girth-metric-toggle]")) {
    openGirthMetricMenu.classList.remove("is-open");
  }

  if (event.target.closest("[data-hotspot]")) {
    selectedPostureIndex = (selectedPostureIndex + 1) % postureIssues.length;
    renderPosture();
    return;
  }

  if (event.target.closest("[data-close-posture-detail]")) {
    postureDetailOpen = false;
    renderPosture();
    return;
  }

  if (event.target.closest("[data-posture-definition-toggle]")) {
    const button = tabContent.querySelector("[data-posture-definition-toggle]");
    button?.classList.add("is-pressed");
    setTimeout(() => button?.classList.remove("is-pressed"), 180);
    return;
  }

  const postureDetailStep = event.target.closest("[data-posture-detail-step]");
  if (postureDetailStep) {
    const visibleIssues = getVisiblePostureIssues();
    const currentVisibleIndex = visibleIssues.findIndex((item) => item.id === postureIssues[selectedPostureIndex]?.id);
    const nextVisibleIndex = currentVisibleIndex >= 0
      ? (currentVisibleIndex + Number(postureDetailStep.dataset.postureDetailStep) + visibleIssues.length) % visibleIssues.length
      : 0;
    postureTransitionFromView = postureView;
    selectedPostureIndex = postureIssues.indexOf(visibleIssues[nextVisibleIndex]);
    postureView = postureIssues[selectedPostureIndex].view;
    postureDetailOpen = true;
    postureDefinitionOpen = false;
    postureListNeedsAlign = true;
    renderPosture();
    return;
  }

  const girthIndex = event.target.closest("[data-girth-index], [data-girth-line]");
  if (girthIndex) {
    selectedGirthIndex = Number(girthIndex.dataset.girthIndex ?? girthIndex.dataset.girthLine);
    girthView = "front";
    if (girthScreen === "overview") {
      refreshGirthOverviewSelection();
    } else {
      renderGirth();
    }
    return;
  }

  const girthViewStep = event.target.closest("[data-girth-view-step]");
  if (girthViewStep) {
    girthArrowFlash = Number(girthViewStep.dataset.girthViewStep) < 0 ? "left" : "right";
    setTimeout(() => {
      if (girthArrowFlash === (Number(girthViewStep.dataset.girthViewStep) < 0 ? "left" : "right")) {
        girthArrowFlash = null;
        if (activeTab === "girth") renderGirth();
      }
    }, 1200);
    const views = ["front", "right", "back", "left"];
    const current = views.indexOf(girthView);
    girthTransitionFromView = girthView;
    girthView = views[(current + Number(girthViewStep.dataset.girthViewStep) + views.length) % views.length];
    if (girthScreen === "overview") {
      syncCurrentGirthViewers();
    } else {
      renderGirth();
    }
    return;
  }

  const girthViewButton = event.target.closest("[data-girth-view]");
  if (girthViewButton) {
    girthTransitionFromView = girthView;
    girthView = girthViewButton.dataset.girthView;
    renderGirth();
    return;
  }

  if (event.target.closest("[data-girth-compare]")) {
    girthScreen = girthScreen === "compare" ? "overview" : "compare";
    renderGirth();
    return;
  }

  const girthSegmentButton = event.target.closest("[data-girth-segment]");
  if (girthSegmentButton) {
    girthSegment = girthSegmentButton.dataset.girthSegment;
    girthView = "front";
    if (girthScreen === "overview") {
      const filteredItems = getVisibleGirthItems();
      if (!filteredItems.some((item) => girthItems.indexOf(item) === selectedGirthIndex)) {
        selectedGirthIndex = girthItems.indexOf(filteredItems[0] || girthItems[0]);
      }
      tabContent.querySelectorAll("[data-girth-segment]").forEach((button) => {
        button.classList.toggle("is-active", button.dataset.girthSegment === girthSegment);
      });
      const cards = tabContent.querySelector(".girth-cards");
      if (cards) {
        cards.innerHTML = filteredItems.map((item) => girthDataCard(item, girthItems.indexOf(item))).join("");
      }
      refreshGirthOverviewSelection();
    } else {
      renderGirth();
    }
    return;
  }

  const girthCompareModeButton = event.target.closest("[data-girth-compare-mode]");
  if (girthCompareModeButton) {
    girthCompareMode = girthCompareModeButton.dataset.girthCompareMode;
    renderGirth();
    return;
  }

  if (event.target.closest("[data-girth-date-toggle]")) {
    const menu = tabContent.querySelector("[data-girth-date-menu]");
    if (menu) menu.classList.toggle("is-open");
    return;
  }

  if (event.target.closest("[data-girth-metric-toggle]")) {
    const menu = tabContent.querySelector("[data-girth-metric-menu]");
    if (menu) menu.classList.toggle("is-open");
    return;
  }

  const girthDateOption = event.target.closest("[data-girth-date-value]");
  if (girthDateOption) {
    girthCompareIndex = girthHistoryDates.indexOf(girthDateOption.dataset.girthDateValue);
    renderGirth();
    return;
  }

  const girthMetricOption = event.target.closest("[data-girth-metric-value]");
  if (girthMetricOption) {
    selectedGirthIndex = Number(girthMetricOption.dataset.girthMetricValue);
    girthView = "front";
    renderGirth();
    return;
  }

  const girthCompareLine = event.target.closest("[data-girth-compare-line]");
  if (girthCompareLine) {
    selectedGirthIndex = Number(girthCompareLine.dataset.girthCompareLine);
    girthView = "front";
    renderGirth();
    return;
  }

  const girthFocusStep = event.target.closest("[data-girth-focus-step]");
  if (girthFocusStep) {
    selectedGirthIndex = (selectedGirthIndex + Number(girthFocusStep.dataset.girthFocusStep) + girthItems.length) % girthItems.length;
    girthView = "front";
    renderGirth();
    return;
  }

  const trendStep = event.target.closest("[data-trend-next]");
  if (trendStep) {
    selectedGirthIndex = (selectedGirthIndex + Number(trendStep.dataset.trendNext) + girthItems.length) % girthItems.length;
    girthView = "front";
    renderGirth();
    return;
  }

  const shoulderModeButton = event.target.closest("[data-shoulder-mode]");
  if (shoulderModeButton) {
    shoulderMode = shoulderModeButton.dataset.shoulderMode;
    selectedShoulderSide = "left";
    renderShoulder();
    return;
  }

  const shoulderSideButton = event.target.closest("[data-shoulder-side]");
  if (shoulderSideButton) {
    selectedShoulderSide = shoulderSideButton.dataset.shoulderSide;
    renderShoulder();
    return;
  }

  if (event.target.closest("[data-shoulder-history]")) {
    shoulderHistoryOpen = !shoulderHistoryOpen;
    renderShoulder();
    return;
  }

  if (event.target.closest("[data-shoulder-history-close]")) {
    shoulderHistoryOpen = false;
    renderShoulder();
    return;
  }

  if (event.target.closest("[data-shoulder-collapse]")) {
    shoulderConclusionOpen = !shoulderConclusionOpen;
    renderShoulder();
    return;
  }

});

function syncStaticScoreCard() {
  const staticScoreCard = document.querySelector(".score-card");
  if (!staticScoreCard) return;
  staticScoreCard.hidden = activeTab !== "composition";
  const dateToggle = staticScoreCard.querySelector("[data-composition-date-toggle]");
  const changeNode = staticScoreCard.querySelector("[data-composition-score-change]");
  if (dateToggle) dateToggle.textContent = `${compositionCompareDateLabel().replace(/-/g, ".").replace(" ", " ")}⌄`;
  if (changeNode) changeNode.textContent = compositionScoreChangeText();
  staticScoreCard.querySelectorAll("[data-composition-date-value]").forEach((button) => {
    button.classList.toggle("is-selected", Number(button.dataset.compositionDateValue) === compositionCompareIndex);
  });
}

document.querySelectorAll("[data-close-modal]").forEach((node) => {
  node.addEventListener("click", () => {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
  });
});

document.querySelector("[data-prev-card]").addEventListener("click", () => {
  activeMetricIndex = (activeMetricIndex - 1 + modalItems.length) % modalItems.length;
  updateModal(modalItems[activeMetricIndex]);
});

document.querySelector("[data-next-card]").addEventListener("click", () => {
  activeMetricIndex = (activeMetricIndex + 1) % modalItems.length;
  updateModal(modalItems[activeMetricIndex]);
});

document.addEventListener("click", (event) => {
  if (event.target.closest("[data-composition-date-toggle]")) {
    document.querySelector("[data-composition-date-menu]")?.classList.toggle("is-open");
    return;
  }

  const compositionDateOption = event.target.closest("[data-composition-date-value]");
  if (compositionDateOption) {
    compositionCompareIndex = Number(compositionDateOption.dataset.compositionDateValue);
    document.querySelector("[data-composition-date-menu]")?.classList.remove("is-open");
    syncStaticScoreCard();
    if (activeTab === "composition") renderComposition();
    return;
  }

  const openCompositionDateMenu = document.querySelector("[data-composition-date-menu].is-open");
  if (openCompositionDateMenu && !event.target.closest("[data-composition-date-menu]")) {
    openCompositionDateMenu.classList.remove("is-open");
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    reportMenuOpen = false;
    renderReportTabs();
    userPopoverOpen = false;
    syncUserPopover();
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
  }
});

document.addEventListener("click", (event) => {
  if (!reportMenuOpen || event.target.closest("#reportTabs")) return;
  reportMenuOpen = false;
  renderReportTabs();
});

window.addEventListener("resize", syncOverlayFrames);
window.addEventListener("scroll", syncOverlayFrames, { passive: true });

renderTab();
syncStaticScoreCard();
syncOverlayFrames();
