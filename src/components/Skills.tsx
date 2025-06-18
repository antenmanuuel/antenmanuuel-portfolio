import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { 
  Code2, 
  Database, 
  Wrench, 
  Brain, 
  Palette, 
  Server,
  Globe,
  Smartphone,
  Cloud,
  GitBranch
} from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      icon: Code2,
      color: "from-blue-500 to-cyan-500",
      skills: [
        { name: "Python", level: 95, icon: "🐍" },
        { name: "JavaScript", level: 90, icon: "⚡" },
        { name: "TypeScript", level: 85, icon: "📘" },
        { name: "Java", level: 85, icon: "☕" },
        { name: "C", level: 80, icon: "⚙️" },
        { name: "C++", level: 80, icon: "🔧" },
        { name: "HTML", level: 90, icon: "🌐" },
        { name: "CSS3", level: 90, icon: "🎨" },
        { name: "SQL", level: 85, icon: "🗃️" }
      ]
    },
    {
      title: "Frameworks & Libraries",
      icon: Server,
      color: "from-emerald-500 to-teal-500",
      skills: [
        { name: "React.js", level: 95, icon: "⚛️" },
        { name: "Node.js", level: 90, icon: "🟢" },
        { name: "Express.js", level: 85, icon: "🚀" },
        { name: "FastAPI", level: 88, icon: "⚡" },
        { name: "Spring Boot", level: 80, icon: "🍃" }
      ]
    },
    {
      title: "Databases",
      icon: Database,
      color: "from-purple-500 to-pink-500",
      skills: [
        { name: "MongoDB", level: 90, icon: "🍃" },
        { name: "Oracle DB", level: 80, icon: "🔴" },
        { name: "PostgreSQL", level: 85, icon: "🐘" }
      ]
    },
    {
      title: "Tools & Platforms",
      icon: Wrench,
      color: "from-orange-500 to-red-500",
      skills: [
        { name: "Git", level: 95, icon: "🐙" },
        { name: "Docker", level: 85, icon: "🐳" },
        { name: "Postman", level: 90, icon: "📮" },
        { name: "Heroku", level: 85, icon: "💜" },
        { name: "Microsoft Azure", level: 75, icon: "☁️" },
        { name: "Google Cloud Platform", level: 75, icon: "🌤️" },
        { name: "Vercel", level: 90, icon: "▲" }
      ]
    },
    {
      title: "Machine Learning",
      icon: Brain,
      color: "from-indigo-500 to-purple-500",
      skills: [
        { name: "PyTorch", level: 90, icon: "🔥" },
        { name: "NumPy", level: 92, icon: "🔢" },
        { name: "Pandas", level: 92, icon: "🐼" },
        { name: "Scikit-learn", level: 88, icon: "📊" },
        { name: "Transformers", level: 85, icon: "🤖" },
        { name: "Hugging Face", level: 85, icon: "🤗" }
      ]
    },
    {
      title: "Other Technologies",
      icon: Palette,
      color: "from-pink-500 to-rose-500",
      skills: [
        { name: "D3.js", level: 85, icon: "📊" },
        { name: "Mapbox API", level: 80, icon: "🗺️" },
        { name: "Stripe API", level: 75, icon: "💳" },
        { name: "Socket.io", level: 85, icon: "🔌" },
        { name: "GitHub Actions", level: 80, icon: "⚙️" },
        { name: "Tailwind CSS", level: 95, icon: "🎨" },
        { name: "Material-UI", level: 85, icon: "📱" }
      ]
    }
  ];

  return (
    <section id="skills" className="section-padding bg-gradient-to-br from-white to-slate-50 dark:from-slate-800 dark:to-slate-900 noise-texture">
      <div className="container-padding">
        <div className="text-center mb-20 animate-fade-in-up">
          <Badge className="mb-6 bg-indigo-50 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300 px-6 py-2 text-sm font-medium">
            Technical Expertise
          </Badge>
          <h2 className="text-heading-1 text-high-contrast mb-6">
            Skills &{' '}
            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Technologies
            </span>
          </h2>
          <p className="text-body-large text-medium-contrast max-w-3xl mx-auto">
            A comprehensive toolkit built through academic studies, research, and hands-on experience
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <Card key={index} className="card-interactive group animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
              <CardHeader className="pb-4">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${category.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <category.icon className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle className="text-xl font-bold text-high-contrast">{category.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex} className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold flex items-center gap-2 text-medium-contrast">
                          <span className="text-base">{skill.icon}</span>
                          {skill.name}
                        </span>
                        <span className="text-sm text-low-contrast font-medium">{skill.level}%</span>
                      </div>
                      <div className="relative">
                        <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                          <div 
                            className={`h-full bg-gradient-to-r ${category.color} rounded-full transition-all duration-1000 ease-out`}
                            style={{ width: `${skill.level}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;