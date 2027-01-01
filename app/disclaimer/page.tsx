import type { Metadata } from "next";
import { Policy, UL } from "@/components/legal";
import { site } from "@/lib/site.ts";
export const metadata: Metadata = { title: "Health disclaimer" };
export default function Page() {
  return (
    <Policy title="Health disclaimer" lead="What our products are, what they are not, and how to read the research on this website."
      sections={[
        { id: "supplements", title: "Supplements, not medicines", body: <p>Longwave products are health supplements, regulated as food under the Food Safety and Standards Act, 2006. They are not medicines. They are not intended to diagnose, treat, cure or prevent any disease. They don’t replace a varied diet, a healthy lifestyle, or any medicine your doctor has prescribed.</p> },
        { id: "doctor", title: "Speak to your doctor first", body: <><p>Speak to a doctor before taking any supplement if you:</p><UL items={["are pregnant, trying to conceive or breastfeeding", "are under 18", "take any prescribed medicine, especially blood thinners or antiplatelet medicines", "have a medical condition, a bleeding disorder, or surgery or dental work planned", "are allergic to any ingredient"]} /><p>Read the label, and don’t go over the stated daily serving.</p></> },
        { id: "natto", title: "Nattokinase and bleeding", body: <p>Nattokinase may raise the risk of bleeding, above all with blood thinners or aspirin. Serious bleeding has been reported. Nattokinase is not a treatment for clots. For a suspected heart attack or stroke, call your local emergency number (112 in India).</p> },
        { id: "lactoferrin", title: "Lactoferrin is not iron", body: <p>Lactoferrin is a protein that binds iron. It isn’t an iron supplement. If you have low iron or anaemia, or think you might, speak to your doctor.</p> },
        { id: "research", title: "About the research we cite", body: <p>The numbers on this website come from published studies of ingredients. They describe what happened to the people in those studies, on average. They are not promises about you, and they are not studies of our finished products. Some people see little or no change.</p> },
        { id: "side", title: "If something doesn’t feel right", body: <p>Stop taking the product and speak to a doctor. Then tell us, so we can record it and look into it: <a href={`mailto:${site.company.email.value}`} className="link">{site.company.email.value}</a></p> },
      ]} />
  );
}
