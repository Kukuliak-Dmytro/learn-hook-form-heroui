import { growthbookAdapter } from '@flags-sdk/growthbook';
import { flag } from 'flags/next';
import { identify } from '@/shared/lib/identify';

export const myFeatureFlag = flag<boolean>({
    key: "welcome-page",
    adapter: growthbookAdapter.feature<boolean>(),
    defaultValue: false,
    identify,
});