"use client";

import { useMemo, useRef, useState } from "react";

type ViewKey = "home" | "risk" | "regulatory" | "case" | "profile" | "ai";
type AiEntryTask = "group-risk-report" | "full-action-plan";
type RightPanelTab = "risk" | "policy" | "penalty";

function getInitialAiEntryTask() {
  if (typeof window === "undefined") return null;
  const task = new URLSearchParams(window.location.search).get("task");
  return task === "group-risk-report" || task === "full-action-plan" ? task : null;
}

const riskCategories = [
  ["网络安全风险", "1,286"],
  ["云计算风险", "685"],
  ["第三方风险", "967"],
  ["数据安全风险", "743"],
  ["AI与新兴技术风险", "532"],
  ["系统与运营风险", "654"],
  ["合规与治理风险", "398"],
  ["其他风险", "297"],
];

const regions = [
  ["全球", "2,458"],
  ["欧洲", "856"],
  ["北美", "658"],
  ["亚太", "680"],
  ["拉丁美洲", "123"],
  ["中东非洲", "98"],
];

const riskEvents = [
  ["2024-07", "全球云服务中断事件导致多家银行交易系统不可用", "全球", "云计算", "高"],
  ["2023-11", "某欧洲银行云服务商数据链路隐患致敏感数据访问中断", "欧洲", "数据可用性", "高"],
  ["2023-06", "某亚洲银行因云成本浪费导致IT预算超支", "亚太", "成本管理", "中"],
];

const watchItems = [
  ["EU", "DORA (EU) - ICT第三方风险管理", "2025-01-17", "高影响"],
  ["SG", "MAS TRM - Technology Risk Management", "2024-12-10", "高影响"],
  ["HK", "HKMA C-RAF - 第三方风险管理", "2024-10-25", "中影响"],
  ["US", "FFIEC - 第三方风险管理指南", "2024-09-30", "中影响"],
];

const policyItems = [
  {
    region: "EU",
    title: "DORA - 数字运营韧性法案（监管技术标准更新）",
    subtitle: "Digital Operational Resilience Act - RTS on ICT Third-party Risk Management",
    date: "2026-06-28",
    tags: ["监管政策", "ICT第三方风险", "第三方管理"],
    level: "高影响",
  },
  {
    region: "EU",
    title: "EBA Guidelines on ICT and Security Risk Management",
    subtitle: "欧洲银行管理局ICT安全与风险管理指引",
    date: "2026-06-10",
    tags: ["监管指引", "ICT风险管理", "网络安全"],
    level: "中高影响",
  },
  {
    region: "UK",
    title: "PRA Supervisory Statement SS2/25",
    subtitle: "英国审慎监管局运营韧性监管声明",
    date: "2026-05-20",
    tags: ["监管通知", "运营韧性", "重要业务服务"],
    level: "中高影响",
  },
  {
    region: "SG",
    title: "MAS Notice 633 - Technology Risk Management",
    subtitle: "新加坡金融管理局科技风险管理通知",
    date: "2026-05-15",
    tags: ["监管通知", "科技风险管理", "云计算"],
    level: "中影响",
  },
  {
    region: "HK",
    title: "HKMA Circular - Cyber Resilience Framework Update",
    subtitle: "香港金管局网络韧性框架更新",
    date: "2026-05-05",
    tags: ["监管通知", "网络韧性", "事件管理"],
    level: "中影响",
  },
];

type EnforcementCase = {
  id: string;
  title: string;
  institution: string;
  regulator: string;
  region: string;
  reason: string;
  date: string;
  amount: string;
  amountValue: number;
  level: "高风险" | "中风险" | "低风险";
  categories: string[];
  overview: string;
  violationFacts: string[];
  legalBasis: string[];
  rootCauses: string[];
  rectification: string[];
};

const baseEnforcementCases: EnforcementCase[] = [
  {
    id: "EU-2026-0087",
    title: "ICT第三方风险管理缺陷处罚案例",
    institution: "某欧洲大型银行",
    regulator: "ECB",
    region: "欧洲",
    reason: "ICT第三方风险管理缺陷",
    date: "2026-06-18",
    amount: "€5,200,000",
    amountValue: 5200000,
    level: "高风险",
    categories: ["第三方风险", "云计算风险", "运营韧性"],
    overview: "监管发现该机构未能对关键ICT第三方服务商建立完整台账、退出计划和持续监测机制，影响欧洲子行重要业务服务韧性。",
    violationFacts: ["关键ICT第三方服务未纳入集团级风险偏好监测", "合同审计权、分包披露和退出条款证据不足", "重大服务异常升级报告路径不清晰"],
    legalBasis: ["DORA ICT第三方风险管理要求", "EBA ICT and Security Risk Management Guidelines", "ECB科技风险现场检查口径"],
    rootCauses: ["治理机制不足", "职责分工不清", "供应商持续监测薄弱"],
    rectification: ["补齐关键ICT第三方台账", "重签高风险供应商合同条款", "提交退出演练和韧性测试报告"],
  },
  {
    id: "UK-2026-0061",
    title: "关键系统外包治理不足处罚案例",
    institution: "某德国银行",
    regulator: "FCA",
    region: "欧洲",
    reason: "云服务合同管理不足",
    date: "2026-05-27",
    amount: "€3,800,000",
    amountValue: 3800000,
    level: "高风险",
    categories: ["第三方风险", "云计算风险", "IT治理", "事件报告"],
    overview: "该机构云服务外包合同缺少关键服务水平、审计权和退出安排，监管要求其补充外包治理证据链。",
    violationFacts: ["云合同SLA与重要业务服务恢复目标不匹配", "供应商分包穿透管理不足", "退出计划未完成可执行性测试"],
    legalBasis: ["PRA Operational Resilience要求", "FCA Outsourcing and Third Party Risk Management指引"],
    rootCauses: ["合同管理不足", "采购与科技职责边界不清", "业务连续性测试缺失"],
    rectification: ["更新云服务合同模板", "建立供应商分包审批机制", "完成云退出演练"],
  },
  {
    id: "US-2026-0042",
    title: "重大ICT事件报告延迟处罚案例",
    institution: "某法国银行",
    regulator: "OCC",
    region: "欧洲",
    reason: "重大ICT事件报告延迟",
    date: "2026-04-12",
    amount: "€2,750,000",
    amountValue: 2750000,
    level: "中风险",
    categories: ["事件报告", "运营韧性", "IT治理"],
    overview: "监管认定该机构在重大ICT事件识别、升级和跨区域报告流程中存在延迟，影响集团级事件响应效率。",
    violationFacts: ["事件分级规则未覆盖关键外包系统", "监管报告时限缺少自动提醒", "事件证据留存不完整"],
    legalBasis: ["DORA重大ICT事件报告要求", "FFIEC事件响应管理要求"],
    rootCauses: ["事件流程断点", "系统告警与合规报告未联动", "一线升级职责不清"],
    rectification: ["重建重大ICT事件分级矩阵", "上线监管报告时限提醒", "开展跨区域事件演练"],
  },
  {
    id: "SG-2026-0028",
    title: "第三方风险评估不足处罚案例",
    institution: "某意大利银行",
    regulator: "MAS",
    region: "亚太",
    reason: "第三方风险评估不足",
    date: "2026-03-21",
    amount: "€1,950,000",
    amountValue: 1950000,
    level: "中风险",
    categories: ["第三方风险", "数据安全", "网络安全"],
    overview: "该机构对关键技术供应商的准入尽调、年度复评和数据访问控制审查不足，监管要求补充持续监测机制。",
    violationFacts: ["关键供应商尽调材料不完整", "数据访问权限复核频率不足", "供应商风险评级未及时更新"],
    legalBasis: ["MAS Technology Risk Management Notice", "第三方风险持续监测要求"],
    rootCauses: ["供应商评估标准不统一", "数据权限复核薄弱", "复评流程缺少负责人"],
    rectification: ["重做高风险供应商尽调", "建立数据访问季度复核", "更新供应商风险评级模型"],
  },
  {
    id: "HK-2026-0015",
    title: "ICT风险治理不足处罚案例",
    institution: "某保险集团",
    regulator: "HKMA",
    region: "亚太",
    reason: "ICT风险治理不足",
    date: "2026-02-09",
    amount: "€1,500,000",
    amountValue: 1500000,
    level: "低风险",
    categories: ["IT治理", "运营韧性", "网络安全"],
    overview: "监管发现该集团ICT风险治理框架与海外机构执行标准不一致，董事会监督证据和控制台账需要补强。",
    violationFacts: ["ICT风险偏好指标未覆盖区域机构", "控制执行证据缺少统一口径", "董事会科技风险报告不完整"],
    legalBasis: ["HKMA C-RAF网络韧性框架", "ICT治理与董事会监督要求"],
    rootCauses: ["集团治理标准不一致", "控制证据管理薄弱", "区域报告口径不统一"],
    rectification: ["统一ICT风险控制台账", "补充董事会科技风险报告", "完成区域机构差距评估"],
  },
  {
    id: "EU-2026-0009",
    title: "网络安全控制不足处罚案例",
    institution: "某欧洲银行集团",
    regulator: "EIOPA",
    region: "欧洲",
    reason: "网络安全控制不足",
    date: "2026-01-15",
    amount: "€950,000",
    amountValue: 950000,
    level: "中风险",
    categories: ["网络安全", "数据安全", "IT治理"],
    overview: "该机构网络边界、漏洞修复和安全监测控制存在缺口，监管要求强化持续监测和整改闭环。",
    violationFacts: ["高危漏洞修复超过内部SLA", "网络边界策略复核不足", "安全事件留痕不完整"],
    legalBasis: ["EBA ICT安全风险管理指引", "欧洲网络韧性监管要求"],
    rootCauses: ["技术控制不足", "漏洞治理闭环薄弱", "安全监测覆盖不足"],
    rectification: ["缩短高危漏洞修复周期", "补齐网络策略复核证据", "完善安全事件留痕"],
  },
];

const caseRegionPlan = [
  ["欧洲", 138],
  ["北美", 98],
  ["亚太", 84],
  ["中东非洲", 60],
] as const;

const generatedRiskTypes = ["IT治理", "网络安全", "数据安全", "第三方风险", "云计算风险", "运营韧性", "事件报告"];
const generatedReasons = ["ICT风险治理不足", "网络安全控制不足", "数据访问控制缺陷", "第三方风险评估不足", "云服务合同管理不足", "业务连续性测试不足", "重大ICT事件报告延迟"];
const generatedRegulators: Record<string, string[]> = {
  欧洲: ["EBA", "ECB", "FCA", "PRA", "EIOPA"],
  北美: ["OCC", "Federal Reserve", "FFIEC", "SEC"],
  亚太: ["MAS", "HKMA", "APRA"],
  中东非洲: ["DFSA", "FSB", "Basel Committee"],
};

function formatEuroAmount(value: number) {
  return `€${value.toLocaleString("en-US")}`;
}

function generateCaseDate(index: number) {
  const date = new Date("2026-07-10T00:00:00");
  date.setDate(date.getDate() - index * 2);
  return date.toISOString().slice(0, 10);
}

function createGeneratedCase(index: number, region: string): EnforcementCase {
  const riskType = generatedRiskTypes[index % generatedRiskTypes.length];
  const secondaryType = generatedRiskTypes[(index + 2) % generatedRiskTypes.length];
  const reason = generatedReasons[index % generatedReasons.length];
  const regulatorOptions = generatedRegulators[region] ?? ["Basel Committee"];
  const regulator = regulatorOptions[index % regulatorOptions.length];
  const level: EnforcementCase["level"] = index < 74 ? "高风险" : index < 299 ? "中风险" : "低风险";
  const amountValue = (level === "高风险" ? 2200000 : level === "中风险" ? 980000 : 360000) + (index % 19) * 85000;
  const yearSerial = String(9000 - index).padStart(4, "0");
  const prefix = region === "欧洲" ? "EU" : region === "北美" ? "NA" : region === "亚太" ? "AP" : "ME";

  return {
    id: `${prefix}-2026-${yearSerial}`,
    title: `${reason}处罚案例`,
    institution: `某${region}金融机构${(index % 12) + 1}`,
    regulator,
    region,
    reason,
    date: generateCaseDate(index),
    amount: formatEuroAmount(amountValue),
    amountValue,
    level,
    categories: Array.from(new Set([riskType, secondaryType, index % 3 === 0 ? "第三方风险" : "IT治理"])),
    overview: `监管发现该机构在${reason.replace("不足", "").replace("缺陷", "")}方面存在控制缺口，相关问题影响${region}业务的科技风险治理和合规报告质量。`,
    violationFacts: [`${reason}相关制度执行证据不足`, "关键控制未形成持续监测闭环", "整改责任和报告路径不够清晰"],
    legalBasis: [`${regulator}科技风险监管要求`, "金融机构ICT治理与运营韧性管理要求"],
    rootCauses: ["治理机制不足", index % 2 === 0 ? "职责分工不清" : "技术控制不足", "持续监测薄弱"],
    rectification: ["补齐控制执行证据", "完善责任矩阵和升级路径", "提交阶段性整改报告"],
  };
}

function buildEnforcementCases() {
  const generated: EnforcementCase[] = [];
  let generatedIndex = 0;
  caseRegionPlan.forEach(([region, count]) => {
    Array.from({ length: count }).forEach(() => {
      generated.push(createGeneratedCase(generatedIndex, region));
      generatedIndex += 1;
    });
  });
  return [...baseEnforcementCases, ...generated].sort((a, b) => b.date.localeCompare(a.date));
}

const enforcementCases = buildEnforcementCases();

type CaseContext = {
  caseId?: string;
  region?: string;
  regulation?: string;
  regulator?: string;
  riskType?: string;
};

const intelligenceItems = [
  "欧盟DORA第三方ICT监管技术标准已进入执行窗口",
  "亚太监管机构强化云服务集中度和退出计划要求",
  "近期IT治理处罚集中于三道防线职责不清",
  "海外机构重大ICT事件报告时限要求趋严",
  "云服务供应商集中风险纳入集团级风险偏好",
];

type RiskLibraryRecord = {
  id: string;
  name: string;
  englishName: string;
  level: string;
  score: number;
  updateDate: string;
  views: number;
  caseCount: number;
  description: string;
  causes: string[];
  impacts: Array<[string, string, string]>;
  events: string[][];
  controls: string[][];
  trends: string[][];
  relatedRisks: string[][];
  watch: string[][];
  recommendations: string[][];
  trendPoints: number[];
};

type RegulatoryPolicy = {
  id: string;
  region: string;
  regionCode: string;
  regulator: string;
  contentType: string;
  topic: string;
  effectiveStatus: string;
  publishDate: string;
  effectiveDate: string;
  title: string;
  englishTitle: string;
  applicableInstitutions: string;
  impactLevel: string;
  summary: string;
  keyPoints: string[];
  relatedCaseIds: string[];
};

const riskLibraryData: Record<string, RiskLibraryRecord> = {
  网络安全风险: {
    id: "TR-2026-000118",
    name: "高级持续性网络攻击风险",
    englishName: "Advanced Persistent Cyber Attack Risk",
    level: "高风险",
    score: 88,
    updateDate: "2026-07-12",
    views: 3128,
    caseCount: 31,
    description: "外部攻击组织针对金融机构持续渗透，可能造成核心系统中断、敏感信息泄露和监管通报风险。",
    causes: ["外部攻击组织持续渗透", "身份与访问控制薄弱", "安全监测覆盖不足", "漏洞修复不及时"],
    impacts: [["财务影响", "4.3/5", "86%"], ["运营影响", "4.7/5", "94%"], ["声誉影响", "4.5/5", "90%"], ["合规影响", "4.2/5", "84%"]],
    events: [["2026-07", "欧洲机构勒索软件攻击导致核心系统中断", "欧洲", "网络安全", "高"], ["2026-06", "北美银行钓鱼邮件导致员工账号泄露", "北美", "身份访问", "高"], ["2026-05", "亚太第三方系统漏洞被攻击者利用", "亚太", "第三方风险", "中"]],
    controls: [["零信任访问控制", "预防性控制", "科技管理部", "持续", "较高"], ["红蓝对抗演练", "检测性控制", "安全运营中心", "季度", "中"], ["高危漏洞修复SLA", "纠正性控制", "基础设施团队", "每周", "中高"]],
    trends: [["攻击链条复杂度上升", "同业关注高", "未来12个月持续上升", "AI识别显示身份攻击和供应链攻击为主要驱动"], ["网络韧性监管趋严", "同业关注高", "跨境机构报告压力增加", "监管处罚更关注事件报告时效"]],
    relatedRisks: [["第三方风险", "88%", "高风险", "查看详情"], ["数据安全风险", "82%", "高风险", "查看详情"], ["系统与运营风险", "74%", "高风险", "查看详情"]],
    watch: [["EU", "DORA - ICT事件报告与网络韧性要求", "2026-06-28", "高影响"], ["US", "FFIEC Cybersecurity Assessment Tool", "2026-05-18", "中高影响"], ["HK", "HKMA C-RAF 网络韧性评估框架", "2026-04-30", "中影响"], ["SG", "MAS Cyber Hygiene Notice", "2026-03-20", "中影响"]],
    recommendations: [["推荐操作", "开展红蓝对抗与渗透测试", "科技管理部", "1个月", "高"], ["推荐操作", "强化零信任访问控制", "科技管理部", "2个月", "高"], ["推荐操作", "建立重大网络事件响应机制", "安全运营中心", "1个月", "高"], ["推荐操作", "缩短高危漏洞修复周期", "基础设施团队", "2周", "中高"], ["推荐操作", "加强安全运营中心持续监测", "安全运营中心", "持续", "高"]],
    trendPoints: [24, 28, 34, 38, 42, 49, 58, 64, 70, 77, 83, 90],
  },
  云计算风险: {
    id: "TR-2026-000125",
    name: "云服务集中风险",
    englishName: "Cloud Service Concentration Risk",
    level: "高风险",
    score: 85,
    updateDate: "2026-07-10",
    views: 2356,
    caseCount: 23,
    description: "银行过度依赖单一云服务提供商，可能导致在服务中断、供应商重大故障或合同终止等情况下，造成业务连续性受损、数据不可用或成本大幅上升等风险。",
    causes: ["对单一云服务商依赖", "缺乏多云或混合云策略", "供应商锁定效应", "退出机制不足"],
    impacts: [["财务影响", "4.2/5", "84%"], ["运营影响", "4.6/5", "92%"], ["声誉影响", "3.8/5", "76%"], ["合规影响", "4.1/5", "82%"]],
    events: riskEvents,
    controls: [["供应商集中度限额", "预防性控制", "风险管理部", "月度", "中"], ["云退出演练", "恢复性控制", "科技管理部", "半年", "中高"], ["云合同SLA监控", "检测性控制", "采购管理部", "持续", "中"]],
    trends: [["云服务集中度监管关注上升", "同业关注高", "未来12个月持续升温", "AI趋势识别显示欧洲与亚太监管关注度最高"], ["多云和退出计划成为重点", "同业关注中高", "大型银行加速治理整改", "合同和可迁移性条款是主要缺口"]],
    relatedRisks: [["第三方风险", "91%", "高风险", "查看详情"], ["系统与运营风险", "79%", "高风险", "查看详情"], ["数据安全风险", "64%", "高风险", "查看详情"]],
    watch: watchItems,
    recommendations: [["推荐操作", "开展云服务商集中度评估", "科技管理部", "2周", "高"], ["推荐操作", "制定多云或混合云策略", "科技管理部", "2个月", "中高"], ["推荐操作", "建立供应商退出计划", "风险管理部", "2个月", "中高"], ["推荐操作", "定期开展业务连续性演练", "运营管理部", "3个月", "中高"], ["推荐操作", "加强云服务合同与SLA监控", "采购管理部", "1个月", "高"]],
    trendPoints: [6, 21, 21, 17, 26, 43, 52, 48, 56, 78, 86, 91],
  },
  第三方风险: {
    id: "TR-2026-000136",
    name: "关键科技供应商依赖风险",
    englishName: "Critical Technology Third-Party Dependency Risk",
    level: "高风险",
    score: 87,
    updateDate: "2026-07-08",
    views: 2794,
    caseCount: 28,
    description: "关键科技服务外包和分包链条复杂，供应商治理不足可能影响重要业务服务连续性和监管问责。",
    causes: ["关键服务外包集中", "供应商风险评估不足", "分包链条不透明", "合同审计权和退出条款不足"],
    impacts: [["财务影响", "4.0/5", "80%"], ["运营影响", "4.7/5", "94%"], ["声誉影响", "4.1/5", "82%"], ["合规影响", "4.5/5", "90%"]],
    events: [["2026-07", "欧洲供应商运维权限缺口触发监管关注", "欧洲", "第三方风险", "高"], ["2026-06", "亚太支付外包商服务中断影响交易处理", "亚太", "外包管理", "高"], ["2026-05", "北美机构分包商台账缺失被监管点名", "北美", "供应商管理", "中"]],
    controls: [["关键供应商清单", "治理控制", "采购管理部", "月度", "中高"], ["供应商分层评估", "预防性控制", "风险管理部", "季度", "中"], ["分包商穿透识别", "检测性控制", "合规管理部", "季度", "中"]],
    trends: [["第三方穿透监管持续强化", "同业关注高", "未来12个月处罚案例增加", "AI摘要显示合同审计权和退出条款是高频缺口"], ["关键供应商集中度上升", "同业关注高", "监管会要求集团级台账", "海外机构需统一标准"]],
    relatedRisks: [["云计算风险", "91%", "高风险", "查看详情"], ["合规与治理风险", "83%", "中高风险", "查看详情"], ["网络安全风险", "76%", "高风险", "查看详情"]],
    watch: [["EU", "DORA ICT第三方风险管理技术标准", "2026-06-28", "高影响"], ["UK", "PRA Outsourcing and Third Party Risk", "2026-05-20", "中高影响"], ["SG", "MAS TRM 第三方服务管理要求", "2026-05-15", "中影响"], ["US", "OCC Third-Party Relationships Guidance", "2026-04-21", "中高影响"]],
    recommendations: [["推荐操作", "建立关键第三方供应商清单", "采购管理部", "2周", "高"], ["推荐操作", "开展供应商分层风险评估", "风险管理部", "1个月", "高"], ["推荐操作", "加强分包商穿透识别", "合规管理部", "2个月", "中高"], ["推荐操作", "完善合同审计权与退出条款", "法律合规部", "2个月", "中高"], ["推荐操作", "建立第三方持续监测机制", "科技管理部", "持续", "高"]],
    trendPoints: [18, 24, 32, 39, 45, 52, 59, 63, 70, 76, 82, 88],
  },
  数据安全风险: {
    id: "TR-2026-000142",
    name: "敏感数据泄露与滥用风险",
    englishName: "Sensitive Data Leakage and Misuse Risk",
    level: "高风险",
    score: 84,
    updateDate: "2026-07-09",
    views: 2188,
    caseCount: 19,
    description: "敏感客户数据在采集、传输、存储和跨境使用中保护不足，可能导致泄露、滥用和监管处罚。",
    causes: ["数据分类分级不足", "权限管理不严格", "数据传输和存储保护不足", "异常数据访问监控缺失"],
    impacts: [["财务影响", "4.1/5", "82%"], ["运营影响", "3.9/5", "78%"], ["声誉影响", "4.6/5", "92%"], ["合规影响", "4.7/5", "94%"]],
    events: [["2026-07", "跨境数据传输链路触发合规复核", "香港", "数据安全", "中"], ["2026-06", "北美机构权限配置错误导致批量数据暴露", "北美", "访问权限", "高"], ["2026-05", "欧洲银行数据脱敏规则缺失被监管关注", "欧洲", "数据保护", "中"]],
    controls: [["数据分类分级", "治理控制", "数据管理部", "半年", "中"], ["敏感数据访问审批", "预防性控制", "科技管理部", "持续", "中高"], ["异常访问监控", "检测性控制", "安全运营中心", "持续", "中"]],
    trends: [["数据跨境监管趋严", "同业关注高", "未来12个月检查频率上升", "AI摘要显示访问权限和数据留痕为主要问题"], ["隐私保护和脱敏要求提高", "同业关注中高", "监管将关注全链路保护", "海外机构需强化本地法规映射"]],
    relatedRisks: [["网络安全风险", "82%", "高风险", "查看详情"], ["合规与治理风险", "77%", "中高风险", "查看详情"], ["AI与新兴技术风险", "66%", "中高风险", "查看详情"]],
    watch: [["EU", "GDPR与DORA数据保护协同要求", "2026-06-18", "高影响"], ["HK", "HKMA 数据安全与跨境管理通告", "2026-05-22", "中影响"], ["US", "SEC Customer Data Safeguarding Rule", "2026-04-19", "中高影响"], ["SG", "MAS Data Risk Management Advisory", "2026-03-30", "中影响"]],
    recommendations: [["推荐操作", "完善数据分类分级体系", "数据管理部", "1个月", "高"], ["推荐操作", "强化敏感数据访问控制", "科技管理部", "2周", "高"], ["推荐操作", "建立数据泄露监测机制", "安全运营中心", "1个月", "高"], ["推荐操作", "加强数据加密与脱敏", "科技管理部", "2个月", "中高"], ["推荐操作", "定期开展权限清理", "运营管理部", "月度", "中高"]],
    trendPoints: [12, 18, 27, 33, 41, 50, 58, 62, 69, 74, 80, 86],
  },
  AI与新兴技术风险: {
    id: "TR-2026-000151",
    name: "生成式人工智能治理风险",
    englishName: "Generative AI Governance Risk",
    level: "中高风险",
    score: 78,
    updateDate: "2026-07-07",
    views: 1652,
    caseCount: 12,
    description: "生成式AI在业务流程中快速应用，若治理边界、模型验证和输出复核不足，可能引发合规、模型和声誉风险。",
    causes: ["AI使用边界不明确", "模型输出缺乏验证", "训练数据来源不透明", "模型偏差和幻觉风险"],
    impacts: [["财务影响", "3.5/5", "70%"], ["运营影响", "3.8/5", "76%"], ["声誉影响", "4.2/5", "84%"], ["合规影响", "4.0/5", "80%"]],
    events: [["2026-07", "欧洲机构AI客服输出错误引发客户投诉", "欧洲", "AI治理", "中"], ["2026-06", "北美模型训练数据来源被合规审查", "北美", "模型风险", "中"], ["2026-05", "亚太机构生成式AI使用边界不清被要求整改", "亚太", "新兴技术", "中"]],
    controls: [["AI使用审批", "治理控制", "科技管理部", "持续", "中"], ["模型输出人工复核", "检测性控制", "业务部门", "持续", "中"], ["训练数据来源登记", "治理控制", "数据管理部", "季度", "中"]],
    trends: [["AI监管框架加速成形", "同业关注高", "未来12个月治理要求细化", "AI摘要显示生成式AI使用规范和数据来源是重点"], ["模型风险纳入科技风险管理", "同业关注中高", "集团级治理框架成为必选项", "海外机构需同步本地监管差异"]],
    relatedRisks: [["数据安全风险", "66%", "高风险", "查看详情"], ["合规与治理风险", "74%", "中高风险", "查看详情"], ["网络安全风险", "58%", "高风险", "查看详情"]],
    watch: [["EU", "EU AI Act 金融机构高风险AI管理要求", "2026-06-12", "高影响"], ["US", "Federal Reserve AI Model Risk Statement", "2026-05-16", "中高影响"], ["SG", "MAS FEAT Principles Update", "2026-04-26", "中影响"], ["HK", "HKMA AI Governance Guidance", "2026-03-18", "中影响"]],
    recommendations: [["推荐操作", "建立集团AI治理框架", "科技管理部", "2个月", "高"], ["推荐操作", "制定生成式AI使用规范", "合规管理部", "1个月", "高"], ["推荐操作", "开展模型风险评估", "风险管理部", "2个月", "中高"], ["推荐操作", "建立人工复核机制", "业务部门", "1个月", "中高"], ["推荐操作", "加强训练数据和输出监控", "数据管理部", "持续", "中高"]],
    trendPoints: [8, 14, 19, 28, 35, 43, 50, 58, 66, 73, 79, 84],
  },
  系统与运营风险: {
    id: "TR-2026-000163",
    name: "关键系统中断风险",
    englishName: "Critical System Disruption Risk",
    level: "高风险",
    score: 82,
    updateDate: "2026-07-06",
    views: 1984,
    caseCount: 17,
    description: "关键交易、支付和清算系统存在单点故障或容灾不足时，可能造成业务处理中断和监管报告事件。",
    causes: ["系统架构单点故障", "容灾能力不足", "变更管理不规范", "应急响应机制不完善"],
    impacts: [["财务影响", "3.9/5", "78%"], ["运营影响", "4.8/5", "96%"], ["声誉影响", "4.0/5", "80%"], ["合规影响", "3.9/5", "78%"]],
    events: [["2026-07", "某亚洲商业银行核心交易批处理延迟", "亚太", "系统运营", "中"], ["2026-06", "欧洲清算接口变更失败导致服务降级", "欧洲", "变更管理", "高"], ["2026-05", "北美机构容灾切换耗时超过监管预期", "北美", "运营韧性", "中"]],
    controls: [["关键系统清单", "治理控制", "科技管理部", "季度", "中高"], ["容灾切换测试", "恢复性控制", "运营管理部", "半年", "中"], ["变更审批复核", "预防性控制", "科技管理部", "持续", "中高"]],
    trends: [["运营韧性成为核心监管主题", "同业关注高", "未来12个月演练要求增强", "AI摘要显示恢复时间和变更管理是主要短板"], ["关键业务服务映射更细", "同业关注中高", "跨区域一致性要求提高", "海外机构需统一韧性标准"]],
    relatedRisks: [["云计算风险", "79%", "高风险", "查看详情"], ["第三方风险", "72%", "高风险", "查看详情"], ["合规与治理风险", "68%", "中高风险", "查看详情"]],
    watch: [["EU", "DORA 数字运营韧性测试要求", "2026-06-28", "高影响"], ["UK", "PRA Operational Resilience Statement", "2026-05-20", "中高影响"], ["AP", "APRA CPS 230 Operational Risk Management", "2026-04-15", "中高影响"], ["SG", "MAS Business Continuity Management Guidelines", "2026-03-11", "中影响"]],
    recommendations: [["推荐操作", "识别关键业务和关键系统", "运营管理部", "1个月", "高"], ["推荐操作", "开展容灾切换测试", "科技管理部", "2个月", "高"], ["推荐操作", "加强系统变更管理", "科技管理部", "持续", "中高"], ["推荐操作", "完善业务连续性计划", "运营管理部", "2个月", "中高"], ["推荐操作", "定期开展应急演练", "运营管理部", "季度", "中高"]],
    trendPoints: [15, 20, 28, 30, 39, 45, 54, 60, 67, 72, 78, 83],
  },
  合规与治理风险: {
    id: "TR-2026-000174",
    name: "信息科技风险治理职责不清风险",
    englishName: "IT Risk Governance Accountability Risk",
    level: "中高风险",
    score: 76,
    updateDate: "2026-07-05",
    views: 1436,
    caseCount: 14,
    description: "科技风险治理职责、三道防线和海外机构管理标准不清，可能导致整改责任悬空和监管问责。",
    causes: ["董事会和高级管理层监督不足", "三道防线职责不清", "风险偏好未覆盖科技风险", "海外机构管理标准不统一"],
    impacts: [["财务影响", "3.4/5", "68%"], ["运营影响", "3.7/5", "74%"], ["声誉影响", "3.9/5", "78%"], ["合规影响", "4.4/5", "88%"]],
    events: [["2026-07", "欧洲机构三道防线职责边界不清被监管关注", "欧洲", "治理问责", "中"], ["2026-06", "北美机构科技风险偏好指标缺失", "北美", "风险偏好", "中"], ["2026-05", "亚太海外机构管理标准不一致引发整改", "亚太", "海外管理", "中"]],
    controls: [["治理职责矩阵", "治理控制", "风险管理部", "半年", "中"], ["科技风险偏好指标", "治理控制", "风险管理部", "季度", "中"], ["管理层报告机制", "检测性控制", "科技管理部", "月度", "中高"]],
    trends: [["治理问责要求强化", "同业关注中高", "未来12个月检查更关注职责证据", "AI摘要显示董事会监督和三道防线分工是高频问题"], ["海外机构一致性监管增强", "同业关注中", "集团统一标准成为重点", "跨境政策映射压力上升"]],
    relatedRisks: [["第三方风险", "83%", "高风险", "查看详情"], ["AI与新兴技术风险", "74%", "中高风险", "查看详情"], ["数据安全风险", "77%", "高风险", "查看详情"]],
    watch: [["EU", "EBA ICT Governance Guidelines", "2026-06-10", "中高影响"], ["US", "OCC Operational Risk Governance Bulletin", "2026-05-12", "中影响"], ["HK", "HKMA Technology Risk Governance Circular", "2026-04-06", "中影响"], ["SG", "MAS Board Accountability for TRM", "2026-03-01", "中影响"]],
    recommendations: [["推荐操作", "明确集团科技风险治理职责", "风险管理部", "1个月", "高"], ["推荐操作", "完善三道防线分工", "风险管理部", "2个月", "中高"], ["推荐操作", "建立科技风险偏好指标", "风险管理部", "2个月", "中高"], ["推荐操作", "加强海外机构统一管理", "海外机构管理部", "持续", "中高"], ["推荐操作", "建立管理层定期报告机制", "科技管理部", "月度", "中"]],
    trendPoints: [10, 16, 22, 27, 34, 38, 45, 51, 57, 63, 69, 75],
  },
  其他风险: {
    id: "TR-2026-000190",
    name: "新兴科技综合风险",
    englishName: "Emerging Technology Composite Risk",
    level: "中风险",
    score: 68,
    updateDate: "2026-07-04",
    views: 986,
    caseCount: 8,
    description: "量子计算、区块链、开放银行接口等新兴技术快速演进，可能带来治理、合规和运营管理不确定性。",
    causes: ["技术成熟度不足", "监管要求快速变化", "内部管理经验有限", "跨部门协同不足"],
    impacts: [["财务影响", "3.0/5", "60%"], ["运营影响", "3.3/5", "66%"], ["声誉影响", "3.2/5", "64%"], ["合规影响", "3.6/5", "72%"]],
    events: [["2026-07", "开放银行接口权限校验缺口被发现", "全球", "开放接口", "中"], ["2026-06", "虚拟资产系统对接流程被要求复核", "亚太", "新兴技术", "中"], ["2026-05", "量子安全迁移规划不足引发审计关注", "欧洲", "加密治理", "低"]],
    controls: [["新兴技术准入评估", "治理控制", "科技管理部", "季度", "中"], ["监管动态跟踪", "检测性控制", "合规管理部", "月度", "中"], ["跨部门评审机制", "治理控制", "创新管理部", "持续", "中"]],
    trends: [["新兴技术监管边界逐步清晰", "同业关注中", "未来12个月试点治理增多", "AI摘要显示开放接口和量子安全为重点"], ["行业标准正在形成", "同业关注中", "银行将加强准入评估", "需要建立跨部门治理机制"]],
    relatedRisks: [["AI与新兴技术风险", "69%", "中高风险", "查看详情"], ["数据安全风险", "62%", "高风险", "查看详情"], ["合规与治理风险", "58%", "中高风险", "查看详情"]],
    watch: [["GL", "FSB Emerging Technology Risk Note", "2026-06-01", "中影响"], ["US", "NIST Quantum Readiness Guidance", "2026-05-01", "中影响"], ["EU", "EBA Innovation Risk Statement", "2026-04-01", "中影响"], ["SG", "MAS Open API Security Advisory", "2026-03-01", "中影响"]],
    recommendations: [["推荐操作", "建立新兴技术准入评估机制", "创新管理部", "1个月", "中高"], ["推荐操作", "跟踪重点监管动态", "合规管理部", "月度", "中"], ["推荐操作", "开展开放接口安全评估", "科技管理部", "2个月", "中高"], ["推荐操作", "制定量子安全迁移路线", "科技管理部", "3个月", "中"], ["推荐操作", "建立跨部门评审机制", "创新管理部", "持续", "中"]],
    trendPoints: [8, 12, 16, 22, 29, 33, 39, 45, 50, 57, 62, 68],
  },
};

const regulatoryRegionOptions = ["全球", "欧洲", "北美", "亚太", "中东非洲"];
const regulatorOptions = ["全部监管机构", "EBA", "ESMA", "EIOPA", "ECB", "PRA", "FCA", "OCC", "Federal Reserve", "FFIEC", "SEC", "HKMA", "MAS", "APRA", "Basel Committee", "FSB", "NIST", "ISO", "DFSA"];
const contentTypeOptions = ["全部类型", "监管政策", "监管指引", "监管通知", "技术标准", "咨询文件", "监管通报"];
const sidebarContentTypeOptions = ["监管政策", "监管指引", "监管通知", "处罚案例"];
const sidebarStatusOptions = ["全部", "即将生效", "已生效", "已失效"];
const topicOptions = ["全部主题", "ICT风险管理", "网络安全", "第三方风险", "云计算风险", "数据安全", "人工智能治理", "运营韧性", "事件报告", "外包管理", "访问权限管理"];
const statusOptions = ["全部状态", "即将生效", "已生效", "已失效", "征求意见中"];
const publishDateOptions = ["全部时间", "近30天", "近3个月", "近6个月", "近1年", "2026年", "2025年", "自定义日期范围"];

const regulatoryPolicies: RegulatoryPolicy[] = [
  {
    id: "dora-rts",
    region: "欧洲",
    regionCode: "EU",
    regulator: "EBA",
    contentType: "技术标准",
    topic: "第三方风险",
    effectiveStatus: "即将生效",
    publishDate: "2026-06-28",
    effectiveDate: "2026-07-17",
    title: "DORA - 数字运营韧性法案（监管技术标准更新）",
    englishTitle: "Digital Operational Resilience Act - RTS on ICT Third-party Risk Management",
    applicableInstitutions: "欧盟金融机构及其ICT第三方服务提供商",
    impactLevel: "高影响",
    summary: "要求金融机构建立ICT第三方风险治理、合同管理、退出策略和运营韧性测试机制。",
    keyPoints: ["核心监管要求：建立关键ICT第三方台账和退出计划", "责任部门：科技管理部、风险管理部、采购管理部", "影响系统：云平台、支付清算、核心交易系统", "实施优先级：高", "对海外机构的影响：欧洲子行需优先完成差距分析"],
    relatedCaseIds: ["EU-2026-0087", "UK-2026-0061", "US-2026-0042", "SG-2026-0028", "HK-2026-0015"],
  },
  {
    id: "eba-ict-security",
    region: "欧洲",
    regionCode: "EU",
    regulator: "EBA",
    contentType: "监管指引",
    topic: "ICT风险管理",
    effectiveStatus: "已生效",
    publishDate: "2026-06-10",
    effectiveDate: "2026-06-30",
    title: "EBA Guidelines on ICT and Security Risk Management",
    englishTitle: "EBA Guidelines on ICT and Security Risk Management",
    applicableInstitutions: "欧盟银行、支付机构和投资服务机构",
    impactLevel: "中高影响",
    summary: "强调ICT治理、信息安全、变更管理和业务连续性管理的全流程控制要求。",
    keyPoints: ["核心监管要求：强化ICT治理和安全风险管理框架", "责任部门：科技管理部、安全运营中心", "影响系统：身份访问、网络安全、关键应用", "实施优先级：中高", "对海外机构的影响：需统一安全控制和报告口径"],
    relatedCaseIds: ["EU-2026-0009", "HK-2026-0015"],
  },
  {
    id: "pra-ss225",
    region: "欧洲",
    regionCode: "UK",
    regulator: "PRA",
    contentType: "监管通知",
    topic: "运营韧性",
    effectiveStatus: "征求意见中",
    publishDate: "2026-05-20",
    effectiveDate: "2026-09-01",
    title: "PRA Supervisory Statement SS2/25",
    englishTitle: "PRA Supervisory Statement on Operational Resilience",
    applicableInstitutions: "英国银行、保险集团及重要服务提供商",
    impactLevel: "中高影响",
    summary: "关注重要业务服务识别、影响容忍度设置和韧性测试证据。",
    keyPoints: ["核心监管要求：建立重要业务服务和影响容忍度", "责任部门：运营管理部、风险管理部", "影响系统：关键交易、客户服务、清算接口", "实施优先级：中高", "对海外机构的影响：英国机构需提交韧性测试证据"],
    relatedCaseIds: ["UK-2026-0061", "EU-2026-0087"],
  },
  {
    id: "fca-resilience",
    region: "欧洲",
    regionCode: "UK",
    regulator: "FCA",
    contentType: "监管指引",
    topic: "外包管理",
    effectiveStatus: "已生效",
    publishDate: "2026-04-12",
    effectiveDate: "2026-05-01",
    title: "FCA Operational Resilience Guidance",
    englishTitle: "FCA Guidance on Outsourcing and Operational Resilience",
    applicableInstitutions: "英国金融机构及外包服务提供商",
    impactLevel: "中影响",
    summary: "要求金融机构对外包安排、关键供应商和恢复能力建立持续监测。",
    keyPoints: ["核心监管要求：外包服务持续监测与恢复安排", "责任部门：采购管理部、运营管理部", "影响系统：外包运营平台、客户服务系统", "实施优先级：中", "对海外机构的影响：英国分支需补充外包证据链"],
    relatedCaseIds: ["UK-2026-0061"],
  },
  {
    id: "ffiec-handbook",
    region: "北美",
    regionCode: "US",
    regulator: "FFIEC",
    contentType: "监管指引",
    topic: "网络安全",
    effectiveStatus: "已生效",
    publishDate: "2026-05-18",
    effectiveDate: "2026-06-01",
    title: "FFIEC IT Examination Handbook Update",
    englishTitle: "FFIEC Information Technology Examination Handbook Update",
    applicableInstitutions: "美国银行、信用合作社和金融服务机构",
    impactLevel: "中高影响",
    summary: "更新网络安全、访问权限、事件响应和第三方服务检查重点。",
    keyPoints: ["核心监管要求：强化网络安全和访问权限检查", "责任部门：安全运营中心、科技管理部", "影响系统：身份访问、网络边界、日志平台", "实施优先级：中高", "对海外机构的影响：北美机构需补强检查底稿"],
    relatedCaseIds: ["US-2026-0042", "EU-2026-0009"],
  },
  {
    id: "occ-third-party",
    region: "北美",
    regionCode: "US",
    regulator: "OCC",
    contentType: "监管政策",
    topic: "第三方风险",
    effectiveStatus: "已生效",
    publishDate: "2026-04-21",
    effectiveDate: "2026-05-20",
    title: "OCC Third-Party Relationships Guidance",
    englishTitle: "OCC Guidance on Third-Party Relationships",
    applicableInstitutions: "美国全国性银行和联邦储蓄机构",
    impactLevel: "中高影响",
    summary: "要求银行对关键第三方开展尽调、合同约束、持续监测和退出管理。",
    keyPoints: ["核心监管要求：关键第三方全生命周期管理", "责任部门：采购管理部、风险管理部", "影响系统：云服务、支付外包、数据处理平台", "实施优先级：中高", "对海外机构的影响：北美分支需完善供应商档案"],
    relatedCaseIds: ["US-2026-0042", "EU-2026-0087"],
  },
  {
    id: "fed-resilience",
    region: "北美",
    regionCode: "US",
    regulator: "Federal Reserve",
    contentType: "监管通报",
    topic: "运营韧性",
    effectiveStatus: "即将生效",
    publishDate: "2026-03-30",
    effectiveDate: "2026-08-01",
    title: "Federal Reserve Operational Resilience Guidance",
    englishTitle: "Federal Reserve Guidance on Operational Resilience",
    applicableInstitutions: "大型银行控股公司和系统重要性机构",
    impactLevel: "中影响",
    summary: "关注关键业务服务、恢复能力和董事会监督证据。",
    keyPoints: ["核心监管要求：关键业务服务恢复能力证明", "责任部门：运营管理部、董事会办公室", "影响系统：清算、客户服务、交易平台", "实施优先级：中", "对海外机构的影响：北美机构需纳入集团韧性框架"],
    relatedCaseIds: ["US-2026-0042"],
  },
  {
    id: "mas-trm",
    region: "亚太",
    regionCode: "SG",
    regulator: "MAS",
    contentType: "监管通知",
    topic: "云计算风险",
    effectiveStatus: "已生效",
    publishDate: "2026-05-15",
    effectiveDate: "2026-06-15",
    title: "MAS Notice 633 - Technology Risk Management",
    englishTitle: "MAS Technology Risk Management Notice",
    applicableInstitutions: "新加坡持牌银行和金融机构",
    impactLevel: "中影响",
    summary: "强化科技风险治理、云外包持续监控和退出计划要求。",
    keyPoints: ["核心监管要求：云外包持续监测和退出安排", "责任部门：科技管理部、采购管理部", "影响系统：云平台、身份访问、外包系统", "实施优先级：中高", "对海外机构的影响：新加坡机构需补充TRM执行证据"],
    relatedCaseIds: ["SG-2026-0028", "UK-2026-0061"],
  },
  {
    id: "hkma-craf",
    region: "亚太",
    regionCode: "HK",
    regulator: "HKMA",
    contentType: "监管指引",
    topic: "网络安全",
    effectiveStatus: "已生效",
    publishDate: "2026-05-05",
    effectiveDate: "2026-06-01",
    title: "HKMA Circular - Cyber Resilience Framework Update",
    englishTitle: "HKMA Cyber Resilience Assessment Framework Update",
    applicableInstitutions: "香港认可机构和金融集团",
    impactLevel: "中影响",
    summary: "更新网络韧性自评、渗透测试和事件响应管理要求。",
    keyPoints: ["核心监管要求：网络韧性评估和安全测试", "责任部门：安全运营中心、科技管理部", "影响系统：网络边界、安全监控、事件响应平台", "实施优先级：中", "对海外机构的影响：香港机构需更新C-RAF自评"],
    relatedCaseIds: ["HK-2026-0015", "EU-2026-0009"],
  },
  {
    id: "apra-cps230",
    region: "亚太",
    regionCode: "AP",
    regulator: "APRA",
    contentType: "监管政策",
    topic: "运营韧性",
    effectiveStatus: "即将生效",
    publishDate: "2026-04-15",
    effectiveDate: "2026-07-01",
    title: "APRA CPS 230 Operational Risk Management",
    englishTitle: "APRA CPS 230 Operational Risk Management",
    applicableInstitutions: "澳大利亚审慎监管机构覆盖金融机构",
    impactLevel: "中高影响",
    summary: "要求重要运营风险、关键服务提供商和业务连续性计划形成闭环管理。",
    keyPoints: ["核心监管要求：关键服务提供商和业务连续性管理", "责任部门：运营管理部、采购管理部", "影响系统：外包系统、支付清算、客户服务", "实施优先级：中高", "对海外机构的影响：澳洲机构需更新CPS 230合规包"],
    relatedCaseIds: ["SG-2026-0028", "UK-2026-0061"],
  },
  {
    id: "basel-operational",
    region: "全球",
    regionCode: "GL",
    regulator: "Basel Committee",
    contentType: "监管政策",
    topic: "ICT风险管理",
    effectiveStatus: "已生效",
    publishDate: "2026-03-12",
    effectiveDate: "2026-04-01",
    title: "Basel Committee Principles for Operational Resilience",
    englishTitle: "Basel Committee Principles for Operational Resilience",
    applicableInstitutions: "跨国银行集团和系统重要性金融机构",
    impactLevel: "中高影响",
    summary: "提供运营韧性、科技风险治理和跨境监管协调的全球原则。",
    keyPoints: ["核心监管要求：运营韧性和科技风险治理原则", "责任部门：集团风险管理部、科技管理部", "影响系统：关键业务服务和集团级平台", "实施优先级：中高", "对海外机构的影响：作为全球统一治理基线"],
    relatedCaseIds: ["EU-2026-0087", "US-2026-0042", "SG-2026-0028"],
  },
  {
    id: "dfsa-tech-risk",
    region: "中东非洲",
    regionCode: "ME",
    regulator: "DFSA",
    contentType: "咨询文件",
    topic: "ICT风险管理",
    effectiveStatus: "征求意见中",
    publishDate: "2026-02-20",
    effectiveDate: "2026-10-01",
    title: "DFSA Technology Risk Management Consultation",
    englishTitle: "DFSA Consultation on Technology Risk Management",
    applicableInstitutions: "中东非洲区域银行和金融服务机构",
    impactLevel: "中影响",
    summary: "就科技风险治理、云服务和网络事件报告提出区域监管框架建议。",
    keyPoints: ["核心监管要求：科技风险治理和云服务管理", "责任部门：中东非洲区域机构、科技管理部", "影响系统：云平台、网络安全、事件报告", "实施优先级：中", "对海外机构的影响：区域分支需提前准备咨询反馈"],
    relatedCaseIds: ["EU-2026-0087", "HK-2026-0015"],
  },
];

const POLICIES_PER_PAGE = 4;

function getRegionPolicyCount(region: string) {
  return (region === "全球" ? regulatoryPolicies.length : regulatoryPolicies.filter((item) => item.region === region).length).toLocaleString();
}

function getPolicyContentTypeCount(contentType: string) {
  return regulatoryPolicies.filter((item) => item.contentType === contentType).length.toLocaleString();
}

function getPolicyStatusCount(status: string) {
  return (status === "全部" ? regulatoryPolicies.length : regulatoryPolicies.filter((item) => item.effectiveStatus === status).length).toLocaleString();
}

function isPolicyWithinDateFilter(policy: RegulatoryPolicy, filter: string, startDate: string, endDate: string) {
  if (filter === "全部时间") return true;
  const published = new Date(`${policy.publishDate}T00:00:00`);
  const now = new Date("2026-07-13T00:00:00");
  if (filter === "2026年") return policy.publishDate.startsWith("2026");
  if (filter === "2025年") return policy.publishDate.startsWith("2025");
  if (filter === "自定义日期范围") {
    if (!startDate && !endDate) return true;
    const start = new Date(`${startDate || "1900-01-01"}T00:00:00`);
    const end = new Date(`${endDate || "2999-12-31"}T23:59:59`);
    return published >= start && published <= end;
  }
  const days = filter === "近30天" ? 30 : filter === "近3个月" ? 92 : filter === "近6个月" ? 183 : 365;
  const cutoff = new Date(now);
  cutoff.setDate(now.getDate() - days);
  return published >= cutoff && published <= now;
}

const CASES_PER_PAGE = 6;
const caseRegionOptions = ["全球", "欧洲", "北美", "亚太", "中东非洲"];
const caseRiskTypeOptions = ["全部", "IT治理", "网络安全", "数据安全", "第三方风险", "云计算风险", "运营韧性", "事件报告"];
const caseRiskLevelOptions = ["全部", "高风险", "中风险", "低风险"];
const casePeriodOptions = ["近30天", "近3个月", "近1年", "近3年", "全部时间"];

type CaseFilters = {
  region: string;
  riskType: string;
  riskLevel: string;
  period: string;
};

function normalizeCaseRegion(region?: string) {
  if (!region || region === "全球") return "全球";
  if (region === "香港" || region === "新加坡" || region === "澳大利亚") return "亚太";
  return caseRegionOptions.includes(region) ? region : "全球";
}

function normalizeCaseRiskType(riskType?: string) {
  if (!riskType) return "全部";
  if (caseRiskTypeOptions.includes(riskType)) return riskType;
  if (riskType.includes("ICT") || riskType.includes("科技")) return "IT治理";
  if (riskType.includes("外包")) return "第三方风险";
  return "全部";
}

function getInitialCaseFilters(caseContext: CaseContext): CaseFilters {
  return {
    region: normalizeCaseRegion(caseContext.region),
    riskType: normalizeCaseRiskType(caseContext.riskType),
    riskLevel: "全部",
    period: "近3年",
  };
}

function isCaseWithinPeriod(item: EnforcementCase, period: string) {
  if (period === "全部时间") return true;
  const days = period === "近30天" ? 30 : period === "近3个月" ? 92 : period === "近1年" ? 365 : 1096;
  const now = new Date("2026-07-13T00:00:00");
  const cutoff = new Date(now);
  cutoff.setDate(now.getDate() - days);
  const date = new Date(`${item.date}T00:00:00`);
  return date >= cutoff && date <= now;
}

function filterCases(cases: EnforcementCase[], filters: CaseFilters, keyword = "") {
  const normalizedKeyword = keyword.trim().toLowerCase();
  return cases.filter((item) => {
    const regionMatch = filters.region === "全球" || item.region === filters.region;
    const riskTypeMatch = filters.riskType === "全部" || item.categories.includes(filters.riskType);
    const riskLevelMatch = filters.riskLevel === "全部" || item.level === filters.riskLevel;
    const dateMatch = isCaseWithinPeriod(item, filters.period);
    const keywordMatch = !normalizedKeyword || [item.id, item.title, item.institution, item.regulator, item.reason, item.region, ...item.categories]
      .join(" ")
      .toLowerCase()
      .includes(normalizedKeyword);
    return regionMatch && riskTypeMatch && riskLevelMatch && dateMatch && keywordMatch;
  });
}

function getRiskRegionAliases(region: string) {
  if (region === "欧洲") return ["欧洲", "EU", "UK", "英国", "欧盟"];
  if (region === "北美") return ["北美", "US", "美国", "加拿大"];
  if (region === "亚太") return ["亚太", "香港", "新加坡", "澳大利亚", "HK", "SG", "AP", "APRA", "亚洲"];
  if (region === "中东非洲") return ["中东非洲", "中东", "非洲", "ME", "DFSA"];
  if (region === "拉丁美洲") return ["拉丁美洲", "LATAM", "巴西", "墨西哥"];
  return [region];
}

function riskRowMatchesRegion(row: string[], region: string) {
  if (region === "全球") return true;
  const text = row.join(" ");
  return getRiskRegionAliases(region).some((alias) => text.includes(alias));
}

function getPaginationItems(currentPage: number, totalPages: number, maxVisiblePages = 7): Array<number | "..."> {
  if (totalPages <= 7) return Array.from({ length: totalPages }, (_, index) => index + 1);
  if (maxVisiblePages <= 5) {
    if (currentPage <= 2) return [1, 2, 3, "...", totalPages];
    if (currentPage >= totalPages - 1) return [1, "...", totalPages - 2, totalPages - 1, totalPages];
    return [1, "...", currentPage, "...", totalPages];
  }
  if (currentPage <= 3) return [1, 2, 3, 4, 5, "...", totalPages];
  if (currentPage >= totalPages - 2) return [1, "...", totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
  return [1, "...", currentPage - 2, currentPage - 1, currentPage, currentPage + 1, currentPage + 2, "...", totalPages];
}

function formatCaseAmountTotal(value: number) {
  if (value >= 1000000000) return `€${(value / 1000000000).toFixed(2)}B`;
  if (value >= 1000000) return `€${(value / 1000000).toFixed(1)}M`;
  return formatEuroAmount(value);
}

function RiskRadarLogo() {
  return (
    <div className="brand-mark" aria-hidden="true">
      <span>R</span>
    </div>
  );
}

function FlagBadge({ code }: { code: string }) {
  return <span className={`flag flag-${code.toLowerCase()}`}>{code}</span>;
}

function TopBar({
  activeView,
  setActiveView,
}: {
  activeView: ViewKey;
  setActiveView: (view: ViewKey) => void;
}) {
  const navItems = useMemo(
    () => [
      ["首页", "home"],
      ["风险库", "risk"],
      ["监管合规", "regulatory"],
      ["处罚案例", "case"],
      ["风险画像", "profile"],
      ["AI助手", "ai"],
    ],
    [],
  );

  return (
    <header className="topbar">
      <div className="brand">
        <RiskRadarLogo />
        <div>
          <strong>全球金融机构信息科技风险雷达</strong>
          <span>Global Financial Institutions IT Risk Radar</span>
        </div>
      </div>
      <nav className="nav" aria-label="主导航">
        {navItems.map(([label, key]) => {
          const selected = key === activeView;
          return (
            <button
              className={selected ? "active" : ""}
              key={key}
              onClick={() => setActiveView(key as ViewKey)}
              type="button"
            >
              {label}
            </button>
          );
        })}
      </nav>
      <div className="header-tools">
        <label className="global-search">
          <span>搜索</span>
          <input placeholder="搜索风险、案例、政策等..." />
        </label>
        <button className="icon-button" type="button" aria-label="通知">
          <span>12</span>
        </button>
        <button className="user-button" type="button">
          您好，管理员
        </button>
      </div>
    </header>
  );
}

function RiskLibraryView({
  setActiveView,
  setCaseContext,
}: {
  setActiveView: (view: ViewKey) => void;
  setCaseContext: (context: CaseContext) => void;
}) {
  const riskTableScrollRef = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] = useState("云计算风险");
  const [activeRegion, setActiveRegion] = useState("全球");
  const [activeTab, setActiveTab] = useState("典型事件");
  const [riskKeyword, setRiskKeyword] = useState("");
  const riskBase = riskLibraryData[activeCategory] ?? riskLibraryData["云计算风险"];
  const regionPrefix = activeRegion === "全球" ? "全球" : activeRegion;
  const regionOffset = Math.max(0, regions.findIndex(([name]) => name === activeRegion)) * 117;
  const activeRisk = {
    ...riskBase,
    views: riskBase.views + regionOffset,
    events: riskBase.events.map(([date, title, area, tag, level], index) => [
      date,
      activeRegion === "全球" ? title : `${regionPrefix}${title.replace(/^(欧洲|北美|亚太|香港|全球|某)/, "")}`,
      activeRegion === "全球" ? area : activeRegion,
      tag,
      level,
    ]),
    watch: riskBase.watch.map(([flag, title, date, level], index) => {
      if (activeRegion === "欧洲") return [["EU", "DORA / EBA - ICT与第三方风险监管更新", date, "高影响"], ["UK", "PRA / FCA - 运营韧性与外包管理", "2026-05-20", "中高影响"], ["EU", "ECB - 重要银行科技风险现场检查", "2026-04-25", "中影响"], ["EU", "EIOPA - 数字韧性监管协调要求", "2026-03-18", "中影响"]][index] ?? [flag, title, date, level];
      if (activeRegion === "北美") return [["US", "OCC - 第三方关系与科技风险管理", "2026-04-21", "中高影响"], ["US", "FFIEC - IT Examination Handbook", "2026-05-18", "中高影响"], ["US", "Federal Reserve - Operational Resilience", "2026-03-30", "中影响"], ["US", "SEC - Customer Data Safeguarding", "2026-04-19", "中影响"]][index] ?? [flag, title, date, level];
      if (activeRegion === "亚太") return [["HK", "HKMA - Cyber Resilience Framework", "2026-05-05", "中影响"], ["SG", "MAS TRM - Technology Risk Management", "2026-05-15", "中影响"], ["AP", "APRA CPS 230 Operational Risk Management", "2026-04-15", "中高影响"], ["SG", "MAS - 云外包持续监控要求", "2026-03-30", "中影响"]][index] ?? [flag, title, date, level];
      return [flag, title, date, level];
    }),
    recommendations: riskBase.recommendations.map(([phase, item, owner, due, priority], index) => [
      phase,
      activeRegion === "全球" ? item : index === 0 ? `${activeRegion}机构：${item}` : item,
      owner,
      due,
      priority,
    ]),
    trendPoints: riskBase.trendPoints.map((point, index) => Math.min(96, point + (activeRegion === "全球" ? 0 : index % 3) * 2)),
  };
  const riskRowsByTab: Record<string, string[][]> = {
    典型事件: riskBase.events,
    监管关注: activeRisk.watch.map(([flag, title, date, level]) => [flag, title, `${activeRegion}监管要求`, level, date]),
    控制措施: activeRisk.controls,
    行业趋势: activeRisk.trends.map(([trend, attention, judgement, summary]) => [trend, attention, judgement, summary, "中"]),
    相关风险: activeRisk.relatedRisks.map(([name, relation, level, action]) => [name, relation, "关联风险", level, action]),
  };
  const normalizedRiskKeyword = riskKeyword.toLowerCase().trim();
  const filteredRiskRowsByTab = Object.fromEntries(Object.entries(riskRowsByTab).map(([tab, rows]) => [
    tab,
    rows.filter((row) => {
      const regionMatch = tab === "典型事件" || tab === "监管关注" ? riskRowMatchesRegion(row, activeRegion) : true;
      const keywordMatch = !normalizedRiskKeyword || row.join("").toLowerCase().includes(normalizedRiskKeyword);
      return regionMatch && keywordMatch;
    }),
  ])) as Record<string, string[][]>;
  const riskTabLabels = Object.entries(filteredRiskRowsByTab).map(([tab, rows]) => [tab, rows.length] as const);
  const displayedRiskRows = filteredRiskRowsByTab[activeTab] ?? [];
  const resetRiskTableScroll = () => requestAnimationFrame(() => {
    const node = riskTableScrollRef.current;
    if (!node) return;
    node.scrollTop = 0;
    node.scrollLeft = 0;
  });

  return (
    <main className="workspace three-column risk-workspace">
      <aside className="sidebar">
        <div className="sidebar-title">
          <strong>全球信息科技风险库</strong>
          <span>Global IT Risk Database</span>
        </div>

        <section>
          <h3>风险分类</h3>
          <div className="filter-list">
            {riskCategories.map(([name, count]) => (
              <button className={name === activeCategory ? "selected" : ""} key={name} onClick={() => {
                setActiveCategory(name);
                resetRiskTableScroll();
              }} type="button">
                <span>{name}</span>
                <em>{count}</em>
              </button>
            ))}
          </div>
        </section>

        <section>
          <h3>地区筛选</h3>
          <div className="world-map" aria-label="全球风险分布示意">
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>
          <div className="check-list">
            {regions.map(([name, count]) => (
              <label key={name}>
                <input checked={name === activeRegion} onChange={() => {
                  setActiveRegion((current) => current === name && name !== "全球" ? "全球" : name);
                  resetRiskTableScroll();
                }} type="checkbox" />
                <span>{name}</span>
                <em>{count}</em>
              </label>
            ))}
          </div>
        </section>
      </aside>

      <section className="main-stack">
        <div className="search-panel">
          <label>
            <span>AI风险智能搜索</span>
            <input onChange={(event) => {
              setRiskKeyword(event.target.value);
              resetRiskTableScroll();
            }} placeholder="请输入风险关键词，例如：云服务集中风险、数据跨境等" value={riskKeyword} />
          </label>
          <button type="button">检索</button>
        </div>

        <div className="risk-detail card">
          <article>
            <div className="section-heading">
              <i />
              <h2>风险详情</h2>
            </div>
            <span className="mini-label">知识编号</span>
            <div className="title-row">
              <h1>{activeRisk.name}</h1>
              <span className="danger-pill">{activeRisk.level}</span>
            </div>
            <p className="english">{activeRisk.englishName}</p>
            <dl className="meta-row">
              <div>
                <dt>风险ID</dt>
                <dd>{activeRisk.id}</dd>
              </div>
              <div>
                <dt>更新日期</dt>
                <dd>{activeRisk.updateDate}</dd>
              </div>
              <div>
                <dt>浏览量</dt>
                <dd>{activeRisk.views.toLocaleString()}</dd>
              </div>
              <div>
                <dt>关联处罚案例</dt>
                <dd>
                  <button
                    className="link-button"
                    onClick={() => {
                      setCaseContext({ region: activeRegion, riskType: activeCategory });
                      setActiveView("case");
                    }}
                    type="button"
                  >
                    {activeRisk.caseCount}例
                  </button>
                </dd>
              </div>
            </dl>

            <h3>风险描述</h3>
            <p>{activeRisk.description}</p>

            <h3>主要成因</h3>
            <ul className="bullet-list">
              {activeRisk.causes.map((cause) => <li key={cause}>{cause}</li>)}
            </ul>
          </article>

          <aside className="score-panel">
            <div className="section-heading">
              <i />
              <h2>风险等级</h2>
            </div>
            <div className="gauge" aria-label={`风险等级${activeRisk.score}分`}>
              <div className="gauge-ring">
                <span>{activeRisk.score}</span>
              </div>
              <div className="gauge-labels">
                <em>低</em>
                <strong>{activeRisk.level}</strong>
                <em>高</em>
              </div>
            </div>
            <h3>影响维度</h3>
            {activeRisk.impacts.map(([name, score, width]) => (
              <div className="metric" key={name}>
                <div>
                  <span>{name}</span>
                  <strong>{score}</strong>
                </div>
                <i>
                  <b style={{ width }} />
                </i>
              </div>
            ))}
          </aside>
        </div>

        <div className="table-card card">
          <div className="tabs">
            {riskTabLabels.map(([tab, count]) => (
              <button className={activeTab === tab ? "active" : ""} key={tab} onClick={() => {
                setActiveTab(tab);
                resetRiskTableScroll();
              }} type="button">
                {tab}（{count}）
              </button>
            ))}
          </div>
          <div className="risk-table-frame" ref={riskTableScrollRef}>
            <div className="risk-list">
              {displayedRiskRows.length === 0 ? (
                <div className="risk-empty-row">暂无符合当前筛选条件的数据</div>
              ) : displayedRiskRows.map(([date, title, area, tag, level]) => (
                <button
                  className="risk-row"
                  key={`${activeTab}-${title}`}
                  onClick={() => {
                    if (activeTab === "监管关注") setActiveView("regulatory");
                    if (activeTab === "相关风险" && riskLibraryData[date]) setActiveCategory(date);
                  }}
                  type="button"
                >
                  <span className="risk-cell">{date}</span>
                  <span className="risk-cell">{title}</span>
                  <span className="risk-cell">
                    <span className="soft-tag" title={area}>{area}</span>
                  </span>
                  <span className="risk-cell">
                    <span className="soft-tag strong" title={tag}>{tag}</span>
                  </span>
                  <span className="risk-cell risk-level-cell">
                    <span className={level === "高" ? "risk-high" : "risk-mid"}>{level}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>
          <div className="risk-table-footer">
            <span>共 {displayedRiskRows.length} 条</span>
          </div>
        </div>
      </section>

      <aside className="insight-stack">
        <section className="card">
          <div className="section-heading">
            <i />
            <h2>风险趋势分析</h2>
          </div>
          <h3>{activeRisk.name}趋势（近12个月）</h3>
          <div className="line-chart">
            {activeRisk.trendPoints.map((height, index) => (
              <i key={`${height}-${index}`} style={{ height: `${height}%` }} />
            ))}
          </div>
        </section>

        <section className="card">
          <div className="section-heading">
            <i />
            <h2>相关监管关注</h2>
          </div>
          <div className="watch-list">
            {activeRisk.watch.map(([flag, title, date, level]) => (
              <button key={title} onClick={() => setActiveView("regulatory")} type="button">
                <FlagBadge code={flag} />
                <strong>{title}</strong>
                <span>{date}</span>
                <em>{level}</em>
              </button>
            ))}
          </div>
        </section>

        <section className="card recommendation">
          <div className="section-heading">
            <i />
            <h2>推荐操作</h2>
          </div>
          {activeRisk.recommendations.map(([phase, item, owner, due, priority], index, list) => (
            <div className="recommendation-item" key={`${phase}-${item}`}>
              {(index === 0 || list[index - 1][0] !== phase) && <h3>{phase}</h3>}
              <p>{item}</p>
              <span>{owner} · {due} · 优先级{priority}</span>
            </div>
          ))}
          <div className="recommendation-actions">
            <button type="button">生成整改计划</button>
            <button type="button">加入风险清单</button>
          </div>
        </section>
      </aside>
    </main>
  );
}

function RegulatoryView({
  setActiveView,
  setCaseContext,
}: {
  setActiveView: (view: ViewKey) => void;
  setCaseContext: (context: CaseContext) => void;
}) {
  const [activeRegion, setActiveRegion] = useState("欧洲");
  const [activePolicyId, setActivePolicyId] = useState("dora-rts");
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState({
    regulator: "全部监管机构",
    contentType: "全部类型",
    topic: "全部主题",
    status: "全部状态",
    publishDate: "全部时间",
    startDate: "",
    endDate: "",
  });
  const [selectedSidebarContentTypes, setSelectedSidebarContentTypes] = useState<string[]>(sidebarContentTypeOptions);
  const [selectedSidebarStatuses, setSelectedSidebarStatuses] = useState<string[]>(["全部"]);
  const regionalPolicies = activeRegion === "全球" ? regulatoryPolicies : regulatoryPolicies.filter((item) => item.region === activeRegion);
  const availableRegulators = ["全部监管机构", ...Array.from(new Set(regionalPolicies.map((item) => item.regulator)))];
  const filteredPolicies = regionalPolicies.filter((item) => {
    const sidebarTypeMatch = selectedSidebarContentTypes.length === sidebarContentTypeOptions.length
      || selectedSidebarContentTypes.includes(item.contentType);
    const sidebarStatusMatch = selectedSidebarStatuses.includes("全部")
      || selectedSidebarStatuses.includes(item.effectiveStatus);
    const regulatorMatch = filters.regulator === "全部监管机构" || item.regulator === filters.regulator;
    const typeMatch = filters.contentType === "全部类型" || item.contentType === filters.contentType;
    const topicMatch = filters.topic === "全部主题" || item.topic === filters.topic;
    const statusMatch = filters.status === "全部状态" || item.effectiveStatus === filters.status;
    const dateMatch = isPolicyWithinDateFilter(item, filters.publishDate, filters.startDate, filters.endDate);
    return sidebarTypeMatch && sidebarStatusMatch && regulatorMatch && typeMatch && topicMatch && statusMatch && dateMatch;
  });
  const policyTotalPages = Math.ceil(filteredPolicies.length / POLICIES_PER_PAGE);
  const safePolicyPage = policyTotalPages === 0 ? 1 : Math.min(currentPage, policyTotalPages);
  const pagedPolicies = filteredPolicies.slice((safePolicyPage - 1) * POLICIES_PER_PAGE, safePolicyPage * POLICIES_PER_PAGE);
  const activePolicy = filteredPolicies.find((item) => item.id === activePolicyId) ?? pagedPolicies[0] ?? filteredPolicies[0] ?? regionalPolicies[0] ?? regulatoryPolicies[0];
  const hasPolicyResults = filteredPolicies.length > 0;
  const relatedCases = hasPolicyResults ? activePolicy.relatedCaseIds
    .map((id) => enforcementCases.find((item) => item.id === id))
    .filter((item): item is (typeof enforcementCases)[number] => Boolean(item)) : [];
  const updateFilter = (key: keyof typeof filters, value: string) => {
    setFilters((current) => ({ ...current, [key]: value }));
    setCurrentPage(1);
    setActivePolicyId("");
  };
  const resetFilters = () => {
    setFilters({ regulator: "全部监管机构", contentType: "全部类型", topic: "全部主题", status: "全部状态", publishDate: "全部时间", startDate: "", endDate: "" });
    setSelectedSidebarContentTypes(sidebarContentTypeOptions);
    setSelectedSidebarStatuses(["全部"]);
    setCurrentPage(1);
    setActivePolicyId("");
  };
  const toggleSidebarContentType = (name: string) => {
    setSelectedSidebarContentTypes((current) => current.includes(name) ? current.filter((item) => item !== name) : [...current, name]);
    setCurrentPage(1);
    setActivePolicyId("");
  };
  const toggleSidebarStatus = (name: string) => {
    setSelectedSidebarStatuses((current) => {
      if (name === "全部") return ["全部"];
      const withoutAll = current.filter((item) => item !== "全部");
      const next = withoutAll.includes(name) ? withoutAll.filter((item) => item !== name) : [...withoutAll, name];
      return next.length === 0 ? ["全部"] : next;
    });
    setCurrentPage(1);
    setActivePolicyId("");
  };
  const goToPolicyPage = (page: number) => {
    const nextPage = Math.min(Math.max(page, 1), Math.max(policyTotalPages, 1));
    setCurrentPage(nextPage);
    setActivePolicyId(filteredPolicies[(nextPage - 1) * POLICIES_PER_PAGE]?.id ?? "");
  };
  const openCases = (caseId?: string) => {
    setCaseContext({
      caseId,
      region: activePolicy.region,
      regulation: activePolicy.title,
      regulator: activePolicy.regulator,
      riskType: activePolicy.topic,
    });
    setActiveView("case");
  };

  return (
    <main className="workspace regulatory-workspace">
      <aside className="sidebar regulatory-sidebar">
        <div className="sidebar-title">
          <strong>监管合规政策与案例中心</strong>
          <span>Regulatory & Enforcement Center</span>
        </div>

        <section>
          <h3>监管区域</h3>
          <div className="filter-list compact">
            {regulatoryRegionOptions.map((name) => (
              <button
                className={name === activeRegion ? "selected" : ""}
                key={name}
                onClick={() => {
                  setActiveRegion(name);
                  setCurrentPage(1);
                  setActivePolicyId("");
                  setFilters((current) => ({ ...current, regulator: "全部监管机构" }));
                }}
                type="button"
              >
                <span>{name}</span>
                <em>{getRegionPolicyCount(name)}</em>
              </button>
            ))}
          </div>
        </section>

        <section>
          <h3>内容类型</h3>
          <div className="check-list">
            {sidebarContentTypeOptions.map((name) => (
              <label key={name}>
                <input checked={selectedSidebarContentTypes.includes(name)} onChange={() => toggleSidebarContentType(name)} type="checkbox" />
                <span>{name}</span>
                <em>{getPolicyContentTypeCount(name)}</em>
              </label>
            ))}
          </div>
        </section>

        <section>
          <h3>生效状态</h3>
          <div className="check-list">
          {sidebarStatusOptions.map((name) => (
              <label key={name}>
                <input checked={selectedSidebarStatuses.includes(name)} onChange={() => toggleSidebarStatus(name)} type="checkbox" />
                <span>{name}</span>
                <em>{getPolicyStatusCount(name)}</em>
              </label>
            ))}
          </div>
        </section>
      </aside>

      <section className="policy-list policy-dynamics-page card">
        <div className="section-heading">
          <i />
          <h2>监管政策与动态</h2>
        </div>
        <div className="policy-filter-grid" aria-label="监管政策筛选条件">
          <label className="policy-filter-item">
            <span>监管机构</span>
            <select onChange={(event) => updateFilter("regulator", event.target.value)} value={filters.regulator}>
              {availableRegulators.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
          <label className="policy-filter-item">
            <span>内容类型</span>
            <select onChange={(event) => updateFilter("contentType", event.target.value)} value={filters.contentType}>
              {contentTypeOptions.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
          <label className="policy-filter-item">
            <span>主题领域</span>
            <select onChange={(event) => updateFilter("topic", event.target.value)} value={filters.topic}>
              {topicOptions.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
          <label className="policy-filter-item">
            <span>生效状态</span>
            <select onChange={(event) => updateFilter("status", event.target.value)} value={filters.status}>
              {statusOptions.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
          <label className="policy-filter-item">
            <span>发布日期</span>
            <select onChange={(event) => updateFilter("publishDate", event.target.value)} value={filters.publishDate}>
              {publishDateOptions.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
          {filters.publishDate === "自定义日期范围" && (
            <>
              <label className="policy-filter-item"><span>开始日期</span><input onChange={(event) => updateFilter("startDate", event.target.value)} type="date" value={filters.startDate} /></label>
              <label className="policy-filter-item"><span>结束日期</span><input onChange={(event) => updateFilter("endDate", event.target.value)} type="date" value={filters.endDate} /></label>
            </>
          )}
          <div className="policy-filter-actions">
            <span>筛选结果：{filteredPolicies.length} 条</span>
            <button onClick={resetFilters} type="button">重置</button>
          </div>
        </div>
        <div className="policy-items">
          {filteredPolicies.length === 0 ? (
            <div className="empty-state">暂无符合当前筛选条件的数据，请调整筛选条件。</div>
          ) : pagedPolicies.map((item) => (
            <article className={item.id === activePolicy.id ? "selected" : ""} key={item.id} onClick={() => setActivePolicyId(item.id)}>
              <FlagBadge code={item.regionCode} />
              <div>
                <h3>{item.title}</h3>
                <p>{item.englishTitle}</p>
                <div>
                  {[item.contentType, item.topic, item.effectiveStatus].map((tag) => (
                    <span className="soft-tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <time>{item.publishDate}</time>
              <em>{item.impactLevel}</em>
            </article>
          ))}
        </div>
        <div className="pagination-wrapper">
          <div className="pagination">
            <span>共 {filteredPolicies.length} 条</span>
            {policyTotalPages > 0 && (
              <>
                <button className="pagination-prev" disabled={safePolicyPage === 1} onClick={() => goToPolicyPage(safePolicyPage - 1)} type="button">上一页</button>
                {getPaginationItems(safePolicyPage, policyTotalPages, 5).map((page, index) => page === "..." ? (
                  <span className="page-ellipsis" key={`policy-ellipsis-${index}`}>…</span>
                ) : (
                  <button className={page === safePolicyPage ? "pagination-page active" : "pagination-page"} key={page} onClick={() => goToPolicyPage(page)} type="button">
                    {page}
                  </button>
                ))}
                <button className="pagination-next" disabled={safePolicyPage === policyTotalPages} onClick={() => goToPolicyPage(safePolicyPage + 1)} type="button">下一页</button>
              </>
            )}
          </div>
        </div>
      </section>

      <section className="policy-detail card">
        {!hasPolicyResults ? (
          <div className="empty-state">暂无符合当前筛选条件的政策详情，请调整筛选条件。</div>
        ) : (
          <>
            <div className="policy-detail-head">
              <div>
                <span className="mini-label">政策详情</span>
                <h1>{activePolicy.title}</h1>
                <p className="english">{activePolicy.englishTitle}</p>
              </div>
              <em>{activePolicy.impactLevel}</em>
            </div>
            <dl className="policy-meta">
              <div><dt>发布机构</dt><dd>{activePolicy.regulator}</dd></div>
              <div><dt>发布日期</dt><dd>{activePolicy.publishDate}</dd></div>
              <div><dt>生效日期</dt><dd>{activePolicy.effectiveDate}</dd></div>
              <div><dt>适用机构</dt><dd>{activePolicy.applicableInstitutions}</dd></div>
              <div><dt>主题领域</dt><dd>{activePolicy.topic}</dd></div>
              <div><dt>影响程度</dt><dd className="stars">★★★★★</dd></div>
            </dl>
            <section className="policy-summary">
              <div className="section-heading"><i /><h2>政策摘要</h2></div>
              <p>{activePolicy.summary}</p>
            </section>
            <section className="policy-key-section">
              <div className="section-heading"><i /><h2>关键要点</h2></div>
              <div className="key-points">
                {activePolicy.keyPoints.map((item) => (
                  <p key={item}>{item}</p>
                ))}
              </div>
            </section>
            <div className="action-row">
              <button type="button">全文下载</button>
              <button type="button">AI摘要</button>
              <button type="button">影响分析</button>
            </div>
          </>
        )}
      </section>

      <aside className="case-stack card">
        <div className="section-heading">
          <i />
          <h2>相关处罚案例</h2>
        </div>
        <button className="case-more" disabled={!hasPolicyResults} onClick={() => openCases()} type="button">更多 &gt;</button>
        <span className="case-count">({relatedCases.length})</span>
        <div className="case-list">
          {relatedCases.length === 0 ? <div className="empty-state">暂无相关处罚案例。</div> : relatedCases.map((item) => (
            <article key={item.id} onClick={() => openCases(item.id)}>
              <div className="case-icon">§</div>
              <div>
                <strong>Case ID: {item.id}</strong>
                <span>{item.institution}</span>
                <p>处罚原因：{item.reason}</p>
                <p>处罚金额：{item.amount}</p>
              </div>
              <em className={item.level === "高风险" ? "risk-high" : item.level === "中风险" ? "risk-mid" : "risk-low"}>{item.level}</em>
            </article>
          ))}
        </div>
        <button className="full-button" disabled={!hasPolicyResults} onClick={() => openCases()} type="button">
          查看全部案例
        </button>
      </aside>
    </main>
  );
}

function HomeView({ setActiveView }: { setActiveView: (view: ViewKey) => void }) {
  const [activeIntelTab, setActiveIntelTab] = useState("风险事件");
  const intelligenceByTab: Record<string, string[][]> = {
    风险事件: [
      ["2026-07-12", "某全球云服务异常影响多家金融机构", "全球｜云计算", "高风险"],
      ["2026-07-11", "欧洲机构发现第三方运维访问权限缺口", "欧洲｜第三方风险", "中高风险"],
      ["2026-07-11", "某亚洲商业银行核心交易批处理延迟", "亚太｜系统与运营风险", "中风险"],
      ["2026-07-10", "跨境数据传输链路触发合规复核", "香港｜数据安全风险", "中风险"],
    ],
    监管动态: [
      ["2026-07-12", "DORA ICT第三方监管技术标准进入执行窗口", "欧洲｜监管政策", "高影响"],
      ["2026-07-11", "MAS强化云外包持续监控与退出计划", "亚太｜监管通知", "中高影响"],
      ["2026-07-10", "HKMA更新网络韧性自评要求", "香港｜监管指引", "中影响"],
      ["2026-07-09", "PRA关注重要业务服务恢复能力", "英国｜运营韧性", "中影响"],
    ],
    处罚案例: [
      ["2026-06-18", "某欧洲大型银行第三方ICT管理缺陷处罚", "ECB｜第三方风险", "高风险"],
      ["2026-05-27", "某英国银行集团云服务合同管理不足", "FCA｜云计算风险", "高风险"],
      ["2026-04-12", "某北美金融集团重大ICT事件报告延迟", "OCC｜事件报告", "中风险"],
      ["2026-03-21", "某亚洲商业银行第三方风险评估不足", "MAS｜第三方风险", "中风险"],
    ],
  };
  const metricCards = [
    ["全球风险事件", "2,458", "较上月 +12", "R", "risk"],
    ["高风险事项", "186", "同比增长 8.5%", "H", "risk"],
    ["监管政策", "1,245", "本周新增 6 条", "P", "regulatory"],
    ["处罚案例", "386", "本年新增 42 条", "C", "case"],
    ["集团科技风险指数", "82/100", "较上月 +3", "I", "profile"],
  ];
  const targetView = activeIntelTab === "监管动态" ? "regulatory" : activeIntelTab === "处罚案例" ? "case" : "risk";

  return (
    <main className="workspace dashboard-workspace compact-dashboard">
      <section className="metric-row dashboard-metrics">
        {metricCards.map(([label, value, trend, icon, view]) => (
          <button className="card stat-card metric-button" key={label} onClick={() => setActiveView(view as ViewKey)} type="button">
            <b className="stat-icon">{icon}</b>
            <span>{label}</span>
            <strong>{value}</strong>
            <em>{trend}</em>
          </button>
        ))}
      </section>

      <section className="dashboard-main-grid dashboard-mid-grid">
        <div className="card heatmap-card dashboard-map-card">
          <div className="section-heading"><i /><h2>全球信息科技风险分布</h2></div>
          <div className="map-dashboard">
            <div className="risk-heatmap dashboard-map">
              {[
                ["欧洲", "88", "high", "heat-eu"],
                ["北美", "76", "mid-high", "heat-na"],
                ["亚太", "72", "mid-high", "heat-apac"],
                ["香港", "65", "mid", "heat-hk"],
                ["新加坡", "61", "mid", "heat-sg"],
              ].map(([name, score, level, className]) => (
                <button className={`heat-point ${className} ${level}`} key={name} type="button">
                  <span>{name}</span><strong>{score}</strong>
                </button>
              ))}
            </div>
            <div className="region-rank compact-rank">
              <h3>区域风险排名</h3>
              {[
                ["欧洲", "88", "高风险", "up"],
                ["北美", "76", "中高风险", "flat"],
                ["亚太", "72", "中高风险", "up"],
                ["香港", "65", "中风险", "flat"],
                ["新加坡", "61", "中风险", "down"],
              ].map(([name, score, level, trend]) => (
                <p key={name}><span>{name}</span><strong>{score}</strong><em className={`level-${trend}`}>{level}</em></p>
              ))}
            </div>
          </div>
          <div className="map-legend">
            {["高风险 (80-100)", "中高风险 (60-79)", "中风险 (40-59)", "低风险 (0-39)"].map((item, index) => <span key={item}><i className={`legend-${index}`} />{item}</span>)}
          </div>
        </div>

        <div className="card today-card dashboard-intel-card">
          <div className="section-heading"><i /><h2>今日重点情报</h2></div>
          <div className="detail-tabs compact-tabs">
            {Object.keys(intelligenceByTab).map((tab) => (
              <button className={activeIntelTab === tab ? "active" : ""} key={tab} onClick={() => setActiveIntelTab(tab)} type="button">{tab}</button>
            ))}
          </div>
          <div className="intel-feed">
            {intelligenceByTab[activeIntelTab].map(([date, title, scope, level]) => (
              <button key={title} onClick={() => setActiveView(targetView as ViewKey)} type="button">
                <time>{date}</time>
                <strong>{title}</strong>
                <span>{scope}</span>
                <em className={level === "高风险" || level === "高影响" ? "risk-high" : "risk-mid"}>{level}</em>
              </button>
            ))}
          </div>
          <button className="text-link" onClick={() => setActiveView(targetView as ViewKey)} type="button">查看全部 &gt;</button>
        </div>

        <article className="card ai-insight-card compact-ai-card">
          <div className="section-heading"><i /><h2>AI管理建议</h2></div>
          {[
            "优先开展欧洲机构DORA差距分析",
            "盘点集团关键云服务商集中度",
            "检查境外机构重大ICT事件报告机制",
          ].map((item) => <p key={item}>{item}</p>)}
          <button onClick={() => setActiveView("ai")} type="button">生成管理层简报</button>
        </article>
      </section>

      <section className="triple-grid dashboard-bottom-grid">
        <article className="card analysis-card compact-list-card">
          <div className="section-heading"><i /><h2>全球科技风险 TOP5</h2></div>
          {[
            ["云服务集中风险", "85", "up", "85%"],
            ["AI模型风险", "82", "up", "82%"],
            ["网络攻击风险", "79", "up", "79%"],
            ["数据跨境风险", "73", "flat", "73%"],
            ["软件供应链风险", "68", "up", "68%"],
          ].map(([name, score, trend, width], index) => (
            <button className="rank-line" key={name} onClick={() => setActiveView("risk")} type="button">
              <span>{index + 1}</span><strong>{name}</strong><em>{score} {trend === "flat" ? "→" : "↑"}</em><i><b style={{ width }} /></i>
            </button>
          ))}
        </article>
        <article className="card analysis-card compact-topic-card">
          <div className="section-heading"><i /><h2>重点监管主题</h2></div>
          {[
            ["ICT第三方风险", "32项政策", "高影响", "up", "88%"],
            ["数字运营韧性", "28项政策", "高影响", "up", "78%"],
            ["人工智能治理", "18项政策", "中高影响", "up", "62%"],
            ["数据跨境", "16项政策", "中高影响", "flat", "56%"],
            ["网络安全事件报告", "14项政策", "中影响", "up", "48%"],
          ].map(([name, count, level, trend, width]) => (
            <button className="topic-line regulatory-topic-line" key={name} onClick={() => setActiveView("regulatory")} type="button">
              <strong>{name}</strong>
              <span><b>{count}</b><i><u style={{ width }} /></i></span>
              <em className={level === "高影响" ? "impact-high" : level === "中高影响" ? "impact-mid-high" : "impact-mid"}>{level}</em>
              <small>{trend === "flat" ? "→" : "↑"}</small>
            </button>
          ))}
        </article>
        <article className="card analysis-card compact-topic-card">
          <div className="section-heading"><i /><h2>全球处罚趋势</h2></div>
          {[
            ["欧洲处罚金额上升", "高关注", "↑", "82%"],
            ["北美关注访问权限", "中高关注", "↑", "76%"],
            ["亚太强化云外包", "中高关注", "→", "68%"],
            ["香港强调韧性测试", "中关注", "↑", "61%"],
            ["新加坡关注TRM执行", "中关注", "→", "55%"],
          ].map(([name, level, trend, width]) => (
            <button className="topic-line trend-line" key={name} onClick={() => setActiveView("case")} type="button">
              <strong>{name}</strong>
              <em className={level === "高关注" ? "attention-high" : level === "中高关注" ? "attention-mid-high" : "attention-mid"}>{level}</em>
              <small>{trend}</small>
              <span><i><u style={{ width }} /></i><b>{width}</b></span>
            </button>
          ))}
        </article>
      </section>
    </main>
  );
}

function EnforcementCaseView({
  caseContext,
  setActiveView,
}: {
  caseContext: CaseContext;
  setActiveView: (view: ViewKey) => void;
}) {
  const listRef = useRef<HTMLDivElement>(null);
  const [caseFilters, setCaseFilters] = useState<CaseFilters>(() => getInitialCaseFilters(caseContext));
  const [searchKeyword, setSearchKeyword] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCaseId, setSelectedCaseId] = useState(caseContext.caseId ?? "");
  const [activeCaseTab, setActiveCaseTab] = useState("案例概览");
  const filteredCases = useMemo(() => filterCases(enforcementCases, caseFilters, searchKeyword), [caseFilters, searchKeyword]);
  const totalPages = Math.ceil(filteredCases.length / CASES_PER_PAGE);
  const safeCurrentPage = totalPages === 0 ? 1 : Math.min(currentPage, totalPages);
  const pagedCases = filteredCases.slice((safeCurrentPage - 1) * CASES_PER_PAGE, safeCurrentPage * CASES_PER_PAGE);
  const selectedCase = filteredCases.find((item) => item.id === selectedCaseId) ?? filteredCases[0];
  const caseRiskClass = selectedCase?.level === "高风险" ? "risk-high" : selectedCase?.level === "低风险" ? "risk-low" : "risk-mid";
  const caseStats = useMemo(() => ({
    total: filteredCases.length,
    currentYear: filteredCases.filter((item) => item.date.startsWith("2026")).length,
    highRisk: filteredCases.filter((item) => item.level === "高风险").length,
    amount: filteredCases.reduce((sum, item) => sum + item.amountValue, 0),
  }), [filteredCases]);

  const scrollListTop = () => {
    requestAnimationFrame(() => listRef.current?.scrollTo({ top: 0, behavior: "smooth" }));
  };
  const updateCaseFilter = (key: keyof CaseFilters, value: string) => {
    setCaseFilters((current) => ({ ...current, [key]: value }));
    setCurrentPage(1);
    setSelectedCaseId("");
    scrollListTop();
  };
  const updateKeyword = (value: string) => {
    setSearchKeyword(value);
    setCurrentPage(1);
    setSelectedCaseId("");
    scrollListTop();
  };
  const goToPage = (page: number) => {
    const nextPage = Math.min(Math.max(page, 1), Math.max(totalPages, 1));
    setCurrentPage(nextPage);
    setSelectedCaseId(filteredCases[(nextPage - 1) * CASES_PER_PAGE]?.id ?? "");
    scrollListTop();
  };
  const getFilterCount = (key: keyof CaseFilters, value: string) => filterCases(enforcementCases, { ...caseFilters, [key]: value }, searchKeyword).length;
  const renderTabCopy = () => {
    if (!selectedCase) return null;
    if (activeCaseTab === "数据分析") {
      const rootCauseRows = selectedCase.rootCauses.map((item, index) => [item, `${[40, 35, 25][index] ?? 20}%`]);
      const riskRows = selectedCase.categories.slice(0, 4).map((item, index) => [item, `${[36, 28, 22, 14][index] ?? 12}%`]);
      return (
        <div className="case-detail-tab-content">
          <div className="case-data-grid">
            <article>
              <h3>处罚金额趋势</h3>
              {["2022 €0.8M", "2023 €1.4M", "2024 €2.1M", "2025 €2.8M", `2026 ${selectedCase.amount}`].map((item, index) => <p key={item}><span>{item}</span><i style={{ width: `${42 + index * 10}%` }} /></p>)}
              <small>同类案例平均处罚金额 €1.9M，当前案例位于{selectedCase.level === "高风险" ? "前15%" : selectedCase.level === "中风险" ? "前42%" : "后35%"}。</small>
            </article>
            <article>
              <h3>风险类型分布</h3>
              {riskRows.map(([name, value]) => <p key={name}><span>{name}</span><i style={{ width: value }} /></p>)}
            </article>
            <article>
              <h3>根因分布</h3>
              {rootCauseRows.map(([name, value]) => <p key={name}><span>{name}</span><i style={{ width: value }} /></p>)}
            </article>
            <article>
              <h3>同类案例比较</h3>
              {[
                ["全球同类案例", "86例"],
                [`${selectedCase.region}同类案例`, `${filterCases(enforcementCases, { ...caseFilters, region: selectedCase.region, riskType: selectedCase.categories[0], riskLevel: "全部", period: "近3年" }).length}例`],
                ["当前处罚金额分位", selectedCase.level === "高风险" ? "前15%" : "前42%"],
                ["当前风险等级", selectedCase.level],
              ].map(([name, value]) => <p key={name}><span>{name}</span><b>{value}</b></p>)}
            </article>
          </div>
        </div>
      );
    }
    const tabItems: Record<string, string[]> = {
      案例概览: [selectedCase.overview, `处罚原因：${selectedCase.reason}。`, `风险标签：${selectedCase.categories.join("、")}。`],
      违规事实: selectedCase.violationFacts,
      监管依据: selectedCase.legalBasis,
      根因分析: selectedCase.rootCauses,
      整改要求: selectedCase.rectification,
    };
    return (
      <div className="case-detail-tab-content">
        <div className="case-overview-layout">
          <article className="case-overview-copy">
            <h3>{activeCaseTab}</h3>
            {(tabItems[activeCaseTab] ?? tabItems.案例概览).map((item) => <p key={item}>{item}</p>)}
            <h3>监管结论</h3>
            <p>监管要求该机构限期完成治理整改、强化持续监测，并提交与{selectedCase.categories[0]}相关的控制执行证据。</p>
          </article>
          <aside className="ai-case-analysis compact-ai-analysis">
            <h2>AI案例分析</h2>
            {selectedCase.rootCauses.map((name, index) => {
              const value = `${[40, 35, 25][index] ?? 20}%`;
              return <div className="metric" key={name}><div><span>{name}</span><strong>{value}</strong></div><i><b style={{ width: value }} /></i></div>;
            })}
            <h3>管理启示</h3>
            {selectedCase.rectification.map((item) => <p key={item}>{item}</p>)}
          </aside>
        </div>
      </div>
    );
  };

  return (
    <main className="workspace case-workspace compact-case-workspace">
      <aside className="sidebar case-sidebar">
        <div className="sidebar-title">
          <strong>全球信息科技处罚案例库</strong>
          <span>Global ICT Enforcement Database</span>
        </div>
        <section>
          <h3>监管区域</h3>
          <div className="filter-list compact">
            {caseRegionOptions.map((item) => (
              <button className={item === caseFilters.region ? "selected" : ""} key={item} onClick={() => updateCaseFilter("region", item)} type="button">
                <span>{item}</span>
                <em>{getFilterCount("region", item)}</em>
              </button>
            ))}
          </div>
        </section>
        <section>
          <h3>风险类型</h3>
          <div className="check-list">
            {caseRiskTypeOptions.map((item) => (
              <button className={item === caseFilters.riskType ? "selected" : ""} key={item} onClick={() => updateCaseFilter("riskType", item)} type="button">
                <span>{item}</span>
                <em>{getFilterCount("riskType", item)}</em>
              </button>
            ))}
          </div>
        </section>
        <section>
          <h3>风险等级</h3>
          <div className="check-list">
            {caseRiskLevelOptions.map((item) => (
              <button className={item === caseFilters.riskLevel ? "selected" : ""} key={item} onClick={() => updateCaseFilter("riskLevel", item)} type="button">
                <span>{item}</span>
                <em>{getFilterCount("riskLevel", item)}</em>
              </button>
            ))}
          </div>
        </section>
        <section>
          <h3>处罚时间</h3>
          <select className="case-time-select" onChange={(event) => updateCaseFilter("period", event.target.value)} value={caseFilters.period}>
            {casePeriodOptions.map((item) => <option key={item}>{item}</option>)}
          </select>
        </section>
      </aside>

      <section className="case-list-column card">
        <div className="case-search">
          <input onChange={(event) => updateKeyword(event.target.value)} placeholder="请输入案例、机构、监管机构或处罚原因" value={searchKeyword} />
          <button type="button">搜索</button>
        </div>
        {(caseContext.region || caseContext.regulation || caseContext.riskType || caseContext.caseId) && (
          <div className="case-filter-context compact-context">
            {caseContext.region && <span>地区：{caseContext.region}</span>}
            {caseContext.regulator && <span>监管机构：{caseContext.regulator}</span>}
            {caseContext.regulation && <span>监管政策：{caseContext.regulation}</span>}
            {caseContext.riskType && <span>风险类型：{caseContext.riskType}</span>}
            {caseContext.caseId && <span>Case ID：{caseContext.caseId}</span>}
          </div>
        )}
        <div className="case-mini-stats">
          {[
            ["案例总数", caseStats.total.toString()],
            ["本年新增", caseStats.currentYear.toString()],
            ["高风险案例", caseStats.highRisk.toString()],
            ["累计处罚金额", formatCaseAmountTotal(caseStats.amount)],
          ].map(([label, value]) => <article key={label}><span>{label}</span><strong>{value}</strong></article>)}
        </div>
        <div className="case-table-list" ref={listRef}>
          <div className="case-table-head" aria-hidden="true">
            <span>Case ID</span>
            <span>金融机构</span>
            <span>监管机构</span>
            <span>处罚原因摘要</span>
            <span>日期</span>
            <span>处罚金额</span>
            <span>风险等级</span>
          </div>
          {pagedCases.length === 0 ? (
            <div className="empty-state case-empty-state">暂无符合当前筛选条件的处罚案例</div>
          ) : pagedCases.map((item) => (
            <button className={item.id === selectedCase?.id ? "selected" : ""} key={item.id} onClick={() => setSelectedCaseId(item.id)} type="button">
              <strong>{item.id}</strong>
              <span>{item.institution}</span>
              <span>{item.regulator}</span>
              <span>{item.reason}</span>
              <time>{item.date}</time>
              <b>{item.amount}</b>
              <em className={item.level === "高风险" ? "risk-high" : item.level === "低风险" ? "risk-low" : "risk-mid"}>{item.level}</em>
            </button>
          ))}
        </div>
        <div className="pagination-wrapper">
          <div className="pagination compact-pagination">
            <span>共{filteredCases.length}条</span>
            {totalPages > 0 && (
              <>
                <button className="pagination-prev" disabled={safeCurrentPage === 1} onClick={() => goToPage(safeCurrentPage - 1)} type="button">上一页</button>
                {getPaginationItems(safeCurrentPage, totalPages, 5).map((page, index) => page === "..." ? (
                  <span className="page-ellipsis" key={`ellipsis-${index}`}>…</span>
                ) : (
                  <button className={page === safeCurrentPage ? "pagination-page active" : "pagination-page"} key={page} onClick={() => goToPage(page)} type="button">{page}</button>
                ))}
                <button className="pagination-next" disabled={safeCurrentPage === totalPages} onClick={() => goToPage(safeCurrentPage + 1)} type="button">下一页</button>
              </>
            )}
          </div>
        </div>
      </section>

      <section className="case-detail-panel card case-detail-wide">
        {!selectedCase ? (
          <div className="empty-state case-detail-empty">暂无符合当前筛选条件的处罚案例</div>
        ) : (
          <>
            <div className="case-detail-header compact-case-header">
              <div>
                <span>Case ID: {selectedCase.id}</span>
                <h1>{selectedCase.title}</h1>
              </div>
              <em className={caseRiskClass}>{selectedCase.level}</em>
              <dl>
                <div><dt>金融机构</dt><dd>{selectedCase.institution}</dd></div>
                <div><dt>监管机构</dt><dd>{selectedCase.regulator}</dd></div>
                <div><dt>处罚日期</dt><dd>{selectedCase.date}</dd></div>
                <div><dt>处罚金额</dt><dd>{selectedCase.amount}</dd></div>
              </dl>
              <div className="risk-chip-list">
                {selectedCase.categories.map((tag) => <button key={tag} type="button">{tag}</button>)}
              </div>
            </div>
            <div className="detail-tabs compact-case-tabs">
              {["案例概览", "数据分析", "违规事实", "监管依据", "根因分析", "整改要求"].map((tab) => (
                <button className={activeCaseTab === tab ? "active" : ""} key={tab} onClick={() => setActiveCaseTab(tab)} type="button">{tab}</button>
              ))}
            </div>
            {renderTabCopy()}
            <div className="case-action-row">
              <button type="button">生成案例复盘</button>
              <button onClick={() => setActiveView("regulatory")} type="button">查看关联政策</button>
              <button type="button">加入风险清单</button>
            </div>
          </>
        )}
      </section>
    </main>
  );
}

function ProfileView({
  setActiveView,
  setAiEntryTask,
}: {
  setActiveView: (view: ViewKey) => void;
  setAiEntryTask: (task: AiEntryTask) => void;
}) {
  const [activePlan, setActivePlan] = useState("30天");
  const [activeRegion, setActiveRegion] = useState("欧洲");
  const [reportGenerated, setReportGenerated] = useState(false);
  const planItems: Record<string, string[]> = {
    "30天": ["完成关键云服务商盘点", "识别高风险海外机构", "核查重大ICT事件报告流程"],
    "60天": ["开展DORA差距分析", "完成第三方风险评估", "优化跨境数据管理要求"],
    "90天": ["完成集团科技风险治理评估", "建立海外机构持续监测机制", "开展数字运营韧性演练"],
  };

  return (
    <main className="workspace profile-workspace compact-profile-workspace">
      <section className="profile-top-grid">
        <article className="profile-index-card card">
          <div className="section-heading"><i /><h2>集团科技风险指数</h2></div>
          <div className="profile-score">
            <div className="gauge compact-gauge"><div className="gauge-ring"><span>82</span></div></div>
            <dl>
              <div><dt>风险等级</dt><dd>中高风险</dd></div>
              <div><dt>较上月</dt><dd>+3</dd></div>
              <div><dt>同业分位</dt><dd>前25%</dd></div>
              <div><dt>更新时间</dt><dd>2026-07-13</dd></div>
            </dl>
          </div>
        </article>
        <div className="profile-metric-row">
          {[
            ["高风险区域", "2", "较上月 +1"],
            ["高风险事项", "18", "较上月 +4"],
            ["待整改事项", "36", "较上月 -2"],
            ["高关注监管要求", "24", "较上月 +6"],
          ].map(([label, value, trend]) => <article className="card stat-card" key={label}><span>{label}</span><strong>{value}</strong><em>{trend}</em></article>)}
        </div>
      </section>

      <section className="profile-mid-grid">
        <div className="card heatmap-card profile-map-card">
          <div className="section-heading"><i /><h2>境外机构风险地图</h2></div>
          <div className="profile-map-layout">
            <div className="risk-heatmap profile-map">
              {[
                ["欧洲", "88", "high", "heat-eu"],
                ["美国", "76", "mid-high", "heat-na"],
                ["香港", "72", "mid-high", "heat-hk"],
                ["新加坡", "65", "mid", "heat-sg"],
                ["境内", "52", "low", "heat-cn"],
              ].map(([name, score, level, className]) => (
                <button className={`heat-point ${className} ${activeRegion === name ? "selected" : ""} ${level}`} key={name} onClick={() => setActiveRegion(name)} type="button">
                  <span>{name}</span><strong>{score}</strong>
                </button>
              ))}
            </div>
            <div className="region-rank compact-rank">
              <h3>区域风险排名</h3>
              {[
                ["欧洲", "88", "高风险", "up"],
                ["美国", "76", "中高风险", "flat"],
                ["香港", "72", "中高风险", "up"],
                ["新加坡", "65", "中风险", "flat"],
                ["境内", "52", "低风险", "down"],
              ].map(([name, score, level, trend]) => (
                <button className={activeRegion === name ? "selected" : ""} key={name} onClick={() => setActiveRegion(name)} type="button"><span>{name}</span><strong>{score}</strong><em className={`level-${trend}`}>{level}</em></button>
              ))}
            </div>
          </div>
          <div className="map-legend">
            {["高风险", "中高风险", "中风险", "低风险"].map((item, index) => <span key={item}><i className={`legend-${index}`} />{item}</span>)}
          </div>
        </div>
        <div className="card ranking-card profile-top-risk-card">
          <div className="section-heading"><i /><h2>集团 TOP 风险</h2></div>
          {[
            ["云服务集中风险", "85", "涉及 28 家机构", "85%"],
            ["AI治理风险", "82", "涉及 21 家机构", "82%"],
            ["数据跨境风险", "78", "涉及 25 家机构", "78%"],
            ["第三方外包风险", "74", "涉及 31 家机构", "74%"],
            ["网络攻击风险", "71", "涉及 19 家机构", "71%"],
          ].map(([name, score, scope, width], index) => (
            <button className="rank-line" key={name} onClick={() => setActiveView("risk")} type="button"><span>{index + 1}</span><strong>{name}</strong><em>{score} ↑</em><i><b style={{ width }} /></i><small>{scope}</small></button>
          ))}
        </div>
      </section>

      <section className="triple-grid profile-bottom-grid">
        <article className="card analysis-card risk-structure-card">
          <div className="section-heading"><i /><h2>风险类别结构</h2></div>
          <div className="donut compact-donut" aria-hidden="true" />
          {[
            ["云计算风险", "24%"],
            ["第三方风险", "21%"],
            ["网络安全风险", "20%"],
            ["数据安全风险", "18%"],
            ["AI风险", "10%"],
            ["其他风险", "7%"],
          ].map(([name, value], index) => <p key={name}><i className={`risk-legend-${index}`} /><span>{name}</span><strong>{value}</strong></p>)}
        </article>
        <article className="card action-plan-card compact-plan-card">
          <div className="section-heading"><i /><h2>30/60/90天行动计划</h2></div>
          <div className="detail-tabs compact-tabs">
            {Object.keys(planItems).map((tab) => <button className={activePlan === tab ? "active" : ""} key={tab} onClick={() => setActivePlan(tab)} type="button">{tab}</button>)}
          </div>
          {planItems[activePlan].map((item) => <p key={item}>{item}</p>)}
          <button onClick={() => {
            setAiEntryTask("full-action-plan");
            window.history.replaceState(null, "", "?task=full-action-plan");
            setActiveView("ai");
          }} type="button">查看完整行动计划 &gt;</button>
        </article>
        <article className="card ai-insight-card compact-profile-ai">
          <div className="section-heading"><i /><h2>AI风险画像摘要</h2></div>
          {[
            "欧洲机构受DORA影响程度最高",
            "云服务集中度是集团当前最突出风险",
            "第三方合同和退出计划存在较明显缺口",
          ].map((item) => <p key={item}>{item}</p>)}
          {reportGenerated && <span>集团风险报告已生成 Mock 摘要</span>}
          <button onClick={() => {
            setReportGenerated(true);
            setAiEntryTask("group-risk-report");
            window.history.replaceState(null, "", "?task=group-risk-report");
            setActiveView("ai");
          }} type="button">生成集团风险报告</button>
        </article>
      </section>
    </main>
  );
}

function AiAssistantView({ entryTask }: { entryTask: AiEntryTask | null }) {
  const aiTasks = ["分析欧洲子行云服务风险", "总结DORA核心要求", "查找近期IT治理处罚案例", "生成集团科技风险简报", "比较HKMA与MAS第三方风险要求"];
  const routeTaskMap: Record<AiEntryTask, string> = {
    "group-risk-report": "生成集团科技风险简报",
    "full-action-plan": "生成集团科技风险简报",
  };
  const taskContents: Record<string, {
    title: string;
    summary: string;
    sections: string[];
    risks: string[];
    policies: string[];
    cases: string[];
  }> = {
    分析欧洲子行云服务风险: {
      title: "欧洲子行云服务风险分析",
      summary: "结论：当前风险等级为高，核心依据包括DORA第三方ICT管理要求、近期云外包处罚案例和业务连续性测试缺口。",
      sections: ["核心结论：关键ICT第三方服务需纳入集团级台账和退出计划。", "重点关注事项：合同审计权、分包披露、服务恢复目标和退出演练证据。", "管理建议：优先核查欧洲子行关键云服务商合同与韧性测试记录。"],
      risks: ["云服务集中风险 · 高关注", "第三方风险 · 关联度 96%", "运营韧性风险 · 中高风险"],
      policies: ["DORA ICT第三方风险管理 · EBA · 2026-06-28 · 即将生效", "EBA ICT安全风险管理指引 · EBA · 2026-06-10 · 已生效"],
      cases: ["某欧洲大型银行 · ECB · 2026-06-18 · €5,200,000", "某德国银行 · FCA · 2026-05-27 · €3,800,000"],
    },
    总结DORA核心要求: {
      title: "DORA核心要求摘要",
      summary: "结论：DORA重点覆盖ICT风险治理、重大事件报告、数字运营韧性测试和关键第三方服务管理。",
      sections: ["核心结论：金融机构需要形成董事会监督、控制台账、第三方监测和事件报告闭环。", "重点关注事项：关键ICT服务识别、合同条款、退出计划和监管报告时限。", "管理建议：以欧洲机构为优先范围开展DORA差距分析和证据补强。"],
      risks: ["ICT风险治理不足 · 高关注", "事件报告延迟 · 中风险", "第三方穿透管理 · 高风险"],
      policies: ["DORA - 数字运营韧性法案 · EBA · 2026-06-28 · 高影响", "PRA Supervisory Statement SS2/25 · PRA · 2026-05-20 · 中高影响"],
      cases: ["某欧洲大型银行 · ECB · 2026-06-18 · ICT第三方风险管理缺陷", "某法国银行 · OCC · 2026-04-12 · 重大ICT事件报告延迟"],
    },
    查找近期IT治理处罚案例: {
      title: "近期IT治理处罚案例梳理",
      summary: "结论：近期处罚集中在ICT治理、第三方管理、网络安全控制和重大事件报告流程缺口。",
      sections: ["核心结论：处罚原因多与控制证据不足、职责边界不清和持续监测薄弱相关。", "重点关注事项：董事会报告、控制台账、漏洞修复时限和事件升级路径。", "管理建议：按监管区域建立处罚问题清单并映射集团整改责任部门。"],
      risks: ["ICT风险治理不足 · 中高风险", "网络安全控制不足 · 中风险", "重大ICT事件报告延迟 · 中风险"],
      policies: ["EBA Guidelines on ICT and Security Risk Management · EBA · 2026-06-10 · 已生效", "FFIEC IT Examination Handbook Update · FFIEC · 2026-05-18 · 已生效"],
      cases: ["某保险集团 · HKMA · 2026-02-09 · €1,500,000", "某欧洲银行集团 · EIOPA · 2026-01-15 · €950,000"],
    },
    生成集团科技风险简报: {
      title: entryTask === "full-action-plan" ? "集团科技风险完整行动计划" : entryTask === "group-risk-report" ? "集团科技风险报告" : "集团科技风险简报",
      summary: entryTask === "full-action-plan" ? "结论：行动计划应围绕云外包集中度、第三方合同整改、运营韧性测试和监管证据补强分阶段推进。" : entryTask === "group-risk-report" ? "结论：集团科技风险处于中高水平，云服务集中度、第三方合同治理和海外机构监管一致性是报告重点。" : "结论：集团层面需重点关注云外包集中度、跨区域监管差异、运营韧性和网络安全控制执行证据。",
      sections: entryTask === "full-action-plan" ? ["核心结论：30天内完成关键云服务商和高风险机构清单确认。", "重点关注事项：60天内补齐合同审计权、退出计划和监管报告流程证据。", "后续步骤：90天内完成集团级韧性测试、整改验收和管理层汇报。"] : ["核心结论：欧洲、北美和亚太监管均强化科技风险治理与第三方风险管理要求。", "重点关注事项：海外机构执行标准一致性、风险偏好指标和整改闭环。", "管理建议：形成面向管理层的区域风险热度、政策变化和处罚案例摘要。"],
      risks: ["集团科技风险指数 · 82/100", "海外机构一致性监管 · 中高关注", "运营韧性 · 高关注"],
      policies: ["Basel Committee Principles for Operational Resilience · Basel Committee · 2026-03-12 · 已生效", "Federal Reserve Operational Resilience Guidance · Federal Reserve · 2026-03-30 · 即将生效"],
      cases: ["某欧洲大型银行 · ECB · 2026-06-18 · 高风险", "某意大利银行 · MAS · 2026-03-21 · 中风险"],
    },
    比较HKMA与MAS第三方风险要求: {
      title: "HKMA与MAS第三方风险要求比较",
      summary: "结论：HKMA更强调网络韧性评估和治理证据，MAS更关注技术风险管理、云外包持续监控和退出安排。",
      sections: ["核心结论：两地监管都要求关键供应商持续监测、数据访问控制和风险评估更新。", "重点关注事项：香港机构需补强C-RAF自评，新加坡机构需完善TRM执行证据。", "管理建议：用统一第三方风险框架覆盖准入尽调、年度复评和退出演练。"],
      risks: ["第三方风险评估不足 · 中风险", "数据访问控制不足 · 中风险", "网络韧性评估缺口 · 中风险"],
      policies: ["HKMA Circular - Cyber Resilience Framework Update · HKMA · 2026-05-05 · 已生效", "MAS Notice 633 - Technology Risk Management · MAS · 2026-05-15 · 已生效"],
      cases: ["某意大利银行 · MAS · 2026-03-21 · €1,950,000", "某保险集团 · HKMA · 2026-02-09 · €1,500,000"],
    },
  };
  const [activeTask, setActiveTask] = useState(entryTask ? routeTaskMap[entryTask] : aiTasks[0]);
  const [activeRightTab, setActiveRightTab] = useState<RightPanelTab>("risk");
  const [aiPrompt, setAiPrompt] = useState("");
  const currentTaskContent = taskContents[activeTask];
  const selectTask = (task: string) => {
    setActiveTask(task);
    setAiPrompt(`请帮我${task}`);
  };

  return (
    <main className="workspace ai-workbench">
      <aside className="card ai-side">
        <button type="button">新建对话</button>
        <h3>常用分析任务</h3>
        {aiTasks.map((item) => (
          <p
            className={item === activeTask ? "ai-task-item selected" : "ai-task-item"}
            key={item}
            onClick={() => selectTask(item)}
            onKeyDown={(event) => {
              if (event.key === "Enter") selectTask(item);
            }}
            role="button"
            tabIndex={0}
          >
            {item}
          </p>
        ))}
      </aside>
      <section className="card chat-panel">
        <div className="chat-head"><h1>AI风险情报工作台</h1><span>风险问答 · 政策解读 · 案例分析 · 机构画像 · 管理层简报</span></div>
        <div className="chat-answer">
          <h2>{currentTaskContent.title}</h2>
          <p>{currentTaskContent.summary}</p>
          {currentTaskContent.sections.map((item) => <span key={item}>{item}</span>)}
        </div>
        <div className="chat-input">
          <button type="button">上传文件</button>
          <button type="button">选择知识库</button>
          <input onChange={(event) => setAiPrompt(event.target.value)} placeholder="输入风险、政策或案例问题..." value={aiPrompt} />
          <button type="button">深度分析</button>
          <button type="button">生成简报</button>
        </div>
      </section>
      <aside className="card reference-panel">
        <div className="detail-tabs">
          <button className={activeRightTab === "risk" ? "active" : ""} onClick={() => setActiveRightTab("risk")} type="button">相关风险</button>
          <button className={activeRightTab === "policy" ? "active" : ""} onClick={() => setActiveRightTab("policy")} type="button">监管政策</button>
          <button className={activeRightTab === "penalty" ? "active" : ""} onClick={() => setActiveRightTab("penalty")} type="button">处罚案例</button>
        </div>
        {activeRightTab === "risk" && (
          <div className="reference-group">
            {currentTaskContent.risks.map((item) => <article key={item}><strong>{item}</strong><span>风险摘要</span></article>)}
          </div>
        )}
        {activeRightTab === "policy" && (
          <div className="reference-group">
            {currentTaskContent.policies.map((item) => <article key={item}><strong>{item}</strong><span>政策摘要</span></article>)}
          </div>
        )}
        {activeRightTab === "penalty" && (
          <div className="reference-group">
            {currentTaskContent.cases.map((item) => <article key={item}><strong>{item}</strong><span>案例摘要</span></article>)}
          </div>
        )}
      </aside>
    </main>
  );
}

export function RiskIntelligenceDashboard() {
  const initialAiEntryTask = getInitialAiEntryTask();
  const [activeView, setActiveView] = useState<ViewKey>(initialAiEntryTask ? "ai" : "home");
  const [aiEntryTask, setAiEntryTask] = useState<AiEntryTask | null>(initialAiEntryTask);
  const [caseContext, setCaseContext] = useState<CaseContext>({});

  return (
    <div className="app-shell">
      <TopBar activeView={activeView} setActiveView={setActiveView} />
      {activeView === "home" && <HomeView setActiveView={setActiveView} />}
      {activeView === "risk" && <RiskLibraryView setActiveView={setActiveView} setCaseContext={setCaseContext} />}
      {activeView === "regulatory" && <RegulatoryView setActiveView={setActiveView} setCaseContext={setCaseContext} />}
      {activeView === "case" && <EnforcementCaseView caseContext={caseContext} setActiveView={setActiveView} />}
      {activeView === "profile" && <ProfileView setActiveView={setActiveView} setAiEntryTask={setAiEntryTask} />}
      {activeView === "ai" && <AiAssistantView entryTask={aiEntryTask} />}
    </div>
  );
}
