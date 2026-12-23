import { useForm } from '@inertiajs/react';
import { FieldError } from '../../components/Page';

export default function QuizForm({ url, quiz, submission, locked }) {
  const { data, setData, post, processing, errors } = useForm({ answers: quiz.map(() => '') });
  const answer = (index, value) => setData('answers', data.answers.map((old, at) => (at === index ? value : old)));

  function submit(event) {
    event.preventDefault();
    post(url, { preserveScroll: true });
  }

  if (locked) {
    return (
      <div className="card form-stack">
        <h2>Kuis</h2>
        <p className="notice">
          <strong>Nilai dari instruktur: {submission.score}</strong>
          {submission.feedback && ` · ${submission.feedback}`} Kuis tidak bisa diulang.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="card form-stack">
      <h2>Kuis</h2>
      {submission?.graded_at && (
        <p className="notice" role="status">
          <strong>Nilai terakhir: {submission.score}</strong>
          {submission.feedback && ` · ${submission.feedback}`} Anda boleh mengulang.
        </p>
      )}
      {quiz.map((question, index) => (
        question.options.length > 0 ? (
          <fieldset key={index} className="checks">
            <legend>{index + 1}. {question.text}</legend>
            {question.options.map((option, choice) => (
              <label key={choice}>
                <input type="radio" name={`soal-${index}`} required checked={data.answers[index] === String(choice)}
                  onChange={() => answer(index, String(choice))} />
                {option}
              </label>
            ))}
          </fieldset>
        ) : (
          <label key={index} className="field">
            {index + 1}. {question.text}
            <input required maxLength={500} autoComplete="off" spellCheck={false} value={data.answers[index]}
              onChange={(event) => answer(index, event.target.value)} />
          </label>
        )
      ))}
      <FieldError message={errors.answers} />
      <div className="row-actions">
        <button type="submit" className="btn primary" disabled={processing}>Periksa jawaban</button>
      </div>
    </form>
  );
}
