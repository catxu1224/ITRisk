import type { Metadata } from "next";
import { RiskIntelligenceDashboard } from "./RiskIntelligenceDashboard";

export const metadata: Metadata = {
  title: "全球金融机构信息科技风险雷达",
  description:
    "面向银行总行风险管理委员会、科技管理部和海外机构管理部门的信息科技风险情报平台。",
};

export default function Home() {
  return <RiskIntelligenceDashboard />;
}
