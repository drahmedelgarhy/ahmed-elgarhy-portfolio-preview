import type { CourseDetail, CourseLesson } from "@/data/courses-types";

export function hasRealVideo(lesson: CourseLesson): boolean {
  return Boolean(lesson.videoUrl && lesson.videoUrl.trim().length > 0);
}

export function formatRealDuration(totalMinutes: number, isAr: boolean): string {
  const mins = Math.max(0, Math.round(totalMinutes));
  if (mins === 0) return isAr ? "0 دقيقة" : "0 min";

  const h = Math.floor(mins / 60);
  const m = mins % 60;

  if (h === 0) {
    return isAr ? `${m} دقيقة` : `${m}m`;
  }

  if (!isAr) {
    return m === 0 ? `${h}h` : `${h}h ${m}m`;
  }

  const hourPart =
    h === 1 ? "ساعة" : h === 2 ? "ساعتان" : h <= 10 ? `${h} ساعات` : `${h} ساعة`;

  if (m === 0) return hourPart;
  return `${hourPart} و${m} دقيقة`;
}

export function formatDurationIso(totalMinutes: number): string {
  const mins = Math.max(0, Math.round(totalMinutes));
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  if (h === 0) return `PT${m}M`;
  if (m === 0) return `PT${h}H`;
  return `PT${h}H${m}M`;
}

export interface CourseRealMetrics {
  uploadedVideoCount: number;
  uploadedMinutes: number;
  isLive: boolean;
  durationLabelAr: string;
  durationLabelEn: string;
  durationIso: string;
}

export function getCourseRealMetrics(course: CourseDetail): CourseRealMetrics {
  const uploadedLessons = (course.lessons || []).filter(hasRealVideo);
  const uploadedVideoCount = uploadedLessons.length;
  const uploadedMinutes = uploadedLessons.reduce(
    (sum, l) => sum + (Number.isFinite(Number(l.durationMinutes)) ? Math.max(0, Number(l.durationMinutes)) : 0),
    0
  );
  const isLive = uploadedVideoCount > 0;

  return {
    uploadedVideoCount,
    uploadedMinutes,
    isLive,
    durationLabelAr: formatRealDuration(uploadedMinutes, true),
    durationLabelEn: formatRealDuration(uploadedMinutes, false),
    durationIso: formatDurationIso(uploadedMinutes),
  };
}

export interface CatalogRealMetrics {
  liveCoursesCount: number;
  upcomingCoursesCount: number;
  liveVideosCount: number;
  liveTotalMinutes: number;
  totalDurationLabelAr: string;
  totalDurationLabelEn: string;
}

export function getCatalogRealMetrics(courses: CourseDetail[]): CatalogRealMetrics {
  let liveCoursesCount = 0;
  let liveVideosCount = 0;
  let liveTotalMinutes = 0;

  for (const course of courses) {
    const m = getCourseRealMetrics(course);
    if (m.isLive) {
      liveCoursesCount += 1;
      liveVideosCount += m.uploadedVideoCount;
      liveTotalMinutes += m.uploadedMinutes;
    }
  }

  return {
    liveCoursesCount,
    upcomingCoursesCount: Math.max(0, courses.length - liveCoursesCount),
    liveVideosCount,
    liveTotalMinutes,
    totalDurationLabelAr: formatRealDuration(liveTotalMinutes, true),
    totalDurationLabelEn: formatRealDuration(liveTotalMinutes, false),
  };
}
