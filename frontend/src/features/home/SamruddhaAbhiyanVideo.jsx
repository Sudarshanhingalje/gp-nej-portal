import { useState } from 'react';
import { ArrowRight, Play, Youtube } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MEDIA_MANIFEST } from '../../config/mediaManifest';
import { useUiStore } from '../../stores/uiStore';
import { Section } from '../../components/common/Section';

const VIDEO_ID = 'hV8k1VezhY4';
const VIDEO_URL = 'https://youtu.be/hV8k1VezhY4?si=vq1nCj1XCzLepa4g';
const THUMB_URL = `https://i.ytimg.com/vi/${VIDEO_ID}/hqdefault.jpg`;

export function SamruddhaAbhiyanVideo() {
  const language = useUiStore((s) => s.language);
  const isEn = language === 'en';
  const [playing, setPlaying] = useState(false);

  return (
    <Section id="samruddha-abhiyan">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="bg-gradient-to-r from-[#DB2777] via-[#EC4899] to-[#F43F5E] bg-clip-text text-2xl font-extrabold tracking-tight text-transparent drop-shadow-[0_2px_10px_rgba(236,72,153,0.22)] sm:text-3xl">
          {isEn
            ? 'Chief Minister Samruddha Panchayat Raj Abhiyan'
            : 'मुख्यमंत्री समृद्ध पंचायत राज अभियान'}
        </h2>
        <div className="mx-auto mt-2.5 h-1 w-14 rounded-full bg-gradient-to-r from-[#DB2777] to-[#F472B6]" />
        <p className="mt-2 text-xs font-medium text-[var(--color-text-muted)] sm:text-sm">
          {isEn
            ? 'Video highlights of our Gram Panchayat development works and community celebrations'
            : 'आमच्या ग्रामपंचायतीच्या विकासकामांचा आणि उत्सवांचा व्हिडिओ दृश्य'}
        </p>

        <div className="mt-6 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_18px_45px_-16px_rgba(15,23,42,0.22)]">
          <div className="relative aspect-video w-full bg-slate-900">
            {playing ? (
              <iframe
                title={
                  isEn
                    ? 'Chief Minister Samruddha Panchayat Raj Abhiyan Video'
                    : 'मुख्यमंत्री समृद्ध पंचायत राज अभियान व्हिडिओ'
                }
                src={`https://www.youtube.com/embed/${VIDEO_ID}?autoplay=1&rel=0`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full border-0"
              />
            ) : (
              <button
                type="button"
                onClick={() => setPlaying(true)}
                aria-label={
                  isEn ? 'Play campaign video on YouTube' : 'अभियान व्हिडिओ प्ले करा'
                }
                className="group relative block h-full w-full cursor-pointer overflow-hidden border-0 bg-slate-900 p-0"
              >
                <img
                  src={THUMB_URL}
                  alt={
                    isEn
                      ? 'Chief Minister Samruddha Panchayat Raj Abhiyan Video Thumbnail'
                      : 'मुख्यमंत्री समृद्ध पंचायत राज अभियान व्हिडिओ थंबनेल'
                  }
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = MEDIA_MANIFEST.abhiyan.videoFallbackThumb;
                  }}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/15 to-black/30"
                />
                <span className="absolute top-1/2 left-1/2 flex h-14 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl bg-[#FF0000] text-white shadow-xl transition-transform duration-200 group-hover:scale-110 sm:h-16 sm:w-24">
                  <Play className="h-7 w-7 fill-current sm:h-8 sm:w-8" aria-hidden="true" />
                </span>
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 text-left sm:px-6">
            <div>
              <h3 className="text-sm font-extrabold text-[#0F172A] sm:text-base">
                {isEn ? 'Gram Panchayat Development Work' : 'ग्रामपंचायत विकास कार्य'}
              </h3>
              <p className="mt-0.5 text-xs text-[#64748B]">
                {isEn
                  ? 'Overview of key initiatives and village development activities'
                  : 'आमच्या ग्रामपंचायतीतील महत्त्वाच्या घडामोडी आणि विकासकामांचा अवलोकन'}
              </p>
            </div>
            <a
              href={VIDEO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#FFF5F5] px-3 py-1.5 text-xs font-bold text-[#DC2626] no-underline transition-colors hover:bg-[#FEE2E2]"
            >
              <Youtube className="h-4 w-4" aria-hidden="true" />
              <span>YouTube</span>
            </a>
          </div>
        </div>

        <div className="mt-5">
          <Link
            to="/samruddha-panchayat"
            className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-gradient-to-r from-[#1D4ED8] via-[#2563EB] to-[#3B82F6] px-5 py-2.5 text-sm font-bold text-white no-underline shadow-[0_4px_14px_rgba(37,99,235,0.35)] transition-all hover:-translate-y-0.5 hover:shadow-[0_6px_18px_rgba(37,99,235,0.45)]"
          >
            <span>
              {isEn
                ? 'Explore 7 Pillars & Abhiyan Dashboard'
                : 'अभियानाचे ७ मुख्य घटक व प्रगती पाहा'}
            </span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </Section>
  );
}
