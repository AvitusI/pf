import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Globe, Server, Smartphone, TabletSmartphone, Cloud, Database } from "lucide-react";

const skillCategories = [
  {
    title: "Web Development",
    icon: Globe,
    skills: ["React", "Next.js", "Tailwind CSS", "Shadcn/ui", "TypeScript", "JavaScript"],
    color: "from-blue-500 to-blue-600"
  },
  {
    title: "Backend Development", 
    icon: Server,
    skills: ["Express.js", "FastAPI", "Node.js", "Python", "REST APIs", "GraphQL"],
    color: "from-green-500 to-green-600"
  },
  {
    title: "Android Development",
    icon: Smartphone,
    skills: ["Jetpack Compose", "Kotlin Coroutines", "Room Database", "Push Notifications", "Material Design"],
    color: "from-emerald-500 to-emerald-600"
  },
  {
    title: "iOS Development",
    icon: TabletSmartphone,  
    skills: ["SwiftUI", "SwiftData", "Combine", "Push Notifications", "Live Activities", "CloudKit"],
    color: "from-purple-500 to-purple-600"
  },
  {
    title: "Firebase & Cloud",
    icon: Database,
    skills: ["Authentication", "Firestore", "Cloud Messaging", "Storage", "Analytics", "Cloud Functions"],
    color: "from-orange-500 to-orange-600"
  },
  {
    title: "AWS Services",
    icon: Cloud,
    skills: ["EC2", "S3 Storage", "Lambda Functions", "Bedrock AI", "CloudWatch", "API Gateway"],
    color: "from-yellow-500 to-yellow-600"
  }
];

const SkillsSection = () => {
  return (
    <section className="py-20 px-6">
      <div className="container max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Technical Skills</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Proficient in modern technologies across the full development stack
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <Card 
                key={category.title} 
                className="p-6 hover-lift shadow-card transition-smooth border-border/50"
                style={{
                  animationDelay: `${index * 0.1}s`
                }}
              >
                <div className="mb-4">
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${category.color} flex items-center justify-center mb-4 shadow-glow`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{category.title}</h3>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <Badge 
                      key={skill} 
                      variant="secondary" 
                      className="hover-glow transition-smooth"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;