/* Editorial Authority Design Theme
   - Magazine-inspired layout with data-driven storytelling
   - Restrained palette: forest green (#1b4332), terracotta (#d4a373), off-white (#f8f6f1), charcoal (#2d2d2d)
   - Typography: Fraunces (display), Inter (body), JetBrains Mono (data)
   - Generous whitespace, refined interactions, editorial sophistication
*/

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
  ArrowRight,
  Download
} from "lucide-react";

export default function Home() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="container">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded bg-[oklch(0.32_0.08_155)] flex items-center justify-center">
                <span className="text-white font-bold text-sm">CH</span>
              </div>
              <span className="font-semibold text-lg">ConTech HQ</span>
            </div>
            
            <div className="hidden md:flex items-center space-x-6 text-sm">
              <button onClick={() => scrollToSection('opportunity')} className="hover:text-[oklch(0.32_0.08_155)] transition-colors">
                Opportunity
              </button>
              <button onClick={() => scrollToSection('scope')} className="hover:text-[oklch(0.32_0.08_155)] transition-colors">
                Scope
              </button>
              <button onClick={() => scrollToSection('requirements')} className="hover:text-[oklch(0.32_0.08_155)] transition-colors">
                Requirements
              </button>
              <button onClick={() => scrollToSection('evaluation')} className="hover:text-[oklch(0.32_0.08_155)] transition-colors">
                Evaluation
              </button>
              <button onClick={() => scrollToSection('timeline')} className="hover:text-[oklch(0.32_0.08_155)] transition-colors">
                Timeline
              </button>
            </div>
            
            <Button 
              onClick={() => scrollToSection('submit')}
              className="bg-[oklch(0.32_0.08_155)] hover:bg-[oklch(0.28_0.08_155)] text-white"
            >
              Submit Proposal
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url('https://private-us-east-1.manuscdn.com/sessionFile/Dx5ATkhDqvOB7w8ouO0ZC2/sandbox/1zcBtE6GHwvZ03oUqt2SQI-img-1_1771339030000_na1fn_aGVyby1jb25zdHJ1Y3Rpb24tdGVjaA.jpg?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvRHg1QVRraERxdk9CN3c4b3VPMFpDMi9zYW5kYm94LzF6Y0J0RTZHSHd2WjAzb1VxdDJTUUktaW1nLTFfMTc3MTMzOTAzMDAwMF9uYTFmbl9hR1Z5YnkxamIyNXpkSEoxWTNScGIyNHRkR1ZqYUEuanBnP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=fOpRTaiHGkZGosGpSkn0JEhwciGS5KwjAoWsnpH99fqKH53DWyfz5ApO5WChLbH4qD9Bus-RVcvrPO6vUvO7ABGeOSXQo5UEq5utLRrTPSNI8pbV4HyakzCEwYHJ~NuMVesIytJv5PIFBSaKObEUuGJkAv83UtrAbSjUiFByU~pG78Vnv-2mL7kR~lUdiMozQIrrXXFZjYthzecDuPi3kUedx7YFaMkWWTqyPlpWvvmFHXLWe4B1Fb6xb4ZtDvlSSb~8WKIUZJbh4buP6XczatRq28RtrmCmyTrZwVyFtK1SuNttf6LrWCu4PvoDt1jEhD2Y0q2KE6GjnYKp382I-g__')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/80" />
        </div>
        
        <div className="container relative z-10">
          <div className="max-w-3xl">
            <Badge className="mb-6 bg-[oklch(0.68_0.09_55)] text-white hover:bg-[oklch(0.68_0.09_55)]">
              Request for Proposal
            </Badge>
            
            <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-tight">
              Partner with ConTech HQ
            </h1>
            
            <p className="text-xl lg:text-2xl text-muted-foreground mb-8 leading-relaxed">
              Join our premium lead generation program delivering BANT-qualified SQLs to construction technology vendors across North America, Europe, and Oceania.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Button 
                size="lg"
                onClick={() => scrollToSection('submit')}
                className="bg-[oklch(0.32_0.08_155)] hover:bg-[oklch(0.28_0.08_155)] text-white"
              >
                Submit Your Proposal
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                onClick={() => scrollToSection('opportunity')}
              >
                Learn More
              </Button>
            </div>
            
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border">
              <div>
                <div className="font-mono text-2xl font-bold text-[oklch(0.32_0.08_155)] mb-1">$350</div>
                <div className="text-sm text-muted-foreground">Per SQL Investment</div>
              </div>
              <div>
                <div className="font-mono text-2xl font-bold text-[oklch(0.32_0.08_155)] mb-1">60-120</div>
                <div className="text-sm text-muted-foreground">SQLs/Month Target</div>
              </div>
              <div>
                <div className="font-mono text-2xl font-bold text-[oklch(0.32_0.08_155)] mb-1">3 Mo</div>
                <div className="text-sm text-muted-foreground">Initial Contract</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About ConTech HQ */}
      <section className="editorial-section bg-muted/30">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl lg:text-5xl font-bold mb-6">About ConTech HQ</h2>
              <p className="text-xl text-muted-foreground reading-width mx-auto">
                We're transforming how construction professionals discover and adopt technology solutions through our comprehensive marketplace and AI-powered platform.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 rounded-lg bg-[oklch(0.32_0.08_155)]/10 flex items-center justify-center flex-shrink-0">
                      <Globe className="h-6 w-6 text-[oklch(0.32_0.08_155)]" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2">Market Leadership</h3>
                      <p className="text-muted-foreground">
                        Comprehensive marketplace featuring 40+ construction technology vendors with deep insights into buyer behavior and technology adoption trends.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 rounded-lg bg-[oklch(0.68_0.09_55)]/10 flex items-center justify-center flex-shrink-0">
                      <TrendingUp className="h-6 w-6 text-[oklch(0.68_0.09_55)]" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2">Projected Growth</h3>
                      <p className="text-muted-foreground">
                        Scaling from $1.5M to $295M revenue by 2030, targeting the $46.67B global construction technology market.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
            
            <div className="bg-card rounded-lg p-8 border border-border">
              <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
              <p className="text-lg text-muted-foreground mb-6">
                To accelerate technology adoption in the construction industry by connecting qualified buyers with the right solutions at the right time.
              </p>
              <p className="text-muted-foreground">
                Unlike generic B2B lead generation programs, ConTech HQ operates within a defined vertical market with established vendor relationships, deep domain expertise, and access to proprietary intent data from our platform. Agency partners benefit from our market knowledge, vendor feedback loops, and clear understanding of what constitutes a qualified opportunity in this specialized space.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The Opportunity */}
      <section id="opportunity" className="editorial-section">
        <div className="container">
          <div className="max-w-6xl mx-auto">
            <div className="mb-16">
              <span className="text-6xl lg:text-7xl font-bold text-muted-foreground/20 font-mono">01</span>
              <h2 className="text-4xl lg:text-5xl font-bold mt-4 mb-6">The Partnership Opportunity</h2>
              <p className="text-xl text-muted-foreground max-w-3xl">
                Join our premium partner model that emphasizes quality, transparency, and shared accountability in delivering exclusive, BANT-qualified leads to growth-stage construction technology vendors.
              </p>
            </div>
            
            <div className="grid lg:grid-cols-2 gap-12 mb-16">
              <div>
                <h3 className="text-2xl font-bold mb-6">Why Partner with Us</h3>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <CheckCircle2 className="h-6 w-6 text-[oklch(0.32_0.08_155)] flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-2">Premium Compensation</h4>
                      <p className="text-muted-foreground">
                        We allocate substantial revenue to agency partners who handle the most labor-intensive qualification processes. Quality over cost.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <CheckCircle2 className="h-6 w-6 text-[oklch(0.32_0.08_155)] flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-2">Predictable Revenue</h4>
                      <p className="text-muted-foreground">
                        Recurring monthly volume scaling from 60 to 120+ SQLs as we grow, providing stable, predictable partnership income.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <CheckCircle2 className="h-6 w-6 text-[oklch(0.32_0.08_155)] flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-2">Specialized Vertical</h4>
                      <p className="text-muted-foreground">
                        Focus on construction technology—a defined market with clear buyer profiles and established qualification criteria.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <CheckCircle2 className="h-6 w-6 text-[oklch(0.32_0.08_155)] flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-2">Long-Term Partnership</h4>
                      <p className="text-muted-foreground">
                        3-month initial term with rolling monthly renewals. High-performing partners receive increased volume and preferential terms.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div>
                <div 
                  className="rounded-lg overflow-hidden h-full min-h-[400px] bg-cover bg-center"
                  style={{
                    backgroundImage: `url('https://private-us-east-1.manuscdn.com/sessionFile/Dx5ATkhDqvOB7w8ouO0ZC2/sandbox/1zcBtE6GHwvZ03oUqt2SQI-img-3_1771339040000_na1fn_cGFydG5lcnNoaXAtaGFuZHNoYWtl.jpg?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvRHg1QVRraERxdk9CN3c4b3VPMFpDMi9zYW5kYm94LzF6Y0J0RTZHSHd2WjAzb1VxdDJTUUktaW1nLTNfMTc3MTMzOTA0MDAwMF9uYTFmbl9jR0Z5ZEc1bGNuTm9hWEF0YUdGdVpITm9ZV3RsLmpwZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=O3Acg~n3eAeSAIzHrfQzcxDoP~nm5bxYf~2~KqlZ5KVtLAdJos-MrgmZB8E83ZmSPWWcSoqZiqj4hVeA1EiHVTDeALATne8rcenPC1pTKSw~MEzvAejtYzTdWRgUE6xHxhx9Jld3wEYE9TF2DkPJQUDKXjRbS~D0VUtr8KNaWWcO2CdZUfxabw0PEB0mZtBpH5zQsLeRl4PtOceeQrZQ96SINuTcC3jgEDM6kQqNAM7ourqMdLvvbzWcySBcArt1j8BhjJjVRfJ3fSGM298vM5B8cJvFn82N4vilQNQ9~uemX-ZhCr01hAawChH8mkyqL~hyZsLW038U-LqDYpsHJQ__')`
                  }}
                />
              </div>
            </div>
            
            <div className="bg-[oklch(0.32_0.08_155)]/5 rounded-lg p-8 border-l-4 border-[oklch(0.32_0.08_155)]">
              <h3 className="text-2xl font-bold mb-4">Program Economics</h3>
              <p className="text-lg text-muted-foreground mb-6">
                Our vendor clients pay <span className="font-mono font-bold text-foreground">$575 per SQL</span>, reflecting the premium nature of our offering. We value quality over cost and are prepared to pay competitive rates for partners who consistently meet our rigorous standards.
              </p>
              <p className="text-muted-foreground">
                The exact compensation structure is open for proposal in your submission. Successful partners will benefit from predictable, recurring revenue as we scale operations and expand into additional geographic markets and software categories.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Scope of Work */}
      <section id="scope" className="editorial-section bg-muted/30">
        <div className="container">
          <div className="max-w-6xl mx-auto">
            <div className="mb-16">
              <span className="text-6xl lg:text-7xl font-bold text-muted-foreground/20 font-mono">02</span>
              <h2 className="text-4xl lg:text-5xl font-bold mt-4 mb-6">Scope of Work</h2>
              <p className="text-xl text-muted-foreground max-w-3xl">
                Selected agency partners will handle the complete lead generation and qualification workflow, from initial prospect identification through final validation and handoff.
              </p>
            </div>
            
            <div className="space-y-8">
              {/* Prospect Sourcing */}
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-start space-x-4 mb-4">
                    <div className="w-12 h-12 rounded-lg bg-[oklch(0.32_0.08_155)] text-white flex items-center justify-center flex-shrink-0 font-bold">
                      1
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold mb-3">Prospect Sourcing & Identification</h3>
                      <p className="text-muted-foreground mb-4">
                        Identify and source prospects matching the Ideal Customer Profile for construction technology software solutions. Sourcing methods are at your discretion but must comply with all data privacy regulations (GDPR, CCPA, CAN-SPAM).
                      </p>
                    </div>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-6 ml-16">
                    <div>
                      <h4 className="font-semibold mb-2">Target Profile</h4>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        <li className="flex items-start">
                          <span className="mr-2">•</span>
                          <span><strong>Industry:</strong> Construction (GCs, specialty contractors, CM firms, developers)</span>
                        </li>
                        <li className="flex items-start">
                          <span className="mr-2">•</span>
                          <span><strong>Company Size:</strong> 50-5,000 employees</span>
                        </li>
                        <li className="flex items-start">
                          <span className="mr-2">•</span>
                          <span><strong>Geography:</strong> North America, EU, Australia, New Zealand</span>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Decision Maker Roles</h4>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        <li className="flex items-start">
                          <span className="mr-2">•</span>
                          <span>VP Operations, Director of Technology</span>
                        </li>
                        <li className="flex items-start">
                          <span className="mr-2">•</span>
                          <span>Project Management Director</span>
                        </li>
                        <li className="flex items-start">
                          <span className="mr-2">•</span>
                          <span>CFO, CIO, CTO, CEO (smaller firms)</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* BANT Qualification */}
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-start space-x-4 mb-4">
                    <div className="w-12 h-12 rounded-lg bg-[oklch(0.32_0.08_155)] text-white flex items-center justify-center flex-shrink-0 font-bold">
                      2
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold mb-3">BANT Qualification</h3>
                      <p className="text-muted-foreground mb-6">
                        The most critical component. Every lead must be rigorously qualified using the BANT framework. Incomplete or superficial qualification will result in lead rejection and replacement requirements.
                      </p>
                    </div>
                  </div>
                  
                  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 ml-16">
                    <div className="bg-muted/50 rounded-lg p-4">
                      <h4 className="font-bold mb-2 text-[oklch(0.32_0.08_155)]">Budget</h4>
                      <p className="text-sm text-muted-foreground">
                        Confirm allocated or obtainable budget for software solution within planning cycle
                      </p>
                    </div>
                    <div className="bg-muted/50 rounded-lg p-4">
                      <h4 className="font-bold mb-2 text-[oklch(0.32_0.08_155)]">Authority</h4>
                      <p className="text-sm text-muted-foreground">
                        Identify decision-makers with purchasing authority or significant influence
                      </p>
                    </div>
                    <div className="bg-muted/50 rounded-lg p-4">
                      <h4 className="font-bold mb-2 text-[oklch(0.32_0.08_155)]">Need</h4>
                      <p className="text-sm text-muted-foreground">
                        Document specific, concrete pain points or business challenges to solve
                      </p>
                    </div>
                    <div className="bg-muted/50 rounded-lg p-4">
                      <h4 className="font-bold mb-2 text-[oklch(0.32_0.08_155)]">Timeline</h4>
                      <p className="text-sm text-muted-foreground">
                        Establish realistic evaluation and decision-making timeline (typically 3-6 months)
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Lead Intelligence Package */}
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-start space-x-4 mb-4">
                    <div className="w-12 h-12 rounded-lg bg-[oklch(0.32_0.08_155)] text-white flex items-center justify-center flex-shrink-0 font-bold">
                      3
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold mb-3">Lead Intelligence Package</h3>
                      <p className="text-muted-foreground mb-4">
                        Compile comprehensive intelligence providing vendor clients with context and information necessary to personalize outreach and maximize conversion rates.
                      </p>
                    </div>
                  </div>
                  
                  <div className="ml-16">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="flex items-start space-x-3">
                        <FileText className="h-5 w-5 text-[oklch(0.68_0.09_55)] flex-shrink-0 mt-0.5" />
                        <div>
                          <h4 className="font-semibold text-sm mb-1">Company Profile</h4>
                          <p className="text-sm text-muted-foreground">Name, size, revenue, location, business type</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <Users className="h-5 w-5 text-[oklch(0.68_0.09_55)] flex-shrink-0 mt-0.5" />
                        <div>
                          <h4 className="font-semibold text-sm mb-1">Decision Maker Info</h4>
                          <p className="text-sm text-muted-foreground">Name, title, email, phone, LinkedIn profile</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <Target className="h-5 w-5 text-[oklch(0.68_0.09_55)] flex-shrink-0 mt-0.5" />
                        <div>
                          <h4 className="font-semibold text-sm mb-1">Pain Points</h4>
                          <p className="text-sm text-muted-foreground">Detailed challenges in prospect's own words</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <BarChart3 className="h-5 w-5 text-[oklch(0.68_0.09_55)] flex-shrink-0 mt-0.5" />
                        <div>
                          <h4 className="font-semibold text-sm mb-1">Current Tech Stack</h4>
                          <p className="text-sm text-muted-foreground">Existing tools and integration requirements</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Quality Assurance */}
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 rounded-lg bg-[oklch(0.32_0.08_155)] text-white flex items-center justify-center flex-shrink-0 font-bold">
                      4
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold mb-3">Quality Assurance & Handoff</h3>
                      <p className="text-muted-foreground mb-4">
                        Conduct internal QA before submission. Leads not meeting standards will be rejected and must be replaced at no additional cost.
                      </p>
                      <div className="bg-[oklch(0.32_0.08_155)]/5 rounded-lg p-4 border-l-4 border-[oklch(0.32_0.08_155)]">
                        <p className="font-semibold mb-2">Performance Target</p>
                        <p className="text-sm text-muted-foreground">
                          Agencies are expected to maintain a <span className="font-mono font-bold text-foreground">&gt;95%</span> acceptance rate after initial ramp-up period. Consistently low acceptance rates may result in contract termination.
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Agency Requirements */}
      <section id="requirements" className="editorial-section">
        <div className="container">
          <div className="max-w-6xl mx-auto">
            <div className="mb-16">
              <span className="text-6xl lg:text-7xl font-bold text-muted-foreground/20 font-mono">03</span>
              <h2 className="text-4xl lg:text-5xl font-bold mt-4 mb-6">Agency Requirements</h2>
              <p className="text-xl text-muted-foreground max-w-3xl">
                We seek agency partners with demonstrated expertise in B2B software lead generation and a proven track record of delivering high-quality, qualified leads.
              </p>
            </div>
            
            <div className="grid lg:grid-cols-2 gap-8 mb-12">
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center space-x-3 mb-6">
                    <Award className="h-8 w-8 text-[oklch(0.32_0.08_155)]" />
                    <h3 className="text-2xl font-bold">Required Qualifications</h3>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <CheckCircle2 className="h-5 w-5 text-[oklch(0.32_0.08_155)] flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-semibold mb-1">Years in Business</h4>
                        <p className="text-sm text-muted-foreground">Minimum 2 years as lead generation agency</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <CheckCircle2 className="h-5 w-5 text-[oklch(0.32_0.08_155)] flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-semibold mb-1">B2B Software Experience</h4>
                        <p className="text-sm text-muted-foreground">Proven track record with B2B SaaS companies</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <CheckCircle2 className="h-5 w-5 text-[oklch(0.32_0.08_155)] flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-semibold mb-1">BANT Qualification Expertise</h4>
                        <p className="text-sm text-muted-foreground">Demonstrated methodology with case studies</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <CheckCircle2 className="h-5 w-5 text-[oklch(0.32_0.08_155)] flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-semibold mb-1">Compliance & Data Privacy</h4>
                        <p className="text-sm text-muted-foreground">GDPR, CCPA, CAN-SPAM compliance documentation</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <CheckCircle2 className="h-5 w-5 text-[oklch(0.32_0.08_155)] flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-semibold mb-1">Scalability</h4>
                        <p className="text-sm text-muted-foreground">Capacity for consistent monthly lead volume</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center space-x-3 mb-6">
                    <Shield className="h-8 w-8 text-[oklch(0.68_0.09_55)]" />
                    <h3 className="text-2xl font-bold">Preferred Qualifications</h3>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <div className="w-5 h-5 rounded-full border-2 border-[oklch(0.68_0.09_55)] flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-semibold mb-1">Construction Industry Experience</h4>
                        <p className="text-sm text-muted-foreground">Prior work with construction companies or tech vendors</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-5 h-5 rounded-full border-2 border-[oklch(0.68_0.09_55)] flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-semibold mb-1">Multi-Channel Sourcing</h4>
                        <p className="text-sm text-muted-foreground">Multiple lead generation channels, not single-method reliance</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-5 h-5 rounded-full border-2 border-[oklch(0.68_0.09_55)] flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-semibold mb-1">Technology Platform</h4>
                        <p className="text-sm text-muted-foreground">CRM or lead management system for tracking</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-5 h-5 rounded-full border-2 border-[oklch(0.68_0.09_55)] flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-semibold mb-1">Geographic Coverage</h4>
                        <p className="text-sm text-muted-foreground">Presence in North America, EU, and Oceania markets</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-5 h-5 rounded-full border-2 border-[oklch(0.68_0.09_55)] flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-semibold mb-1">Client References</h4>
                        <p className="text-sm text-muted-foreground">References from B2B software companies</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
            
            <div 
              className="rounded-lg overflow-hidden h-64 bg-cover bg-center"
              style={{
                backgroundImage: `url('https://private-us-east-1.manuscdn.com/sessionFile/Dx5ATkhDqvOB7w8ouO0ZC2/sandbox/1zcBtE6GHwvZ03oUqt2SQI-img-4_1771339015000_na1fn_YWdlbmN5LXRlYW0tY29sbGFib3JhdGlvbg.jpg?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvRHg1QVRraERxdk9CN3c4b3VPMFpDMi9zYW5kYm94LzF6Y0J0RTZHSHd2WjAzb1VxdDJTUUktaW1nLTRfMTc3MTMzOTAxNTAwMF9uYTFmbl9ZV2RsYm1ONUxYUmxZVzB0WTI5c2JHRmliM0poZEdsdmJnLmpwZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=EGr069fvnrnJIha4UvAT9z-DpStwpfzAzphoOPCHj6YeqAWatyH7M4y3Uhza2C183-iwuGIf1uWcFdmlECgu-ERKdk~5YTXqYpxXB8cUlgd6FXhRjWPGaDiIppAzSkcAMgR2SwiJNCDSKbiDysjqrs5~kPdwqaUeWY90HsFdZqgdcCGMtR97sH~V-0wUaDrCe1rx2uyBVIGeajw13FY7B6jWd6FzqkUlzKkG-0O0YgtYitV1~rhgCTB43Hnzr2HeUZMlvDqnFAMuwa9hbJr9YN~UEbVjRuHsauzm6mL4q1~qqVI4g527YFqjTnHpoeKYOw92pFnE8XOJByHr30EVYA__')`
              }}
            />
          </div>
        </div>
      </section>

      {/* Performance Standards */}
      <section className="editorial-section bg-muted/30">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-4xl font-bold mb-12 text-center">Performance Standards</h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardContent className="pt-6 text-center">
                  <div className="text-4xl font-bold font-mono text-[oklch(0.32_0.08_155)] mb-2">&gt;95%</div>
                  <h4 className="font-semibold mb-2">Acceptance Rate</h4>
                  <p className="text-sm text-muted-foreground">
                    Submitted leads accepted by ConTech HQ after QA review
                  </p>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="pt-6 text-center">
                  <div className="text-4xl font-bold font-mono text-[oklch(0.32_0.08_155)] mb-2">&gt;80%</div>
                  <h4 className="font-semibold mb-2">SQL-to-Demo</h4>
                  <p className="text-sm text-muted-foreground">
                    Accepted SQLs resulting in scheduled product demo
                  </p>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="pt-6 text-center">
                  <div className="text-4xl font-bold font-mono text-[oklch(0.32_0.08_155)] mb-2">&gt;20%</div>
                  <h4 className="font-semibold mb-2">SQL-to-Customer</h4>
                  <p className="text-sm text-muted-foreground">
                    Accepted SQLs becoming paying customers (6-month period)
                  </p>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="pt-6 text-center">
                  <div className="text-4xl font-bold font-mono text-[oklch(0.32_0.08_155)] mb-2">100%</div>
                  <h4 className="font-semibold mb-2">Data Quality</h4>
                  <p className="text-sm text-muted-foreground">
                    No incorrect contact info, duplicates, or data errors
                  </p>
                </CardContent>
              </Card>
            </div>
            
            <div className="mt-8 text-center text-sm text-muted-foreground">
              <p>Agencies consistently exceeding performance targets may receive increased volume allocations and preferential terms in contract renewals.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Evaluation Criteria */}
      <section id="evaluation" className="editorial-section">
        <div className="container">
          <div className="max-w-6xl mx-auto">
            <div className="mb-16">
              <span className="text-6xl lg:text-7xl font-bold text-muted-foreground/20 font-mono">04</span>
              <h2 className="text-4xl lg:text-5xl font-bold mt-4 mb-6">Evaluation Criteria</h2>
              <p className="text-xl text-muted-foreground max-w-3xl">
                Proposals will be evaluated based on the following weighted criteria. We anticipate selecting 2-3 agency partners initially to diversify sourcing channels and mitigate risk.
              </p>
            </div>
            
            <div className="space-y-4">
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-bold">Value for Money</h3>
                    <Badge className="bg-[oklch(0.32_0.08_155)] text-white">30%</Badge>
                  </div>
                  <p className="text-muted-foreground">
                    Pricing competitiveness relative to quality and scope of services offered. We seek the best value, not the lowest cost.
                  </p>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-bold">Track Record and References</h3>
                    <Badge className="bg-[oklch(0.32_0.08_155)] text-white">25%</Badge>
                  </div>
                  <p className="text-muted-foreground">
                    Demonstrated success in B2B software lead generation, quality of case studies, and strength of client references.
                  </p>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-bold">Qualification Methodology</h3>
                    <Badge className="bg-[oklch(0.32_0.08_155)] text-white">20%</Badge>
                  </div>
                  <p className="text-muted-foreground">
                    Rigor and thoroughness of proposed BANT qualification process and lead intelligence gathering approach.
                  </p>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-bold">Capacity and Scalability</h3>
                    <Badge className="bg-[oklch(0.32_0.08_155)] text-white">15%</Badge>
                  </div>
                  <p className="text-muted-foreground">
                    Ability to deliver consistent monthly volume and scale as the program grows.
                  </p>
                </CardContent>
              </Card>
              
              <div className="grid md:grid-cols-2 gap-4">
                <Card>
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-lg font-bold">Compliance & Data Privacy</h3>
                      <Badge variant="outline">5%</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Documented compliance with data privacy regulations and ethical sourcing practices.
                    </p>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-lg font-bold">Technology & Reporting</h3>
                      <Badge variant="outline">5%</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Quality of tools, systems, and reporting capabilities for transparency and performance tracking.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section id="timeline" className="editorial-section bg-muted/30">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <div className="mb-16 text-center">
              <h2 className="text-4xl lg:text-5xl font-bold mb-6">Timeline & Key Dates</h2>
              <p className="text-xl text-muted-foreground">
                From RFP issuance to program launch: a streamlined 8-week process
              </p>
            </div>
            
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border hidden md:block" />
              
              <div className="space-y-8">
                <div className="relative flex items-start space-x-6">
                  <div className="flex-shrink-0 w-16 h-16 rounded-full bg-[oklch(0.32_0.08_155)] text-white flex items-center justify-center font-bold z-10">
                    <Calendar className="h-6 w-6" />
                  </div>
                  <Card className="flex-1">
                    <CardContent className="pt-6">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-xl font-bold">RFP Issued</h3>
                        <span className="text-sm font-mono text-muted-foreground">Feb 17, 2026</span>
                      </div>
                      <p className="text-muted-foreground">Request for Proposal released to prospective agencies</p>
                    </CardContent>
                  </Card>
                </div>
                
                <div className="relative flex items-start space-x-6">
                  <div className="flex-shrink-0 w-16 h-16 rounded-full bg-[oklch(0.68_0.09_55)] text-white flex items-center justify-center font-bold z-10">
                    Q&A
                  </div>
                  <Card className="flex-1">
                    <CardContent className="pt-6">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-xl font-bold">Questions Due</h3>
                        <span className="text-sm font-mono text-muted-foreground">Feb 24, 2026</span>
                      </div>
                      <p className="text-muted-foreground">Deadline for questions and clarifications (5:00 PM EST)</p>
                    </CardContent>
                  </Card>
                </div>
                
                <div className="relative flex items-start space-x-6">
                  <div className="flex-shrink-0 w-16 h-16 rounded-full bg-[oklch(0.32_0.08_155)] text-white flex items-center justify-center font-bold z-10">
                    <FileText className="h-6 w-6" />
                  </div>
                  <Card className="flex-1">
                    <CardContent className="pt-6">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-xl font-bold">Proposals Due</h3>
                        <span className="text-sm font-mono text-muted-foreground">Mar 3, 2026</span>
                      </div>
                      <p className="text-muted-foreground">Proposal submission deadline (5:00 PM EST)</p>
                    </CardContent>
                  </Card>
                </div>
                
                <div className="relative flex items-start space-x-6">
                  <div className="flex-shrink-0 w-16 h-16 rounded-full bg-[oklch(0.68_0.09_55)] text-white flex items-center justify-center font-bold z-10">
                    <Users className="h-6 w-6" />
                  </div>
                  <Card className="flex-1">
                    <CardContent className="pt-6">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-xl font-bold">Finalist Interviews</h3>
                        <span className="text-sm font-mono text-muted-foreground">Mar 17-21, 2026</span>
                      </div>
                      <p className="text-muted-foreground">Selected agencies invited for detailed discussions</p>
                    </CardContent>
                  </Card>
                </div>
                
                <div className="relative flex items-start space-x-6">
                  <div className="flex-shrink-0 w-16 h-16 rounded-full bg-[oklch(0.32_0.08_155)] text-white flex items-center justify-center font-bold z-10">
                    <Award className="h-6 w-6" />
                  </div>
                  <Card className="flex-1">
                    <CardContent className="pt-6">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-xl font-bold">Final Selection</h3>
                        <span className="text-sm font-mono text-muted-foreground">Mar 24, 2026</span>
                      </div>
                      <p className="text-muted-foreground">Agency partners announced and contract negotiation begins</p>
                    </CardContent>
                  </Card>
                </div>
                
                <div className="relative flex items-start space-x-6">
                  <div className="flex-shrink-0 w-16 h-16 rounded-full bg-[oklch(0.68_0.09_55)] text-white flex items-center justify-center font-bold z-10">
                    <TrendingUp className="h-6 w-6" />
                  </div>
                  <Card className="flex-1">
                    <CardContent className="pt-6">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-xl font-bold">Program Launch</h3>
                        <span className="text-sm font-mono text-muted-foreground">Apr 15, 2026</span>
                      </div>
                      <p className="text-muted-foreground">First lead deliveries begin after onboarding and training</p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Proposal Requirements */}
      <section className="editorial-section">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-12 text-center">Proposal Requirements</h2>
            
            <div className="space-y-6 mb-12">
              <Card>
                <CardContent className="pt-6">
                  <h3 className="text-xl font-bold mb-4">Required Sections</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 rounded-full bg-[oklch(0.32_0.08_155)] text-white flex items-center justify-center flex-shrink-0 text-xs font-bold">
                        1
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm">Executive Summary</h4>
                        <p className="text-xs text-muted-foreground">Agency overview and value proposition</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 rounded-full bg-[oklch(0.32_0.08_155)] text-white flex items-center justify-center flex-shrink-0 text-xs font-bold">
                        2
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm">Company Background</h4>
                        <p className="text-xs text-muted-foreground">Qualifications and certifications</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 rounded-full bg-[oklch(0.32_0.08_155)] text-white flex items-center justify-center flex-shrink-0 text-xs font-bold">
                        3
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm">Experience & Case Studies</h4>
                        <p className="text-xs text-muted-foreground">B2B software lead gen examples</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 rounded-full bg-[oklch(0.32_0.08_155)] text-white flex items-center justify-center flex-shrink-0 text-xs font-bold">
                        4
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm">Proposed Strategy</h4>
                        <p className="text-xs text-muted-foreground">Sourcing and qualification methodology</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 rounded-full bg-[oklch(0.32_0.08_155)] text-white flex items-center justify-center flex-shrink-0 text-xs font-bold">
                        5
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm">Capacity & Scalability</h4>
                        <p className="text-xs text-muted-foreground">Monthly SQL capacity and growth plan</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 rounded-full bg-[oklch(0.32_0.08_155)] text-white flex items-center justify-center flex-shrink-0 text-xs font-bold">
                        6
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm">Technology & Tools</h4>
                        <p className="text-xs text-muted-foreground">CRM and lead management systems</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 rounded-full bg-[oklch(0.32_0.08_155)] text-white flex items-center justify-center flex-shrink-0 text-xs font-bold">
                        7
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm">Pricing Proposal</h4>
                        <p className="text-xs text-muted-foreground">Per-lead pricing and payment terms</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 rounded-full bg-[oklch(0.32_0.08_155)] text-white flex items-center justify-center flex-shrink-0 text-xs font-bold">
                        8
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm">References</h4>
                        <p className="text-xs text-muted-foreground">Minimum 3 client references</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 rounded-full bg-[oklch(0.32_0.08_155)] text-white flex items-center justify-center flex-shrink-0 text-xs font-bold">
                        9
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm">Team & Key Personnel</h4>
                        <p className="text-xs text-muted-foreground">Assigned team members and bios</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 rounded-full bg-[oklch(0.32_0.08_155)] text-white flex items-center justify-center flex-shrink-0 text-xs font-bold">
                        10
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm">Timeline & Onboarding</h4>
                        <p className="text-xs text-muted-foreground">Proposed ramp-up schedule</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="pt-6">
                  <h3 className="text-xl font-bold mb-4">Submission Format</h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center justify-between py-2 border-b border-border">
                      <span className="text-muted-foreground">File Format</span>
                      <span className="font-semibold">PDF (single file preferred)</span>
                    </div>
                    <div className="flex items-center justify-between py-2 border-b border-border">
                      <span className="text-muted-foreground">Page Limit</span>
                      <span className="font-semibold">20-30 pages typical</span>
                    </div>
                    <div className="flex items-center justify-between py-2 border-b border-border">
                      <span className="text-muted-foreground">Naming Convention</span>
                      <span className="font-semibold font-mono text-xs">AgencyName_ConTechHQ_RFP_2026.pdf</span>
                    </div>
                    <div className="flex items-center justify-between py-2">
                      <span className="text-muted-foreground">Submission Deadline</span>
                      <span className="font-semibold">March 3, 2026 (5:00 PM EST)</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Submit Section */}
      <section id="submit" className="editorial-section bg-gradient-to-br from-[oklch(0.32_0.08_155)] to-[oklch(0.28_0.08_155)] text-white">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">Ready to Partner?</h2>
            <p className="text-xl mb-12 opacity-90">
              Submit your proposal and join us in transforming construction technology lead generation. We're looking for 2-3 exceptional agency partners to launch this premium program.
            </p>
            
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
                <CardContent className="pt-6">
                  <h3 className="text-xl font-bold mb-4">Submission Method</h3>
                  <p className="mb-4 opacity-90">
                    Email your proposal to Tim O'Brien at:
                  </p>
                  <div className="bg-white/10 rounded-lg p-4">
                    <p className="font-mono text-sm break-all">partnerships@contechhq.com</p>
                  </div>
                  <p className="text-sm mt-4 opacity-75">
                    Subject: RFP Submission: Lead Generation Agency Partnership - [Agency Name]
                  </p>
                </CardContent>
              </Card>
              
              <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
                <CardContent className="pt-6">
                  <h3 className="text-xl font-bold mb-4">Questions?</h3>
                  <p className="mb-4 opacity-90">
                    Submit questions by February 24, 2026 (5:00 PM EST)
                  </p>
                  <Button 
                    size="lg" 
                    variant="outline" 
                    className="w-full bg-white text-[oklch(0.32_0.08_155)] hover:bg-white/90"
                  >
                    <Download className="mr-2 h-5 w-5" />
                    Download Full RFP Document
                  </Button>
                  <p className="text-sm mt-4 opacity-75">
                    Comprehensive 32-page RFP with detailed specifications
                  </p>
                </CardContent>
              </Card>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-8 border border-white/20">
              <p className="text-sm opacity-90 mb-4">
                ConTech HQ will confirm receipt of all proposals via email within 24 hours. If you do not receive confirmation, please follow up immediately.
              </p>
              <p className="text-xs opacity-75">
                Late submissions will not be accepted unless prior arrangements have been made due to extenuating circumstances.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12">
        <div className="container">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-4 gap-8 mb-8">
              <div>
                <div className="flex items-center space-x-2 mb-4">
                  <div className="w-8 h-8 rounded bg-[oklch(0.32_0.08_155)] flex items-center justify-center">
                    <span className="text-white font-bold text-sm">CH</span>
                  </div>
                  <span className="font-semibold">ConTech HQ</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Transforming construction technology discovery through AI-powered market leadership.
                </p>
              </div>
              
              <div>
                <h4 className="font-semibold mb-4">Quick Links</h4>
                <div className="space-y-2 text-sm">
                  <button onClick={() => scrollToSection('opportunity')} className="block text-muted-foreground hover:text-foreground transition-colors">
                    Opportunity
                  </button>
                  <button onClick={() => scrollToSection('scope')} className="block text-muted-foreground hover:text-foreground transition-colors">
                    Scope of Work
                  </button>
                  <button onClick={() => scrollToSection('requirements')} className="block text-muted-foreground hover:text-foreground transition-colors">
                    Requirements
                  </button>
                  <button onClick={() => scrollToSection('timeline')} className="block text-muted-foreground hover:text-foreground transition-colors">
                    Timeline
                  </button>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold mb-4">Contact</h4>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <p>Tim O'Brien</p>
                  <p>partnerships@contechhq.com</p>
                  <p>RFP Issue Date: Feb 17, 2026</p>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold mb-4">Document Info</h4>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <p>Version 1.0</p>
                  <p>Proposals Due: Mar 3, 2026</p>
                  <p>Program Launch: Apr 15, 2026</p>
                </div>
              </div>
            </div>
            
            <Separator className="my-8" />
            
            <div className="flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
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
    </div>
  );
}
