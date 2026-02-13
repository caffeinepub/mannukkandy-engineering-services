import { Building2, Users, Award } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import SectionHeader from './SectionHeader';

export default function AboutSection() {
  return (
    <div className="py-20 bg-muted/30">
      <div className="container">
        <SectionHeader
          title="About Mannukkandy Engineering Services"
          subtitle="Your trusted partner in construction and manpower solutions"
        />

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <Card className="border-2 hover:border-primary/50 transition-colors">
            <CardContent className="pt-6">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Building2 className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Construction Excellence</h3>
              <p className="text-muted-foreground leading-relaxed">
                We specialize in delivering high-quality construction projects across residential, commercial, and industrial sectors. Our experienced team ensures every project meets the highest standards of quality and safety.
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-primary/50 transition-colors">
            <CardContent className="pt-6">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Skilled Manpower</h3>
              <p className="text-muted-foreground leading-relaxed">
                Our manpower supply services provide you with highly trained and certified professionals. From skilled laborers to technical specialists, we ensure your project has the right people at the right time.
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-primary/50 transition-colors md:col-span-2 lg:col-span-1">
            <CardContent className="pt-6">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Award className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Commitment to Quality</h3>
              <p className="text-muted-foreground leading-relaxed">
                With years of industry experience, we have built a reputation for reliability, professionalism, and excellence. Our commitment to safety and quality is unwavering in every project we undertake.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
