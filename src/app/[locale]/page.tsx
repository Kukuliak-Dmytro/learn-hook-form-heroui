import { myFeatureFlag } from "@/flags";
import { getCurrentUser } from "@/lib/user";
import WelcomeVariantA from "@/components/templates/welcome-variant-a";
import WelcomeVariantB from "@/components/templates/welcome-variant-b";
import { FeatureFlagTracker } from "@/components/templates/feature-flag-tracker";

export default async function Home() {
  const isWelcomePageEnabled = await myFeatureFlag();
  const currentUser = await getCurrentUser();

  return (
    <>
      <FeatureFlagTracker
        flagName="welcome-page"
        flagValue={isWelcomePageEnabled}
        currentUser={currentUser}
      />
      {isWelcomePageEnabled ? (
        <WelcomeVariantB currentUser={currentUser} />
      ) : (
        <WelcomeVariantA currentUser={currentUser} />
      )}
    </>
  );
}