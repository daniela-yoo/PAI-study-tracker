import { ClipboardList, ListChecks } from 'lucide-react'

import { Header } from '@/components/layout/Header'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ProgressTrackerTab } from '@/components/progress/ProgressTrackerTab'
import { StudyAgendaTab } from '@/components/agenda/StudyAgendaTab'
import { useProgressLogs } from '@/hooks/useProgressLogs'

function App() {
  const progress = useProgressLogs()

  return (
    <div className="min-h-screen bg-background">
      <Header overallCompletionRate={progress.overallCompletionRate} />

      <main className="mx-auto max-w-6xl px-6 py-6">
        <Tabs defaultValue="progress">
          <TabsList>
            <TabsTrigger value="progress" className="gap-1.5">
              <ListChecks className="size-4" />
              Progress Tracker
            </TabsTrigger>
            <TabsTrigger value="agenda" className="gap-1.5">
              <ClipboardList className="size-4" />
              Study Agenda
            </TabsTrigger>
          </TabsList>

          <TabsContent value="progress" className="mt-4">
            <ProgressTrackerTab progress={progress} />
          </TabsContent>

          <TabsContent value="agenda" className="mt-4">
            <StudyAgendaTab progress={progress} />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}

export default App
