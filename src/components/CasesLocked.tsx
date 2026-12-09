import { useNavigate } from 'react-router-dom'
import { Clock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { casesOpen } from '@/lib/runtimeConfig'

export function CasesLockedNotice() {
  return (
    <div className="rounded-xl border border-medical-gray bg-medical-dark-gray p-10 text-center">
      <div className="mx-auto mb-4 w-fit rounded-full bg-amber-500/10 p-4">
        <Clock className="h-12 w-12 text-amber-400" />
      </div>
      <h2 className="mb-2 text-2xl font-semibold text-white">New cases are being uploaded</h2>
      <p className="text-gray-400">
        The evaluation will open as soon as the update is complete. Please check back soon.
      </p>
    </div>
  )
}

// Wraps doctor-facing case routes so bookmarked links also show the notice.
// Supervisors can still open them.
export function CasesGate({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate()
  if (casesOpen() || localStorage.getItem('userRole') === 'supervisor') return <>{children}</>
  const userId = localStorage.getItem('userId')
  return (
    <div className="container mx-auto max-w-2xl py-20">
      <CasesLockedNotice />
      {userId && (
        <div className="mt-6 text-center">
          <Button variant="outline" onClick={() => navigate(`/select-stage/${userId}`)}>
            Back
          </Button>
        </div>
      )}
    </div>
  )
}
