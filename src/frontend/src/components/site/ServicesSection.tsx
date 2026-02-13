import { Hammer, Users, HardHat } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import SectionHeader from './SectionHeader';

const services = [
  {
    icon: Hammer,
    title: 'Construction Services',
    description:
      'Complete construction solutions for residential, commercial, and industrial projects. We handle everything from planning and design to execution and completion.',
    features: ['Residential Construction', 'Commercial Buildings', 'Industrial Projects', 'Renovation & Remodeling'],
  },
  {
    icon: Users,
    title: 'Manpower Supply',
    description:
      'Reliable and skilled workforce solutions tailored to your project requirements. We provide trained professionals across all construction trades and specializations.',
    features: ['Skilled Labor', 'Technical Specialists', 'Site Supervisors', 'Safety Officers'],
  },
  {
    icon: HardHat,
    title: 'Engineering & Supervision',
    description:
      'Professional engineering services and on-site supervision to ensure your project meets all technical specifications, safety standards, and quality requirements.',
    features: ['Project Management', 'Quality Control', 'Safety Compliance', 'Technical Consulting'],
  },
];

export default function ServicesSection() {
  return (
    <div className="py-20 relative">
      {/* Subtle background texture */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none">
        <img
          src="/assets/generated/industrial-texture.dim_1600x900.png"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>

      <div className="container relative z-10">
        <SectionHeader
          title="Our Services"
          subtitle="Comprehensive construction and manpower solutions for your success"
        />

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card key={index} className="border-2 hover:border-primary/50 transition-all hover:shadow-lg">
                <CardHeader>
                  <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                    <Icon className="h-7 w-7" />
                  </div>
                  <CardTitle className="text-2xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-6 leading-relaxed">{service.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {service.features.map((feature, idx) => (
                      <Badge key={idx} variant="secondary" className="text-xs">
                        {feature}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
