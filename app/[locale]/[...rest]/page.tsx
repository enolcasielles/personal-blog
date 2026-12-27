import { notFound } from 'next/navigation';

// Hace que las rutas desconocidas usen el not-found traducido.
export default function CatchAllPage() {
  notFound();
}
