
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { skills, type Skill } from '@/content/data';

const skillCategories = [
  'Frontend',
  'Backend',
  'Databases',
  'DevOps',
  'AI',
] as const;

export function SkillsMatrix() {
  return (
    <section id="skills" className="py-20 sm:py-32 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            My Tech Stack
          </h2>
          <p className="text-muted-foreground mt-2">
            Technologies I'm proficient with and enjoy using.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category) => (
            <div
              key={category}
              className="p-6 rounded-lg border bg-background"
            >
              <h3 className="text-xl font-semibold mb-4 text-primary">
                {category}
              </h3>
              <div className="flex flex-wrap gap-4">
                <TooltipProvider>
                  {skills
                    .filter((skill) => skill.category === category)
                    .map((skill: Skill) => (
                      <Tooltip key={skill.name} delayDuration={0}>
                        <TooltipTrigger asChild>
                          <div className="flex items-center gap-3 p-3 rounded-md bg-card hover:bg-muted transition-colors cursor-pointer">
                            <skill.icon className="h-6 w-6 text-accent" />
                            <span className="font-medium text-foreground">
                              {skill.name}
                            </span>
                          </div>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>{skill.description}</p>
                        </TooltipContent>
                      </Tooltip>
                    ))}
                </TooltipProvider>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
