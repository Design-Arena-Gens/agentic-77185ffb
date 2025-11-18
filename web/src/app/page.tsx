"use client";

import { useState } from "react";
import styles from "./page.module.css";

type CapabilityGroup = {
  id: string;
  title: string;
  summary: string;
  tasks: string[];
  tooltips: string[];
};

const capabilityGroups: CapabilityGroup[] = [
  {
    id: "dev",
    title: "توسعه و اتوماسیون",
    summary:
      "طراحی، پیاده‌سازی و نگه‌داری برنامه‌های وب و APIها با تکیه بر تجربه در Next.js، React و ابزارهای مدرن.",
    tasks: [
      "راه‌اندازی از صفر یک اپلیکیشن Next.js با ساختار ماژولار آماده استقرار روی Vercel",
      "پیاده‌سازی هوشمند رابط کاربری، طراحی ریسپانسیو و بهینه‌سازی تجربه کاربری",
      "نوشتن تست، lint، و اسکریپت‌های CI جهت اطمینان از کیفیت کد و جلوگیری از رگرسیون",
      "مهاجرت کد، بازطراحی معماری و افزودن قابلیت‌های جدید بدون ایجاد اختلال",
    ],
    tooltips: [
      "پشتیبانی از TS/JS، ESLint، Playwright، Vitest و سایر ابزارهای متداول",
      "می‌توانم روند توسعه را به صورت end-to-end مدیریت کنم",
    ],
  },
  {
    id: "content",
    title: "تولید محتوا و مستندسازی",
    summary:
      "خلق محتوای ساخت‌یافته، قابل انتشار و راست‌چین برای بلاگ، مستندات فنی و صفحات فرود.",
    tasks: [
      "نگارش مقالات آموزشی با ساختار تیتر‌بندی‌شده و ارجاع به منابع معتبر",
      "تدوین مستندات فنی برای APIها، SDKها و پروژه‌های متن‌باز",
      "طراحی کمپین‌های بازاریابی محتوایی با پیام اصلی و CTA روشن",
      "بهینه‌سازی سئو (SEO) شامل توضیحات متا، ساختار لینک داخلی و کلمات کلیدی",
    ],
    tooltips: [
      "خروجی‌ها قابل ترجمه و شخصی‌سازی برای چند زبان است",
      "می‌توانم تصاویر، نمودارها و جدول‌های تکمیلی را پیشنهاد دهم",
    ],
  },
  {
    id: "data",
    title: "تحلیل داده و هوش مصنوعی",
    summary:
      "ساخت داشبورد، تحلیل سری‌های زمانی و طراحی جریان‌های داده برای تصمیم‌گیری داده‌محور.",
    tasks: [
      "پاکسازی، پردازش و مستندسازی داده با پایتون یا جاوااسکریپت",
      "آماده‌سازی مدل‌های تحلیلی ساده و ارائه بینش قابل اقدام",
      "طراحی پایپ‌لاین خودکار جهت جمع‌آوری و اعتبارسنجی داده",
      "ساخت داشبورد تعاملی و گزارش‌های قابل اشتراک‌گذاری",
    ],
    tooltips: [
      "قابل ترکیب با APIهای شخص ثالث و سرویس‌های ابری",
      "قادر به تولید خروجی قابل استقرار روی وب‌اپ React/Next.js",
    ],
  },
  {
    id: "ops",
    title: "استراتژی و بهره‌وری",
    summary:
      "طراحی فرایند، مستندسازی تیمی و برنامه‌ریزی پروژه برای بهبود همکاری و پاسخ‌گویی.",
    tasks: [
      "تهیه نقشه‌راه محصول، تقسیم پروژه به milestone و backlog قابل اجرا",
      "تعریف رویه‌های استاندارد (SOP) و مستندات عملیاتی شفاف",
      "خلاصه‌سازی جلسات، استخراج اقدام‌ها و پیگیری میزان تحقق",
      "طراحی سیستم مدیریت دانش و چرخه بازخورد مستمر",
    ],
    tooltips: [
      "هم‌راستا با ابزارهایی مثل Notion، Linear، Jira و Asana",
      "قابل تطبیق با تیم‌های کوچک و سازمان‌های بزرگ",
    ],
  },
];

const workflows = [
  {
    title: "لانچ محصول در Vercel",
    description:
      "از ایده تا استقرار نهایی بدون خروج از فضای گفتگو پیش می‌رود.",
    steps: [
      "تحلیل نیازمندی و پیشنهاد معماری و طراحی تجربه کاربری",
      "پیاده‌سازی کامل رابط کاربری و بک‌اند Next.js با تست و lint",
      "پیکربندی تنظیمات استقرار، محیط‌ها و متغیرهای محیطی",
      "دیپلوی نهایی روی Vercel و ارائه چک‌لیست مراقبت پس از استقرار",
    ],
  },
  {
    title: "مستندسازی دانش تیم",
    description:
      "تقویم محتوا، SOP و خلاصه جلسات در یک ساختار منسجم تحویل داده می‌شود.",
    steps: [
      "جمع‌آوری اسناد پراکنده و استخراج مفاهیم کلیدی",
      "طراحی ساختار ناوبری و استاندارد نگارش برای تیم",
      "تولید صفحات نمونه با لینک‌دهی داخلی و calloutهای کاربردی",
      "یکپارچه‌سازی با ابزار مقصد (Notion/Confluence/GitBook)",
    ],
  },
  {
    title: "گزارش تحلیلی داده",
    description:
      "از داده خام تا بصری‌سازی قابل درک و اقدام‌پذیر در یک بسته جامع.",
    steps: [
      "پاکسازی داده و تبدیل به ساختار تحلیلی استاندارد",
      "انتخاب شاخص‌های کلیدی و تعریف داستان داده",
      "طراحی و ساخت داشبورد تعاملی یا گزارش PDF",
      "تهیه جمع‌بندی مدیریتی و پیشنهاد اقدام‌های بعدی",
    ],
  },
];

const quickFacts = [
  {
    title: "همه‌کاره از داخل مرورگر",
    detail: "بدون نیاز به نصب ابزار اضافی یا دسترسی لوکال.",
  },
  {
    title: "پشتیبانی از زبان فارسی و انگلیسی",
    detail: "تولید متن راست‌چین و ترجمه دوطرفه بدون افت کیفیت.",
  },
  {
    title: "همراه با کنترل نسخه ذهنی",
    detail: "هر تغییر با توضیح، تست و پیشنهاد تکمیلی ارائه می‌شود.",
  },
];

export default function Home() {
  const [activeGroup, setActiveGroup] = useState(capabilityGroups[0].id);
  const currentGroup = capabilityGroups.find(
    (group) => group.id === activeGroup,
  );

  return (
    <div className={styles.page} dir="rtl">
      <main className={styles.main}>
        <header className={styles.hero}>
          <span className={styles.badge}>Agent Mode</span>
          <h1 className={styles.heroTitle}>
            در حالت ایجنت مود چه کارهایی می‌توانم برای شما انجام دهم؟
          </h1>
          <p className={styles.heroSubtitle}>
            از توسعه محصول تا مستندسازی و تحلیل داده؛ تمام مراحل را به صورت
            یکپارچه و قابل استقرار تحویل می‌دهم. تصمیم‌گیری، اجرا، تست و ارائه
            خروجی نهایی همه در همین گفتگو انجام می‌شود.
          </p>
        </header>

        <section className={styles.quickSection}>
          {quickFacts.map((fact) => (
            <article key={fact.title} className={styles.quickCard}>
              <h3>{fact.title}</h3>
              <p>{fact.detail}</p>
            </article>
          ))}
        </section>

        <section className={styles.capabilitySection}>
          <div className={styles.capabilityHeader}>
            <h2>قابلیت‌های اصلی</h2>
            <p>
              حوزه موردنظر را انتخاب کنید تا جزئیات دقیق هر سرویس و نحوه انجام آن
              را ببینید.
            </p>
          </div>
          <div className={styles.capabilityPicker}>
            {capabilityGroups.map((group) => (
              <button
                key={group.id}
                type="button"
                className={`${styles.capabilityButton} ${
                  activeGroup === group.id ? styles.capabilityButtonActive : ""
                }`}
                onClick={() => setActiveGroup(group.id)}
              >
                <span>{group.title}</span>
                <small>{group.tooltips[0]}</small>
              </button>
            ))}
          </div>
          {currentGroup && (
            <div className={styles.capabilityContent}>
              <div className={styles.capabilitySummary}>
                <h3>{currentGroup.title}</h3>
                <p>{currentGroup.summary}</p>
                <ul className={styles.capabilityHints}>
                  {currentGroup.tooltips.map((hint) => (
                    <li key={hint}>{hint}</li>
                  ))}
                </ul>
              </div>
              <ul className={styles.capabilityList}>
                {currentGroup.tasks.map((task) => (
                  <li key={task}>{task}</li>
                ))}
              </ul>
            </div>
          )}
        </section>

        <section className={styles.workflowSection}>
          <div className={styles.workflowHeader}>
            <h2>سناریوهای آماده اجرا</h2>
            <p>
              هر سناریو مجموعه‌ای از فعالیت‌های متوالی است که از مرحله نیاز تا
              تحویل نهایی را پوشش می‌دهد.
            </p>
          </div>
          <div className={styles.workflowGrid}>
            {workflows.map((flow) => (
              <article key={flow.title} className={styles.workflowCard}>
                <h3>{flow.title}</h3>
                <p className={styles.workflowDescription}>{flow.description}</p>
                <ol className={styles.workflowSteps}>
                  {flow.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.ctaSection}>
          <h2>آماده‌اید پروژه بعدی را شروع کنیم؟</h2>
          <p>
            کافی است درخواست خود را همین حالا مطرح کنید. من تصمیم‌گیری فنی را
            به‌صورت مستقل انجام می‌دهم، مسیر را طرح‌ریزی می‌کنم و خروجی نهایی را
            آماده تحویل می‌سازم.
          </p>
        </section>
      </main>
    </div>
  );
}
