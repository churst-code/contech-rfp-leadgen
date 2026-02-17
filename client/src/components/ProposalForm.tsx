import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { X, Send } from 'lucide-react';

interface ProposalFormProps {
  onClose: () => void;
}

export default function ProposalForm({ onClose }: ProposalFormProps) {
  const [formData, setFormData] = useState({
    agencyName: '',
    contactName: '',
    email: '',
    phone: '',
    website: '',
    monthlyCapacity: '',
    proposedPricing: '',
    experience: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      // Create mailto link with form data
      const subject = encodeURIComponent(`RFP Submission: Lead Generation Agency Partnership - ${formData.agencyName}`);
      const body = encodeURIComponent(`
Agency Name: ${formData.agencyName}
Contact Name: ${formData.contactName}
Email: ${formData.email}
Phone: ${formData.phone}
Website: ${formData.website}
Monthly SQL Capacity: ${formData.monthlyCapacity}
Proposed Pricing per SQL: ${formData.proposedPricing}
Relevant Experience: ${formData.experience}

Additional Message:
${formData.message}
      `);

      window.location.href = `mailto:partnerships@contechhq.com?subject=${subject}&body=${body}`;
      
      toast.success('Proposal form opened in your email client!');
      setIsSubmitting(false);
      onClose();
    }, 500);
  };

  return (
    <div className="fixed inset-0 bg-background/95 backdrop-blur-sm z-50 overflow-y-auto">
      <div className="min-h-screen px-4 py-8">
        <div className="max-w-3xl mx-auto">
          <Card className="bg-card border-border">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-2xl">Submit Your Proposal</CardTitle>
                  <CardDescription className="mt-2">
                    Complete this form to express your interest in partnering with ConTech HQ. We'll review your submission and contact you within 5 business days.
                  </CardDescription>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={onClose}
                  className="text-foreground/60 hover:text-foreground"
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="agencyName">Agency Name *</Label>
                    <Input
                      id="agencyName"
                      name="agencyName"
                      value={formData.agencyName}
                      onChange={handleChange}
                      required
                      placeholder="Your Agency LLC"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contactName">Contact Name *</Label>
                    <Input
                      id="contactName"
                      name="contactName"
                      value={formData.contactName}
                      onChange={handleChange}
                      required
                      placeholder="John Smith"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="john@agency.com"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="website">Agency Website</Label>
                  <Input
                    id="website"
                    name="website"
                    type="url"
                    value={formData.website}
                    onChange={handleChange}
                    placeholder="https://youragency.com"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="monthlyCapacity">Monthly SQL Capacity *</Label>
                    <Input
                      id="monthlyCapacity"
                      name="monthlyCapacity"
                      value={formData.monthlyCapacity}
                      onChange={handleChange}
                      required
                      placeholder="e.g., 20-40 SQLs/month"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="proposedPricing">Proposed Pricing per SQL *</Label>
                    <Input
                      id="proposedPricing"
                      name="proposedPricing"
                      value={formData.proposedPricing}
                      onChange={handleChange}
                      required
                      placeholder="e.g., $200-$300"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="experience">Relevant B2B SaaS Experience *</Label>
                  <Textarea
                    id="experience"
                    name="experience"
                    value={formData.experience}
                    onChange={handleChange}
                    required
                    rows={4}
                    placeholder="Briefly describe your experience with B2B software lead generation, including notable clients and results..."
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Additional Information</Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Any additional information you'd like to share about your agency, methodology, or capabilities..."
                  />
                </div>

                <div className="flex items-center justify-between pt-4">
                  <p className="text-sm text-foreground/60">
                    * Required fields
                  </p>
                  <div className="flex gap-3">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={onClose}
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="bg-primary text-primary-foreground hover:bg-primary/90"
                    >
                      {isSubmitting ? (
                        'Submitting...'
                      ) : (
                        <>
                          <Send className="mr-2 h-4 w-4" />
                          Submit Proposal
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
