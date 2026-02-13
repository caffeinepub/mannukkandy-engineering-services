import { Separator } from '@/components/ui/separator';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
}

export default function SectionHeader({ title, subtitle }: SectionHeaderProps) {
  return (
    <div className="text-center max-w-3xl mx-auto">
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">{title}</h2>
      {subtitle && <p className="text-lg text-muted-foreground mb-6">{subtitle}</p>}
      <div className="flex items-center justify-center gap-3">
        <Separator className="max-w-[100px] bg-primary" />
        <div className="h-1 w-1 rounded-full bg-primary" />
        <Separator className="max-w-[100px] bg-primary" />
      </div>
    </div>
  );
}
