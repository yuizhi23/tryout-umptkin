import React from 'react';

const ARABIC_CHAR_REGEX = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;
const ARABIC_SEGMENT_REGEX = /([\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640\s«»﴿﴾]+(?:\s+[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640«»﴿﴾]+)*)/g;

/**
 * Renders question/option/explanation text with automatic RTL and Quranic/Arabic font
 * styling whenever Arabic script (including harakat & waqf signs) is present.
 */
export const RichQuestionText = ({ text, className = '', isOption = false }) => {
  if (!text) return null;

  const str = String(text);
  if (!ARABIC_CHAR_REGEX.test(str)) {
    return <span className={className}>{str}</span>;
  }

  const lines = str.split('\n');

  return (
    <span className={`block ${className}`}>
      {lines.map((line, lineIdx) => {
        const trimmed = line.trim();
        const arabicChars = (trimmed.match(/[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/g) || []).length;
        const latinChars = (trimmed.match(/[A-Za-z0-9]/g) || []).length;
        const isPureArabicLine = arabicChars > 0 && latinChars === 0;

        if (isPureArabicLine) {
          return (
            <span
              key={lineIdx}
              dir="rtl"
              lang="ar"
              className={`block font-arabic text-slate-900 ${
                isOption
                  ? 'text-lg sm:text-xl leading-[2.2] text-right w-full'
                  : 'text-xl sm:text-2xl leading-[2.4] text-right my-2 py-2 px-3 rounded-xl bg-slate-50/80 border border-slate-200/70'
              }`}
            >
              {trimmed}
            </span>
          );
        }

        const parts = line.split(ARABIC_SEGMENT_REGEX);
        return (
          <React.Fragment key={lineIdx}>
            {parts.map((part, partIdx) => {
              if (ARABIC_CHAR_REGEX.test(part)) {
                return (
                  <span
                    key={partIdx}
                    dir="rtl"
                    lang="ar"
                    className="font-arabic text-[1.3em] leading-[2] text-slate-900 inline-block px-0.5 align-baseline"
                  >
                    {part}
                  </span>
                );
              }
              return <React.Fragment key={partIdx}>{part}</React.Fragment>;
            })}
            {lineIdx < lines.length - 1 && <br />}
          </React.Fragment>
        );
      })}
    </span>
  );
};
