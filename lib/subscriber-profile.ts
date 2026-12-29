import "server-only";
import type { SubscriberProfile } from "./newsletter";
import { describeProfile, profileQuery, recommendationLine, type Profile, type Recommendation } from "./recommend";
import { profilePass } from "./subscriber-access";

/** What Kit keeps about someone who asked for their grants. */
export function describeForKit(name: string, profile: Profile, recommendations: Recommendation[]): SubscriberProfile {
  const query = profileQuery(profile);
  return {
    name,
    description: describeProfile(profile),
    query: `${query}&pase=${profilePass(query)}`,
    grants: recommendations.map((r) => recommendationLine(r)),
  };
}
