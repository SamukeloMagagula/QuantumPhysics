import { useEffect, useRef, useState } from 'react';
import { downloadCertificate, renderCertificate } from '../lib/certificate';
import { getLearnerName, setLearnerName } from '../lib/progress';
import GlassPanel from './GlassPanel';

type CertificateModalProps = {
  title: string;
  subtitle: string;
  kind: 'module' | 'course';
  onClose: () => void;
  onIssued: () => void;
};

export default function CertificateModal({ title, subtitle, kind, onClose, onIssued }: CertificateModalProps) {
  const [name, setName] = useState(getLearnerName() ?? '');
  const previewRef = useRef<HTMLDivElement>(null);
  const date = new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });

  useEffect(() => {
    if (!name.trim() || !previewRef.current) return;
    const canvas = renderCertificate({ learnerName: name.trim(), title, subtitle, date, kind });
    canvas.style.width = '100%';
    canvas.style.borderRadius = '0.75rem';
    previewRef.current.replaceChildren(canvas);
  }, [name, title, subtitle, date, kind]);

  function handleDownload() {
    const trimmed = name.trim();
    if (!trimmed) return;
    setLearnerName(trimmed);
    downloadCertificate(
      { learnerName: trimmed, title, subtitle, date, kind },
      `${title.replace(/\s+/g, '-').toLowerCase()}-certificate.png`
    );
    onIssued();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-6">
      <GlassPanel className="flex max-h-[90vh] w-full max-w-xl flex-col gap-5 overflow-y-auto p-6">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-xl">Your certificate</h3>
          <button type="button" onClick={onClose} className="text-ink-3 hover:text-ink-1">
            {'✕'}
          </button>
        </div>

        <label className="flex flex-col gap-1.5">
          <span className="label-mono">Name to print on certificate</span>
          <input
            autoFocus
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="rounded-xl border border-black/10 bg-black/5 px-4 py-2.5 text-ink-1 outline-none focus:border-accent/50"
          />
        </label>

        <div ref={previewRef} className="overflow-hidden rounded-xl border border-black/10" />

        <div className="flex gap-3">
          <button type="button" className="btn-primary" disabled={!name.trim()} onClick={handleDownload}>
            Download certificate
          </button>
          <button type="button" className="btn-ghost" onClick={onClose}>
            Close
          </button>
        </div>
      </GlassPanel>
    </div>
  );
}
