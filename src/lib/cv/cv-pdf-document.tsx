/* eslint-disable jsx-a11y/alt-text */
import React from "react";
import {
  Document,
  Font,
  Image,
  Link,
  Page,
  StyleSheet,
  Text,
  View,
} from "@react-pdf/renderer";
import type { ExecutiveCvViewModel } from "./cv-data-builder";
import { withBasePath } from "@/lib/base-path";

const PALETTE = {
  pearl: "#F9FBFF",
  white: "#FFFFFF",
  navy: "#071F49",
  navyDeep: "#051536",
  royal: "#1250C2",
  royalSoft: "#E9F0FC",
  ink: "#17243A",
  muted: "#4F6486",
  silverLine: "#CBD7EA",
  silverBg: "#EEF3FA",
};

let fontsRegistered = false;

export function ensureCvPdfFontsRegistered(baseOrigin?: string) {
  if (fontsRegistered) return;

  const resolveFontPath = (file: string) => {
    const fontPath = withBasePath(`/fonts/${file}`);
    if (baseOrigin) return `${baseOrigin}${fontPath}`;
    if (typeof window !== "undefined") {
      return `${window.location.origin}${fontPath}`;
    }
    return `d:/ahmedelgarhy/public/fonts/${file}`;
  };

  Font.register({
    family: "Cairo",
    fonts: [
      { src: resolveFontPath("Cairo-Regular.ttf"), fontWeight: 400 },
      { src: resolveFontPath("Cairo-SemiBold.ttf"), fontWeight: 600 },
      { src: resolveFontPath("Cairo-Bold.ttf"), fontWeight: 700 },
    ],
  });

  Font.register({
    family: "Inter",
    fonts: [
      { src: resolveFontPath("Inter-Regular.ttf"), fontWeight: 400 },
      { src: resolveFontPath("Inter-SemiBold.ttf"), fontWeight: 600 },
      { src: resolveFontPath("Inter-Bold.ttf"), fontWeight: 700 },
    ],
  });

  Font.registerHyphenationCallback((word) => [word]);
  fontsRegistered = true;
}

/**
 * Prevents BiDi parenthesis mirroring and `+` prefix flipping inside RTL Arabic text runs.
 */
function stabilizeBidiText(text: string, isRtl: boolean): string {
  if (!isRtl || !text) return text;
  let out = text.replace(/(\d+)\+/g, "\u200E$1+\u200E");
  // Protect Latin/digit parenthetical phrases (including one level of inner parentheses)
  out = out.replace(
    /\((?:[^()\u0600-\u06FF]|\([^()\u0600-\u06FF]*\))+\)/g,
    (match) => `\u200E${match}\u200E`
  );
  return out;
}

const styles = StyleSheet.create({
  page: {
    backgroundColor: PALETTE.pearl,
    paddingTop: 24,
    paddingBottom: 40,
    paddingHorizontal: 32,
    color: PALETTE.ink,
  },
  // 1. Cover Header Band
  coverCard: {
    backgroundColor: PALETTE.navyDeep,
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
    borderBottomWidth: 3,
    borderBottomColor: PALETTE.royal,
  },
  coverRowRtl: {
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 15,
  },
  coverRowLtr: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
  },
  portraitBox: {
    width: 98,
    height: 114,
    borderRadius: 10,
    overflow: "hidden",
    borderWidth: 2,
    borderColor: "#8FAEE4",
    backgroundColor: PALETTE.pearl,
  },
  portraitImage: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },
  coverContent: {
    flex: 1,
  },
  eyebrowBadge: {
    backgroundColor: "rgba(18, 80, 194, 0.35)",
    borderWidth: 1,
    borderColor: "rgba(143, 174, 228, 0.5)",
    borderRadius: 99,
    paddingVertical: 2.5,
    paddingHorizontal: 10,
    marginBottom: 5,
    alignSelf: "flex-start",
  },
  eyebrowBadgeRtl: {
    alignSelf: "flex-end",
  },
  eyebrowText: {
    color: "#DDE9FF",
    fontSize: 8,
    fontWeight: 700,
  },
  coverName: {
    color: PALETTE.white,
    fontSize: 22,
    fontWeight: 700,
    lineHeight: 1.18,
    marginBottom: 2,
  },
  coverSecondaryName: {
    color: "#B4CCF5",
    fontSize: 10,
    fontWeight: 600,
    marginBottom: 4,
  },
  coverHeadline: {
    color: "#EFF4FF",
    fontSize: 10.2,
    fontWeight: 600,
    lineHeight: 1.35,
    marginBottom: 7,
  },
  coverLinksRowRtl: {
    flexDirection: "row-reverse",
    flexWrap: "wrap",
    gap: 10,
    borderTopWidth: 1,
    borderTopColor: "rgba(180, 204, 245, 0.25)",
    paddingTop: 6,
  },
  coverLinksRowLtr: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    borderTopWidth: 1,
    borderTopColor: "rgba(180, 204, 245, 0.25)",
    paddingTop: 6,
  },
  coverLinkItem: {
    color: "#DCE8FF",
    fontSize: 8.4,
    fontWeight: 600,
    textDecoration: "none",
  },
  // Stats Strip
  statsGridRtl: {
    flexDirection: "row-reverse",
    gap: 8,
    marginBottom: 10,
  },
  statsGridLtr: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 10,
  },
  statBox: {
    flex: 1,
    backgroundColor: PALETTE.white,
    borderWidth: 1,
    borderColor: PALETTE.silverLine,
    borderTopWidth: 2,
    borderTopColor: PALETTE.royal,
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 8,
  },
  statValue: {
    color: PALETTE.navy,
    fontSize: 14,
    fontWeight: 700,
  },
  statLabel: {
    color: PALETTE.muted,
    fontSize: 7.8,
    fontWeight: 600,
    marginTop: 1,
  },
  // Section Heading (Protected against orphans via minPresenceAhead)
  sectionHeaderWrap: {
    marginTop: 9,
    marginBottom: 5,
    borderBottomWidth: 1.5,
    borderBottomColor: PALETTE.royal,
    paddingBottom: 3.5,
  },
  sectionHeaderRowRtl: {
    flexDirection: "row-reverse",
    alignItems: "center",
    justifyContent: "space-between",
  },
  sectionHeaderRowLtr: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  sectionNumber: {
    color: PALETTE.royal,
    fontSize: 9.2,
    fontWeight: 700,
    backgroundColor: PALETTE.royalSoft,
    paddingVertical: 2,
    paddingHorizontal: 7,
    borderRadius: 4,
  },
  sectionTitle: {
    color: PALETTE.navy,
    fontSize: 12.2,
    fontWeight: 700,
  },
  // Cards & Typography
  card: {
    backgroundColor: PALETTE.white,
    borderWidth: 1,
    borderColor: PALETTE.silverLine,
    borderRadius: 8,
    padding: 8.5,
    marginBottom: 5.5,
  },
  cardRoyalAccentRtl: {
    borderRightWidth: 3,
    borderRightColor: PALETTE.royal,
  },
  cardRoyalAccentLtr: {
    borderLeftWidth: 3,
    borderLeftColor: PALETTE.royal,
  },
  twoColRtl: {
    flexDirection: "row-reverse",
    gap: 8,
  },
  twoColLtr: {
    flexDirection: "row",
    gap: 8,
  },
  colHalf: {
    flex: 1,
  },
  bodyText: {
    fontSize: 9.2,
    lineHeight: 1.44,
    color: PALETTE.ink,
  },
  mutedText: {
    fontSize: 8.3,
    lineHeight: 1.38,
    color: PALETTE.muted,
  },
  subCardTitle: {
    fontSize: 10.1,
    fontWeight: 700,
    color: PALETTE.navy,
    marginBottom: 1.5,
  },
  subCardMeta: {
    fontSize: 8.3,
    fontWeight: 600,
    color: PALETTE.royal,
    marginBottom: 3,
  },
  periodBadge: {
    fontSize: 7.7,
    fontWeight: 700,
    color: PALETTE.navy,
    backgroundColor: PALETTE.silverBg,
    borderWidth: 1,
    borderColor: PALETTE.silverLine,
    paddingVertical: 2,
    paddingHorizontal: 7,
    borderRadius: 99,
  },
  bulletRowRtl: {
    flexDirection: "row-reverse",
    alignItems: "flex-start",
    gap: 5,
    marginTop: 2,
  },
  bulletRowLtr: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 5,
    marginTop: 2,
  },
  bulletDot: {
    width: 4,
    height: 4,
    borderRadius: 99,
    backgroundColor: PALETTE.royal,
    marginTop: 4.5,
  },
  bulletText: {
    flex: 1,
    fontSize: 8.6,
    lineHeight: 1.38,
    color: PALETTE.ink,
  },
  chipsWrapRtl: {
    flexDirection: "row-reverse",
    flexWrap: "wrap",
    gap: 3.5,
    marginTop: 4,
  },
  chipsWrapLtr: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 3.5,
    marginTop: 4,
  },
  chip: {
    backgroundColor: PALETTE.silverBg,
    borderWidth: 1,
    borderColor: PALETTE.silverLine,
    borderRadius: 4,
    paddingVertical: 1.8,
    paddingHorizontal: 5.5,
    fontSize: 7.7,
    fontWeight: 600,
    color: PALETTE.navy,
  },
  skillRowRtl: {
    flexDirection: "row-reverse",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 8,
    marginBottom: 2,
  },
  skillRowLtr: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 8,
    marginBottom: 2,
  },
  progressTrack: {
    height: 3.8,
    backgroundColor: PALETTE.silverBg,
    borderRadius: 99,
    overflow: "hidden",
    marginBottom: 4,
  },
  progressFill: {
    height: 3.8,
    backgroundColor: PALETTE.royal,
    borderRadius: 99,
  },
  linkText: {
    fontSize: 8.4,
    fontWeight: 600,
    color: PALETTE.royal,
    textDecoration: "underline",
  },
  // Running Page Footer
  footerBar: {
    position: "absolute",
    bottom: 14,
    left: 32,
    right: 32,
    borderTopWidth: 1,
    borderTopColor: PALETTE.silverLine,
    paddingTop: 5,
    justifyContent: "space-between",
    alignItems: "center",
  },
  footerText: {
    fontSize: 7.7,
    color: PALETTE.muted,
    fontWeight: 600,
  },
});

interface ExecutiveCvPdfDocumentProps {
  cv: ExecutiveCvViewModel;
  portraitDataUrl: string;
}

function SectionHeading({
  number,
  title,
  isRtl,
  minPresenceAhead = 96,
}: {
  number: string;
  title: string;
  isRtl: boolean;
  minPresenceAhead?: number;
}) {
  return (
    <View style={styles.sectionHeaderWrap} minPresenceAhead={minPresenceAhead}>
      <View style={isRtl ? styles.sectionHeaderRowRtl : styles.sectionHeaderRowLtr}>
        <Text style={styles.sectionTitle}>{stabilizeBidiText(title, isRtl)}</Text>
        <Text style={styles.sectionNumber}>{number}</Text>
      </View>
    </View>
  );
}

export function ExecutiveCvPdfDocument({
  cv,
  portraitDataUrl,
}: ExecutiveCvPdfDocumentProps) {
  const isRtl = cv.dir === "rtl";
  const fontFamily = isRtl ? "Cairo" : "Inter";
  const dirStyle = {
    direction: cv.dir,
    textAlign: (isRtl ? "right" : "left") as "right" | "left",
    fontFamily,
  };
  const bidi = (txt: string) => stabilizeBidiText(txt, isRtl);

  const L = {
    summary: isRtl ? "الملخص التنفيذي وفلسفة القيادة" : "Executive Summary & Leadership Philosophy",
    adminHighlights: isRtl ? "أبرز المسارات الإدارية والقطاعية" : "Administrative & Sector Governance",
    philosophy: isRtl ? "فلسفة العمل" : "Work Philosophy",
    leadership: isRtl ? "القيادة وإدارة الفرق" : "Team & Executive Leadership",
    experience: isRtl ? "الخبرات المهنية والقيادية" : "Professional & Leadership Experience",
    skills: isRtl ? "المهارات الأساسية والتخصصات (14 تخصصًا)" : "Core Skills & 14 Integrated Specializations",
    projects: isRtl ? "المشاريع والمنصات ونموذج التنفيذ" : "Digital Platforms, Projects & Execution Model",
    publishedProjectsTitle: isRtl ? "المشروعات المنشورة والمعتمدة" : "Verified Published Projects",
    operatingModelTitle: isRtl ? "منهجية التنفيذ الاستراتيجي والتقني (4 مراحل)" : "4-Phase Strategic & Technical Delivery Model",
    platformTitle: isRtl ? "المنظومة الرقمية والمنصة التنفيذية الرسمية" : "Verified Executive Digital Ecosystem",
    credentials: isRtl ? "المؤهلات الأكاديمية والشهادات والتدريب واللغات" : "Education, Certifications, Training & Languages",
    tools: isRtl ? "منظومة الأدوات والتقنيات المستخدمة" : "Verified Tools & Technology Stack",
    contact: isRtl ? "بيانات التواصل والروابط الرسمية القابلة للنقر" : "Direct Contact & Clickable Ecosystem Links",
    updatedPrefix: isRtl ? "تاريخ التحديث:" : "Updated:",
    liveProfileNote: isRtl
      ? "تم توليد هذه السيرة الذاتية تلقائيًا من أحدث البيانات الموثقة على"
      : "Dynamically generated from live verified data on",
  };

  return (
    <Document
      title={`${cv.namePrimary} — Executive CV (${cv.locale.toUpperCase()})`}
      author="Ahmed Elgarhy"
      subject={cv.headline}
      keywords="Ahmed Elgarhy, Marketing Director, Full-Stack Engineer, UI/UX, Business Development, AI"
      language={cv.locale}
    >
      <Page size="A4" style={[styles.page, { fontFamily }]}>
        {/* 1. EXECUTIVE COVER BANNER */}
        <View style={styles.coverCard} wrap={false}>
          <View style={isRtl ? styles.coverRowRtl : styles.coverRowLtr}>
            <View style={styles.portraitBox}>
              <Image src={portraitDataUrl} style={styles.portraitImage} />
            </View>

            <View style={styles.coverContent}>
              <View style={[styles.eyebrowBadge, isRtl ? styles.eyebrowBadgeRtl : {}]}>
                <Text style={[styles.eyebrowText, dirStyle]}>{bidi(cv.yearsBadge)}</Text>
              </View>

              <Text style={[styles.coverName, dirStyle]}>{cv.namePrimary}</Text>
              <Text
                style={[
                  styles.coverSecondaryName,
                  {
                    fontFamily: isRtl ? "Inter" : "Cairo",
                    direction: isRtl ? "ltr" : "rtl",
                    textAlign: isRtl ? "right" : "left",
                  },
                ]}
              >
                {cv.nameSecondary}
              </Text>
              <Text style={[styles.coverHeadline, dirStyle]}>{bidi(cv.headline)}</Text>

              <View style={isRtl ? styles.coverLinksRowRtl : styles.coverLinksRowLtr}>
                <Link src={`mailto:${cv.email}`} style={styles.coverLinkItem}>
                  {cv.email}
                </Link>
                <Link src={cv.domain} style={styles.coverLinkItem}>
                  {cv.domain.replace(/^https?:\/\//, "")}
                </Link>
                <Link src={`${cv.domain}/portfolio`} style={styles.coverLinkItem}>
                  {isRtl ? "معرض الأعمال" : "Portfolio"}
                </Link>
                <Link src={`${cv.domain}/contact`} style={styles.coverLinkItem}>
                  {isRtl ? "تواصل مباشر" : "Direct Contact"}
                </Link>
              </View>
            </View>
          </View>
        </View>

        {/* VERIFIED EXECUTIVE KPI METRICS */}
        <View style={isRtl ? styles.statsGridRtl : styles.statsGridLtr} wrap={false}>
          {cv.stats.map((st) => (
            <View key={st.id} style={styles.statBox}>
              <Text
                style={[
                  styles.statValue,
                  {
                    fontFamily: "Inter",
                    direction: "ltr",
                    textAlign: isRtl ? "right" : "left",
                  },
                ]}
              >
                {st.value}
              </Text>
              <Text style={[styles.statLabel, dirStyle]}>{bidi(st.label)}</Text>
            </View>
          ))}
        </View>

        {/* 2. EXECUTIVE SUMMARY & LEADERSHIP PHILOSOPHY */}
        <SectionHeading number="01" title={L.summary} isRtl={isRtl} minPresenceAhead={115} />

        <View
          style={[
            styles.card,
            isRtl ? styles.cardRoyalAccentRtl : styles.cardRoyalAccentLtr,
          ]}
          wrap={false}
        >
          <Text
            style={[
              styles.bodyText,
              { fontWeight: 700, color: PALETTE.navy, marginBottom: 3.5 },
              dirStyle,
            ]}
          >
            {bidi(cv.executiveSummary)}
          </Text>
          <Text style={[styles.bodyText, dirStyle]}>{bidi(cv.aboutStory)}</Text>
        </View>

        <View style={isRtl ? styles.twoColRtl : styles.twoColLtr} wrap={false}>
          <View style={[styles.card, styles.colHalf]}>
            <Text style={[styles.subCardTitle, dirStyle]}>{L.philosophy}</Text>
            <Text style={[styles.mutedText, dirStyle]}>{bidi(cv.workPhilosophy)}</Text>
          </View>
          <View style={[styles.card, styles.colHalf]}>
            <Text style={[styles.subCardTitle, dirStyle]}>{L.leadership}</Text>
            <Text style={[styles.mutedText, dirStyle]}>{bidi(cv.leadershipNote)}</Text>
          </View>
        </View>

        <View style={styles.card} wrap={false}>
          <Text style={[styles.subCardTitle, dirStyle]}>{L.adminHighlights}</Text>
          {cv.administrativeHighlights.map((item, idx) => (
            <View key={idx} style={isRtl ? styles.bulletRowRtl : styles.bulletRowLtr}>
              <View style={styles.bulletDot} />
              <Text style={[styles.bulletText, dirStyle]}>{bidi(item)}</Text>
            </View>
          ))}
        </View>

        {/* 3. PROFESSIONAL & EXECUTIVE EXPERIENCE */}
        <SectionHeading number="02" title={L.experience} isRtl={isRtl} minPresenceAhead={110} />

        {cv.experiences.map((exp) => (
          <View
            key={exp.id}
            style={[
              styles.card,
              isRtl ? styles.cardRoyalAccentRtl : styles.cardRoyalAccentLtr,
            ]}
            wrap={false}
          >
            <View
              style={
                isRtl
                  ? {
                      flexDirection: "row-reverse",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      gap: 8,
                    }
                  : {
                      flexDirection: "row",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      gap: 8,
                    }
              }
            >
              <View style={{ flex: 1 }}>
                <Text style={[styles.subCardTitle, dirStyle]}>{bidi(exp.title)}</Text>
                <Text style={[styles.subCardMeta, dirStyle]}>
                  {bidi(exp.organization)} • {bidi(exp.categoryLabel)}
                </Text>
              </View>
              <Text style={styles.periodBadge}>{bidi(exp.period)}</Text>
            </View>

            <Text style={[styles.mutedText, { color: PALETTE.ink, marginBottom: 3.5 }, dirStyle]}>
              {bidi(exp.summary)}
            </Text>

            {exp.responsibilities.map((line, idx) => (
              <View key={idx} style={isRtl ? styles.bulletRowRtl : styles.bulletRowLtr}>
                <View style={styles.bulletDot} />
                <Text style={[styles.bulletText, dirStyle]}>{bidi(line)}</Text>
              </View>
            ))}
          </View>
        ))}

        {/* 4. CORE & TECHNICAL SKILLS + 14 SPECIALIZATIONS */}
        <SectionHeading number="03" title={L.skills} isRtl={isRtl} minPresenceAhead={110} />

        <View
          style={{
            flexDirection: isRtl ? "row-reverse" : "row",
            flexWrap: "wrap",
            gap: 7,
            marginBottom: 5.5,
          }}
        >
          {cv.skillGroups.map((group) => (
            <View
              key={group.key}
              style={[styles.card, { width: "48.8%", marginBottom: 0 }]}
              wrap={false}
            >
              <Text style={[styles.subCardTitle, { color: PALETTE.royal, marginBottom: 4 }, dirStyle]}>
                {bidi(group.label)}
              </Text>
              {group.items.map((sk) => (
                <View key={sk.id} style={{ marginBottom: 3.5 }}>
                  <View style={isRtl ? styles.skillRowRtl : styles.skillRowLtr}>
                    <Text
                      style={[
                        styles.mutedText,
                        { flex: 1, fontWeight: 700, color: PALETTE.navy },
                        dirStyle,
                      ]}
                    >
                      {bidi(sk.name)}
                    </Text>
                    <Text
                      style={[
                        styles.mutedText,
                        { fontFamily: "Inter", fontWeight: 700, color: PALETTE.royal },
                      ]}
                    >
                      {sk.level}%
                    </Text>
                  </View>
                  <View style={styles.progressTrack}>
                    <View
                      style={[
                        styles.progressFill,
                        { width: `${Math.min(100, Math.max(10, sk.level))}%` },
                      ]}
                    />
                  </View>
                </View>
              ))}
            </View>
          ))}
        </View>

        <View style={styles.card} wrap={false}>
          <Text style={[styles.subCardTitle, dirStyle]}>
            {bidi(
              isRtl ? "التخصصات المعتمدة (14 تخصصًا متكاملًا)" : "All 14 Core Disciplines"
            )}
          </Text>
          <View style={isRtl ? styles.chipsWrapRtl : styles.chipsWrapLtr}>
            {cv.specializations.map((spec) => (
              <Link
                key={spec.id}
                src={spec.href}
                style={[styles.chip, { textDecoration: "none" }]}
              >
                {bidi(spec.title)}
              </Link>
            ))}
          </View>
        </View>

        {/* 5. PROJECTS, PLATFORMS & VERIFIED STRATEGIC ACHIEVEMENTS */}
        <SectionHeading number="04" title={L.projects} isRtl={isRtl} minPresenceAhead={105} />

        {cv.projects.length > 0 && (
          <View style={{ marginBottom: 4 }}>
            <Text style={[styles.subCardMeta, dirStyle]}>{L.publishedProjectsTitle}</Text>
            {cv.projects.map((proj) => (
              <View key={proj.id} style={styles.card} wrap={false}>
                <View
                  style={
                    isRtl
                      ? {
                          flexDirection: "row-reverse",
                          justifyContent: "space-between",
                          alignItems: "center",
                          gap: 8,
                        }
                      : {
                          flexDirection: "row",
                          justifyContent: "space-between",
                          alignItems: "center",
                          gap: 8,
                        }
                  }
                >
                  <Text style={[styles.subCardTitle, dirStyle]}>{bidi(proj.title)}</Text>
                  <Text style={styles.periodBadge}>{bidi(proj.category)}</Text>
                </View>
                <Text style={[styles.bodyText, { marginBottom: 3 }, dirStyle]}>
                  {bidi(proj.summary)}
                </Text>
                {proj.results.map((res, rIdx) => (
                  <View key={rIdx} style={isRtl ? styles.bulletRowRtl : styles.bulletRowLtr}>
                    <View style={styles.bulletDot} />
                    <Text style={[styles.bulletText, dirStyle]}>{bidi(res)}</Text>
                  </View>
                ))}
                <View style={{ marginTop: 4, alignItems: isRtl ? "flex-end" : "flex-start" }}>
                  <Link src={proj.url} style={styles.linkText}>
                    {proj.url}
                  </Link>
                </View>
              </View>
            ))}
          </View>
        )}

        <View
          style={[
            styles.card,
            isRtl ? styles.cardRoyalAccentRtl : styles.cardRoyalAccentLtr,
          ]}
          wrap={false}
        >
          <Text style={[styles.subCardTitle, dirStyle]}>{L.platformTitle}</Text>
          <Text style={[styles.bodyText, { marginBottom: 3.5 }, dirStyle]}>
            {bidi(
              isRtl
                ? "تصميم وهندسة وبناء المنصة التنفيذية الشاملة Ahmed Elgarhy.com ثنائية اللغة (RTL/LTR) بنظام إدارة محتوى وبوابة عملاء وتحكم متكامل."
                : "Designed and engineered the bilingual (RTL/LTR) Ahmed Elgarhy.com Executive Digital Ecosystem with full CMS, Client Portal, and Analytics."
            )}
          </Text>
          {cv.strengths.map((str, i) => (
            <View key={i} style={isRtl ? styles.bulletRowRtl : styles.bulletRowLtr}>
              <View style={styles.bulletDot} />
              <Text style={[styles.bulletText, dirStyle]}>{bidi(str)}</Text>
            </View>
          ))}
        </View>

        <View style={styles.card} wrap={false}>
          <Text style={[styles.subCardTitle, dirStyle]}>{bidi(L.operatingModelTitle)}</Text>
          <View
            style={{
              flexDirection: isRtl ? "row-reverse" : "row",
              flexWrap: "wrap",
              gap: 6,
              marginTop: 4,
            }}
          >
            {cv.operatingModel.map((phase) => (
              <View
                key={phase.step}
                style={{
                  width: "48.8%",
                  backgroundColor: PALETTE.pearl,
                  borderWidth: 1,
                  borderColor: PALETTE.silverLine,
                  borderRadius: 6,
                  padding: 6.5,
                }}
              >
                <Text style={[styles.subCardMeta, { marginBottom: 1.5 }, dirStyle]}>
                  {phase.step} — {bidi(phase.title)}
                </Text>
                <Text style={[styles.mutedText, dirStyle]}>{bidi(phase.description)}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* 6. EDUCATION, CERTIFICATIONS, TRAINING & LANGUAGES */}
        <SectionHeading number="05" title={L.credentials} isRtl={isRtl} minPresenceAhead={110} />

        <View
          style={{
            flexDirection: isRtl ? "row-reverse" : "row",
            gap: 7,
            marginBottom: 5.5,
          }}
          wrap={false}
        >
          {cv.certifications.map((cert) => (
            <View key={cert.id} style={[styles.card, { flex: 1, marginBottom: 0 }]}>
              <Text style={[styles.subCardMeta, dirStyle]}>{bidi(cert.typeLabel)}</Text>
              <Text style={[styles.subCardTitle, dirStyle]}>{bidi(cert.title)}</Text>
              <Text
                style={[
                  styles.mutedText,
                  { fontWeight: 700, color: PALETTE.navy, marginBottom: 2.5 },
                  dirStyle,
                ]}
              >
                {bidi(cert.issuer)}
              </Text>
              <Text style={[styles.mutedText, dirStyle]}>{bidi(cert.description)}</Text>
            </View>
          ))}
        </View>

        <View style={isRtl ? styles.twoColRtl : styles.twoColLtr} wrap={false}>
          <View style={[styles.card, { flex: 1.45 }]}>
            <Text style={[styles.subCardTitle, dirStyle]}>
              {isRtl ? "البرامج التدريبية والكوتشنج" : "Certified Training & Coaching Programs"}
            </Text>
            {cv.training.map((prog) => (
              <View key={prog.id} style={{ marginTop: 4 }}>
                <Text style={[styles.subCardMeta, { marginBottom: 1 }, dirStyle]}>
                  {bidi(prog.title)} • {bidi(prog.institution)}
                </Text>
                <Text style={[styles.mutedText, dirStyle]}>{bidi(prog.description)}</Text>
              </View>
            ))}
          </View>

          <View style={[styles.card, { flex: 0.9 }]}>
            <Text style={[styles.subCardTitle, dirStyle]}>
              {isRtl ? "اللغات" : "Languages"}
            </Text>
            {cv.languages.map((lang) => (
              <View key={lang.id} style={{ marginTop: 4 }}>
                <View style={isRtl ? styles.skillRowRtl : styles.skillRowLtr}>
                  <Text style={[styles.mutedText, { fontWeight: 700, color: PALETTE.navy }, dirStyle]}>
                    {bidi(lang.name)}
                  </Text>
                  <Text style={[styles.mutedText, { color: PALETTE.royal, fontWeight: 600 }, dirStyle]}>
                    {bidi(lang.level)}
                  </Text>
                </View>
                <View style={styles.progressTrack}>
                  <View
                    style={[
                      styles.progressFill,
                      { width: `${Math.min(100, Math.max(10, lang.proficiency))}%` },
                    ]}
                  />
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* 7. TOOLS & TECHNOLOGY STACK */}
        <SectionHeading number="06" title={L.tools} isRtl={isRtl} minPresenceAhead={100} />

        <View
          style={{
            flexDirection: isRtl ? "row-reverse" : "row",
            flexWrap: "wrap",
            gap: 7,
          }}
        >
          {cv.toolGroups.map((group) => (
            <View
              key={group.id}
              style={[styles.card, { width: "48.8%", marginBottom: 0 }]}
              wrap={false}
            >
              <Text style={[styles.subCardTitle, { fontSize: 9.4, color: PALETTE.royal }, dirStyle]}>
                {bidi(group.title)}
              </Text>
              <View style={isRtl ? styles.chipsWrapRtl : styles.chipsWrapLtr}>
                {group.items.map((tool) => (
                  <Text key={tool} style={styles.chip}>
                    {tool}
                  </Text>
                ))}
              </View>
            </View>
          ))}
        </View>

        {/* 8. DIRECT CONTACT & CLICKABLE LINKS */}
        <SectionHeading number="07" title={L.contact} isRtl={isRtl} minPresenceAhead={90} />

        <View
          style={[
            styles.card,
            isRtl ? styles.cardRoyalAccentRtl : styles.cardRoyalAccentLtr,
          ]}
          wrap={false}
        >
          <View
            style={{
              flexDirection: isRtl ? "row-reverse" : "row",
              flexWrap: "wrap",
              gap: 8,
            }}
          >
            {cv.contacts.map((c) => (
              <View key={c.id} style={{ width: "47.5%", marginBottom: 2 }}>
                <Text style={[styles.mutedText, { fontWeight: 700, color: PALETTE.navy }, dirStyle]}>
                  {bidi(c.label)}
                </Text>
                <View style={{ alignItems: isRtl ? "flex-end" : "flex-start" }}>
                  <Link src={c.href} style={styles.linkText}>
                    {c.value}
                  </Link>
                </View>
              </View>
            ))}
          </View>
          <Text style={[styles.mutedText, { marginTop: 4 }, dirStyle]}>
            {L.liveProfileNote} {cv.domain.replace(/^https?:\/\//, "")}
          </Text>
        </View>

        {/* FIXED RUNNING FOOTER WITH PAGE NUMBERING & UPDATE DATE */}
        <View
          fixed
          style={[
            styles.footerBar,
            { flexDirection: isRtl ? "row-reverse" : "row" },
          ]}
        >
          <Text style={[styles.footerText, dirStyle]}>
            {cv.namePrimary} • {cv.domain.replace(/^https?:\/\//, "")} • {L.updatedPrefix}{" "}
            {cv.generatedDateLabel}
          </Text>
          <Text
            style={[styles.footerText, dirStyle]}
            render={({ pageNumber, totalPages }) =>
              isRtl
                ? `صفحة ${pageNumber} من ${totalPages}`
                : `Page ${pageNumber} of ${totalPages}`
            }
          />
        </View>
      </Page>
    </Document>
  );
}
