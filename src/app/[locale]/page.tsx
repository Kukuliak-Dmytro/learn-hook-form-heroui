import { myFeatureFlag } from "@/flags";
import { getCurrentUser } from "@/lib/user";
import WelcomePage from "@/components/templates/welcome-page";

export default async function Home() {
  const isWelcomePageEnabled = await myFeatureFlag();
  const currentUser = await getCurrentUser();

  return (
    <WelcomePage
      currentUser={currentUser}
      flagValue={isWelcomePageEnabled}
    />
  );
}