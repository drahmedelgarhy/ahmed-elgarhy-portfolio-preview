"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  Clock,
  Search,
  ShieldCheck,
  Smartphone,
  X,
} from "lucide-react";
import { useLocale } from "@/i18n/LocaleContext";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { withBasePath } from "@/lib/base-path";
import {
  CATALOG_AEO_FAQS,
  COURSE_CATEGORIES,
  COURSES_CATALOG,
  type CourseCategoryId,
  type CourseDetail,
} from "@/data/courses";
import { subscribePublishedCourses } from "@/lib/firebase/firestore-service";
import { cn } from "@/lib/utils";

export function CoursesCatalogClient() {
  const { locale, dir } = useLocale();
  const isAr = locale === "ar";
  const DirectionalArrow = isAr ? ArrowLeft : ArrowRight;

  const [courses, setCourses] = useState<CourseDetail[]>(COURSES_CATALOG);
  const [selectedCategory, setSelectedCategory] = useState<"all" | CourseCategoryId>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [openFaqIndex, setOpenFaqIndex] = useState<number>(0);

  const builtInSlugs = useMemo(
    () => new Set(COURSES_CATALOG.map((c) => c.slug)),
    []
  );

  useEffect(() => {
    const unsub = subscribePublishedCourses((liveCourses) => {
      setCourses(liveCourses);
    });
    return () => unsub();
  }, []);

  const visibleCourses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return courses.filter((course) => {
      if (selectedCategory !== "all" && course.categoryId !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        course.title.ar,
        course.title.en,
        course.shortTitle.ar,
        course.shortTitle.en,
        course.summary.ar,
        course.summary.en,
        ...course.keywords,
        ...course.toolsHighlight,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [courses, selectedCategory, searchQuery]);

  const totalLessons = useMemo(
    () => courses.reduce((sum, course) => sum + course.lessons.length, 0),
    [courses]
  );

  return (
    <div dir={dir} className="mx-auto max-w-7xl space-y-14 px-4 py-12 sm:px-6 lg:px-8">
      {/* Executive Catalog Header (matches /services architecture) */}
      <SectionHeader
        as="h1"
        eyebrow={
          isAr
            ? "أكاديمية أحمد الجارحي · كورسات تطبيقية احترافية"
            : "AHMED ELGARHY ACADEMY · PRACTICAL COURSES"
        }
        title={
          isAr
            ? "كورسات عملية في الذكاء الاصطناعي المجاني، البرمجة، المتاجر، التطبيقات والميديا باينج"
            : "Practical Courses in Free AI, Websites, E-Commerce, Mobile Apps & Media Buying"
        }
        subtitle={
          isAr
            ? "اختر القسم المناسب واستعرض كل كورس في صفحته المستقلة المهيأة بالكامل بالمنهج التفصيلي، الأدوات المجانية، البرومبتات الجاهزة، والأسئلة الشائعة."
            : "Browse by department and open each course's dedicated page for full syllabus details, free tools, ready-to-copy prompts, and structured FAQs."
        }
      />

      {/* Quick Catalog Overview Strip */}
      <div className="grid grid-cols-2 gap-4 rounded-2xl border border-[#C8D4E6] bg-white p-5 shadow-[0_5px_0_-1px_#DCE5F2,0_16px_30px_-20px_rgba(7,31,73,0.18)] lg:grid-cols-4">
        <div>
          <p className="text-2xl font-black text-[#071F49]">{COURSE_CATEGORIES.length}</p>
          <p className="mt-1 text-xs font-medium text-[#4A6284]">
            {isAr ? "أقسام تخصصية" : "Specialized Departments"}
          </p>
        </div>
        <div>
          <p className="text-2xl font-black text-[#071F49]">{courses.length}</p>
          <p className="mt-1 text-xs font-medium text-[#4A6284]">
            {isAr ? "كورسات بروابط مستقلة" : "Dedicated Course Pages"}
          </p>
        </div>
        <div>
          <p className="text-2xl font-black text-[#071F49]">{totalLessons}</p>
          <p className="mt-1 text-xs font-medium text-[#4A6284]">
            {isAr ? "دروس وحلقات عملية" : "Hands-On Lessons"}
          </p>
        </div>
        <div>
          <p className="text-2xl font-black text-[#071F49]">$0</p>
          <p className="mt-1 text-xs font-medium text-[#4A6284]">
            {isAr ? "بداية بالأدوات المجانية" : "Zero-Cost Starter Stack"}
          </p>
        </div>
      </div>

      {/* Category Departments Filter */}
      <section aria-label={isAr ? "أقسام الكورسات" : "Course Categories"} className="space-y-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#4A6284]">
              {isAr ? "أقسام الكورسات" : "COURSE DEPARTMENTS"}
            </p>
            <h2 className="mt-1 text-2xl font-black text-[#071F49]">
              {isAr
                ? "استكشف الكورسات حسب التخصص"
                : "Explore Courses by Discipline"}
            </h2>
          </div>

          <div className="w-full max-w-md">
            <label htmlFor="courses-search" className="sr-only">
              {isAr ? "ابحث في الكورسات" : "Search courses"}
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2 text-[#4A6284]" />
              <input
                id="courses-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  isAr
                    ? "ابحث عن كورس أو أداة (Remotion، عقارات، SEO، Pixel...)"
                    : "Search course or tool (Remotion, Real Estate, SEO, Pixel...)"
                }
                className="w-full rounded-xl border border-[#C8D4E6] bg-white py-2.5 pe-9 ps-10 text-sm text-[#17243A] outline-none transition focus:border-[#071F49]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label={isAr ? "مسح البحث" : "Clear search"}
                  className="absolute top-1/2 end-2.5 flex h-6 w-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-[#4A6284] hover:text-[#071F49]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={cn(
              "cursor-pointer rounded-xl border px-3.5 py-2 text-xs font-bold transition",
              selectedCategory === "all"
                ? "border-[#071F49] bg-[#071F49] text-white"
                : "border-[#C8D4E6] bg-white text-[#17243A] hover:border-[#071F49]"
            )}
          >
            {isAr
              ? `جميع الأقسام (${courses.length})`
              : `All Departments (${courses.length})`}
          </button>

          {COURSE_CATEGORIES.map((category) => {
            const count = courses.filter(
              (c) => c.categoryId === category.id
            ).length;
            const active = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setSelectedCategory(category.id)}
                className={cn(
                  "cursor-pointer rounded-xl border px-3.5 py-2 text-xs font-bold transition",
                  active
                    ? "border-[#071F49] bg-[#071F49] text-white"
                    : "border-[#C8D4E6] bg-white text-[#17243A] hover:border-[#071F49]"
                )}
              >
                {isAr ? category.title.ar : category.title.en} ({count})
              </button>
            );
          })}
        </div>

        {visibleCourses.length === 0 && (
          <div className="rounded-2xl border border-[#C8D4E6] bg-white p-10 text-center">
            <p className="text-sm font-bold text-[#071F49]">
              {isAr
                ? "لا توجد كورسات مطابقة لبحثك حالياً."
                : "No courses match your current search."}
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("all");
              }}
              className="mt-4 cursor-pointer rounded-xl bg-[#071F49] px-5 py-2.5 text-xs font-bold text-white"
            >
              {isAr ? "عرض جميع الكورسات" : "Show All Courses"}
            </button>
          </div>
        )}

        {/* Sculptural 3D Course Cards Grid (Exact match with /services identity) */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleCourses.map((course) => {
            const category = COURSE_CATEGORIES.find((c) => c.id === course.categoryId);
            const targetHref = builtInSlugs.has(course.slug)
              ? `/courses/${course.slug}`
              : `/app?course=${course.slug}`;
            return (
              <Link
                key={course.slug}
                href={targetHref}
                className="group flex h-full flex-col justify-between rounded-2xl border border-[#C8D4E6] border-t-[3px] border-t-[#071F49] bg-white p-6 shadow-[0_5px_0_-1px_#DCE5F2,0_18px_36px_-18px_rgba(7,31,73,0.22)] transition duration-300 hover:-translate-y-1.5 hover:border-[#071F49]/50 hover:shadow-[0_7px_0_-1px_#C6D3E6,0_28px_52px_-20px_rgba(7,31,73,0.34)]"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="relative flex h-[74px] w-[74px] items-center justify-center">
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-1 rounded-full border border-[#C6D3E6]/70"
                      />
                      <img
                        src={withBasePath(course.iconSrc)}
                        alt={isAr ? course.shortTitle.ar : course.shortTitle.en}
                        className="relative z-10 h-16 w-16 object-contain drop-shadow-[0_12px_16px_rgba(7,31,73,0.22)] transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#D4DFEE] text-[#4A6284] transition group-hover:border-[#071F49] group-hover:bg-[#071F49] group-hover:text-white">
                      <DirectionalArrow className="h-3.5 w-3.5" />
                    </span>
                  </div>

                  <div className="space-y-2">
                    <p className="text-[11px] font-bold tracking-[0.04em] text-[#4A6284]">
                      {category
                        ? isAr
                          ? category.title.ar
                          : category.title.en
                        : ""}
                    </p>
                    <h3 className="text-lg font-extrabold leading-snug text-[#071F49]">
                      {isAr ? course.title.ar : course.title.en}
                    </h3>
                    <p className="line-clamp-3 text-xs leading-relaxed text-[#253652]/80">
                      {isAr ? course.summary.ar : course.summary.en}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 text-[11px] font-semibold text-[#4A6284]">
                    <span className="inline-flex items-center gap-1">
                      <BookOpen className="h-3.5 w-3.5" />
                      {course.lessons.length} {isAr ? "دروس" : "lessons"}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {isAr
                        ? course.totalDurationLabel.ar
                        : course.totalDurationLabel.en}
                    </span>
                    <span>{isAr ? course.level.ar : course.level.en}</span>
                  </div>
                </div>

                <div className="mt-5 space-y-2 border-t border-[#DCE4F0] pt-3">
                  <p className="text-[11px] font-semibold text-[#5B7294]">
                    {course.toolsHighlight.slice(0, 4).join("  ·  ")}
                  </p>
                  <p className="text-[11px] font-bold text-[#071F49]">
                    {isAr ? "عرض تفاصيل الكورس والمنهج" : "View Course Details & Syllabus"}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Concise Mobile App & VIP Ecosystem Strip */}
      <section className="overflow-hidden rounded-3xl border border-[#C8D4E6] bg-[#071F49] p-7 text-white shadow-[0_24px_56px_-28px_rgba(7,31,73,0.45)] sm:p-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="space-y-4 lg:col-span-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C8D4E6]">
              {isAr
                ? "منظومة التعلم على الويب والتطبيق"
                : "WEB & NATIVE MOBILE ECOSYSTEM"}
            </p>
            <h2 className="text-2xl font-black leading-snug text-white sm:text-3xl">
              {isAr
                ? "استكشف المنهج والدرس الأول هنا — وأكمل الكورسات كاملة داخل التطبيق"
                : "Preview Lesson One on Web — Unlock Full Courses in the App"}
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-[#DCE6F4]">
              {isAr
                ? "كل كورس يحتوي على درس افتتاحي مجاني مفتوح مباشرة مع أدواته وبرومبتاته، وتُفتح باقي الدروس مجاناً داخل تطبيق أحمد الجارحي (Android و iOS) مع ويدجت الشاشة الرئيسية، وخيار باقة VIP بدون إعلانات بقيمة $0.99 شهرياً لفتح الماستر كلاس المتقدم."
                : "Every course opens Lesson 1 directly on the web with checklists and prompts. Core tracks unlock free inside the official iOS & Android app with home widgets, plus an optional $0.99/mo ad-free VIP pass for advanced masterclasses."}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col">
            <Link
              href="/courses/free-ai-video-motion"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#071F49] transition hover:bg-[#F7F9FC]"
            >
              <Smartphone className="h-4 w-4" />
              <span>
                {isAr
                  ? "ابدأ بأول كورس: الذكاء الاصطناعي المجاني"
                  : "Start First Course: Free AI Video"}
              </span>
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#C8D4E6]/40 px-5 py-3 text-sm font-bold text-white transition hover:border-white"
            >
              <ShieldCheck className="h-4 w-4 text-[#C8D4E6]" />
              <span>
                {isAr ? "تصفح الخدمات التجارية للشركات" : "Explore Executive Services"}
              </span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Academy-Wide AEO / GEO FAQ Accordion */}
      <section aria-label={isAr ? "الأسئلة الشائعة" : "Frequently Asked Questions"} className="space-y-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#4A6284]">
            {isAr ? "إجابات مباشرة · SEO & AEO" : "DIRECT ANSWERS · FAQ"}
          </p>
          <h2 className="mt-1 text-2xl font-black text-[#071F49]">
            {isAr
              ? "الأسئلة الشائعة حول أكاديمية أحمد الجارحي"
              : "Frequently Asked Questions About the Academy"}
          </h2>
        </div>

        <div className="space-y-3">
          {CATALOG_AEO_FAQS.map((item, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={`catalog-faq-${idx}`}
                className="rounded-2xl border border-[#C8D4E6] bg-white shadow-[0_3px_0_-1px_#DCE5F2]"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-start"
                >
                  <span className="text-sm font-bold text-[#071F49]">
                    {isAr ? item.question.ar : item.question.en}
                  </span>
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 shrink-0 text-[#4A6284] transition-transform",
                      isOpen && "rotate-180"
                    )}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-[#DCE4F0] px-5 pb-4 pt-3 text-sm leading-relaxed text-[#17243A]/85">
                    {isAr ? item.answer.ar : item.answer.en}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
