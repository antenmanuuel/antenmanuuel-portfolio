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
      color: "from-green-500 to-emerald-500",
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
    <section id="skills" className="py-20 bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-slate-900 dark:to-slate-800 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-indigo-400/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-400/10 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200 px-4 py-2">
            Technical Expertise
          </Badge>
          <h2 className="text-4xl lg:text-6xl font-black mb-6">
            <span className="text-slate-900 dark:text-white">Skills & </span>
            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Technologies</span>
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
            A comprehensive toolkit built through academic studies, research, and hands-on experience
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <Card key={index} className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
              <CardHeader className="pb-4">
                <div className="flex items-center gap-3">
                  <div className={`p-3 bg-gradient-to-r ${category.color} rounded-xl`}>
                    <category.icon className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle className="text-xl font-bold text-slate-900 dark:text-white">{category.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold flex items-center gap-2 text-slate-700 dark:text-slate-300">
                          <span>{skill.icon}</span>
                          {skill.name}
                        </span>
                        <span className="text-sm text-slate-500 dark:text-slate-400 font-medium">{skill.level}%</span>
                      </div>
                      <Progress value={skill.level} className="h-2" />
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