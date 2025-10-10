import { myFeatureFlag } from "@/shared/config/flags";
import { Welcome } from "@/widgets/welcome";

export default async function Home() {
  // Server-side feature flag
  const isWelcomePageEnabled = await myFeatureFlag();

  return (
    <Welcome
      flagValue={isWelcomePageEnabled}
    />
  );
}