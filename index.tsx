import { createFileRoute } from "@tanstack/react-router";

// The game is a standalone static app in public/juego; this route shows it full screen.
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sin Bulos en el Plato · IES Playa Flamenca" },
      {
        name: "description",
        content:
          "Aprende nutrición jugando con el flamenco del ciclo de Dietética del IES Playa Flamenca.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <iframe
      src="/juego/index.html"
      title="Sin Bulos en el Plato"
      className="fixed inset-0 h-full w-full border-0"
      allow="fullscreen"
    />
  );
}
