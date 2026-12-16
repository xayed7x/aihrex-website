import { Plus } from "lucide-react";
import type { ReactNode } from "react";
import { Text } from "@/components/ui/Text";
import type { PracticeFaqItem } from "@/content/practices";

/** Native disclosures: keyboard support and state come from the browser. */
export function PracticeFaq({ items }: { items: PracticeFaqItem[] }): ReactNode {
  return (
    <div className="border-b border-hairline">
      {items.map((item) => (
        <details key={item.question} className="group border-t border-hairline">
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 font-medium [&::-webkit-details-marker]:hidden">
            {item.question}
            <Plus
              aria-hidden="true"
              className="size-6 shrink-0 text-muted transition-transform group-open:rotate-45"
            />
          </summary>
          <Text className="max-w-reading pb-6 text-muted">{item.answer}</Text>
        </details>
      ))}
    </div>
  );
}
