"use client";

import { useState } from "react";
import { DashboardHeader } from "@/components/recruiting-dashboard/dashboard-header";
import { DashboardSidebar } from "@/components/recruiting-dashboard/dashboard-sidebar";
import { DashboardOverview } from "@/components/recruiting-dashboard/dashboard-overview";
import { JobsManagement } from "@/components/recruiting-dashboard/jobs-management";
import { CandidatesPipeline } from "@/components/recruiting-dashboard/candidates-pipeline";
import { AIMatching } from "@/components/recruiting-dashboard/ai-matching";
import { AnalyticsDashboard } from "@/components/recruiting-dashboard/analytics-dashboard";
import { VendorManagement } from "@/components/recruiting-dashboard/vendor-management";
import { PipelineOverview } from "@/components/recruiting-dashboard/pipeline-overview";
import { CalendarManagement } from "@/components/recruiting-dashboard/calendar-management";
import { MessagesCenter } from "@/components/recruiting-dashboard/messages-center";
import { SettingsPanel } from "@/components/recruiting-dashboard/settings-panel";

export function RecruitingDashboardApp() {
  const [activeTab, setActiveTab] = useState("overview");

  const renderContent = () => {
    switch (activeTab) {
      case "overview":
        return <DashboardOverview />;
      case "jobs":
        return <JobsManagement />;
      case "candidates":
        return <CandidatesPipeline />;
      case "ai-matching":
        return <AIMatching />;
      case "analytics":
        return <AnalyticsDashboard />;
      case "vendors":
        return <VendorManagement />;
      case "pipeline":
        return <PipelineOverview />;
      case "calendar":
        return <CalendarManagement />;
      case "messages":
        return <MessagesCenter />;
      case "settings":
        return <SettingsPanel />;
      default:
        return <DashboardOverview />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />
      <div className="flex">
        <DashboardSidebar activeTab={activeTab} onTabChange={setActiveTab} />
        <main className="flex-1 p-6">{renderContent()}</main>
      </div>
    </div>
  );
}
