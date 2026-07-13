"use client";

import { useMemo, useState } from "react";

type ViewKey = "risk" | "regulatory";

const riskCategories = [
  ["网络安全风险", "1,286"],
  ["云计算风险", "685"],
  ["第三方风险", "967"],
  ["数据安全风险", "743"],
  ["AI与新技术风险", "532"],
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

const enforcementCases = [
  ["EU-2026-0087", "某欧洲大型银行", "ICT第三方风险管理缺陷", "€5,200,000", "高风险"],
  ["EU-2026-0061", "某德国银行", "云服务合同管理不足", "€3,800,000", "高风险"],
  ["EU-2026-0042", "某法国银行", "重大ICT事件报告延迟", "€2,750,000", "中风险"],
  ["EU-2026-0028", "某意大利银行", "第三方风险评估不足", "€1,950,000", "中风险"],
  ["EU-2026-0015", "某保险集团", "ICT风险治理不足", "€1,500,000", "低风险"],
];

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
          const clickable = key === "risk" || key === "regulatory";
          return (
            <button
              className={selected ? "active" : ""}
              disabled={!clickable}
              key={key}
              onClick={() => clickable && setActiveView(key as ViewKey)}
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

function RiskLibraryView() {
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
            {riskCategories.map(([name, count], index) => (
              <button className={index === 1 ? "selected" : ""} key={name} type="button">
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
            {regions.map(([name, count], index) => (
              <label key={name}>
                <input defaultChecked={index === 0} type="checkbox" />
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
            <input placeholder="请输入风险关键词，例如：云服务集中风险、数据跨境等" />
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
              <h1>云服务集中风险</h1>
              <span className="danger-pill">高风险</span>
            </div>
            <p className="english">Cloud Service Concentration Risk</p>
            <dl className="meta-row">
              <div>
                <dt>风险ID</dt>
                <dd>TR-2026-000125</dd>
              </div>
              <div>
                <dt>更新日期</dt>
                <dd>2026-07-10</dd>
              </div>
              <div>
                <dt>浏览量</dt>
                <dd>2,356</dd>
              </div>
            </dl>

            <h3>风险描述</h3>
            <p>
              银行过度依赖单一云服务提供商，可能导致在服务中断、供应商重大故障或合同终止等情况下，造成业务连续性受损、数据不可用或成本大幅上升等风险。
            </p>

            <h3>主要成因</h3>
            <ul className="bullet-list">
              <li>对单一云服务商的依赖，如AWS、Azure、GCP等</li>
              <li>缺乏多云或混合云策略</li>
              <li>供应商锁定效应</li>
              <li>退出机制和数据可迁移性不足</li>
            </ul>
          </article>

          <aside className="score-panel">
            <div className="section-heading">
              <i />
              <h2>风险等级</h2>
            </div>
            <div className="gauge" aria-label="风险等级85分">
              <div className="gauge-ring">
                <span>85</span>
              </div>
              <div className="gauge-labels">
                <em>低</em>
                <strong>高风险</strong>
                <em>高</em>
              </div>
            </div>
            <h3>影响维度</h3>
            {[
              ["财务影响", "4.2/5", "84%"],
              ["运营影响", "4.6/5", "92%"],
              ["声誉影响", "3.8/5", "76%"],
              ["合规影响", "4.1/5", "82%"],
            ].map(([name, score, width]) => (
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
            {["典型事件 (36)", "监管关注 (12)", "控制措施 (18)", "行业趋势", "相关风险"].map((tab, index) => (
              <button className={index === 0 ? "active" : ""} key={tab} type="button">
                {tab}
              </button>
            ))}
          </div>
          <table>
            <tbody>
              {riskEvents.map(([date, title, area, tag, level]) => (
                <tr key={title}>
                  <td>{date}</td>
                  <td>{title}</td>
                  <td>
                    <span className="soft-tag">{area}</span>
                  </td>
                  <td>
                    <span className="soft-tag strong">{tag}</span>
                  </td>
                  <td>
                    <span className={level === "高" ? "risk-high" : "risk-mid"}>{level}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <aside className="insight-stack">
        <section className="card">
          <div className="section-heading">
            <i />
            <h2>风险趋势分析</h2>
          </div>
          <h3>云服务集中风险趋势（近12个月）</h3>
          <div className="line-chart">
            {[6, 21, 21, 17, 26, 43, 52, 48, 56, 78, 86, 91].map((height, index) => (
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
            {watchItems.map(([flag, title, date, level]) => (
              <div key={title}>
                <FlagBadge code={flag} />
                <strong>{title}</strong>
                <span>{date}</span>
                <em>{level}</em>
              </div>
            ))}
          </div>
        </section>

        <section className="card recommendation">
          <div className="section-heading">
            <i />
            <h2>推荐操作</h2>
          </div>
          {["开展云服务商集中度评估", "制定多云或混合云策略", "建立供应商退出计划", "定期进行业务连续性演练", "加强云服务合同管理与SLA监控"].map((item) => (
            <p key={item}>{item}</p>
          ))}
        </section>
      </aside>
    </main>
  );
}

function RegulatoryView() {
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
            {regions.slice(0, 5).map(([name, count], index) => (
              <button className={index === 1 ? "selected" : ""} key={name} type="button">
                <span>{name}</span>
                <em>{count}</em>
              </button>
            ))}
          </div>
        </section>

        <section>
          <h3>内容类型</h3>
          <div className="check-list">
            {[
              ["监管政策", "1,245"],
              ["监管指引", "856"],
              ["监管通知", "357"],
              ["处罚案例", "2,356"],
            ].map(([name, count]) => (
              <label key={name}>
                <input defaultChecked type="checkbox" />
                <span>{name}</span>
                <em>{count}</em>
              </label>
            ))}
          </div>
        </section>

        <section>
          <h3>生效状态</h3>
          <div className="check-list">
            {[
              ["全部", ""],
              ["即将生效", "245"],
              ["已生效", "2,156"],
              ["已失效", "57"],
            ].map(([name, count], index) => (
              <label key={name}>
                <input defaultChecked={index === 0} type="checkbox" />
                <span>{name}</span>
                <em>{count}</em>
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
          {["监管机构", "内容类型", "主题领域", "生效状态", "发布日期"].map((item) => (
            <div className="policy-filter-item" key={item}>
              <button type="button">{item}</button>
            </div>
          ))}
        </div>
        <div className="policy-items">
          {policyItems.map((item, index) => (
            <article className={index === 0 ? "selected" : ""} key={item.title}>
              <FlagBadge code={item.region} />
              <div>
                <h3>{item.title}</h3>
                <p>{item.subtitle}</p>
                <div>
                  {item.tags.map((tag) => (
                    <span className="soft-tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <time>{item.date}</time>
              <em>{item.level}</em>
            </article>
          ))}
        </div>
        <div className="pagination">
          <span>共 856 条</span>
          {[1, 2, 3, 4, 5].map((page) => (
            <button className={page === 1 ? "active" : ""} key={page} type="button">
              {page}
            </button>
          ))}
          <button type="button">86</button>
        </div>
      </section>

      <section className="policy-detail card">
        <div className="detail-tabs">
          <button className="active" type="button">
            政策详情
          </button>
          <button type="button">关键要点</button>
        </div>
        <h1>DORA - 数字运营韧性法案（监管技术标准更新）</h1>
        <p className="english">Digital Operational Resilience Act - RTS on ICT Third-Party Risk Management</p>
        <dl className="policy-meta">
          <div>
            <dt>发布机构</dt>
            <dd>EBA, ESMA, EIOPA</dd>
          </div>
          <div>
            <dt>发布日期</dt>
            <dd>2026-06-28</dd>
          </div>
          <div>
            <dt>生效日期</dt>
            <dd>2026-07-17</dd>
          </div>
          <div>
            <dt>适用机构</dt>
            <dd>欧盟金融机构及其ICT第三方服务提供商</dd>
          </div>
          <div>
            <dt>主题领域</dt>
            <dd>ICT第三方风险管理、运营韧性、事件报告</dd>
          </div>
          <div>
            <dt>影响程度</dt>
            <dd className="stars">★★★★★</dd>
          </div>
        </dl>
        <div className="ai-summary">
          <h3>AI自动摘要</h3>
          <p>
            该监管要求银行建立ICT风险治理体系，加强第三方科技供应商管理，完善重大ICT事件报告机制，并持续提升运营恢复能力。对于中国银行海外机构，重点关注云服务供应商、跨境数据、ICT合同与退出安排。
          </p>
        </div>
        <div className="action-row">
          <button type="button">全文下载</button>
          <button type="button">AI摘要</button>
          <button type="button">影响分析</button>
        </div>
      </section>

      <aside className="case-stack card">
        <div className="section-heading">
          <i />
          <h2>相关处罚案例</h2>
        </div>
        <span className="case-count">(23)</span>
        <div className="case-list">
          {enforcementCases.map(([id, bank, reason, amount, level]) => (
            <article key={id}>
              <div className="case-icon">§</div>
              <div>
                <strong>Case ID: {id}</strong>
                <span>{bank}</span>
                <p>处罚原因：{reason}</p>
                <p>处罚金额：{amount}</p>
              </div>
              <em className={level === "高风险" ? "risk-high" : level === "中风险" ? "risk-mid" : "risk-low"}>{level}</em>
            </article>
          ))}
        </div>
        <button className="full-button" type="button">
          查看全部案例
        </button>
      </aside>
    </main>
  );
}

export function RiskIntelligenceDashboard() {
  const [activeView, setActiveView] = useState<ViewKey>("risk");

  return (
    <div className="app-shell">
      <TopBar activeView={activeView} setActiveView={setActiveView} />
      {activeView === "risk" ? <RiskLibraryView /> : <RegulatoryView />}
    </div>
  );
}
