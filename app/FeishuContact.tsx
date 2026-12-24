'use client';

import Image from 'next/image';
import { useState } from 'react';
import { useResumeLanguage } from './language';

export default function FeishuContact() {
  const [open, setOpen] = useState(false);
  const [requested, setRequested] = useState(false);
  const zh = useResumeLanguage() !== 'en';

  return (
    <div
      className="group/contact relative inline-flex justify-start"
    >
      <button
        type="button"
        onMouseEnter={() => setRequested(true)}
        onClick={() => {
          setRequested(true);
          setOpen((current) => !current);
        }}
        onFocus={() => setRequested(true)}
        onBlur={() => setOpen(false)}
        className="inline-flex h-8 w-8 items-center justify-start transition hover:text-slate-900 dark:hover:text-white"
        aria-expanded={open}
        aria-label={zh ? '显示飞书二维码' : 'Show Feishu QR code'}
        title={zh ? '显示飞书二维码' : 'Show Feishu QR code'}
      >
        <Image src="/feishu-icon.png" alt="" width={20} height={20} className="h-5 w-5 rounded-[5px]" aria-hidden="true" />
      </button>

      <div
        className={`absolute left-1/2 top-full z-50 mt-2 w-64 max-w-[calc(100vw-2rem)] -translate-x-1/2 rounded-lg border border-slate-200 bg-white p-2 text-slate-900 shadow-xl transition duration-150 dark:border-neutral-700 dark:bg-[#141413] dark:text-white group-hover/contact:visible group-hover/contact:translate-y-0 group-hover/contact:opacity-100 group-focus-within/contact:visible group-focus-within/contact:translate-y-0 group-focus-within/contact:opacity-100 sm:left-0 sm:right-auto sm:translate-x-0 ${open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-1 opacity-0'}`}
        role="tooltip"
      >
        {requested && <Image
          src="/feishu-qr.png"
          alt={zh ? '许君山的飞书二维码' : 'Xu Junshan Feishu QR code'}
          width={460}
          height={452}
          className="h-auto w-full rounded-md"
        />}
      </div>
    </div>
  );
}
