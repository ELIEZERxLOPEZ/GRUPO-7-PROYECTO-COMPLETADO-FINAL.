import { SiteNav } from '@/components/site-nav'
import { Hero } from '@/components/hero'
import { Problems } from '@/components/problems'
import { TwoSides } from '@/components/two-sides'
import { ModulesScroll } from '@/components/modules-scroll'
import { Species } from '@/components/species'
import { DashboardPreview } from '@/components/dashboard-preview'
import { Roles } from '@/components/roles'
import { Flows } from '@/components/flows'
import { Closing } from '@/components/closing'

export default function Page() {
  return (
    <>
      <SiteNav />
      <main>
        <Hero />
        <Problems />
        <TwoSides />
        <ModulesScroll />
        <Species />
        <DashboardPreview />
        <Roles />
        <Flows />
        <Closing />
      </main>
    </>
  )
}
