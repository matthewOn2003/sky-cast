import { CloudSun } from 'lucide-react'

import { ThemeToggle } from '@/components/weather/ThemeToggle'
import { cn } from '@/lib/utils'

interface HeaderProps {
  title?: string
  className?: string
}

export const Header = ({ title = 'SkyCast', className }: HeaderProps) => {
  return (
    <header
      className={cn(
        'sticky top-0 z-20 w-full border-b border-border bg-background/80 backdrop-blur',
        className,
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-2">
          <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <CloudSun className="size-5" aria-hidden="true" />
          </span>
          <span className="text-lg font-bold tracking-tight">{title}</span>
        </div>
        <ThemeToggle />
      </div>
    </header>
  )
}
