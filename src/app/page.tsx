import { Suspense } from "react";
import {
  GreetingExperience,
  GreetingFallback,
} from "@/components/greeting-experience";

export default function Home() {
  return (
    <Suspense fallback={<GreetingFallback />}>
      <GreetingExperience />
    </Suspense>
  );
}
