import type { ModuleVideo } from '../types';
import GlassPanel from './GlassPanel';

export default function VideoEmbed({ video }: { video: ModuleVideo }) {
  return (
    <GlassPanel className="overflow-hidden p-4">
      <div className="label-mono mb-3">Watch · reference video</div>
      <div className="aspect-video overflow-hidden rounded-xl border border-black/8">
        <iframe
          className="h-full w-full"
          src={`https://www.youtube.com/embed/${video.youtubeId}`}
          title={video.title}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
      <p className="mt-3 text-sm text-ink-3">{video.title}</p>
    </GlassPanel>
  );
}
