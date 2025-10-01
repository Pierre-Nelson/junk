import { useState } from "react";
import Logo from "./Logo";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import wayneHeadshot from "figma:asset/eccd4b52be1153de1611d51d2ef97158813b87ff.png";
import gladwinHeadshot from "figma:asset/22bd890c8c64908fe41d55a2d656243d8cacae97.png";
import pierreHeadshot from "figma:asset/554bb98a0b34aaab57c948e8352c328ad092342f.png";
import { Language } from "../App";
import { getTranslation } from "../translations";

interface HomePageProps {
  onNavigateToIntake: () => void;
  onNavigateToBenchScope: () => void;
  language: Language;
}

export default function HomePage({ onNavigateToIntake, onNavigateToBenchScope, language }: HomePageProps) {
  const [expandedFounder, setExpandedFounder] = useState<string | null>(null);
  const t = getTranslation(language);

  console.log("HomePage render, got onNavigateToBenchScope =", typeof onNavigateToBenchScope);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const toggleFounder = (founderId: string) => {
    setExpandedFounder(expandedFounder === founderId ? null : founderId);
  };

  // Founder data with basic translations for key fields
  const founders = [
    {
      id: 'gladwin',
      name: 'Gladwin Rao',
      title: 'HustleBench CEO',
      credentials: language === 'en' 
        ? 'IBM Certified Senior IT Architect; The Open Group Certified IT Architect'
        : 'Architecte TI Senior Certifié IBM; Architecte TI Certifié du Groupe Ouvert',
      initials: 'GR',
      color: 'from-slate-700 to-slate-600',
      hasPhoto: true,
      photo: gladwinHeadshot,
      summary: language === 'en'
        ? 'Over 30 years of expertise in enterprise architecture and large-scale IT transformations for Canadian public sector organizations.'
        : "Plus de 30 ans d'expertise en architecture d'entreprise et transformations TI à grande échelle pour les organisations du secteur public canadien.",
      detailed: language === 'en'
        ? `Gladwin brings over thirty years of deep expertise in enterprise and solution architecture, driving large-scale transformations. His extensive career spans mission-critical projects across sectors such as public safety, national defence, and benefit delivery. He specializes in large-scale IT transformations, cloud technologies, and service-oriented methodologies with a proven track record of delivering complex, high-stakes programs for Canadian public sector organizations including Employment Service Development Canada (ESDC), Canada Border Services Agency (CBSA), Department of National Defence (DND), Communication Security Establishment Canada (CSEC) and Canada Aviation Transport Safety Authority (CATSA).

Before co-founding HustleBench, Gladwin held senior leadership roles at IBM and Deloitte, two of the world's leading professional services firms. In these positions, he developed expertise in innovative solution design, pragmatic agile governance, and the seamless integration of mission-critical systems. His career reflects a unique ability to bridge strategic vision with practical delivery, ensuring robust, scalable, and secure architectural frameworks that enable lasting organizational success.`
        : `Gladwin apporte plus de trente ans d'expertise approfondie en architecture d'entreprise et de solution, dirigeant des transformations à grande échelle. Sa vaste carrière s'étend sur des projets critiques dans des secteurs tels que la sécurité publique, la défense nationale et la prestation d'avantages. Il se spécialise dans les transformations TI à grande échelle, les technologies infonuagiques et les méthodologies orientées services avec un historique prouvé de livraison de programmes complexes et à enjeux élevés pour les organisations du secteur public canadien incluant Emploi et Développement social Canada (EDSC), Agence des services frontaliers du Canada (ASFC), Ministère de la Défense nationale (MDN), Centre de la sécurité des télécommunications Canada (CSTC) et Autorité canadienne pour la sécurité des transports aériens (ACSTA).

Avant de co-fonder HustleBench, Gladwin a occupé des rôles de leadership senior chez IBM et Deloitte, deux des principales firmes de services professionnels au monde. Dans ces positions, il a développé une expertise en conception de solutions innovantes, gouvernance agile pragmatique et intégration transparente de systèmes critiques. Sa carrière reflète une capacité unique à relier la vision stratégique avec la livraison pratique, garantissant des cadres architecturaux robustes, évolutifs et sécurisés qui permettent un succès organisationnel durable.`
    },
    {
      id: 'pierre',
      name: 'Pierre Nelson',
      title: 'HustleBench CTO',
      credentials: language === 'en'
        ? 'B.Math, Computer Science & Management Science (University of Waterloo)'
        : 'B.Math, Informatique et Sciences de Gestion (Université de Waterloo)',
      initials: 'PN',
      color: 'from-teal-600 to-teal-500',
      hasPhoto: true,
      photo: pierreHeadshot,
      summary: language === 'en'
        ? 'Over 30 years delivering data, analytics, and AI solutions. Led initiatives in legacy data modernization and AI platform integration for the Bank of Canada, CBSA, and national public safety agencies.'
        : 'Plus de 30 ans de livraison de solutions de données, analytique et IA. A dirigé des initiatives de modernisation de données héritées et intégration de plateformes IA pour la Banque du Canada, ASFC et agences nationales de sécurité publique.',
      detailed: language === 'en'
        ? `Pierre brings over thirty years of experience delivering data, analytics, and AI solutions across diverse technologies, industries, and business contexts. His career reflects a rare combination of deep technical capability and the ability to translate complex requirements into practical, high-impact solutions. He has worked extensively with public sector clients, leading initiatives in legacy data modernization, AI platform integration, and large-scale analytics programs.

Before co-founding HustleBench, Pierre held senior technical leadership roles on transformation projects for organizations including the Bank of Canada, Canada Border Services Agency, and multiple national public safety agencies. Known for his ability to navigate both the technical and business dimensions of a challenge, he brings expertise spanning enterprise data architecture, analytics strategy, and AI solution delivery. His work consistently helps organizations unlock the value in their data while ensuring systems remain robust, scalable, and adaptable to evolving needs.`
        : `Pierre apporte plus de trente ans d'expérience dans la livraison de solutions de données, analytique et IA à travers diverses technologies, industries et contextes d'affaires. Sa carrière reflète une combinaison rare de capacité technique approfondie et la capacité de traduire des exigences complexes en solutions pratiques à haut impact. Il a travaillé extensivement avec des clients du secteur public, dirigeant des initiatives de modernisation de données héritées, intégration de plateformes IA et programmes analytiques à grande échelle.

Avant de co-fonder HustleBench, Pierre a occupé des rôles de leadership technique senior sur des projets de transformation pour des organisations incluant la Banque du Canada, l'Agence des services frontaliers du Canada et plusieurs agences nationales de sécurité publique. Reconnu pour sa capacité à naviguer les dimensions techniques et d'affaires d'un défi, il apporte une expertise couvrant l'architecture de données d'entreprise, la stratégie analytique et la livraison de solutions IA. Son travail aide constamment les organisations à déverrouiller la valeur de leurs données tout en s'assurant que les systèmes demeurent robustes, évolutifs et adaptables aux besoins évolutifs.`
    },
    {
      id: 'wayne',
      name: 'Wayne Liepmann',
      title: 'HustleBench COO',
      credentials: language === 'en'
        ? `MBA (Schulich School of Business); BA (Hons), Economics (Queen's University)`
        : `MBA (École de commerce Schulich); BA (Hons), Économie (Université Queen's)`,
      initials: 'WL',
      color: 'from-slate-700 to-slate-600',
      hasPhoto: true,
      photo: wayneHeadshot,
      summary: language === 'en'
        ? 'Over 25 years at the intersection of technology, strategy, and public sector transformation.'
        : "Plus de 25 ans à l'intersection de la technologie, stratégie et transformation du secteur public.",
      detailed: language === 'en'
        ? `Wayne brings over twenty-five years of experience at the intersection of technology, strategy, and public sector transformation. An Executive IT Architect and Strategic Advisor, he has led major modernization programs, complex system integrations, and procurement initiatives for clients across federal and municipal governments. His work spans secure cloud adoption, advanced analytics, AI integration, and the delivery of mission-critical systems with high availability, security, and compliance requirements.

Before co-founding HustleBench, Wayne held senior leadership roles at IBM Canada as an Associate Partner and Delivery Executive, and later led his own consultancy, partnering with firms including Avenai, Accenture, and PwC Canada. He has delivered impactful outcomes for organizations such as Employment and Social Development Canada, the City of Ottawa, the Canada Border Services Agency, and the Bank of Canada. Known for bridging business priorities with technical execution, Wayne is skilled in shaping solution architectures, guiding procurement strategy, and aligning delivery to organizational goals in complex, high-stakes environments.`
        : `Wayne apporte plus de vingt-cinq ans d'expérience à l'intersection de la technologie, stratégie et transformation du secteur public. Architecte TI exécutif et conseiller stratégique, il a dirigé des programmes de modernisation majeurs, intégrations de systèmes complexes et initiatives d'approvisionnement pour des clients à travers les gouvernements fédéral et municipaux. Son travail s'étend sur l'adoption infonuagique sécurisée, analytique avancée, intégration IA et la livraison de systèmes critiques avec des exigences de haute disponibilité, sécurité et conformité.

Avant de co-fonder HustleBench, Wayne a occupé des rôles de leadership senior chez IBM Canada comme Associé Partenaire et Directeur de Livraison, et plus tard a dirigé sa propre consultance, s'associant avec des firmes incluant Avenai, Accenture et PwC Canada. Il a livré des résultats impactants pour des organisations telles qu'Emploi et Développement social Canada, la Ville d'Ottawa, l'Agence des services frontaliers du Canada et la Banque du Canada. Reconnu pour relier les priorités d'affaires avec l'exécution technique, Wayne est habile à façonner les architectures de solution, guider la stratégie d'approvisionnement et aligner la livraison aux objectifs organisationnels dans des environnements complexes à enjeux élevés.`
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-white to-teal-50">
      {/* Hero Section */}
      <section id="hero" className="relative overflow-hidden pt-16">
        <div className="max-w-6xl mx-auto px-8 py-16">
          <Logo language={language} />
          
          <div className="text-center mt-12 max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold text-slate-700 mb-8 leading-tight">
              {t.hero.title}
            </h1>
            <div className="text-xl text-slate-600 mb-8 leading-relaxed space-y-4">
              <p>
                {t.hero.subtitle}
              </p>
              <div className="text-2xl font-semibold text-slate-700 mt-8 mb-4">
                <strong>{t.hero.whyTitle}</strong>
              </div>
              <p className="text-xl font-medium text-slate-700">
                {t.hero.whySubtitle}
              </p>
            </div>
            
            {/* Hero CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">

            </div>
          </div>
        </div>
      </section>
          
      {/* About HustleBench Section */}
      <section id="about" className="py-20 bg-white/60 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-700 mb-6">{t.about.title}</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-teal-600 to-slate-700 rounded-full mx-auto mb-8"></div>
          </div>
          
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-slate-600 leading-relaxed space-y-6">
              <p className="text-lg">
                {t.about.intro}
              </p>
              
              <p>
                {t.about.description1}
              </p>
              
              <p>
                {t.about.description2}
              </p>
              
              <div className="mt-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <Card className="p-6 border border-slate-200/50 shadow-lg">
                    <div className="flex items-start space-x-4">
                      <div className="w-8 h-8 bg-slate-700 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                        <span className="text-white font-bold">1</span>
                      </div>
                      <p className="text-slate-600 leading-relaxed">
                        {t.about.point1}
                      </p>
                    </div>
                  </Card>
                  
                  <Card className="p-6 border border-slate-200/50 shadow-lg">
                    <div className="flex items-start space-x-4">
                      <div className="w-8 h-8 bg-teal-600 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                        <span className="text-white font-bold">2</span>
                      </div>
                      <p className="text-slate-600 leading-relaxed">
                        {t.about.point2}
                      </p>
                    </div>
                  </Card>
                  
                  <Card className="p-6 border border-slate-200/50 shadow-lg">
                    <div className="flex items-start space-x-4">
                      <div className="w-8 h-8 bg-slate-700 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                        <span className="text-white font-bold">3</span>
                      </div>
                      <p className="text-slate-600 leading-relaxed">
                        {t.about.point3}
                      </p>
                    </div>
                  </Card>
                  
                  <Card className="p-6 border border-slate-200/50 shadow-lg">
                    <div className="flex items-start space-x-4">
                      <div className="w-8 h-8 bg-teal-500 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                        <span className="text-white font-bold">4</span>
                      </div>
                      <p className="text-slate-600 leading-relaxed">
                        {t.about.point4}
                      </p>
                    </div>
                  </Card>
                </div>
              </div>
              
              {/* Closing statement */}
              <div className="mt-10 pt-8 border-t border-slate-200">
                <p className="text-lg font-medium text-slate-700 text-center">
                  {t.about.closing}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How We Deliver Section */}
      <section id="delivery" className="py-20 bg-slate-50/80">
        <div className="max-w-6xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-700 mb-6">{t.delivery.title}</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-teal-600 to-slate-700 rounded-full mx-auto mb-8"></div>
          </div>
          
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-slate-600 leading-relaxed space-y-6">
              <p className="text-lg">
                {t.delivery.intro}
              </p>
              
              <p>
                {t.delivery.description}
              </p>
            </div>
            
            <div className="mt-12">
              <h3 className="text-2xl font-semibold text-slate-700 mb-8 text-center">{t.delivery.modelTitle}</h3>
              
              <div className="space-y-8">
                <Card className="p-8 border border-slate-200/50 shadow-lg">
                  <div className="flex items-start space-x-6">
                    <div className="w-12 h-12 bg-slate-700 rounded-2xl flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-xl font-bold">1</span>
                    </div>
                    <div>
                      <h4 className="text-xl font-semibold text-slate-700 mb-3">{t.delivery.step1.title}</h4>
                      <p className="text-slate-600 leading-relaxed">
                        {t.delivery.step1.description}
                      </p>
                    </div>
                  </div>
                </Card>
                
                <Card className="p-8 border border-slate-200/50 shadow-lg">
                  <div className="flex items-start space-x-6">
                    <div className="w-12 h-12 bg-teal-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-xl font-bold">2</span>
                    </div>
                    <div>
                      <h4 className="text-xl font-semibold text-slate-700 mb-3">{t.delivery.step2.title}</h4>
                      <p className="text-slate-600 leading-relaxed">
                        {t.delivery.step2.description}
                      </p>
                    </div>
                  </div>
                </Card>
                
                <Card className="p-8 border border-slate-200/50 shadow-lg">
                  <div className="flex items-start space-x-6">
                    <div className="w-12 h-12 bg-slate-700 rounded-2xl flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-xl font-bold">3</span>
                    </div>
                    <div>
                      <h4 className="text-xl font-semibold text-slate-700 mb-3">{t.delivery.step3.title}</h4>
                      <p className="text-slate-600 leading-relaxed">
                        {t.delivery.step3.description}
                      </p>
                    </div>
                  </div>
                </Card>
                
                <Card className="p-8 border border-slate-200/50 shadow-lg">
                  <div className="flex items-start space-x-6">
                    <div className="w-12 h-12 bg-teal-500 rounded-2xl flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-xl font-bold">4</span>
                    </div>
                    <div>
                      <h4 className="text-xl font-semibold text-slate-700 mb-3">{t.delivery.step4.title}</h4>
                      <p className="text-slate-600 leading-relaxed">
                        {t.delivery.step4.description}
                      </p>
                    </div>
                  </div>
                </Card>
                
                <Card className="p-8 border border-slate-200/50 shadow-lg">
                  <div className="flex items-start space-x-6">
                    <div className="w-12 h-12 bg-slate-700 rounded-2xl flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-xl font-bold">5</span>
                    </div>
                    <div>
                      <h4 className="text-xl font-semibold text-slate-700 mb-3">{t.delivery.step5.title}</h4>
                      <p className="text-slate-600 leading-relaxed">
                        {t.delivery.step5.description}
                      </p>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Founders Section */}
      <section id="leadership" className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-700 mb-6">{t.leadership.title}</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-teal-600 to-slate-700 rounded-full mx-auto mb-8"></div>
            <div className="max-w-4xl mx-auto text-slate-600 leading-relaxed space-y-4">
              <p className="text-lg">
                {t.leadership.subtitle}
              </p>
            </div>
          </div>

          <div className="max-w-5xl mx-auto">
            <div className="space-y-8">
              {founders.map((founder) => (
                <Card key={founder.id} className="p-4 sm:p-8 border border-slate-200/50 shadow-lg">
                  <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
                    <div className="flex-shrink-0">
                      {founder.hasPhoto ? (
                        <div className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 lg:w-56 lg:h-56 xl:w-64 xl:h-64 mx-auto lg:mx-0 rounded-2xl overflow-hidden shadow-lg">
                          <img 
                            src={founder.photo} 
                            alt={`${founder.name} - Co-founder of HustleBench`}
                            className={`w-full h-full object-cover ${founder.id === 'pierre' ? 'object-[center_15%]' : 'object-[center_25%]'}`}
                            style={{ imageRendering: 'crisp-edges' }}
                          />
                        </div>
                      ) : (
                        <div className={`w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 lg:w-56 lg:h-56 xl:w-64 xl:h-64 bg-gradient-to-br ${founder.color} rounded-2xl mx-auto lg:mx-0 flex items-center justify-center shadow-lg`}>
                          <span className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold">{founder.initials}</span>
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-center lg:text-left mb-4 lg:mb-6">
                        <h4 className="text-xl sm:text-2xl font-semibold text-slate-700 mb-1">{founder.name}</h4>
                        <p className="text-sm sm:text-base font-medium text-slate-700 mb-3">{founder.title}</p>
                        <Badge variant="secondary" className="mb-4 text-xs sm:text-sm px-2 py-1 leading-tight whitespace-normal text-center lg:text-left max-w-full break-words">
                          {founder.credentials}
                        </Badge>
                      </div>
                      
                      <div className="text-slate-600 leading-relaxed">
                        <p className="text-sm sm:text-base mb-4">
                          {founder.summary}
                        </p>
                        
                        {/* Mobile: Show/Hide Button */}
                        <div className="lg:hidden">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => toggleFounder(founder.id)}
                            className="text-xs mb-4"
                          >
                            {expandedFounder === founder.id ? t.leadership.showLess : t.leadership.readMore}
                          </Button>
                          
                          {expandedFounder === founder.id && (
                            <div className="text-xs sm:text-sm leading-relaxed space-y-3 text-slate-600">
                              {founder.detailed.split('\n\n').map((paragraph, index) => (
                                <p key={index}>{paragraph}</p>
                              ))}
                            </div>
                          )}
                        </div>
                        
                        {/* Desktop: Always Show Full Content */}
                        <div className="hidden lg:block text-sm space-y-4">
                          {founder.detailed.split('\n\n').map((paragraph, index) => (
                            <p key={index}>{paragraph}</p>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* Closing Statement */}
            <div className="mt-16 text-center">
              <Card className="p-6 sm:p-8 bg-slate-50/50 border border-slate-200/50">
                <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-4xl mx-auto">
                  {t.leadership.closing}
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Service Areas Section */}
      <section id="services" className="py-20 bg-slate-50/80">
        <div className="max-w-6xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-700 mb-6">{t.services.title}</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-teal-600 to-slate-700 rounded-full mx-auto mb-8"></div>
          </div>

          <div className="space-y-12">
            {/* AI Enablement */}
            <Card className="p-8 border border-slate-200/50 shadow-lg">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-slate-700 rounded-xl flex items-center justify-center mr-4">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-white">
                    <circle cx="12" cy="12" r="3" fill="currentColor"/>
                    <path d="M19.4 15A7.5 7.5 0 1 0 15 19.4M19.4 15L21 16.6M19.4 15A7.5 7.5 0 0 1 15 19.4" stroke="currentColor" strokeWidth="2"/>
                  </svg>
                </div>
                <h3 className="text-2xl font-semibold text-slate-700">{t.services.aiEnablement.title}</h3>
              </div>
              <div className="text-slate-600 leading-relaxed space-y-4">
                <p className="text-lg font-medium">{t.services.aiEnablement.subtitle}</p>
                <p>
                  {t.services.aiEnablement.description}
                </p>
                
                <div className="mt-6">
                  <h4 className="text-lg font-semibold text-slate-700 mb-4">{t.services.aiEnablement.servicesTitle}</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <h5 className="font-semibold text-slate-700">{t.services.aiEnablement.service1.title}</h5>
                        <p className="text-sm text-slate-600">{t.services.aiEnablement.service1.description}</p>
                      </div>
                      <div>
                        <h5 className="font-semibold text-slate-700">{t.services.aiEnablement.service2.title}</h5>
                        <p className="text-sm text-slate-600">{t.services.aiEnablement.service2.description}</p>
                      </div>
                      <div>
                        <h5 className="font-semibold text-slate-700">{t.services.aiEnablement.service3.title}</h5>
                        <p className="text-sm text-slate-600">{t.services.aiEnablement.service3.description}</p>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <h5 className="font-semibold text-slate-700">{t.services.aiEnablement.service4.title}</h5>
                        <p className="text-sm text-slate-600">{t.services.aiEnablement.service4.description}</p>
                      </div>
                      <div>
                        <h5 className="font-semibold text-slate-700">{t.services.aiEnablement.service5.title}</h5>
                        <p className="text-sm text-slate-600">{t.services.aiEnablement.service5.description}</p>
                      </div>
                      <div>
                        <h5 className="font-semibold text-slate-700">{t.services.aiEnablement.service6.title}</h5>
                        <p className="text-sm text-slate-600">{t.services.aiEnablement.service6.description}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Hybrid Cloud & Modernization Advisory (formerly Digital Foundations) */}
            <Card className="p-8 border border-slate-200/50 shadow-lg">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-teal-600 rounded-xl flex items-center justify-center mr-4">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-white">
                    <path d="M3 16.5H21M3 16.5V18.5C3 19.6046 3.89543 20.5 5 20.5H19C20.1046 20.5 21 19.6046 21 18.5V16.5M3 16.5V5.5C3 4.39543 3.89543 3.5 5 3.5H19C20.1046 3.5 21 4.39543 21 5.5V16.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    <path d="M7 8.5H17M7 12.5H13" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                </div>
                <h3 className="text-2xl font-semibold text-slate-700">{t.services.digitalFoundations.title}</h3>
              </div>
              <div className="text-slate-600 leading-relaxed space-y-4">
                <p className="text-lg font-medium">{t.services.digitalFoundations.subtitle}</p>
                <p>
                  {t.services.digitalFoundations.description}
                </p>
                
                <div className="mt-6">
                  <h4 className="text-lg font-semibold text-slate-700 mb-4">{t.services.digitalFoundations.servicesTitle}</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <h5 className="font-semibold text-slate-700">{t.services.digitalFoundations.service1.title}</h5>
                        <p className="text-sm text-slate-600">{t.services.digitalFoundations.service1.description}</p>
                      </div>
                      <div>
                        <h5 className="font-semibold text-slate-700">{t.services.digitalFoundations.service2.title}</h5>
                        <p className="text-sm text-slate-600">{t.services.digitalFoundations.service2.description}</p>
                      </div>
                      <div>
                        <h5 className="font-semibold text-slate-700">{t.services.digitalFoundations.service3.title}</h5>
                        <p className="text-sm text-slate-600">{t.services.digitalFoundations.service3.description}</p>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <h5 className="font-semibold text-slate-700">{t.services.digitalFoundations.service4.title}</h5>
                        <p className="text-sm text-slate-600">{t.services.digitalFoundations.service4.description}</p>
                      </div>
                      <div>
                        <h5 className="font-semibold text-slate-700">{t.services.digitalFoundations.service5.title}</h5>
                        <p className="text-sm text-slate-600">{t.services.digitalFoundations.service5.description}</p>
                      </div>
                      <div>
                        <h5 className="font-semibold text-slate-700">{t.services.digitalFoundations.service6.title}</h5>
                        <p className="text-sm text-slate-600">{t.services.digitalFoundations.service6.description}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Procurement Support */}
            <Card className="p-8 border border-slate-200/50 shadow-lg">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-slate-700 rounded-xl flex items-center justify-center mr-4">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-white">
                    <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <h3 className="text-2xl font-semibold text-slate-700">{t.services.procurementSupport.title}</h3>
              </div>
              <div className="text-slate-600 leading-relaxed space-y-4">
                <p className="text-lg font-medium">{t.services.procurementSupport.subtitle}</p>
                <p>
                  {t.services.procurementSupport.description}
                </p>
                
                <div className="mt-6">
                  <h4 className="text-lg font-semibold text-slate-700 mb-4">{t.services.procurementSupport.servicesTitle}</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div>
                      <h5 className="font-semibold text-slate-700">{t.services.procurementSupport.service1.title}</h5>
                      <p className="text-sm text-slate-600">{t.services.procurementSupport.service1.description}</p>
                    </div>
                    <div>
                      <h5 className="font-semibold text-slate-700">{t.services.procurementSupport.service2.title}</h5>
                      <p className="text-sm text-slate-600">{t.services.procurementSupport.service2.description}</p>
                    </div>
                    <div>
                      <h5 className="font-semibold text-slate-700">{t.services.procurementSupport.service3.title}</h5>
                      <p className="text-sm text-slate-600">{t.services.procurementSupport.service3.description}</p>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white/60 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-700 mb-6">{t.contact.title}</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-teal-600 to-slate-700 rounded-full mx-auto mb-8"></div>
            <p className="text-xl text-slate-600 leading-relaxed max-w-4xl mx-auto">
              {t.contact.subtitle}
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Email Card */}
              <Card className="p-8 border border-slate-200/50 shadow-lg text-center">
                <div className="w-16 h-16 bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-white">
                    <path d="M4 4H20C21.1 4 22 4.9 22 6V18C22 19.1 21.1 20 20 20H4C2.9 20 2 19.1 2 18V6C2 4.9 2.9 4 4 4Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <polyline points="22,6 12,13 2,6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-slate-700 mb-3">
                  {t.contact.emailTitle}
                </h3>
                <p className="text-slate-600 mb-6">
                  {t.contact.emailDescription}
                </p>
                <Button 
                  asChild
                  className="bg-slate-700 hover:bg-slate-600 text-white"
                >
                  <a href={`mailto:${t.contact.emailButton}?subject=${encodeURIComponent(t.contact.emailSubject)}`}>
                    {t.contact.emailButton}
                  </a>
                </Button>
              </Card>

              {/* BenchScope Card */}
              <Card className="p-8 border border-slate-200/50 shadow-lg text-center" onClick={() => console.log("CARD onClick")}>
                <div className="w-16 h-16 bg-teal-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg width="24" height="24" viewBox="0 0 80 80" fill="none" className="text-white">
                    <circle cx="40" cy="40" r="6" fill="currentColor"/>
                    <circle cx="20" cy="20" r="3" fill="currentColor" opacity="0.8"/>
                    <circle cx="60" cy="20" r="3" fill="currentColor" opacity="0.8"/>
                    <circle cx="20" cy="60" r="3" fill="currentColor" opacity="0.8"/>
                    <circle cx="60" cy="60" r="3" fill="currentColor" opacity="0.8"/>
                    <path d="M32 32L20 20M48 32L60 20M32 48L20 60M48 48L60 60" 
                          stroke="currentColor" 
                          strokeWidth="2" 
                          opacity="0.6"/>
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-slate-700 mb-3">
                  {t.contact.benchscopeTitle}
                </h3>
                <p className="text-slate-600 mb-6">
                  {t.contact.benchscopeDescription}
                </p>
                <Button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    console.log("BenchScope CTA clicked");
                    onNavigateToBenchScope();   // This sets currentPage = 'benchscope'
                  }}
                  className="bg-teal-600 hover:bg-teal-500 text-white"
                >
                  {t.contact.benchscopeButton}
                </Button>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-700 text-white py-12">
        <div className="max-w-6xl mx-auto px-8">
          <div className="text-center">
            <div className="mb-6">
              <div className="flex items-center justify-center space-x-4 mb-4">
                <div className="w-12 h-12 flex items-center justify-center">
                  <svg 
                    width="48" 
                    height="48" 
                    viewBox="0 0 80 80" 
                    fill="none" 
                    xmlns="http://www.w3.org/2000/svg"
                    className="drop-shadow-lg"
                  >
                    <circle cx="40" cy="40" r="8" fill="#94a3b8" opacity="0.9"/>
                    <circle cx="40" cy="40" r="5" fill="#0891b2" opacity="0.7"/>
                    <circle cx="20" cy="20" r="4" fill="#0891b2" opacity="0.8"/>
                    <circle cx="60" cy="20" r="4" fill="#94a3b8" opacity="0.8"/>
                    <circle cx="20" cy="60" r="4" fill="#94a3b8" opacity="0.8"/>
                    <circle cx="60" cy="60" r="4" fill="#0891b2" opacity="0.8"/>
                    <circle cx="40" cy="15" r="3" fill="#94a3b8" opacity="0.6"/>
                    <circle cx="40" cy="65" r="3" fill="#0891b2" opacity="0.6"/>
                    <circle cx="15" cy="40" r="3" fill="#0891b2" opacity="0.6"/>
                    <circle cx="65" cy="40" r="3" fill="#94a3b8" opacity="0.6"/>
                    <path d="M32 32L20 20M48 32L60 20M32 48L20 60M48 48L60 60" 
                          stroke="#0891b2" 
                          strokeWidth="2" 
                          opacity="0.8"/>
                    <path d="M40 32L40 15M40 48L40 65M32 40L15 40M48 40L65 40" 
                          stroke="#94a3b8" 
                          strokeWidth="1.5" 
                          opacity="0.6"/>
                    <path d="M24 20L36 15M56 20L44 15M24 60L36 65M56 60L44 65" 
                          stroke="#0891b2" 
                          strokeWidth="1" 
                          opacity="0.4"/>
                    <circle cx="40" cy="40" r="8" fill="none" stroke="#0891b2" strokeWidth="0.5" opacity="0.3">
                      <animate attributeName="r" values="8;12;8" dur="3s" repeatCount="indefinite"/>
                      <animate attributeName="opacity" values="0.3;0.1;0.3" dur="3s" repeatCount="indefinite"/>
                    </circle>
                  </svg>
                </div>
                <div className="flex flex-col">
                  <div className="flex items-baseline">
                    <span className="text-3xl font-bold italic text-teal-400 tracking-tight transform skew-x-[-8deg] 
                                   drop-shadow-sm">
                      Hustle
                    </span>
                    <span className="text-3xl font-bold text-slate-200 tracking-tight
                                   drop-shadow-sm">
                      Bench
                    </span>
                  </div>
                  <div className="mt-2 h-0.5 w-full bg-gradient-to-r from-teal-400 via-slate-400 to-slate-200 rounded-full opacity-60"></div>
                </div>
              </div>
              <p className="text-slate-300 mb-2">{t.footer.tagline}</p>
            </div>
            
            <div className="border-t border-slate-600 pt-6">
              <p className="text-slate-400 text-sm">
                {t.footer.copyright}
              </p>
              <p className="text-slate-400 text-sm mt-1">
                {t.footer.companyName}
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}