import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bar do Coqueiro - Cardápio" },
      { name: "description", content: "Petiscos, drinks, cervejas e coco gelado no Bar do Coqueiro." },
      { property: "og:title", content: "Bar do Coqueiro - Cardápio" },
      { property: "og:description", content: "Petiscos, drinks, cervejas e coco gelado no Bar do Coqueiro." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <iframe
      className="original-menu"
      src="/cardapio-original.html"
      title="Bar do Coqueiro - Cardápio"
    />
  );
}
