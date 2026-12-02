import { ArrowLeft, ArrowRight, Check, MessageCircle } from 'lucide-react';
import { useMemo, useState } from 'react';
import { buildWhatsAppUrl, TREATMENTS } from '../data/clinicData';

interface BookPageProps {
  selectedTreatments: string[];
  onChangeTreatments: (treatments: string[]) => void;
}

const NOT_SURE_OPTION = 'Not sure, need advice';
const SUNDAY_TIME_LABEL = 'By appointment, time to be confirmed';

interface TimeSlot {
  label: string;
  minutesFromMidnight: number;
}

const WEEKDAY_SLOTS: TimeSlot[] = (() => {
  const slots: TimeSlot[] = [];
  for (let mins = 10 * 60; mins <= 19 * 60 + 30; mins += 30) {
    const h24 = Math.floor(mins / 60);
    const m = mins % 60;
    const period = h24 >= 12 ? 'PM' : 'AM';
    const h12 = h24 > 12 ? h24 - 12 : h24 === 0 ? 12 : h24;
    const label = `${h12}:${m === 0 ? '00' : '30'} ${period}`;
    slots.push({ label, minutesFromMidnight: mins });
  }
  return slots;
})();

function getISTNow(): { dateStr: string; minutesFromMidnight: number } {
  const now = new Date();
  const dateParts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(now);

  const timeParts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(now);

  const getVal = (parts: Intl.DateTimeFormatPart[], type: string) =>
    parts.find((p) => p.type === type)?.value ?? '00';

  const dateStr = `${getVal(dateParts, 'year')}-${getVal(dateParts, 'month')}-${getVal(dateParts, 'day')}`;
  const hour = parseInt(getVal(timeParts, 'hour'), 10);
  const minute = parseInt(getVal(timeParts, 'minute'), 10);

  return {
    dateStr,
    minutesFromMidnight: hour * 60 + minute,
  };
}

function addDaysToDateStr(dateStr: string, days: number): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  const utc = new Date(Date.UTC(y, m - 1, d + days));
  return utc.toISOString().slice(0, 10);
}

function getDayOfWeekFromDateStr(dateStr: string): number {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
}

function formatReadableDate(dateStr: string): string {
  if (!dateStr) return '';
  const [y, m, d] = dateStr.split('-').map(Number);
  const utc = new Date(Date.UTC(y, m - 1, d));
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'UTC',
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(utc);
}

export function BookPage({
  selectedTreatments,
  onChangeTreatments,
}: BookPageProps) {
  const istNow = getISTNow();
  const minDate = istNow.dateStr;
  const maxDate = addDaysToDateStr(minDate, 60);

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [notSure, setNotSure] = useState<boolean>(false);
  const [preferredDate, setPreferredDate] = useState<string>(minDate);
  const [preferredTime, setPreferredTime] = useState<string>('');
  const [fullName, setFullName] = useState<string>('');
  const [mobile, setMobile] = useState<string>('');
  const [note, setNote] = useState<string>('');
  const [submitted, setSubmitted] = useState<boolean>(false);

  const [step1Error, setStep1Error] = useState<string>('');
  const [step2Error, setStep2Error] = useState<string>('');
  const [nameError, setNameError] = useState<string>('');
  const [mobileError, setMobileError] = useState<string>('');

  const quickDates = useMemo(() => {
    return Array.from({ length: 7 }, (_, i) => {
      const ds = addDaysToDateStr(minDate, i);
      return {
        dateStr: ds,
        label: i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : formatReadableDate(ds).split(',')[0],
        shortDate: formatReadableDate(ds).replace(/,\s*\d{4}$/, '').replace(/^[A-Za-z]+,\s*/, ''),
        isSunday: getDayOfWeekFromDateStr(ds) === 0,
      };
    });
  }, [minDate]);

  const isSunday = preferredDate
    ? getDayOfWeekFromDateStr(preferredDate) === 0
    : false;
  const isToday = preferredDate === minDate;

  const availableSlots = useMemo(() => {
    if (!preferredDate || isSunday) return [];
    if (!isToday) return WEEKDAY_SLOTS;
    const currentIST = getISTNow();
    return WEEKDAY_SLOTS.filter(
      (slot) => slot.minutesFromMidnight > currentIST.minutesFromMidnight
    );
  }, [preferredDate, isSunday, isToday]);

  const handleToggleTreatment = (name: string) => {
    setNotSure(false);
    setStep1Error('');
    if (selectedTreatments.includes(name)) {
      onChangeTreatments(selectedTreatments.filter((t) => t !== name));
    } else {
      onChangeTreatments([...selectedTreatments, name]);
    }
  };

  const handleSelectNotSure = () => {
    setStep1Error('');
    if (notSure) {
      setNotSure(false);
    } else {
      setNotSure(true);
      onChangeTreatments([]);
    }
  };

  const handleDateSelect = (newDate: string) => {
    setPreferredDate(newDate);
    setStep2Error('');
    const sunday = getDayOfWeekFromDateStr(newDate) === 0;
    if (sunday) {
      setPreferredTime(SUNDAY_TIME_LABEL);
    } else {
      setPreferredTime('');
    }
  };

  const goStep2 = () => {
    if (!notSure && selectedTreatments.length === 0) {
      setStep1Error('Please select at least one treatment or choose "Not sure, need advice".');
      return;
    }
    setStep1Error('');
    if (isSunday && preferredTime !== SUNDAY_TIME_LABEL) {
      setPreferredTime(SUNDAY_TIME_LABEL);
    }
    setStep(2);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goStep3 = () => {
    if (!preferredDate) {
      setStep2Error('Please choose a preferred date.');
      return;
    }
    if (preferredDate < minDate || preferredDate > maxDate) {
      setStep2Error('Please choose a date between today and 60 days ahead.');
      return;
    }
    if (!isSunday && !preferredTime) {
      setStep2Error(
        availableSlots.length === 0
          ? 'No appointment slots remain today. Please choose another date.'
          : 'Please choose a preferred time slot.'
      );
      return;
    }
    setStep2Error('');
    setStep(3);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goStep4 = () => {
    let valid = true;
    const trimmedName = fullName.trim();
    const cleanedMobile = mobile.replace(/\s+/g, '');

    if (!trimmedName) {
      setNameError('Please enter your name.');
      valid = false;
    } else {
      setNameError('');
    }

    if (!/^[6-9]\d{9}$/.test(cleanedMobile)) {
      setMobileError('Enter a 10-digit Indian mobile number starting with 6, 7, 8 or 9.');
      valid = false;
    } else {
      setMobileError('');
    }

    if (!valid) return;
    setSubmitted(false);
    setStep(4);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const chosenTreatmentsText = notSure
    ? NOT_SURE_OPTION
    : selectedTreatments.join(', ');

  const effectiveTimeText = isSunday ? SUNDAY_TIME_LABEL : preferredTime;

  const whatsappMessage = [
    'Hello Auren Dental Studio, I would like to request an appointment.',
    `Name: ${fullName.trim()}`,
    `Mobile: ${mobile.replace(/\s+/g, '')}`,
    `Treatment: ${chosenTreatmentsText}`,
    `Preferred date: ${formatReadableDate(preferredDate)}`,
    `Preferred time: ${effectiveTimeText}`,
    note.trim() ? `Note: ${note.trim()}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappUrl = buildWhatsAppUrl(whatsappMessage);

  return (
    <div className="pt-[76px] pb-16">
      <section className="py-12 md:py-16 px-5 sm:px-8 border-b border-[#0F2A2E]/10">
        <div className="max-w-[900px] mx-auto">
          <p className="text-[13px] font-medium tracking-[0.04em] text-[#725A32] mb-2">
            Appointment request
          </p>
          <h1 className="font-serif text-[40px] sm:text-[44px] lg:text-[56px] leading-[1.08] text-[#0F2A2E]">
            Book Appointment
          </h1>
          <p className="mt-3 text-[16px] text-[#1C2526]/80">
            Appointments are confirmed once the clinic replies to your WhatsApp request. Nothing entered here is saved by this website.
          </p>

          {/* Progress steps */}
          <ol className="mt-8 grid grid-cols-4 gap-2 sm:gap-4 text-[13px]">
            {[
              { num: 1, label: 'Treatments' },
              { num: 2, label: 'Date & time' },
              { num: 3, label: 'Details' },
              { num: 4, label: 'Review' },
            ].map((item) => {
              const isCurrent = step === item.num;
              const isComplete = step > item.num;
              return (
                <li
                  key={item.num}
                  className={`pt-2.5 border-t-2 ${
                    isCurrent
                      ? 'border-[#0F2A2E] text-[#0F2A2E] font-semibold'
                      : isComplete
                      ? 'border-[#B89B6A] text-[#0F2A2E]'
                      : 'border-[#0F2A2E]/15 text-[#1C2526]/55'
                  }`}
                >
                  <span className="tabular-nums mr-1">0{item.num}.</span>
                  <span>{item.label}</span>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section className="py-10 md:py-14 px-5 sm:px-8">
        <div className="max-w-[900px] mx-auto">
          {/* Step 1: Treatments */}
          {step === 1 && (
            <div className="bg-[#FFFFFF] rounded-[16px] p-6 sm:p-10 border border-[#0F2A2E]/10 shadow-[0_8px_24px_-16px_rgba(15,42,46,0.12)]">
              <h2 className="font-serif text-[30px] text-[#0F2A2E]">
                1. What would you like help with?
              </h2>
              <p className="mt-2 text-[15px] text-[#1C2526]/80">
                Select one or more treatments, or choose &ldquo;Not sure, need advice&rdquo;.
              </p>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={handleSelectNotSure}
                  aria-pressed={notSure}
                  className={`w-full min-h-[52px] px-5 py-3.5 rounded-[14px] border text-left flex items-center justify-between gap-4 transition-colors ${
                    notSure
                      ? 'bg-[#E3ECE8] border-[#0F2A2E] text-[#0F2A2E]'
                      : 'bg-[#F8F6F2] border-[#0F2A2E]/15 text-[#1C2526] hover:bg-[#E3ECE8]/50'
                  }`}
                >
                  <span className="font-medium text-[16px]">{NOT_SURE_OPTION}</span>
                  <span
                    aria-hidden="true"
                    className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                      notSure
                        ? 'bg-[#0F2A2E] border-[#0F2A2E] text-[#F8F6F2]'
                        : 'border-[#0F2A2E]/35 bg-white'
                    }`}
                  >
                    {notSure && <Check className="w-3.5 h-3.5" />}
                  </span>
                </button>
              </div>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {TREATMENTS.map((item) => {
                  const checked = selectedTreatments.includes(item.name);
                  return (
                    <button
                      key={item.slug}
                      type="button"
                      onClick={() => handleToggleTreatment(item.name)}
                      aria-pressed={checked}
                      className={`min-h-[56px] px-4 py-3 rounded-[14px] border text-left flex items-center justify-between gap-3 transition-colors ${
                        checked
                          ? 'bg-[#E3ECE8]/75 border-[#0F2A2E]'
                          : 'bg-[#FFFFFF] border-[#0F2A2E]/14 hover:bg-[#F8F6F2]'
                      }`}
                    >
                      <div>
                        <span className="block text-[15px] font-medium text-[#0F2A2E]">
                          {item.name}
                        </span>
                        <span className="block text-[13px] text-[#725A32] tabular-nums">
                          {item.fee}
                        </span>
                      </div>
                      <span
                        aria-hidden="true"
                        className={`w-5 h-5 rounded border flex items-center justify-center shrink-0 ${
                          checked
                            ? 'bg-[#0F2A2E] border-[#0F2A2E] text-[#F8F6F2]'
                            : 'border-[#0F2A2E]/35 bg-white'
                        }`}
                      >
                        {checked && <Check className="w-3.5 h-3.5" />}
                      </span>
                    </button>
                  );
                })}
              </div>

              {step1Error && (
                <p role="alert" className="mt-4 text-[14px] font-medium text-[#991B1B]">
                  {step1Error}
                </p>
              )}

              <div className="mt-8 pt-6 border-t border-[#0F2A2E]/10 flex justify-end">
                <button
                  type="button"
                  onClick={goStep2}
                  className="min-h-[46px] inline-flex items-center justify-center gap-2 rounded-full bg-[#0F2A2E] text-[#F8F6F2] px-7 py-3 text-[15px] font-medium hover:bg-[#183C42] transition-colors"
                >
                  <span>Next: Date and time</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Preferred date and time */}
          {step === 2 && (
            <div className="bg-[#FFFFFF] rounded-[16px] p-6 sm:p-10 border border-[#0F2A2E]/10 shadow-[0_8px_24px_-16px_rgba(15,42,46,0.12)]">
              <h2 className="font-serif text-[30px] text-[#0F2A2E]">
                2. Preferred date and time
              </h2>
              <p className="mt-2 text-[15px] text-[#1C2526]/80">
                Choose any date from today up to 60 days ahead (India Standard Time).
              </p>

              <div className="mt-6">
                <p className="text-[13px] font-medium text-[#725A32] mb-2.5">
                  Next 7 days
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2">
                  {quickDates.map((d) => {
                    const active = preferredDate === d.dateStr;
                    return (
                      <button
                        key={d.dateStr}
                        type="button"
                        onClick={() => handleDateSelect(d.dateStr)}
                        className={`min-h-[58px] p-2.5 rounded-[12px] border text-center transition-colors ${
                          active
                            ? 'bg-[#0F2A2E] text-[#F8F6F2] border-[#0F2A2E]'
                            : 'bg-[#F8F6F2] text-[#0F2A2E] border-[#0F2A2E]/15 hover:bg-[#E3ECE8]'
                        }`}
                      >
                        <span className="block text-[12px] opacity-85">{d.label}</span>
                        <span className="block text-[14px] font-medium tabular-nums mt-0.5">
                          {d.shortDate}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 max-w-xs">
                <label
                  htmlFor="preferred-date-input"
                  className="block text-[14px] font-medium text-[#0F2A2E] mb-2"
                >
                  Or pick another date (up to 60 days ahead)
                </label>
                <input
                  id="preferred-date-input"
                  type="date"
                  min={minDate}
                  max={maxDate}
                  value={preferredDate}
                  onChange={(e) => handleDateSelect(e.target.value)}
                  className="w-full min-h-[46px] px-4 py-2 rounded-[12px] bg-[#F8F6F2] border border-[#0F2A2E]/20 text-[15px] text-[#0F2A2E] tabular-nums"
                />
              </div>

              <div className="mt-8 pt-6 border-t border-[#0F2A2E]/10">
                <h3 className="font-serif text-[24px] text-[#0F2A2E] mb-3">
                  Time slots for {formatReadableDate(preferredDate)}
                </h3>

                {isSunday ? (
                  <div className="rounded-[14px] bg-[#E3ECE8] p-5 border border-[#0F2A2E]/12">
                    <p className="text-[16px] font-medium text-[#0F2A2E]">
                      {SUNDAY_TIME_LABEL}
                    </p>
                    <p className="mt-1 text-[14px] text-[#1C2526]/80">
                      Sunday visits are arranged directly. Continue to share your details and the clinic will suggest an available time on WhatsApp.
                    </p>
                  </div>
                ) : availableSlots.length === 0 ? (
                  <div className="rounded-[14px] bg-[#F8F6F2] p-5 border border-[#0F2A2E]/15">
                    <p className="text-[16px] font-medium text-[#0F2A2E]">
                      No remaining slots for today
                    </p>
                    <p className="mt-1 text-[14px] text-[#1C2526]/80">
                      Clinic hours for today have passed. Please choose tomorrow or another date.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-2.5">
                    {availableSlots.map((slot) => {
                      const active = preferredTime === slot.label;
                      return (
                        <button
                          key={slot.label}
                          type="button"
                          onClick={() => {
                            setPreferredTime(slot.label);
                            setStep2Error('');
                          }}
                          className={`min-h-[46px] px-3 py-2 rounded-full border text-[14px] font-medium tabular-nums transition-colors ${
                            active
                              ? 'bg-[#0F2A2E] text-[#F8F6F2] border-[#0F2A2E]'
                              : 'bg-[#FFFFFF] text-[#0F2A2E] border-[#0F2A2E]/18 hover:bg-[#E3ECE8]'
                          }`}
                        >
                          {slot.label}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {step2Error && (
                <p role="alert" className="mt-4 text-[14px] font-medium text-[#991B1B]">
                  {step2Error}
                </p>
              )}

              <div className="mt-8 pt-6 border-t border-[#0F2A2E]/10 flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="min-h-[46px] inline-flex items-center justify-center gap-2 rounded-full border border-[#0F2A2E]/25 text-[#0F2A2E] px-6 py-3 text-[15px] font-medium hover:bg-[#E3ECE8] transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Back</span>
                </button>
                <button
                  type="button"
                  onClick={goStep3}
                  className="min-h-[46px] inline-flex items-center justify-center gap-2 rounded-full bg-[#0F2A2E] text-[#F8F6F2] px-7 py-3 text-[15px] font-medium hover:bg-[#183C42] transition-colors"
                >
                  <span>Next: Your details</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Patient details */}
          {step === 3 && (
            <div className="bg-[#FFFFFF] rounded-[16px] p-6 sm:p-10 border border-[#0F2A2E]/10 shadow-[0_8px_24px_-16px_rgba(15,42,46,0.12)]">
              <h2 className="font-serif text-[30px] text-[#0F2A2E]">
                3. Your details
              </h2>
              <p className="mt-2 text-[15px] text-[#1C2526]/80">
                Used only to compose your WhatsApp appointment request.
              </p>

              <div className="mt-6 space-y-5 max-w-lg">
                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-[14px] font-medium text-[#0F2A2E] mb-1.5"
                  >
                    Full name <span className="text-[#725A32]">(required)</span>
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (nameError) setNameError('');
                    }}
                    placeholder="Enter your full name"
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
                    htmlFor="booking-mobile"
                    className="block text-[14px] font-medium text-[#0F2A2E] mb-1.5"
                  >
                    10-digit Indian mobile number{' '}
                    <span className="text-[#725A32]">(required)</span>
                  </label>
                  <input
                    id="booking-mobile"
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    value={mobile}
                    onChange={(e) => {
                      const digitsOnly = e.target.value.replace(/\D/g, '').slice(0, 10);
                      setMobile(digitsOnly);
                      if (mobileError) setMobileError('');
                    }}
                    placeholder="98XXXXXXXX"
                    className="w-full min-h-[46px] px-4 py-2.5 rounded-[12px] bg-[#F8F6F2] border border-[#0F2A2E]/20 text-[16px] text-[#1C2526] tabular-nums"
                  />
                  {mobileError && (
                    <p role="alert" className="mt-1.5 text-[14px] text-[#991B1B]">
                      {mobileError}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-note"
                    className="block text-[14px] font-medium text-[#0F2A2E] mb-1.5"
                  >
                    Note <span className="text-[#1C2526]/60">(optional)</span>
                  </label>
                  <textarea
                    id="booking-note"
                    rows={3}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Mention any tooth concern, comfort preference or question"
                    className="w-full px-4 py-3 rounded-[12px] bg-[#F8F6F2] border border-[#0F2A2E]/20 text-[16px] text-[#1C2526]"
                  />
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#0F2A2E]/10 flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="min-h-[46px] inline-flex items-center justify-center gap-2 rounded-full border border-[#0F2A2E]/25 text-[#0F2A2E] px-6 py-3 text-[15px] font-medium hover:bg-[#E3ECE8] transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Back</span>
                </button>
                <button
                  type="button"
                  onClick={goStep4}
                  className="min-h-[46px] inline-flex items-center justify-center gap-2 rounded-full bg-[#0F2A2E] text-[#F8F6F2] px-7 py-3 text-[15px] font-medium hover:bg-[#183C42] transition-colors"
                >
                  <span>Next: Review request</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}

          {/* Step 4: Review */}
          {step === 4 && (
            <div className="bg-[#FFFFFF] rounded-[16px] p-6 sm:p-10 border border-[#0F2A2E]/10 shadow-[0_8px_24px_-16px_rgba(15,42,46,0.12)]">
              <h2 className="font-serif text-[30px] text-[#0F2A2E]">
                4. Review your request
              </h2>
              <p className="mt-2 text-[15px] text-[#1C2526]/80">
                Check these details before opening WhatsApp.
              </p>

              <dl className="mt-6 divide-y divide-[#0F2A2E]/10 border-y border-[#0F2A2E]/10">
                <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-1">
                  <dt className="text-[14px] font-medium text-[#725A32]">
                    Treatment
                  </dt>
                  <dd className="sm:col-span-2 text-[16px] text-[#0F2A2E]">
                    {chosenTreatmentsText}
                  </dd>
                </div>
                <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-1">
                  <dt className="text-[14px] font-medium text-[#725A32]">
                    Preferred date
                  </dt>
                  <dd className="sm:col-span-2 text-[16px] text-[#0F2A2E]">
                    {formatReadableDate(preferredDate)}
                  </dd>
                </div>
                <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-1">
                  <dt className="text-[14px] font-medium text-[#725A32]">
                    Preferred time
                  </dt>
                  <dd className="sm:col-span-2 text-[16px] text-[#0F2A2E] tabular-nums">
                    {effectiveTimeText}
                  </dd>
                </div>
                <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-1">
                  <dt className="text-[14px] font-medium text-[#725A32]">Name</dt>
                  <dd className="sm:col-span-2 text-[16px] text-[#0F2A2E]">
                    {fullName.trim()}
                  </dd>
                </div>
                <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-1">
                  <dt className="text-[14px] font-medium text-[#725A32]">Mobile</dt>
                  <dd className="sm:col-span-2 text-[16px] text-[#0F2A2E] tabular-nums">
                    {mobile.replace(/\s+/g, '')}
                  </dd>
                </div>
                {note.trim() && (
                  <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-1">
                    <dt className="text-[14px] font-medium text-[#725A32]">Note</dt>
                    <dd className="sm:col-span-2 text-[16px] text-[#0F2A2E]">
                      {note.trim()}
                    </dd>
                  </div>
                )}
              </dl>

              {submitted && (
                <div
                  role="status"
                  className="mt-6 rounded-[14px] bg-[#E3ECE8] p-5 border border-[#0F2A2E]/15 text-[#0F2A2E]"
                >
                  <p className="text-[16px] font-medium">
                    Your request is ready in WhatsApp. Press send. Your appointment is confirmed only after the clinic replies.
                  </p>
                </div>
              )}

              <div className="mt-8 pt-6 border-t border-[#0F2A2E]/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="min-h-[46px] inline-flex items-center justify-center gap-2 rounded-full border border-[#0F2A2E]/25 text-[#0F2A2E] px-6 py-3 text-[15px] font-medium hover:bg-[#E3ECE8] transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Back</span>
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setSubmitted(true)}
                  className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-[#0F2A2E] text-[#F8F6F2] px-7 py-3 text-[15px] font-medium hover:bg-[#183C42] transition-colors text-center"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Send request on WhatsApp</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
