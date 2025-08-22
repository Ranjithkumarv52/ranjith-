import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Mail, Phone, Linkedin, Github, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function ProfilePage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-12">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold tracking-tight text-primary sm:text-5xl">Example Profile</h1>
        <p className="mt-4 text-lg text-foreground/80">
          This is a static example of a professional resume.
        </p>
      </div>

      <Card className="w-full shadow-lg">
        <CardHeader className="bg-muted/30">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
            <div>
              <CardTitle className="text-3xl">Jane Doe</CardTitle>
              <CardDescription className="text-lg">Full-Stack Developer</CardDescription>
            </div>
            <div className="mt-4 sm:mt-0 text-sm text-muted-foreground space-y-1 text-left sm:text-right">
              <div className="flex items-center gap-2 justify-start sm:justify-end"><Mail className="size-4" /> jane.doe@email.com</div>
              <div className="flex items-center gap-2 justify-start sm:justify-end"><Phone className="size-4" /> (123) 456-7890</div>
              <div className="flex items-center gap-2 justify-start sm:justify-end"><MapPin className="size-4" /> San Francisco, CA</div>
              <div className="flex items-center gap-2 justify-start sm:justify-end"><Linkedin className="size-4" /> linkedin.com/in/janedoe</div>
              <div className="flex items-center gap-2 justify-start sm:justify-end"><Github className="size-4" /> github.com/janedoe</div>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          <div>
            <h3 className="text-xl font-semibold text-primary mb-2">Summary</h3>
            <p className="text-foreground/90">
              Innovative and deadline-driven Full-Stack Developer with 5+ years of experience designing and developing user-centered applications from initial concept to final, polished deliverable.
            </p>
          </div>
          
          <Separator />

          <div>
            <h3 className="text-xl font-semibold text-primary mb-2">Experience</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-baseline">
                  <h4 className="font-semibold">Senior Software Engineer</h4>
                  <p className="text-sm text-muted-foreground">2021 - Present</p>
                </div>
                <p className="text-sm text-muted-foreground">Tech Solutions Inc.</p>
                <ul className="list-disc list-inside mt-1 text-foreground/90 text-sm space-y-1">
                  <li>Lead development of a new microservices-based architecture, improving system scalability by 40%.</li>
                  <li>Mentor junior developers and conduct code reviews to maintain code quality.</li>
                </ul>
              </div>
              <div>
                <div className="flex justify-between items-baseline">
                  <h4 className="font-semibold">Software Engineer</h4>
                  <p className="text-sm text-muted-foreground">2018 - 2021</p>
                </div>
                <p className="text-sm text-muted-foreground">Web Innovators</p>
                <ul className="list-disc list-inside mt-1 text-foreground/90 text-sm space-y-1">
                  <li>Developed and maintained client-facing web applications using React and Node.js.</li>
                  <li>Collaborated with product team to implement new features, resulting in a 15% increase in user engagement.</li>
                </ul>
              </div>
            </div>
          </div>
          
          <Separator />

          <div>
            <h3 className="text-xl font-semibold text-primary mb-2">Education</h3>
            <div>
              <div className="flex justify-between items-baseline">
                <h4 className="font-semibold">Bachelor of Science in Computer Science</h4>
                <p className="text-sm text-muted-foreground">2014 - 2018</p>
              </div>
              <p className="text-sm text-muted-foreground">State University</p>
            </div>
          </div>

          <Separator />
          
          <div>
            <h3 className="text-xl font-semibold text-primary mb-2">Skills</h3>
            <div className="flex flex-wrap gap-2">
                <Badge variant="secondary">JavaScript</Badge>
                <Badge variant="secondary">React</Badge>
                <Badge variant="secondary">Node.js</Badge>
                <Badge variant="secondary">Python</Badge>
                <Badge variant="secondary">SQL</Badge>
                <Badge variant="secondary">Docker</Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
