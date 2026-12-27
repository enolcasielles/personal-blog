export interface LineDrawing {
  // Trazos sobre un lienzo de 360 × 144. Los que llegan desde la izquierda
  // empiezan en x = -800 para tocar el borde en paneles más anchos.
  path: string;
  // Segundo plano, en trazo discontinuo y tenue.
  ghost?: string;
  // Punto en el que termina la línea, como en la de la portada.
  end: [number, number];
}

export const projectCovers: Record<string, LineDrawing> = {
  // Cajas apiladas en un almacén.
  beeping: {
    path: 'M-800 116H320M112 116V74H172V116M172 74H232V116M142 74V32H202V74M136 74V86H148V74M196 74V86H208V74M166 32V44H178V32',
    end: [320, 116],
  },
  // Una ruta que va saltando de ciudad en ciudad.
  airhopping: {
    path: 'M-800 116H60C82 34 128 34 150 116C164 70 194 70 208 116C234 12 294 12 320 116',
    end: [320, 116],
  },
  // Una cerveza conectada.
  tappy: {
    path: 'M-800 116H320M152 116L144 58H216L208 116M144 58C130 46 144 32 158 38C164 24 190 24 196 36C212 28 230 44 216 58M214 68H226Q238 68 238 80V88Q238 100 226 100H210M170 18Q180 10 190 18M160 9Q180 -7 200 9',
    end: [320, 116],
  },
  // Los datos de cada sistema se juntan y se convierten en una gráfica.
  'rockstar-data': {
    path: 'M-800 32H50C105 32 105 76 155 76M-800 76H180L202 58L224 88L250 46L276 66L312 30M-800 120H50C105 120 105 76 155 76',
    end: [312, 30],
  },
  // Una torre que vigila.
  atalaya: {
    path: 'M-800 116H320M156 116L166 58H194L204 116M160 58H200M166 58V38H194V58M160 38L180 20L200 38M162 82H198M212 44L256 32M212 52L256 62M148 44L104 32M148 52L104 62',
    end: [320, 116],
  },
  // Un cuadro que, visto por la cámara, se reproduce.
  mooviment: {
    path: 'M-800 116H320M126 116V36H234V116M168 58L198 76L168 94ZM110 38V20H128M232 20H250V38',
    end: [320, 116],
  },
  // Escalones hacia un objetivo.
  moneyup: {
    path: 'M-800 116H96V98H134V80H172V62H210V116H320M192 62V22L216 31L192 40',
    end: [320, 116],
  },
};

// Dibujos de los tres casos de la home.
export const caseCovers: LineDrawing[] = [
  // El banco que no éramos, detrás; el negocio real, delante.
  {
    ghost: 'M70 116V104H186V116M80 104V62M104 104V62M128 104V62M152 104V62M176 104V62M70 62H186L128 26Z',
    path: 'M-800 116H320M220 116V84H280V116M214 84L222 66H278L286 84ZM240 116V98H256V116',
    end: [320, 116],
  },
  // Un dashboard.
  {
    path: 'M-800 116H320M110 116V28H250V116M110 48H250M130 116V92H146V116M158 116V76H174V116M186 116V84H202V116M214 116V62H230V116M120 38H121M130 38H131',
    end: [320, 116],
  },
  // Un puente sobre el hueco que dejó la línea.
  {
    path: 'M-800 84H136L146 98L134 110L142 126M320 84H224L214 98L228 110L218 126M116 84V72H244V84H136M224 84H244M128 78H129M232 78H233',
    end: [320, 84],
  },
];
