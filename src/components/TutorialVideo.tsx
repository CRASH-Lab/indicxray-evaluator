// Round-2 walkthrough video, served from /public. Shared by the start page
// and the dashboard's "View Tutorial" dialog.
export const TUTORIAL_TITLE = 'Evaluator Tutorial'

export const TUTORIAL_TOPICS = [
  'Finding your assigned cases on the dashboard',
  'Opening a case and comparing the six model outputs against the reference image',
  'Understanding the prompt structure (Attribute + Finding)',
  'The five evaluation metrics and their Instructions',
  'Where to find the Evaluator’s Guide',
]

export function TutorialVideo() {
  return (
    <video
      className="w-full rounded-lg bg-black aspect-video"
      src="/tutorial.mp4"
      poster="/tutorial-poster.jpg"
      controls
      preload="metadata"
      playsInline
    >
      Your browser can't play this video.{' '}
      <a href="/tutorial.mp4" className="underline">Download the tutorial</a>.
    </video>
  )
}

export function TutorialTopics() {
  return (
    <div className="mt-6 text-sm text-gray-400 bg-slate-800/50 rounded p-4">
      <p className="font-semibold text-white mb-2">Tutorial Topics:</p>
      <ul className="list-disc list-inside space-y-1 text-xs">
        {TUTORIAL_TOPICS.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </div>
  )
}
