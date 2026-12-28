import { useState, type FormEvent } from 'react';
import { track } from '@vercel/analytics';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  ExternalLink,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const TOPICS = ['PM Role', 'Product Collaboration', 'Coffee Chat'];

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [topic, setTopic] = useState(TOPICS[0]);
  const [message, setMessage] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      track('copy_email');
      setTimeout(() => setCopied(false), 2200);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = PROFILE.email;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      track('copy_email');
      setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[${topic}] Hello Najwa from ${name || 'a visitor'}`);
    const body = encodeURIComponent(
      `${message || `Hi Najwa,\n\nI’d love to connect regarding ${topic.toLowerCase()}.`}\n\nBest,\n${name || ''}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      className="border-t border-[#E4D8CE] bg-[#F3ECE5]/65 px-4 pt-16 pb-12 sm:px-6 lg:pt-24 lg:pb-14"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left direct ledger */}
          <div className="lg:col-span-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#85757C]">
              06 / Contact
            </p>
            <h2 className="mt-2 font-serif text-5xl leading-[1.02] tracking-tight text-[#1E1619] sm:text-6xl">
              Let’s talk{' '}
              <span className="italic text-[#8C2D4A]">product.</span>
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-[1.75] text-[#54474C]">
              Open to Associate or Junior Product Manager roles, analytics
              projects, and thoughtful conversations about digital products in
              Indonesia or remote.
            </p>

            {/* Hairline contact ledger */}
            <div className="mt-8 divide-y divide-[#D8C9BF] border-y border-[#D8C9BF]">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="group flex w-full items-center justify-between gap-4 py-4 text-left"
              >
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#85757C]">
                    Email
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[#1E1619] group-hover:text-[#8C2D4A]">
                    {PROFILE.email}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#8C2D4A]">
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </span>
              </button>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between gap-4 py-4"
              >
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#85757C]">
                    LinkedIn
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[#1E1619] group-hover:text-[#8C2D4A]">
                    {PROFILE.linkedinLabel}
                  </p>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#85757C] transition-colors group-hover:text-[#8C2D4A]" />
              </a>

              <a
                href={`https://wa.me/${PROFILE.phoneClean}`}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between gap-4 py-4"
              >
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#85757C]">
                    WhatsApp / Phone
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[#1E1619] group-hover:text-[#8C2D4A]">
                    {PROFILE.phone}
                  </p>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#85757C] transition-colors group-hover:text-[#8C2D4A]" />
              </a>

              <div className="flex items-center justify-between gap-4 py-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#85757C]">
                    Curriculum Vitae
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[#1E1619]">
                    Najwa-Sabila-Satari-CV.pdf
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-3 font-mono text-[10.5px] uppercase tracking-[0.1em]">
                  <a
                    href={PROFILE.cvPath}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => track('cv_view', { location: 'contact' })}
                    className="inline-flex items-center gap-1 text-[#54474C] transition-colors hover:text-[#8C2D4A]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>View</span>
                  </a>
                  <span className="text-[#D6CBC4]" aria-hidden="true">·</span>
                  <a
                    href={PROFILE.cvPath}
                    download="Najwa-Sabila-Satari-CV.pdf"
                    onClick={() => track('cv_download', { location: 'contact' })}
                    className="inline-flex items-center gap-1 text-[#8C2D4A] transition-colors hover:text-[#72223B]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Save</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right clean note composer */}
          <form
            onSubmit={handleSubmit}
            className="paper-card rounded-lg p-6 sm:p-8 lg:col-span-6"
          >
            <h3 className="font-serif text-2xl text-[#1E1619]">
              Send a quick note
            </h3>
            <p className="mt-1 text-xs text-[#85757C]">
              Opens a prefilled draft in your email app.
            </p>

            <div className="mt-6 space-y-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.12em] text-[#85757C]"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nadia — Product Team"
                  className="w-full rounded-sm border border-[#D8C9BF] bg-[#FAF6F2] px-3.5 py-2.5 text-sm text-[#1E1619] outline-none transition placeholder:text-[#A8989E] focus:border-[#8C2D4A] focus:bg-white"
                />
              </div>

              <div>
                <span className="mb-2 block font-mono text-[10px] uppercase tracking-[0.12em] text-[#85757C]">
                  Topic
                </span>
                <div className="flex flex-wrap gap-2">
                  {TOPICS.map((t) => {
                    const active = topic === t;
                    return (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setTopic(t)}
                        className={`rounded-sm border px-3 py-1.5 text-xs font-medium transition-colors ${
                          active
                            ? 'border-[#8C2D4A] bg-[#8C2D4A] text-[#FAF6F2]'
                            : 'border-[#D8C9BF] bg-white text-[#54474C] hover:border-[#8C2D4A] hover:text-[#1E1619]'
                        }`}
                      >
                        {t}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.12em] text-[#85757C]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share a role, project idea, or time to chat..."
                  className="w-full resize-none rounded-sm border border-[#D8C9BF] bg-[#FAF6F2] px-3.5 py-2.5 text-sm text-[#1E1619] outline-none transition placeholder:text-[#A8989E] focus:border-[#8C2D4A] focus:bg-white"
                />
              </div>

              <button
                type="submit"
                className="btn-claret flex w-full items-center justify-center gap-2 rounded-md px-5 py-3 text-[13px] font-medium"
              >
                <Send className="h-3.5 w-3.5" />
                <span>Open Email Draft</span>
              </button>
            </div>
          </form>
        </div>

        {/* Footer */}
        <footer className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-[#D8C9BF] pt-6 text-xs text-[#85757C] sm:flex-row">
          <p>
            <span className="font-serif text-base text-[#1E1619]">
              {PROFILE.name}
            </span>{' '}
            · {PROFILE.location}
          </p>
          <a
            href="#about"
            className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#54474C] transition-colors hover:text-[#8C2D4A]"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </footer>
      </div>
    </section>
  );
}
