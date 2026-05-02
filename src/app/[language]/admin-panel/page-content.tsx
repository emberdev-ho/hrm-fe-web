"use client";

import { RoleEnum } from "@/services/api/types/role";
import withPageRequiredAuth from "@/services/auth/with-page-required-auth";
import { RecruitingDashboardApp } from "@/components/recruiting-dashboard/recruiting-dashboard-app";

function AdminPanel() {
  return <RecruitingDashboardApp />;
}

export default withPageRequiredAuth(AdminPanel, { roles: [RoleEnum.ADMIN] });
