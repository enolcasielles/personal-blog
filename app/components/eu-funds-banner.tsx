import Image from 'next/image';

// Fondo blanco también en modo oscuro: los logos oficiales llevan texto oscuro.
export default function EUFundsBanner() {
  return (
    <div className="mb-8 rounded-2xl bg-white p-6">
      <Image
        src="/kit_digital.png"
        alt="Programa Kit Digital, financiado por la Unión Europea (NextGenerationEU), Gobierno de España, Red.es y Plan de Recuperación, Transformación y Resiliencia"
        width={3252}
        height={303}
        sizes="(max-width: 896px) 100vw, 848px"
        className="h-auto w-full"
      />
    </div>
  );
}
