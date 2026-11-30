import { useState } from 'react';

type Basis = '+' | 'x';
type Photon = {
  aliceBit: 0 | 1;
  aliceBasis: Basis;
  eveBasis: Basis;
  eveBit: 0 | 1;
  bobBasis: Basis;
  bobBit: 0 | 1;
  basisMatch: boolean;
  keyError: boolean;
};

const N = 10;

function randomBit(): 0 | 1 {
  return Math.random() < 0.5 ? 0 : 1;
}

function randomBasis(): Basis {
  return Math.random() < 0.5 ? '+' : 'x';
}

function runBB84(eveActive: boolean): Photon[] {
  const photons: Photon[] = [];
  for (let i = 0; i < N; i++) {
    const aliceBit = randomBit();
    const aliceBasis = randomBasis();

    // What actually travels to Bob: either Alice's original photon, or — if Eve intercepts —
    // whatever Eve re-sends after measuring it in her own guessed basis.
    const eveBasis = randomBasis();
    const eveBit = eveActive ? (eveBasis === aliceBasis ? aliceBit : randomBit()) : aliceBit;
    const transmittedBasis = eveActive ? eveBasis : aliceBasis;

    const bobBasis = randomBasis();
    const bobBit = bobBasis === transmittedBasis ? eveBit : randomBit();

    const basisMatch = bobBasis === aliceBasis;
    const keyError = basisMatch && bobBit !== aliceBit;

    photons.push({ aliceBit, aliceBasis, eveBasis, eveBit, bobBasis, bobBit, basisMatch, keyError });
  }
  return photons;
}

export default function BB84Sim() {
  const [eveActive, setEveActive] = useState(false);
  const [photons, setPhotons] = useState<Photon[]>(() => runBB84(false));

  const kept = photons.filter((p) => p.basisMatch);
  const errors = kept.filter((p) => p.keyError);
  const errorRate = kept.length ? Math.round((errors.length / kept.length) * 100) : 0;

  function regenerate(nextEve = eveActive) {
    setPhotons(runBB84(nextEve));
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center gap-4">
        <button type="button" className="btn-primary" onClick={() => regenerate()}>
          Generate new photons
        </button>
        <label className="flex items-center gap-2 text-sm text-ink-2">
          <input
            type="checkbox"
            checked={eveActive}
            onChange={(e) => {
              setEveActive(e.target.checked);
              regenerate(e.target.checked);
            }}
          />
          Eavesdropper (Eve) intercepting
        </label>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-center text-xs">
          <thead>
            <tr className="label-mono">
              <th className="p-1.5 text-left">Photon</th>
              {photons.map((_, i) => (
                <th key={i} className="p-1.5">
                  {i + 1}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <Row label="Alice bit" values={photons.map((p) => p.aliceBit)} />
            <Row label="Alice basis" values={photons.map((p) => p.aliceBasis)} />
            {eveActive && <Row label="Eve basis" values={photons.map((p) => p.eveBasis)} dim />}
            {eveActive && <Row label="Eve bit sent" values={photons.map((p) => p.eveBit)} dim />}
            <Row label="Bob basis" values={photons.map((p) => p.bobBasis)} />
            <Row label="Bob result" values={photons.map((p) => p.bobBit)} />
            <tr>
              <td className="p-1.5 text-left text-ink-3">Kept in key?</td>
              {photons.map((p, i) => (
                <td key={i} className="p-1.5">
                  {p.basisMatch ? (
                    <span className={p.keyError ? 'text-danger' : 'text-ok'}>{p.keyError ? '✗' : '✓'}</span>
                  ) : (
                    <span className="text-ink-4">—</span>
                  )}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap items-center gap-6">
        <div>
          <span className="label-mono">Sifted key length</span>
          <p className="text-lg font-semibold text-ink-1">{kept.length} bits</p>
        </div>
        <div>
          <span className="label-mono">Error rate in sifted key</span>
          <p className={`text-lg font-semibold ${errorRate > 10 ? 'text-danger' : 'text-ok'}`}>{errorRate}%</p>
        </div>
      </div>
      <p className="text-xs text-ink-3">
        Alice and Bob only keep bits where their randomly chosen bases happened to match (the
        "basis" rows), then compare a sample of those to check for errors. Toggle Eve on and off and
        regenerate a few times — without her, the error rate stays near 0%; with her guessing the
        wrong basis roughly half the time, she introduces errors that Alice and Bob can detect.
      </p>
    </div>
  );
}

function Row({ label, values, dim }: { label: string; values: (string | number)[]; dim?: boolean }) {
  return (
    <tr className={dim ? 'text-ink-4' : 'text-ink-2'}>
      <td className="p-1.5 text-left text-ink-3">{label}</td>
      {values.map((v, i) => (
        <td key={i} className="p-1.5 font-mono">
          {v}
        </td>
      ))}
    </tr>
  );
}
