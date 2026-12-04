import { en } from "./lang.js";

export const profile = {
  name: "陈越",
  latin: "Yue Chen",
  title: en ? "Yue Chen · Portfolio" : "Yue Chen 全画像",
  // Her personal 小红书 account 三向箔, not the science channel 人类观察员.
  xhs: "https://www.rednote.com/user/profile/5f170c4e0000000001004b9e",
};

// Scene slots: where each camp stands and where the visitor stops in front of it.
export const categories = [
  { id: "business", name: en ? "Business" : "业务实践", short: en ? "Tea Stall" : "茶饮铺", position: [-6.7, 3.4], arrival: [-5.4, 4.9], color: "#f07a4b" },
  { id: "ai", name: en ? "AI Workflows" : "AI 工作流", short: en ? "AI Workshop" : "AI 工坊", position: [6.6, 3], arrival: [5, 4.6], color: "#2fa37c" },
  { id: "expression", name: en ? "Writing & Photos" : "文字与影像", short: en ? "Photo Cabin" : "影像小屋", position: [5.4, -5.8], arrival: [4, -4.3], color: "#8a4f8f" },
  { id: "global", name: en ? "Global View" : "全球视角", short: en ? "Lookout" : "瞭望台", position: [-5.9, -5.8], arrival: [-4.4, -4.2], color: "#2f6fc4" },
];

export const themes = {
  forest: {
    name: "森屿",
    english: "FOREST ISLAND",
    caption: en ? "Start from a single user choice." : "从用户的一个选择出发。",
    accent: "#3f7761",
    water: "#54bdc5",
    background: "#d5eef0",
  },
  desert: {
    name: "沙洲",
    english: "DESERT OASIS",
    caption: en ? "What to keep, and what to re-test under new conditions." : "什么值得保留，什么换条件再测。",
    accent: "#aa6d3e",
    water: "#9bcfd0",
    background: "#f3e1cc",
  },
  ocean: {
    name: "浅海",
    english: "OCEAN GARDEN",
    caption: en ? "In a new market, first understand a different choice." : "换一个市场，先理解另一种选择。",
    accent: "#527ea4",
    water: "#5a9fc5",
    background: "#dce7f6",
  },
};
