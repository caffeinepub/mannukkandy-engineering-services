import { Shield, Clock, CheckCircle2, Users } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import SectionHeader from './SectionHeader';

const highlights = [
  {
    icon: Shield,
    title: 'Safety First',
    description: 'Uncompromising commitment to workplace safety with certified safety protocols and trained personnel.',
  },
  {
    icon: CheckCircle2,
    title: 'Quality Assurance',
    description: 'Rigorous quality control processes ensure every project meets the highest industry standards.',
  },
  {
    icon: Clock,
    title: 'On-Time Delivery',
    description: 'Proven track record of completing projects on schedule without compromising on quality.',
  },
  {
    icon: Users,
    title: 'Skilled Workforce',
    description: 'Highly trained and certified professionals with extensive experience across all construction trades.',
  },
];

export default function HighlightsSection() {
  return (
    <div className="py-20 bg-primary/5">
      <div className="container">
        <SectionHeader
          title="Why Choose Us"
          subtitle="Excellence in every aspect of our service delivery"
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((highlight, index) => {
            const Icon = highlight.icon;
            return (
              <Card key={index} className="text-center border-2 hover:border-primary/50 transition-colors">
                <CardContent className="pt-6">
                  <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <Icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{highlight.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{highlight.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
