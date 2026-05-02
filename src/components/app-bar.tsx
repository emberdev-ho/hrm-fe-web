"use client";

import { useState } from "react";
import useAuth from "@/services/auth/use-auth";
import useAuthActions from "@/services/auth/use-auth-actions";
import { Loader2, Menu } from "lucide-react";
import { useTranslation } from "@/services/i18n/client";
import Link from "@/components/link";
import { RoleEnum } from "@/services/api/types/role";
import ThemeSwitchButton from "@/components/switch-theme-button";
import { IS_SIGN_UP_ENABLED } from "@/services/auth/config";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";

function ResponsiveAppBar() {
  const { t } = useTranslation("common");
  const { user, isLoaded } = useAuth();
  const { logOut } = useAuthActions();
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMobile = () => setMobileOpen(false);

  const NavLinks = ({ mobile = false }: { mobile?: boolean }) => (
    <>
      <Button
        variant={mobile ? "ghost" : "ghost"}
        className={mobile ? "w-full justify-start" : ""}
        asChild
      >
        <Link href="/" onClick={closeMobile}>
          {t("common:navigation.home")}
        </Link>
      </Button>
      {!!user?.role && [RoleEnum.ADMIN].includes(Number(user?.role?.id)) && (
        <Button
          variant="ghost"
          className={mobile ? "w-full justify-start" : ""}
          asChild
        >
          <Link href="/admin-panel/users" onClick={closeMobile}>
            {t("common:navigation.users")}
          </Link>
        </Button>
      )}
    </>
  );

  const AuthLinks = ({ mobile = false }: { mobile?: boolean }) => (
    <>
      <Button
        variant="ghost"
        className={mobile ? "w-full justify-start" : ""}
        asChild
      >
        <Link href="/sign-in" onClick={closeMobile}>
          {t("common:navigation.signIn")}
        </Link>
      </Button>
      {IS_SIGN_UP_ENABLED && (
        <Button
          variant="ghost"
          className={mobile ? "w-full justify-start" : ""}
          asChild
        >
          <Link href="/sign-up" onClick={closeMobile}>
            {t("common:navigation.signUp")}
          </Link>
        </Button>
      )}
    </>
  );

  return (
    <header className="bg-card/80 supports-[backdrop-filter]:bg-card/60 sticky top-0 z-50 border-b backdrop-blur">
      <div className="container mx-auto flex h-14 max-w-7xl items-center gap-4 px-4">
        <div className="flex flex-1 items-center gap-2">
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon" aria-label="Menu">
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="flex w-[280px] flex-col gap-4">
              <SheetHeader>
                <SheetTitle>{t("common:app-name")}</SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-1">
                <NavLinks mobile />
                {isLoaded && !user && (
                  <>
                    <Separator className="my-2" />
                    <AuthLinks mobile />
                  </>
                )}
              </nav>
            </SheetContent>
          </Sheet>

          <Button
            variant="ghost"
            asChild
            className="hidden px-2 font-mono text-base font-bold tracking-widest md:inline-flex"
          >
            <Link href="/">{t("common:app-name")}</Link>
          </Button>

          <nav className="hidden items-center gap-1 md:flex">
            <NavLinks />
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <ThemeSwitchButton />
          {!isLoaded ? (
            <Loader2 className="text-muted-foreground size-6 animate-spin" />
          ) : user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-full"
                  data-testid="profile-menu-item"
                >
                  <Avatar className="size-9">
                    <AvatarImage
                      src={user.photo?.path}
                      alt={`${user.firstName} ${user.lastName}`}
                    />
                    <AvatarFallback>
                      {user.firstName?.[0]}
                      {user.lastName?.[0]}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="mt-2">
                <DropdownMenuItem asChild>
                  <Link href="/profile" data-testid="user-profile">
                    {t("common:navigation.profile")}
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  data-testid="logout-menu-item"
                  onClick={() => logOut()}
                >
                  {t("common:navigation.logout")}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="hidden items-center gap-1 md:flex">
              <AuthLinks />
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default ResponsiveAppBar;
