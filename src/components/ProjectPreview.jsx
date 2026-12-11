import { ImageOff } from 'lucide-react';
import ScaleBox from './previews/ScaleBox.jsx';
import IntelliTestPreview from './previews/IntelliTestPreview.jsx';
import IoTPreview from './previews/IoTPreview.jsx';
import ERPPreview from './previews/ERPPreview.jsx';
import BenchmarkerPreview from './previews/BenchmarkerPreview.jsx';
import GurujiPreview from './previews/GurujiPreview.jsx';
import IQACPreview from './previews/IQACPreview.jsx';

const ILLUSTRATIONS = {
  intellitest: IntelliTestPreview,
  iot: IoTPreview,
  erp: ERPPreview,
  benchmarker: BenchmarkerPreview,
  iqac: IQACPreview,
  guruji: GurujiPreview,
};

/**
 * Shows the project's screenshot if `image` is set, otherwise the built-in
 * illustration, otherwise a clearly marked empty state.
 */
export default function ProjectPreview({ project, className = '' }) {
  if (project.image) {
    return (
      <div className={`aspect-[16/10] w-full overflow-hidden bg-paper ${className}`}>
        <img src={project.image} alt={project.imageAlt || `${project.title} preview`} loading="lazy" width="1280" height="800" className="h-full w-full object-cover" />
      </div>
    );
  }

  const Illustration = ILLUSTRATIONS[project.preview];
  if (Illustration) {
    return (
      <div role="img" aria-label={`Illustrated preview: ${project.imageAlt || project.title}`} className={className}>
        <ScaleBox>
          <Illustration />
        </ScaleBox>
      </div>
    );
  }

  return (
    <div className={`grid aspect-[16/10] w-full place-items-center border border-dashed border-ink/20 bg-paper text-center ${className}`}>
      <div className="px-6">
        <ImageOff className="mx-auto text-ink-muted" size={22} aria-hidden="true" />
        <p className="mt-2 text-sm text-ink-soft">Preview coming soon</p>
        <p className="label mt-1">add `image` in src/data/projects.js</p>
      </div>
    </div>
  );
}
