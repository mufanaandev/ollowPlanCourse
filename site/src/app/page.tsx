import { Header } from "@/components/Header";
import { runSteps, setupIntro, setupSteps } from "@/components/steps/content";
import { Steps } from "@/components/steps/Steps";
import { ProjectTree } from "@/components/tree/ProjectTree";
import { Troubleshooting } from "@/components/trouble/Troubleshooting";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Steps id="setup" title="1. Set up your computer" intro={setupIntro} steps={setupSteps} />
        <ProjectTree />
        <Steps id="run" title="3. Run it" steps={runSteps} />
        <Troubleshooting />
      </main>
    </>
  );
}
