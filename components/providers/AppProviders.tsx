"use client";

import { CookieConsentDynamic } from "@/components/layout/CookieConsentDynamic";
import { HomePreloadGateProvider } from "@/components/providers/HomePreloadGateProvider";
import { LocaleProvider } from "@/components/providers/LocaleProvider";
import { WelcomeGateProvider } from "@/components/providers/WelcomeGateProvider";
import { LanguageWelcomeScreen } from "@/components/ui/LanguageWelcomeScreen";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <LocaleProvider>
      <WelcomeGateProvider>
        <HomePreloadGateProvider>
          {children}
          <LanguageWelcomeScreen />
        </HomePreloadGateProvider>
        <CookieConsentDynamic />
      </WelcomeGateProvider>
    </LocaleProvider>
  );
}
