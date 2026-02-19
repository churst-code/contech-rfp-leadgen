/* ConTech HQ Vendor Portal Design System
   - Dark navy blue background with high contrast
   - Lime green (#CDFF00) primary accent for CTAs  
   - White text on dark backgrounds
   - Modern, tech-forward aesthetic with bold typography
   - Generous spacing and clean component design
*/

import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  CheckCircle2, 
  TrendingUp, 
  Users, 
  Target, 
  FileText, 
  Calendar,
  Award,
  BarChart3,
  Globe,
  Shield,
  Download,
  Sparkles,
  Mail
} from "lucide-react";
import PreQualificationQuiz from '@/components/PreQualificationQuiz';
import { analytics } from '@/lib/analytics';

export default function Home() {
  const [showQuiz, setShowQuiz] = useState(false);

  // Track page load
  useEffect(() => {
    analytics.trackPageLoad();
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="container">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <img 
                src="https://files.manuscdn.com/user_upload_by_module/session_file/310419663032613412/POrYWXAAMDcNhCsq.png" 
                alt="ConTech HQ Logo" 
                className="h-7"
              />
            </div>
            
            <div className="hidden md:flex items-center space-x-6 text-sm font-medium">
              <button onClick={() => scrollToSection('opportunity')} className="text-foreground/80 hover:text-foreground transition-colors">
                Opportunity
              </button>
              <button onClick={() => scrollToSection('scope')} className="text-foreground/80 hover:text-foreground transition-colors">
                Scope
              </button>
              <button onClick={() => scrollToSection('requirements')} className="text-foreground/80 hover:text-foreground transition-colors">
                Requirements
              </button>
              <button onClick={() => scrollToSection('evaluation')} className="text-foreground/80 hover:text-foreground transition-colors">
                Evaluation
              </button>
              <button onClick={() => scrollToSection('timeline')} className="text-foreground/80 hover:text-foreground transition-colors">
                Timeline
              </button>
            </div>
            
            <a 
              href="mailto:partnerships@contechhq.com"
              onClick={() => analytics.trackEmailClick('navigation')}
              className="text-sm font-medium text-primary hover:text-primary/80 transition-colors"
            >
              partnerships@contechhq.com
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="outline" className="mb-6 border-primary/30 text-primary">
              <Sparkles className="w-3 h-3 mr-1" />
              Request for Proposal
            </Badge>
            
            <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-tight">
              Partner with ConTech HQ
            </h1>
            
            <p className="text-xl lg:text-2xl text-foreground/70 mb-8 leading-relaxed max-w-3xl mx-auto">
              Join our premium lead generation program delivering BANT-qualified SQLs to construction technology vendors across North America, Europe, and Oceania.
            </p>
            
            <div className="mb-8">
              <div className="bg-primary/10 border border-primary/30 rounded-lg p-6 mb-6 max-w-2xl mx-auto">
                <p className="text-foreground/80 mb-3 text-center">
                  <strong className="text-foreground">Submit your proposal via email to:</strong>
                </p>
                <a 
                  href="mailto:partnerships@contechhq.com"
                  onClick={() => analytics.trackEmailClick('hero')}
                  className="text-2xl font-bold text-primary hover:text-primary/80 transition-colors block text-center"
                >
                  partnerships@contechhq.com
                </a>
                <p className="text-sm text-foreground/60 mt-3 text-center">
                  Deadline: March 3, 2026 at 5:00 PM EST
                </p>
              </div>
              
              <div className="flex justify-center">
                <Button 
                  size="lg" 
                  variant="outline"
                  onClick={() => {
                    analytics.trackPDFDownload('hero');
                    window.open('/rfp.pdf', '_blank');
                  }}
                  className="border-2 border-dashed border-foreground/20 hover:border-foreground/40 text-lg px-8"
                >
                  <Download className="mr-2 h-5 w-5" />
                  Download RFP PDF
                </Button>
              </div>
            </div>
            
            <div className="flex justify-center mb-12">
              <Button 
                size="sm"
                variant="ghost"
                onClick={() => {
                  analytics.trackQuizStarted();
                  setShowQuiz(true);
                }}
                className="text-primary hover:text-primary/80 hover:bg-primary/10"
              >
                <Sparkles className="mr-2 h-4 w-4" />
                Take Pre-Qualification Quiz
              </Button>
            </div>
            
            <div className="grid grid-cols-3 gap-6 pt-8 max-w-2xl mx-auto">
              <div className="flex items-center justify-center space-x-2">
                <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                <span className="text-sm text-foreground/70">B2B SaaS expertise</span>
              </div>
              <div className="flex items-center justify-center space-x-2">
                <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                <span className="text-sm text-foreground/70">BANT qualification</span>
              </div>
              <div className="flex items-center justify-center space-x-2">
                <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                <span className="text-sm text-foreground/70">Proven track record</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About ConTech HQ */}
      <section className="editorial-section">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">About ConTech HQ</h2>
            <p className="text-xl text-foreground/70">
              We're transforming how construction professionals discover and adopt technology solutions through our comprehensive marketplace and AI-powered platform.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            <Card className="bg-card border-border">
              <CardContent className="pt-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Globe className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Market Leadership</h3>
                    <p className="text-foreground/70">
                      Comprehensive marketplace featuring hundreds of construction technology vendors with deep insights into buyer behavior and technology adoption trends. Visit <a href="https://www.contechhq.com/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">contechhq.com</a>
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-card border-border">
              <CardContent className="pt-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <TrendingUp className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Projected Growth</h3>
                    <p className="text-foreground/70">
                      Scaling from $1.5M to $295M revenue by 2030, targeting the $46.67B global construction technology market.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* The Opportunity */}
      <section id="opportunity" className="editorial-section">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <div className="mb-16 text-center">
              <h2 className="text-4xl lg:text-5xl font-bold mb-6">The Partnership Opportunity</h2>
              <p className="text-xl text-foreground/70 max-w-3xl mx-auto">
                Join our premium partner model that emphasizes quality, transparency, and shared accountability in delivering exclusive, BANT-qualified leads.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6 mb-12">
              <Card className="bg-card border-border">
                <CardContent className="pt-6">
                  <div className="flex items-start space-x-4">
                    <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-bold mb-2 text-lg">Premium Compensation</h4>
                      <p className="text-foreground/70">
                        We allocate substantial revenue to agency partners who handle the most labor-intensive qualification processes. Quality over cost.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-card border-border">
                <CardContent className="pt-6">
                  <div className="flex items-start space-x-4">
                    <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-2 text-lg">Predictable Revenue</h4>
                      <p className="text-foreground/70">
                        Recurring contract volume scaling from 60 to 120+ SQLs as we grow, providing stable, predictable partnership income.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-card border-border">
                <CardContent className="pt-6">
                  <div className="flex items-start space-x-4">
                    <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-bold mb-2 text-lg">Specialized Vertical</h4>
                      <p className="text-foreground/70">
                        Focus on construction technology—a defined market with clear buyer profiles and established qualification criteria.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-card border-border">
                <CardContent className="pt-6">
                  <div className="flex items-start space-x-4">
                    <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-bold mb-2 text-lg">Long-Term Partnership</h4>
                      <p className="text-foreground/70">
                        3-month initial term with rolling monthly renewals. High-performing partners receive increased volume and preferential terms.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
            
            <Card className="bg-primary/10 border-primary/30">
              <CardContent className="pt-6">
                <h3 className="text-2xl font-bold mb-4">Program Economics</h3>
                <p className="text-lg text-foreground/80 mb-4">
                  Our vendor clients pay <span className="font-mono font-bold text-primary">$575+ per SQL</span>, reflecting the premium nature of our offering. We value quality over cost and are prepared to pay competitive rates for partners who consistently meet our rigorous standards.
                </p>
                <p className="text-foreground/70">
                  The exact compensation structure is open for proposal in your submission. Successful partners will benefit from predictable, recurring revenue as we scale operations.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Scope of Work */}
      <section id="scope" className="editorial-section">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <div className="mb-16 text-center">
              <h2 className="text-4xl lg:text-5xl font-bold mb-6">How ConTech HQ Works</h2>
              <p className="text-xl text-foreground/70 max-w-3xl mx-auto">
                Simple, transparent, and designed for your success. Selected agency partners will handle the complete lead generation and qualification workflow.
              </p>
            </div>
            
            <div className="space-y-8">
              {/* Step 1 */}
              <div className="flex items-start space-x-6">
                <div className="step-number flex-shrink-0">1</div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-3">Prospect Sourcing & Identification</h3>
                  <p className="text-foreground/70 mb-4">
                    Identify and source prospects matching the Ideal Customer Profile for construction technology software solutions. Sourcing methods are at your discretion but must comply with all data privacy regulations (GDPR, CCPA, CAN-SPAM).
                  </p>
                  <Card className="bg-card border-border">
                    <CardContent className="pt-4">
                      <div className="grid md:grid-cols-2 gap-4 text-sm">
                        <div>
                          <h4 className="font-semibold mb-2 text-primary">Target Profile</h4>
                          <ul className="space-y-1 text-foreground/70">
                            <li>• Industry: Construction (GCs, specialty contractors)</li>
                            <li>• Company Size: 25-2,000 employees</li>
                            <li>• Geography: North America, EU, Australia, NZ</li>
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2 text-primary">Decision Maker Roles</h4>
                          <ul className="space-y-1 text-foreground/70">
                            <li>• VP Operations, Director of Technology</li>
                            <li>• Project Management Director</li>
                            <li>• CFO, CIO, CTO, CEO (smaller firms)</li>
                          </ul>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Step 2 */}
              <div className="flex items-start space-x-6">
                <div className="step-number flex-shrink-0">2</div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-3">BANT Qualification</h3>
                  <p className="text-foreground/70 mb-4">
                    The most critical component. Every lead must be rigorously qualified using the BANT framework. Incomplete or superficial qualification will result in lead rejection and replacement requirements.
                  </p>
                  <div className="grid md:grid-cols-4 gap-4">
                    <Card className="bg-card border-border">
                      <CardContent className="pt-4 text-center">
                        <h4 className="font-bold mb-2 text-primary">Budget</h4>
                        <p className="text-sm text-foreground/70">
                          Confirm allocated or obtainable budget
                        </p>
                      </CardContent>
                    </Card>
                    <Card className="bg-card border-border">
                      <CardContent className="pt-4 text-center">
                        <h4 className="font-bold mb-2 text-primary">Authority</h4>
                        <p className="text-sm text-foreground/70">
                          Identify decision-makers with authority
                        </p>
                      </CardContent>
                    </Card>
                    <Card className="bg-card border-border">
                      <CardContent className="pt-4 text-center">
                        <h4 className="font-bold mb-2 text-primary">Need</h4>
                        <p className="text-sm text-foreground/70">
                          Document specific pain points
                        </p>
                      </CardContent>
                    </Card>
                    <Card className="bg-card border-border">
                      <CardContent className="pt-4 text-center">
                        <h4 className="font-bold mb-2 text-primary">Timeline</h4>
                        <p className="text-sm text-foreground/70">
                          Establish realistic timeline (3-6 months)
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>

              {/* Step 3 */}
              <div className="flex items-start space-x-6">
                <div className="step-number flex-shrink-0">3</div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-3">Lead Intelligence Package</h3>
                  <p className="text-foreground/70 mb-4">
                    Compile comprehensive intelligence providing vendor clients with context and information necessary to personalize outreach and maximize conversion rates.
                  </p>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="flex items-start space-x-3">
                      <FileText className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-sm mb-1">Company Profile</h4>
                        <p className="text-sm text-foreground/70">Name, size, revenue, location, business type</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <Users className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-sm mb-1">Decision Maker Info</h4>
                        <p className="text-sm text-foreground/70">Name, title, email, phone, LinkedIn profile</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <Target className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-sm mb-1">Pain Points</h4>
                        <p className="text-sm text-foreground/70">Detailed challenges in prospect's own words</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <BarChart3 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-sm mb-1">Current Tech Stack</h4>
                        <p className="text-sm text-foreground/70">Existing tools and integration requirements</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Step 4 */}
              <div className="flex items-start space-x-6">
                <div className="step-number flex-shrink-0">4</div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-3">Quality Assurance & Handoff</h3>
                  <p className="text-foreground/70 mb-4">
                    Conduct internal QA before submission. Leads not meeting standards will be rejected and must be replaced at no additional cost.
                  </p>
                  <Card className="bg-primary/10 border-primary/30">
                    <CardContent className="pt-4">
                      <p className="font-semibold mb-2">Performance Target</p>
                      <p className="text-sm text-foreground/70">
                        Agencies are expected to maintain a <span className="font-mono font-bold text-primary">&gt;95%</span> acceptance rate after initial ramp-up period.
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Agency Requirements */}
      <section id="requirements" className="editorial-section">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <div className="mb-16 text-center">
              <h2 className="text-4xl lg:text-5xl font-bold mb-6">Agency Requirements</h2>
              <p className="text-xl text-foreground/70 max-w-3xl mx-auto">
                We seek agency partners with demonstrated expertise in B2B software lead generation and a proven track record of delivering high-quality, qualified leads.
              </p>
            </div>
            
            <div className="grid lg:grid-cols-2 gap-8">
              <Card className="bg-card border-border">
                <CardContent className="pt-6">
                  <div className="flex items-center space-x-3 mb-6">
                    <Award className="h-8 w-8 text-primary" />
                    <h3 className="text-2xl font-bold">Required Qualifications</h3>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-semibold mb-1">Years in Business</h4>
                        <p className="text-sm text-foreground/70">Minimum 2 years as lead generation agency</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-semibold mb-1">B2B Software Experience</h4>
                        <p className="text-sm text-foreground/70">Proven track record with B2B SaaS companies</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-semibold mb-1">BANT Qualification Expertise</h4>
                        <p className="text-sm text-foreground/70">Demonstrated methodology with case studies</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-semibold mb-1">Compliance & Data Privacy</h4>
                        <p className="text-sm text-foreground/70">GDPR, CCPA, CAN-SPAM compliance documentation</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-semibold mb-1">Scalability</h4>
                        <p className="text-sm text-foreground/70">Capacity for consistent monthly lead volume</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-card border-border">
                <CardContent className="pt-6">
                  <div className="flex items-center space-x-3 mb-6">
                    <Shield className="h-8 w-8 text-primary" />
                    <h3 className="text-2xl font-bold">Preferred Qualifications</h3>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <div className="w-5 h-5 rounded-full border-2 border-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-semibold mb-1">Construction Industry Experience</h4>
                        <p className="text-sm text-foreground/70">Prior work with construction companies or tech vendors</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-5 h-5 rounded-full border-2 border-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-semibold mb-1">Multi-Channel Sourcing</h4>
                        <p className="text-sm text-foreground/70">Multiple lead generation channels, not single-method reliance</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-5 h-5 rounded-full border-2 border-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-semibold mb-1">Technology Platform</h4>
                        <p className="text-sm text-foreground/70">CRM or lead management system for tracking</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-5 h-5 rounded-full border-2 border-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-semibold mb-1">Geographic Coverage</h4>
                        <p className="text-sm text-foreground/70">Presence in North America, EU, and Oceania markets</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-5 h-5 rounded-full border-2 border-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-semibold mb-1">Client References</h4>
                        <p className="text-sm text-foreground/70">References from B2B software companies</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Performance Standards */}
      <section className="editorial-section">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-4xl font-bold mb-12 text-center">Performance Standards</h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="bg-card border-border">
                <CardContent className="pt-6 text-center">
                  <div className="text-4xl font-bold font-mono text-primary mb-2">&gt;95%</div>
                  <h4 className="font-semibold mb-2">Acceptance Rate</h4>
                  <p className="text-sm text-foreground/70">
                    Submitted leads accepted by ConTech HQ after QA review
                  </p>
                </CardContent>
              </Card>
              
              <Card className="bg-card border-border">
                <CardContent className="pt-6 text-center">
                  <div className="text-4xl font-bold font-mono text-primary mb-2">&gt;80%</div>
                  <h4 className="font-semibold mb-2">SQL-to-Demo</h4>
                  <p className="text-sm text-foreground/70">
                    Accepted SQLs resulting in scheduled product demo
                  </p>
                </CardContent>
              </Card>
              
              <Card className="bg-card border-border">
                <CardContent className="pt-6 text-center">
                  <div className="text-4xl font-bold font-mono text-primary mb-2">&gt;20%</div>
                  <h4 className="font-semibold mb-2">SQL-to-Customer</h4>
                  <p className="text-sm text-foreground/70">
                    Accepted SQLs becoming paying customers (6-month period)
                  </p>
                </CardContent>
              </Card>
              
              <Card className="bg-card border-border">
                <CardContent className="pt-6 text-center">
                  <div className="text-4xl font-bold font-mono text-primary mb-2">100%</div>
                  <h4 className="font-semibold mb-2">Data Quality</h4>
                  <p className="text-sm text-foreground/70">
                    No incorrect contact info, duplicates, or data errors
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Evaluation Criteria */}
      <section id="evaluation" className="editorial-section">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <div className="mb-16 text-center">
              <h2 className="text-4xl lg:text-5xl font-bold mb-6">Evaluation Criteria</h2>
              <p className="text-xl text-foreground/70 max-w-3xl mx-auto">
                Proposals will be evaluated based on the following weighted criteria. We anticipate selecting 2-3 agency partners initially.
              </p>
            </div>
            
            <div className="space-y-4">
              <Card className="bg-card border-border">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-bold">Value for Money</h3>
                    <Badge className="bg-primary text-primary-foreground">30%</Badge>
                  </div>
                  <p className="text-foreground/70">
                    Pricing competitiveness relative to quality and scope of services offered. We seek the best value, not the lowest cost.
                  </p>
                </CardContent>
              </Card>
              
              <Card className="bg-card border-border">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-bold">Track Record and References</h3>
                    <Badge className="bg-primary text-primary-foreground">25%</Badge>
                  </div>
                  <p className="text-foreground/70">
                    Demonstrated success in B2B software lead generation, quality of case studies, and strength of client references.
                  </p>
                </CardContent>
              </Card>
              
              <Card className="bg-card border-border">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-bold">Qualification Methodology</h3>
                    <Badge className="bg-primary text-primary-foreground">20%</Badge>
                  </div>
                  <p className="text-foreground/70">
                    Rigor and thoroughness of proposed BANT qualification process and lead intelligence gathering approach.
                  </p>
                </CardContent>
              </Card>
              
              <Card className="bg-card border-border">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-bold">Capacity and Scalability</h3>
                    <Badge className="bg-primary text-primary-foreground">15%</Badge>
                  </div>
                  <p className="text-foreground/70">
                    Ability to deliver consistent monthly volume and scale as the program grows.
                  </p>
                </CardContent>
              </Card>
              
              <div className="grid md:grid-cols-2 gap-4">
                <Card className="bg-card border-border">
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-lg font-bold">Compliance & Data Privacy</h3>
                      <Badge variant="outline" className="border-primary/30 text-primary">5%</Badge>
                    </div>
                    <p className="text-sm text-foreground/70">
                      Documented compliance with data privacy regulations.
                    </p>
                  </CardContent>
                </Card>
                
                <Card className="bg-card border-border">
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-lg font-bold">Technology & Reporting</h3>
                      <Badge variant="outline" className="border-primary/30 text-primary">5%</Badge>
                    </div>
                    <p className="text-sm text-foreground/70">
                      Quality of tools and reporting capabilities.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section id="timeline" className="editorial-section">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="mb-16 text-center">
              <h2 className="text-4xl lg:text-5xl font-bold mb-6">Timeline & Key Dates</h2>
              <p className="text-xl text-foreground/70">
                From RFP issuance to program launch: a streamlined 8-week process
              </p>
            </div>
            
            <div className="space-y-6">
              <Card className="bg-card border-border">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-bold">RFP Issued</h3>
                    <span className="text-sm font-mono text-primary">Feb 17, 2026</span>
                  </div>
                  <p className="text-foreground/70">Request for Proposal released to prospective agencies</p>
                </CardContent>
              </Card>
              
              <Card className="bg-card border-border">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-bold">Questions Due</h3>
                    <span className="text-sm font-mono text-primary">Feb 24, 2026</span>
                  </div>
                  <p className="text-foreground/70">Deadline for questions and clarifications (5:00 PM EST)</p>
                </CardContent>
              </Card>
              
              <Card className="bg-card border-border">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-bold">Proposals Due</h3>
                    <span className="text-sm font-mono text-primary">Mar 3, 2026</span>
                  </div>
                  <p className="text-foreground/70">Proposal submission deadline (5:00 PM EST)</p>
                </CardContent>
              </Card>
              
              <Card className="bg-card border-border">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-bold">Finalist Interviews</h3>
                    <span className="text-sm font-mono text-primary">Mar 17-21, 2026</span>
                  </div>
                  <p className="text-foreground/70">Selected agencies invited for detailed discussions</p>
                </CardContent>
              </Card>
              
              <Card className="bg-card border-border">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-bold">Final Selection</h3>
                    <span className="text-sm font-mono text-primary">Mar 24, 2026</span>
                  </div>
                  <p className="text-foreground/70">Agency partners announced and contract negotiation begins</p>
                </CardContent>
              </Card>
              
              <Card className="bg-primary/10 border-primary/30">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-bold">Program Launch</h3>
                    <span className="text-sm font-mono text-primary">Apr 15, 2026</span>
                  </div>
                  <p className="text-foreground/80">First lead deliveries begin after onboarding and training</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Submit Section */}
      <section id="submit" className="editorial-section">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">Ready to Partner?</h2>
            <p className="text-xl mb-12 text-foreground/70">
              Submit your proposal and join us in transforming construction technology lead generation. We're looking for 2-3 exceptional agency partners to launch this premium program.
            </p>
            
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <Card className="bg-card border-border text-left">
                <CardContent className="pt-6">
                  <h3 className="text-xl font-bold mb-4">Submission Method</h3>
                  <p className="mb-4 text-foreground/70">
                    Email your proposal to Tim O'Brien at:
                  </p>
                  <div className="bg-primary/10 rounded-lg p-4 border border-primary/30">
                    <p className="font-mono text-sm break-all text-primary">partnerships@contechhq.com</p>
                  </div>
                  <p className="text-sm mt-4 text-foreground/60">
                    Subject: RFP Submission: Lead Generation Agency Partnership - [Agency Name]
                  </p>
                </CardContent>
              </Card>
              
              <Card className="bg-card border-border text-left">
                <CardContent className="pt-6">
                  <h3 className="text-xl font-bold mb-4">Questions?</h3>
                  <p className="mb-4 text-foreground/70">
                    Submit questions by February 24, 2026 (5:00 PM EST)
                  </p>
                  <Button 
                    size="lg" 
                    variant="outline"
                    onClick={() => {
                      analytics.trackPDFDownload('bottom');
                      window.open('/rfp.pdf', '_blank');
                    }}
                    className="w-full border-2 border-dashed border-primary/30 hover:border-primary/50"
                  >
                    <Download className="mr-2 h-5 w-5" />
                    Download Full RFP Document
                  </Button>
                  <p className="text-sm mt-4 text-foreground/60">
                    Comprehensive 32-page RFP with detailed specifications
                  </p>
                </CardContent>
              </Card>
            </div>
            
            <div className="bg-primary/10 border border-primary/30 rounded-lg p-8 max-w-2xl mx-auto">
              <div className="flex items-center justify-center mb-4">
                <Mail className="h-8 w-8 text-primary mr-3" />
                <h3 className="text-2xl font-bold text-foreground">Ready to Submit?</h3>
              </div>
              <p className="text-foreground/80 mb-4 text-center">
                Email your complete proposal to:
              </p>
              <a 
                href="mailto:partnerships@contechhq.com"
                onClick={() => analytics.trackEmailClick('submission')}
                className="text-3xl font-bold text-primary hover:text-primary/80 transition-colors block text-center mb-4"
              >
                partnerships@contechhq.com
              </a>
              <div className="text-center">
                <p className="text-sm text-foreground/60">
                  <strong>Subject Line:</strong> RFP Submission: Lead Generation Agency Partnership - [Your Agency Name]
                </p>
                <p className="text-sm text-foreground/60 mt-2">
                  <strong>Deadline:</strong> March 3, 2026 at 5:00 PM EST
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 mt-16">
        <div className="container">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-4 gap-8 mb-8">
              <div>
                <div className="mb-4">
                  <img 
                    src="https://files.manuscdn.com/user_upload_by_module/session_file/310419663032613412/POrYWXAAMDcNhCsq.png" 
                    alt="ConTech HQ Logo" 
                    className="h-7"
                  />
                </div>
                <p className="text-sm text-foreground/60">
                  Transforming construction technology discovery through AI-powered market leadership.
                </p>
              </div>
              
              <div>
                <h4 className="font-semibold mb-4">Quick Links</h4>
                <div className="space-y-2 text-sm">
                  <button onClick={() => scrollToSection('opportunity')} className="block text-foreground/60 hover:text-foreground transition-colors">
                    Opportunity
                  </button>
                  <button onClick={() => scrollToSection('scope')} className="block text-foreground/60 hover:text-foreground transition-colors">
                    Scope of Work
                  </button>
                  <button onClick={() => scrollToSection('requirements')} className="block text-foreground/60 hover:text-foreground transition-colors">
                    Requirements
                  </button>
                  <button onClick={() => scrollToSection('timeline')} className="block text-foreground/60 hover:text-foreground transition-colors">
                    Timeline
                  </button>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold mb-4">Contact</h4>
                <div className="space-y-2 text-sm text-foreground/60">
                  <p>Tim O'Brien</p>
                  <p>partnerships@contechhq.com</p>
                  <p>RFP Issue Date: Feb 17, 2026</p>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold mb-4">Document Info</h4>
                <div className="space-y-2 text-sm text-foreground/60">
                  <p>Version 1.0</p>
                  <p>Proposals Due: Mar 3, 2026</p>
                  <p>Program Launch: Apr 15, 2026</p>
                </div>
              </div>
            </div>
            
            <Separator className="my-8" />
            
            <div className="flex flex-col md:flex-row justify-between items-center text-sm text-foreground/60">
              <p>&copy; 2026 ConTech HQ Marketplace Inc. All rights reserved.</p>
              <div className="flex space-x-6 mt-4 md:mt-0">
                <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-foreground transition-colors">Terms of Service</a>
                <a href="#" className="hover:text-foreground transition-colors">Contact Us</a>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Modal Components */}
      {showQuiz && <PreQualificationQuiz onClose={() => setShowQuiz(false)} />}
    </div>
  );
}
