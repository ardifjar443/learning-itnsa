import { lazy, Suspense } from 'react';
import { Page } from '../../components/Page';
import SubmissionForm from './SubmissionForm';

const MarkdownPreview = lazy(() => import('../../components/MarkdownPreview'));

export default function Material({ classroom, item, canSubmit, submission, limits }) {
  const kind = item.type === 'exercise' ? 'Latihan' : 'Materi';

  return (
    <Page title={item.title} eyebrow={`${kind} · ${item.level} · ${item.duration}`} lead={item.summary}
      back={[`/classrooms/${classroom.id}/materials`, `Kembali ke materi ${classroom.name}`]}>
      {item.prerequisites && <p className="muted small">Prasyarat: {item.prerequisites}</p>}
      {item.tools && <p className="muted small">Alat: {item.tools}</p>}
      <div className="card">
        <Suspense fallback={<p className="muted">Memuat materi...</p>}>
          <MarkdownPreview content={item.body} />
        </Suspense>
      </div>
      {canSubmit && (
        <SubmissionForm key={item.id} limits={limits} submission={submission}
          url={`/classrooms/${classroom.id}/materials/${item.id}/submission`} />
      )}
    </Page>
  );
}
