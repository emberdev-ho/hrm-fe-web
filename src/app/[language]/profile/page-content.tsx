"use client";

import useAuth from "@/services/auth/use-auth";
import withPageRequiredAuth from "@/services/auth/with-page-required-auth";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import Link from "@/components/link";
import { useTranslation } from "@/services/i18n/client";

function Profile() {
  const { user } = useAuth();
  const { t } = useTranslation("profile");
  return (
    <div className="container mx-auto max-w-lg px-4 py-6">
      <div className="flex flex-col gap-6 pt-4 sm:flex-row sm:items-start">
        <Avatar className="size-40 shrink-0">
          <AvatarImage
            src={user?.photo?.path}
            alt={`${user?.firstName} ${user?.lastName}`}
            data-testid="user-icon"
          />
          <AvatarFallback className="text-2xl">
            {user?.firstName?.[0]}
            {user?.lastName?.[0]}
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0 flex-1 space-y-4">
          <h1
            className="text-3xl font-semibold tracking-tight"
            data-testid="user-name"
          >
            {user?.firstName} {user?.lastName}
          </h1>
          <p className="text-muted-foreground text-xl" data-testid="user-email">
            {user?.email}
          </p>
          <Button asChild>
            <Link href="/profile/edit" data-testid="edit-profile">
              {t("profile:actions.edit")}
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

export default withPageRequiredAuth(Profile);
