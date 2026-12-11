import { AppHeader } from '@/components/app-header'
import { Catalog } from '@/components/catalog'
import { SystemHero } from '@/components/system-hero'
export default function SystemPage() { return <div className="min-h-screen bg-background text-foreground"><AppHeader/><SystemHero area="catalogo"/><div id="contenido-catalogo" className="scroll-reveal-content scroll-mt-48 md:scroll-mt-24"><Catalog/></div></div> }
