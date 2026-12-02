import { Calendar, MessageCircle, Phone } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { buildWhatsAppUrl, CLINIC } from '../data/clinicData';

export function ContactPage() {
  const [name, setName] = useState('');
  const [question, setQuestion] = useState('');
  const [nameError, setNameError] = useState('');
  const [questionError, setQuestionError] = useState('');
  const [readyUrl, setReadyUrl] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    let valid = true;
    const trimmedName = name.trim();
    const trimmedQuestion = question.trim();

    if (!trimmedName) {
      setNameError('Please enter your name.');
      valid = false;
    } else {
      setNameError('');
    }

    if (!trimmedQuestion) {
      setQuestionError('Please enter your question.');
      valid = false;
    } else {
      setQuestionError('');
    }

    if (!valid) return;

    const msg = `Hello Auren Dental Studio,\nName: ${trimmedName}\nQuestion: ${trimmedQuestion}`;
    const url = buildWhatsAppUrl(msg);
    setReadyUrl(url);

    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  return (
    <div className="pt-[76px]">
      <section className="py-14 md:py-20 px-5 sm:px-8 border-b border-[#0F2A2E]/10">
        <div className="max-w-[1200px] mx-auto">
          <p className="text-[13px] font-medium tracking-[0.04em] text-[#725A32] mb-3">
            Get in touch
          </p>
          <h1 className="font-serif text-[40px] sm:text-[44px] lg:text-[62px] leading-[1.08] text-[#0F2A2E]">
            Contact
          </h1>
          <p className="mt-4 text-[17px] leading-[1.65] text-[#1C2526]/85 max-w-2xl">
            Call us, message us on WhatsApp or request an appointment directly.
          </p>
        </div>
      </section>

      <section className="py-14 md:py-20 px-5 sm:px-8">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#FFFFFF] rounded-[16px] p-7 border border-[#0F2A2E]/10 space-y-6">
              <div>
                <p className="text-[13px] font-medium text-[#725A32] mb-1">
                  Location
                </p>
                <p className="font-serif text-[26px] text-[#0F2A2E]">
                  {CLINIC.location}
                </p>
              </div>

              <div className="pt-5 border-t border-[#0F2A2E]/10">
                <p className="text-[13px] font-medium text-[#725A32] mb-1">
                  Clinic hours
                </p>
                <p className="text-[16px] leading-[1.6] text-[#1C2526]/85">
                  {CLINIC.hoursFull}
                </p>
              </div>

              <div className="pt-5 border-t border-[#0F2A2E]/10 space-y-3">
                <a
                  href={CLINIC.phoneHref}
                  className="min-h-[46px] w-full inline-flex items-center justify-center gap-2 rounded-full border border-[#0F2A2E]/25 text-[#0F2A2E] px-6 py-3 text-[15px] font-medium hover:bg-[#E3ECE8] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#725A32]" aria-hidden="true" />
                  <span>Call {CLINIC.phoneDisplay}</span>
                </a>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[46px] w-full inline-flex items-center justify-center gap-2 rounded-full border border-[#0F2A2E]/25 text-[#0F2A2E] px-6 py-3 text-[15px] font-medium hover:bg-[#E3ECE8] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#725A32]" aria-hidden="true" />
                  <span>WhatsApp the clinic</span>
                </a>
                <a
                  href="#/book"
                  className="min-h-[46px] w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#0F2A2E] text-[#F8F6F2] px-6 py-3 text-[15px] font-medium hover:bg-[#183C42] transition-colors"
                >
                  <Calendar className="w-4 h-4" aria-hidden="true" />
                  <span>Book Appointment</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-[#FFFFFF] rounded-[16px] p-7 sm:p-10 border border-[#0F2A2E]/10 shadow-[0_8px_24px_-16px_rgba(15,42,46,0.12)]"
            >
              <h2 className="font-serif text-[32px] text-[#0F2A2E]">
                Ask a quick question
              </h2>
              <p className="mt-2 text-[15px] text-[#1C2526]/80">
                Your name and question are placed into a WhatsApp message. This site does not store your form entry.
              </p>

              <div className="mt-6 space-y-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[14px] font-medium text-[#0F2A2E] mb-1.5"
                  >
                    Your name <span className="text-[#725A32]">(required)</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (nameError) setNameError('');
                    }}
                    placeholder="Enter your name"
                    className="w-full min-h-[46px] px-4 py-2.5 rounded-[12px] bg-[#F8F6F2] border border-[#0F2A2E]/20 text-[16px] text-[#1C2526]"
                  />
                  {nameError && (
                    <p role="alert" className="mt-1.5 text-[14px] text-[#991B1B]">
                      {nameError}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-question"
                    className="block text-[14px] font-medium text-[#0F2A2E] mb-1.5"
                  >
                    Your question <span className="text-[#725A32]">(required)</span>
                  </label>
                  <textarea
                    id="contact-question"
                    rows={4}
                    value={question}
                    onChange={(e) => {
                      setQuestion(e.target.value);
                      if (questionError) setQuestionError('');
                    }}
                    placeholder="How can we help?"
                    className="w-full px-4 py-3 rounded-[12px] bg-[#F8F6F2] border border-[#0F2A2E]/20 text-[16px] text-[#1C2526]"
                  />
                  {questionError && (
                    <p role="alert" className="mt-1.5 text-[14px] text-[#991B1B]">
                      {questionError}
                    </p>
                  )}
                </div>
              </div>

              {readyUrl && (
                <div
                  role="status"
                  className="mt-6 rounded-[14px] bg-[#E3ECE8] p-4 border border-[#0F2A2E]/15 text-[15px] text-[#0F2A2E] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
                >
                  <span>Your message is ready in WhatsApp.</span>
                  <a
                    href={readyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 font-medium shrink-0"
                  >
                    Open WhatsApp
                  </a>
                </div>
              )}

              <div className="mt-7">
                <button
                  type="submit"
                  className="min-h-[46px] inline-flex items-center justify-center gap-2 rounded-full bg-[#0F2A2E] text-[#F8F6F2] px-7 py-3 text-[15px] font-medium hover:bg-[#183C42] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Send on WhatsApp</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
