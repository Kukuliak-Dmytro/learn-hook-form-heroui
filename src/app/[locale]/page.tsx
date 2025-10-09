import { myFeatureFlag } from "@/flags";
import WelcomePageWrapper from "@/components/templates/welcome-page-wrapper";

export default async function Home() {
  // Server-side feature flag
  const isWelcomePageEnabled = await myFeatureFlag();

  return (
    <WelcomePageWrapper
      flagValue={isWelcomePageEnabled}
    />
  );
}