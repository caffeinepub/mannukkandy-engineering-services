import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import SectionHeader from './SectionHeader';

const projects = [
  {
    title: 'Commercial Complex Development',
    location: 'Downtown District',
    description:
      'A modern 5-story commercial complex featuring retail spaces, office units, and underground parking. Completed with advanced structural engineering and sustainable building practices.',
    image: '/assets/generated/hero-construction.dim_1600x700.png',
    category: 'Commercial',
  },
  {
    title: 'Residential Township',
    location: 'Green Valley',
    description:
      'Large-scale residential development with 200+ housing units, community facilities, and landscaped gardens. Delivered on time with comprehensive manpower management.',
    image: '/assets/generated/industrial-texture.dim_1600x900.png',
    category: 'Residential',
  },
  {
    title: 'Industrial Facility Expansion',
    location: 'Industrial Zone',
    description:
      'Expansion of manufacturing facility including warehouse construction, utility installations, and site preparation. Executed with specialized technical workforce.',
    image: '/assets/generated/service-icons-set.dim_1024x512.png',
    category: 'Industrial',
  },
];

export default function ProjectsSection() {
  return (
    <div className="py-20 bg-muted/30">
      <div className="container">
        <SectionHeader
          title="Our Projects"
          subtitle="Showcasing our commitment to excellence across diverse construction projects"
        />

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <Card key={index} className="overflow-hidden border-2 hover:border-primary/50 transition-all hover:shadow-lg">
              <div className="aspect-video overflow-hidden bg-muted">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform hover:scale-105"
                />
              </div>
              <CardHeader>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <CardTitle className="text-xl leading-tight">{project.title}</CardTitle>
                  <Badge variant="outline">{project.category}</Badge>
                </div>
                <p className="text-sm text-muted-foreground">{project.location}</p>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">{project.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
