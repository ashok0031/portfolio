import { Mail, Phone, Linkedin, Github, Award, Briefcase, GraduationCap, Code } from 'lucide-react';
import profileImage from '../imports/ashok_tcs.jpg';

export default function App() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <img
              src={profileImage}
              alt="Nelapati Ashok"
              className="w-48 h-48 rounded-full object-cover border-4 border-primary-foreground/20 shadow-xl"
            />
            <div className="text-center md:text-left">
              <h1 className="text-5xl mb-4">Nelapati Ashok</h1>
              <p className="text-xl text-primary-foreground/90 mb-6 max-w-2xl">
                B.Tech student with proficiency in AI & ML and computer vision. Familiarity with developing real-time intelligent systems in Python. Enthusiast in applying technology and interested in joining innovative projects.
              </p>
              <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                <a href="mailto:nelapatiashok183@gmail.com" className="flex items-center gap-2 bg-primary-foreground text-primary px-4 py-2 rounded-lg hover:opacity-90 transition-opacity">
                  <Mail className="w-4 h-4" />
                  <span>Email</span>
                </a>
                <a href="tel:+919392842693" className="flex items-center gap-2 bg-primary-foreground/10 backdrop-blur px-4 py-2 rounded-lg hover:bg-primary-foreground/20 transition-colors">
                  <Phone className="w-4 h-4" />
                  <span>+91 93928 42693</span>
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-primary-foreground/10 backdrop-blur px-4 py-2 rounded-lg hover:bg-primary-foreground/20 transition-colors">
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
                <a href="https://github.com/ashok0031" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-primary-foreground/10 backdrop-blur px-4 py-2 rounded-lg hover:bg-primary-foreground/20 transition-colors">
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-16 bg-secondary/30">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-8">
            <Code className="w-8 h-8 text-primary" />
            <h2 className="text-4xl">Skills</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-card p-6 rounded-lg shadow-sm border border-border">
              <h3 className="mb-4 text-primary">Technical Skills</h3>
              <div className="flex flex-wrap gap-2">
                {['Python', 'SQL', 'HTML', 'CSS', 'Java'].map(skill => (
                  <span key={skill} className="bg-accent px-3 py-1 rounded-full text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-card p-6 rounded-lg shadow-sm border border-border">
              <h3 className="mb-4 text-primary">AI & ML</h3>
              <div className="flex flex-wrap gap-2">
                {['Machine Learning', 'Deep Learning', 'Computer Vision', 'NLP'].map(skill => (
                  <span key={skill} className="bg-accent px-3 py-1 rounded-full text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-card p-6 rounded-lg shadow-sm border border-border">
              <h3 className="mb-4 text-primary">Libraries & Tools</h3>
              <div className="flex flex-wrap gap-2">
                {['Pandas', 'Numpy', 'Scikit-Learn', 'Matplotlib', 'OpenCV', 'Streamlit'].map(skill => (
                  <span key={skill} className="bg-accent px-3 py-1 rounded-full text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-card p-6 rounded-lg shadow-sm border border-border">
              <h3 className="mb-4 text-primary">Soft Skills</h3>
              <div className="flex flex-wrap gap-2">
                {['Leadership', 'Problem Solving', 'Team Collaboration', 'Time Management', 'Adaptability'].map(skill => (
                  <span key={skill} className="bg-accent px-3 py-1 rounded-full text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-8">
            <Briefcase className="w-8 h-8 text-primary" />
            <h2 className="text-4xl">Projects</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-card p-6 rounded-lg shadow-sm border border-border hover:shadow-md transition-shadow">
              <h3 className="mb-3">Real-Time Face Emotion Detection</h3>
              <p className="text-sm text-muted-foreground mb-3">Tech Stack: Python, OpenCV, Machine Learning</p>
              <ul className="space-y-2 text-sm text-card-foreground/80">
                <li>• Developed a real-time face emotion detection system using Python, OpenCV, and machine learning to detect live input from a webcam.</li>
                <li>• Classified facial expressions as happy, sad, angry, and neutral to enhance human-computer interaction.</li>
                <li>• Applicable in mental health and safety monitoring systems.</li>
              </ul>
            </div>

            <div className="bg-card p-6 rounded-lg shadow-sm border border-border hover:shadow-md transition-shadow">
              <h3 className="mb-3">Sentiment Analysis</h3>
              <p className="text-sm text-muted-foreground mb-3">Tech Stack: Python, Machine Learning, NLP</p>
              <ul className="space-y-2 text-sm text-card-foreground/80">
                <li>• Built a sentiment analysis model using machine learning to classify text as positive, negative, or neutral.</li>
                <li>• Applied NLP techniques to clean and process text for analyzing opinions from reviews or feedback.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section className="py-16 bg-secondary/30">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-8">
            <GraduationCap className="w-8 h-8 text-primary" />
            <h2 className="text-4xl">Education</h2>
          </div>

          <div className="space-y-6">
            <div className="bg-card p-6 rounded-lg shadow-sm border border-border">
              <div className="flex justify-between items-start mb-2">
                <h3>B.Tech in Computer Science (AI & ML)</h3>
                <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm">CGPA: 8.58</span>
              </div>
              <p className="text-muted-foreground">Kalasalingam Academy of Research & Education, Virudhnagar, Tamil Nadu</p>
            </div>

            <div className="bg-card p-6 rounded-lg shadow-sm border border-border">
              <div className="flex justify-between items-start mb-2">
                <h3>12th Grade</h3>
                <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm">85.9%</span>
              </div>
              <p className="text-muted-foreground">Sri Nalanda Jr College, Rajampet, Andhra Pradesh</p>
            </div>

            <div className="bg-card p-6 rounded-lg shadow-sm border border-border">
              <div className="flex justify-between items-start mb-2">
                <h3>SSC (10th Grade)</h3>
                <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm">100%</span>
              </div>
              <p className="text-muted-foreground">Sri Nalanda High School, Rajampet, Andhra Pradesh</p>
            </div>
          </div>
        </div>
      </section>

      {/* Awards & Certificates Section */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-8">
            <Award className="w-8 h-8 text-primary" />
            <h2 className="text-4xl">Awards & Certificates</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-card p-4 rounded-lg shadow-sm border border-border flex items-start gap-3">
              <Award className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-medium">Certified in Database Management Systems</h4>
                <p className="text-sm text-muted-foreground">Codechef</p>
              </div>
            </div>

            <div className="bg-card p-4 rounded-lg shadow-sm border border-border flex items-start gap-3">
              <Award className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-medium">Soft Skills Certification</h4>
                <p className="text-sm text-muted-foreground">GeeksforGeeks</p>
              </div>
            </div>

            <div className="bg-card p-4 rounded-lg shadow-sm border border-border flex items-start gap-3">
              <Award className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-medium">ACM Disfruter – Hackathon</h4>
                <p className="text-sm text-muted-foreground">Participated and recognized in the ACM Hackathon</p>
              </div>
            </div>

            <div className="bg-card p-4 rounded-lg shadow-sm border border-border flex items-start gap-3">
              <Award className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-medium">Java</h4>
                <p className="text-sm text-muted-foreground">Codechef</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-4xl mb-6">Get In Touch</h2>
          <p className="text-xl text-primary-foreground/90 mb-8">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href="mailto:nelapatiashok183@gmail.com" className="flex items-center gap-2 bg-primary-foreground text-primary px-6 py-3 rounded-lg hover:opacity-90 transition-opacity">
              <Mail className="w-5 h-5" />
              <span>nelapatiashok183@gmail.com</span>
            </a>
            <a href="tel:+919392842693" className="flex items-center gap-2 bg-primary-foreground/10 backdrop-blur px-6 py-3 rounded-lg hover:bg-primary-foreground/20 transition-colors">
              <Phone className="w-5 h-5" />
              <span>+91 93928 42693</span>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-6 bg-primary/90 text-primary-foreground/60 text-center">
        <p>&copy; 2026 Nelapati Ashok. All rights reserved.</p>
      </footer>
    </div>
  );
}