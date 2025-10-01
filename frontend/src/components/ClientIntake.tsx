import { useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { Select } from "./ui/select";
import { Language } from "../App";
import { getTranslation } from "../translations";

interface ClientIntakeProps {
  language: Language;
}

export default function ClientIntake({ language }: ClientIntakeProps) {
  const t = getTranslation(language);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    province: '',
    country: '',
    phone: '',
    cell: '',
    challenge: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate required fields
    if (!formData.name || !formData.email || !formData.organization || !formData.province || !formData.country) {
      alert(t.intake.validation);
      return;
    }

    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 2000);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-100 via-white to-teal-50 pt-16">
        <div className="max-w-4xl mx-auto px-8 py-16">
          {/* HustleBench Branding Header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center space-x-6 mb-6">
              <div className="w-16 h-16 flex items-center justify-center">
                <svg 
                  width="64" 
                  height="64" 
                  viewBox="0 0 80 80" 
                  fill="none" 
                  xmlns="http://www.w3.org/2000/svg"
                  className="drop-shadow-lg"
                >
                  <circle cx="40" cy="40" r="6" fill="#475569"/>
                  <circle cx="40" cy="40" r="3" fill="#0891b2"/>
                  <circle cx="20" cy="20" r="3" fill="#0891b2" opacity="0.8"/>
                  <circle cx="60" cy="20" r="3" fill="#475569" opacity="0.8"/>
                  <circle cx="20" cy="60" r="3" fill="#475569" opacity="0.8"/>
                  <circle cx="60" cy="60" r="3" fill="#0891b2" opacity="0.8"/>
                  <circle cx="40" cy="15" r="2" fill="#475569" opacity="0.6"/>
                  <circle cx="40" cy="65" r="2" fill="#0891b2" opacity="0.6"/>
                  <circle cx="15" cy="40" r="2" fill="#0891b2" opacity="0.6"/>
                  <circle cx="65" cy="40" r="2" fill="#475569" opacity="0.6"/>
                </svg>
              </div>
              <div className="flex items-baseline">
                <span className="text-4xl font-bold italic text-teal-600 transform skew-x-[-8deg]">
                  Hustle
                </span>
                <span className="text-4xl font-bold text-slate-700">
                  Bench
                </span>
              </div>
            </div>
            <p className="text-lg text-teal-700 font-medium">
              {t.footer.tagline}
            </p>
          </div>

          <Card className="p-12 border border-slate-200/50 shadow-xl bg-white/80 backdrop-blur-sm text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full mx-auto mb-6 flex items-center justify-center">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-green-600">
                <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h2 className="text-3xl font-bold text-slate-700 mb-4">{t.intake.successTitle}</h2>
            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              {t.intake.successMessage}
            </p>
            <div className="text-slate-600 space-y-3">
              <p><strong>{t.intake.nextSteps}</strong></p>
              <div className="text-left max-w-2xl mx-auto space-y-2">
                <div className="flex items-start space-x-3">
                  <span className="text-teal-600 font-bold">1.</span>
                  <span>{t.intake.step1}</span>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-teal-600 font-bold">2.</span>
                  <span>{t.intake.step2}</span>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-teal-600 font-bold">3.</span>
                  <span>{t.intake.step3}</span>
                </div>
              </div>
            </div>
            <div className="mt-8 pt-6 border-t border-slate-200">
              <p className="text-sm text-slate-500">
                {t.intake.questionsContactSuccess} <strong>contact@hustlebench.com</strong>
              </p>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-white to-teal-50 pt-16">
      <div className="max-w-4xl mx-auto px-8 py-8">
        {/* HustleBench Branding Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-6 mb-6">
            <div className="w-16 h-16 flex items-center justify-center">
              <svg 
                width="64" 
                height="64" 
                viewBox="0 0 80 80" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
                className="drop-shadow-lg"
              >
                <circle cx="40" cy="40" r="6" fill="#475569"/>
                <circle cx="40" cy="40" r="3" fill="#0891b2"/>
                <circle cx="20" cy="20" r="3" fill="#0891b2" opacity="0.8"/>
                <circle cx="60" cy="20" r="3" fill="#475569" opacity="0.8"/>
                <circle cx="20" cy="60" r="3" fill="#475569" opacity="0.8"/>
                <circle cx="60" cy="60" r="3" fill="#0891b2" opacity="0.8"/>
                <circle cx="40" cy="15" r="2" fill="#475569" opacity="0.6"/>
                <circle cx="40" cy="65" r="2" fill="#0891b2" opacity="0.6"/>
                <circle cx="15" cy="40" r="2" fill="#0891b2" opacity="0.6"/>
                <circle cx="65" cy="40" r="2" fill="#475569" opacity="0.6"/>
              </svg>
            </div>
            <div className="flex items-baseline">
              <span className="text-4xl font-bold italic text-teal-600 transform skew-x-[-8deg]">
                Hustle
              </span>
              <span className="text-4xl font-bold text-slate-700">
                Bench
              </span>
            </div>
          </div>
          <p className="text-lg text-teal-700 font-medium mb-8">
            {t.footer.tagline}
          </p>
          
          <div className="max-w-3xl mx-auto">
            <h1 className="text-3xl font-bold text-slate-700 mb-4">
              {t.intake.title}
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed">
              {t.intake.subtitle}
            </p>
          </div>
        </div>

        <Card className="p-8 border border-slate-200/50 shadow-xl bg-white/80 backdrop-blur-sm">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Required Fields Section */}
            <div>
              <h3 className="text-xl font-semibold text-slate-700 mb-4 flex items-center">
                {t.intake.requiredSection}
                <span className="text-red-500 ml-2">*</span>
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="name" className="text-sm font-medium text-slate-700 mb-2 block">
                    {t.intake.fields.fullName} <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    placeholder={t.intake.placeholders.fullName}
                    className="border-slate-300/50 focus:border-teal-500 focus:ring-teal-500"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="email" className="text-sm font-medium text-slate-700 mb-2 block">
                    {t.intake.fields.email} <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    placeholder={t.intake.placeholders.email}
                    className="border-slate-300/50 focus:border-teal-500 focus:ring-teal-500"
                    required
                  />
                </div>

                <div className="md:col-span-2">
                  <Label htmlFor="organization" className="text-sm font-medium text-slate-700 mb-2 block">
                    {t.intake.fields.organization} <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="organization"
                    type="text"
                    value={formData.organization}
                    onChange={(e) => handleInputChange('organization', e.target.value)}
                    placeholder={t.intake.placeholders.organization}
                    className="border-slate-300/50 focus:border-teal-500 focus:ring-teal-500"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="province" className="text-sm font-medium text-slate-700 mb-2 block">
                    {t.intake.fields.province} <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="province"
                    type="text"
                    value={formData.province}
                    onChange={(e) => handleInputChange('province', e.target.value)}
                    placeholder={t.intake.placeholders.province}
                    className="border-slate-300/50 focus:border-teal-500 focus:ring-teal-500"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="country" className="text-sm font-medium text-slate-700 mb-2 block">
                    {t.intake.fields.country} <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="country"
                    type="text"
                    value={formData.country}
                    onChange={(e) => handleInputChange('country', e.target.value)}
                    placeholder={t.intake.placeholders.country}
                    className="border-slate-300/50 focus:border-teal-500 focus:ring-teal-500"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Optional Fields Section */}
            <div className="pt-6 border-t border-slate-200">
              <h3 className="text-xl font-semibold text-slate-700 mb-4">
                {t.intake.optionalSection}
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="phone" className="text-sm font-medium text-slate-700 mb-2 block">
                    {t.intake.fields.phone}
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    placeholder={t.intake.placeholders.phone}
                    className="border-slate-300/50 focus:border-teal-500 focus:ring-teal-500"
                  />
                </div>

                <div>
                  <Label htmlFor="cell" className="text-sm font-medium text-slate-700 mb-2 block">
                    {t.intake.fields.cell}
                  </Label>
                  <Input
                    id="cell"
                    type="tel"
                    value={formData.cell}
                    onChange={(e) => handleInputChange('cell', e.target.value)}
                    placeholder={t.intake.placeholders.cell}
                    className="border-slate-300/50 focus:border-teal-500 focus:ring-teal-500"
                  />
                </div>

                <div className="md:col-span-2">
                  <Label htmlFor="challenge" className="text-sm font-medium text-slate-700 mb-2 block">
                    {t.intake.fields.challenge}
                  </Label>
                  <Textarea
                    id="challenge"
                    value={formData.challenge}
                    onChange={(e) => handleInputChange('challenge', e.target.value)}
                    placeholder={t.intake.placeholders.challenge}
                    className="border-slate-300/50 focus:border-teal-500 focus:ring-teal-500 resize-none"
                    rows={4}
                  />
                </div>
              </div>
            </div>

            {/* Privacy Notice */}
            <div className="pt-6 border-t border-slate-200">
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg mb-6">
                <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                  {t.intake.privacyNotice}
                </p>
              </div>
            </div>

            {/* Submit Button */}
            <div>
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-slate-700 hover:bg-slate-600 text-white py-4 text-lg rounded-xl shadow-xl"
              >
                {isSubmitting ? (
                  <div className="flex items-center justify-center space-x-2">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>{t.intake.submitting}</span>
                  </div>
                ) : (
                  <div className="flex items-center justify-center space-x-2">
                    <span>{t.intake.submitButton}</span>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                      <path d="M22 2L11 13L2 22L22 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M22 2L15 22L11 13L22 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                )}
              </Button>
            </div>
          </form>

          {/* Footer Info */}
          <div className="mt-8 pt-6 border-t border-slate-200">
            <div className="text-center">
              <p className="text-sm text-slate-500">
                {t.intake.questionsContact} <strong>contact@hustlebench.com</strong>
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}