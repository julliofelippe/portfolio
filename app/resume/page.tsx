'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  ArrowLeft,
  Download,
  Mail,
  Phone,
  MapPin,
  Linkedin
} from 'lucide-react';
import { texts } from '@/content/texts';

export default function ResumePage() {
  const handleDownload = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header with back button and download - only visible on screen */}
      <div className="print:hidden bg-gradient-to-r from-purple-600 to-pink-600 text-white p-4">
        <div className="container mx-auto flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80">
            <ArrowLeft className="h-5 w-5" />
            Back to Portfolio
          </Link>
          <Button
            onClick={handleDownload}
            variant="secondary"
            className="gap-2"
          >
            <Download className="h-4 w-4" />
            Download/Print Resume
          </Button>
        </div>
      </div>

      {/* Resume Content */}
      <div className="container mx-auto p-8 max-w-4xl">
        <div className="bg-white">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              Jullio Sousa
            </h1>
            <div className="flex flex-wrap justify-center gap-4 text-gray-600 text-sm">
              <div className="flex items-center gap-1">
                <Mail className="h-4 w-4" />
                julliofelippe.contato@gmail.com
              </div>
              <div className="flex items-center gap-1">
                <Phone className="h-4 w-4" />
                +55 81 99694-1509
              </div>
              <div className="flex items-center gap-1">
                <MapPin className="h-4 w-4" />
                Recife, Brazil
              </div>
              <div className="flex items-center gap-1">
                <Linkedin className="h-4 w-4" />
                <a
                  href="https://www.linkedin.com/in/julliofelippe/"
                  target="blank"
                  className="text-blue-600 hover:underline"
                >
                  LinkedIn Profile
                </a>
              </div>
            </div>
          </div>

          {/* Professional Summary */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b-2 border-purple-600 pb-2">
              {texts.resume.professionalSumary.title}
            </h2>
            <p className="text-gray-700 leading-relaxed">
              {texts.resume.professionalSumary.content}
            </p>
          </section>

          {/* Technical Skills */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b-2 border-purple-600 pb-2">
              {texts.resume.technicalSkills.title}
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Frontend:</h3>
                <p className="text-gray-700 mb-4">
                  {texts.resume.technicalSkills.skills.frontend}
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Backend:</h3>
                <p className="text-gray-700 mb-4">
                  {texts.resume.technicalSkills.skills.backend}
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">
                  Data Bases:
                </h3>
                <p className="text-gray-700 mb-4">
                  {texts.resume.technicalSkills.skills.databases}
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Testing:</h3>
                <p className="text-gray-700 mb-4">
                  {texts.resume.technicalSkills.skills.testing}
                </p>
              </div>
              <div className="md:col-span-2">
                <h3 className="font-semibold text-gray-900 mb-2">
                  Tools & Others:
                </h3>
                <p className="text-gray-700">
                  {texts.resume.technicalSkills.skills.tools}
                </p>
              </div>
            </div>
          </section>

          {/* Professional Experience */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b-2 border-purple-600 pb-2">
              {texts.resume.professionalExperience.title}
            </h2>

            <div className="mb-6">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">
                    {
                      texts.resume.professionalExperience.experiences
                        .experience1.company
                    }
                  </h3>
                  <p className="text-lg text-purple-600 font-medium">
                    {
                      texts.resume.professionalExperience.experiences
                        .experience1.role
                    }
                  </p>
                </div>
                <div className="text-right text-gray-600">
                  <p>Recife, Brazil</p>
                  <p>
                    {
                      texts.resume.professionalExperience.experiences
                        .experience1.period
                    }
                  </p>
                </div>
              </div>
              <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                {texts.resume.professionalExperience.experiences.experience1.responsibilities?.map(
                  (item, index) => (
                    <li key={index}>{item}</li>
                  )
                )}
              </ul>
            </div>

            <div className="mb-6">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">
                    {
                      texts.resume.professionalExperience.experiences
                        .experience2.company
                    }
                  </h3>
                  <p className="text-lg text-purple-600 font-medium">
                    {
                      texts.resume.professionalExperience.experiences
                        .experience2.role
                    }
                  </p>
                </div>
                <div className="text-right text-gray-600">
                  <p>Recife, Brazil</p>
                  <p>
                    {
                      texts.resume.professionalExperience.experiences
                        .experience2.period
                    }
                  </p>
                </div>
              </div>
              <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                {texts.resume.professionalExperience.experiences.experience2.responsibilities?.map(
                  (item, index) => (
                    <li key={index}>{item}</li>
                  )
                )}
              </ul>
            </div>

            <div className="mb-6">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">
                    {
                      texts.resume.professionalExperience.experiences
                        .experience3.company
                    }
                  </h3>
                  <p className="text-lg text-purple-600 font-medium">
                    {
                      texts.resume.professionalExperience.experiences
                        .experience3.role
                    }
                  </p>
                </div>
                <div className="text-right text-gray-600">
                  <p>Recife, Brazil</p>
                  <p>
                    {
                      texts.resume.professionalExperience.experiences
                        .experience3.period
                    }
                  </p>
                </div>
              </div>
              <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                {texts.resume.professionalExperience.experiences.experience3.responsibilities?.map(
                  (item, index) => (
                    <li key={index}>{item}</li>
                  )
                )}
              </ul>
            </div>
          </section>

          {/* Projects & Achievements */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b-2 border-purple-600 pb-2">
              {texts.resume.projects.title}
            </h2>
            {texts.resume.projects.projects?.map((item, index) => (
              <div className="text-gray-700 py-4" key={index}>
                <p className="mb-2">
                  <strong>{item.title}</strong> {item.tecnologies}
                </p>
                <p className="text-blue-600">
                  Live Link:{' '}
                  <a
                    href={item.link}
                    target="blank"
                    className="hover:underline"
                  >
                    {item.projectName}
                  </a>
                </p>
              </div>
            ))}
          </section>

          {/* Education */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b-2 border-purple-600 pb-2">
              {texts.resume.education.title}
            </h2>
            <div className="space-y-4">
              <div>
                {texts.resume.education.education?.map((item, index) => (
                  <div className="py-2" key={index}>
                    <div>
                      <div className="flex justify-between items-start,">
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">
                            {item.course}
                          </h3>
                          <p className="text-gray-600">{item.local}</p>
                        </div>
                        <p className="text-gray-600">{item.period}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            {/* Soft Skills */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b-2 border-purple-600 pb-2">
                {texts.resume.softSkills.title}
              </h2>
              <ul className="space-y-2 text-gray-700">
                {texts.resume.softSkills.skillsList?.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </section>

            {/* Languages */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b-2 border-purple-600 pb-2">
                {texts.resume.languages.title}
              </h2>
              <ul className="space-y-2 text-gray-700">
                {texts.resume.languages.languagesList?.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </section>
          </div>

          {/* References */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b-2 border-purple-600 pb-2">
              {texts.resume.references.title}
            </h2>
            <p className="text-gray-700 italic">
              {' '}
              {texts.resume.references.content}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
