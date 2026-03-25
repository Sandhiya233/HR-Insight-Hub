import { BookOpen, Target, BrainCircuit } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { MOCK_SKILLS } from "@/lib/mock-data";
import { motion } from "framer-motion";

export default function Skills() {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-display font-bold text-foreground">Skill Gap Analysis</h1>
        <p className="text-muted-foreground text-lg">Compare employee current skills against role requirements to identify training opportunities.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MOCK_SKILLS.map((profile, i) => (
          <motion.div key={profile.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1, duration: 0.4 }}>
            <Card className="border-border/50 shadow-sm hover:shadow-md transition-all duration-300 h-full flex flex-col">
              <CardHeader className="p-5 pb-0">
                <div className="flex items-center gap-4">
                  <img src={profile.avatarUrl} alt={profile.name} className="w-14 h-14 rounded-full bg-primary/10 border-2 border-primary/20 p-0.5" />
                  <div>
                    <h3 className="font-bold text-foreground text-lg leading-tight">{profile.name}</h3>
                    <p className="text-sm font-medium text-primary mt-0.5">{profile.role}</p>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="p-5 flex-1 flex flex-col pt-6 gap-6">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-semibold text-foreground flex items-center gap-1.5"><Target className="w-4 h-4 text-muted-foreground" /> Skill Match</span>
                    <span className="font-bold text-primary">{profile.matchPercentage}%</span>
                  </div>
                  <Progress value={profile.matchPercentage} className="h-2.5" />
                </div>

                <div className="space-y-3 flex-1">
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2 flex items-center gap-1.5"><BrainCircuit className="w-3.5 h-3.5" /> Current Skills</h4>
                    <div className="flex flex-wrap gap-1.5">
                      {profile.currentSkills.map(skill => (
                        <Badge key={skill} variant="secondary" className="bg-blue-50 text-blue-700 hover:bg-blue-100 dark:bg-blue-900/30 dark:text-blue-300 border-transparent">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2 mt-4">Missing / Required</h4>
                    <div className="flex flex-wrap gap-1.5">
                      {profile.missingSkills.map(skill => (
                        <Badge key={skill} variant="destructive" className="bg-red-50 text-red-700 hover:bg-red-100 dark:bg-red-900/30 dark:text-red-400 border-transparent shadow-none">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-auto pt-4 border-t border-border/50">
                  <div className="bg-primary/5 rounded-lg p-3 border border-primary/10">
                    <div className="flex items-start gap-2">
                      <BookOpen className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs font-bold text-primary uppercase tracking-wider">Recommended Training</p>
                        <p className="text-sm font-medium text-foreground mt-1">{profile.recommendedTraining}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
