import Image from "next/image";
import Link from "next/link";
import penguinShirts from "../public/penguin_shirts.png";
import { cn } from "./utils/utils";

type SectionProps = {
  id?: string;
  title: string;
  className?: string;
  children: React.ReactNode;
};

function Section({ id, title, className, children }: SectionProps) {
  return (
    <section id={id} className="mt-12 md:mt-16 scroll-mt-16">
      <h2 className="text-xl md:text-2xl font-bold mb-4 border-b border-slate-800 pb-2">
        {title}
      </h2>
      <div className={cn("space-y-3 text-sm md:text-base leading-relaxed text-slate-200", className)}>
        {children}
      </div>
    </section>
  );
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-slate-700 px-2.5 py-0.5 text-xs font-medium text-slate-200">
      {children}
    </span>
  );
}

function ExternalLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noreferrer"
      className="underline underline-offset-4 decoration-slate-500 hover:decoration-slate-300"
    >
      {children}
    </Link>
  );
}

function TopNav() {
  return (
    <nav className="fixed top-0 inset-x-0 z-30 border-b border-slate-800 bg-slate-950/60 backdrop-blur-md">
      <div className="mx-auto max-w-3xl px-4 py-3 flex items-center justify-between text-xs md:text-sm text-slate-200">
        {/* 왼쪽 로고/타이틀 느낌 */}
        <span className="font-semibold tracking-[0.2em] uppercase text-slate-400">
         타이틀 자리
        </span>

        {/* 오른쪽 섹션 이동 메뉴 */}
        <div className="flex flex-wrap gap-3">
          <a href="#profile" className="hover:text-sky-400">
            프로필
          </a>
          <a href="#skills" className="hover:text-sky-400">
            기술
          </a>
          <a href="#experience" className="hover:text-sky-400">
            경력
          </a>
          <a href="#projects" className="hover:text-sky-400">
            프로젝트
          </a>
          <a href="#education" className="hover:text-sky-400">
            교육
          </a>
        </div>
      </div>
    </nav>
  );
}

export default function Page() {
  return (
    <>
      <TopNav />
      <div className="h-4"/>
      {/* 상단 헤더 / 네비게이션 */}
      <header className="flex-col items-start gap-4">
        <div className="flex justify-between">
          <div >
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
              Portfolio
            </p>
            <h1 className="mt-2 text-3xl md:text-4xl font-bold">
              안녕하세요, <span className="text-sky-400">성장</span>하는 개발자 <span className="text-sky-400">방승현</span>입니다.
              <br/><br/>
              내용은 GPT가 지맘대로 썼으니<br/> 형식만 보시면 됩니다.
            </h1>
            <p className="mt-3 text-sm md:text-base text-slate-300">
              프론트엔드와 백엔드를 모두 경험해본 소프트웨어학과 학생입니다.
              <br />
              React / Next.js / Vue.js 기반 웹 개발과 Spring Boot / Django를
              활용한 서버 개발을 즐겨 합니다.
            </p>
          </div>

          <nav className="flex flex-col items-end gap-1 text-xs md:text-sm text-slate-300">
            <ExternalLink href="https://github.com/HypePenguin">
              GitHub
            </ExternalLink>
            <ExternalLink href="https://blog.naver.com/gasidori">
              Blog
            </ExternalLink>
            <ExternalLink href="https://www.linkedin.com">
              LinkedIn
            </ExternalLink>
          </nav>
        </div>
        
        {/* 소개 문단 */}
        <section className="mt-8 text-sm md:text-base leading-relaxed text-slate-200 space-y-2">
          <p>
            저는 UI 개발뿐만 아니라 프로젝트 구조 설계, 배포 파이프라인 구성,
            성능 최적화까지{" "}
            <span className="font-semibold">서비스 전체 흐름</span>에 관심이
            많은 개발자입니다.
          </p>
          <p>
            교내 웹 개발 동아리와 산학협력 프로젝트, 스타트업 인턴 경험을 통해
            기획 단계부터 개발, 배포, 운영까지 전 과정을 경험했습니다. 특히
            대시보드, 예약 시스템, 에너지 사용량 분석 서비스 등{" "}
            <span className="font-semibold">데이터 기반 웹 서비스</span>에
            강점을 가지고 있습니다.
          </p>
          <p>
            주어진 일만 처리하는 것보다, 불편함을 발견하면 직접 문제를 정의하고
            해결책을 제안하는 방식을 선호합니다. 코드 품질과 협업 프로세스에
            관심이 많아, 문서화와 코드리뷰를 통해 함께 성장하는 환경을 만들고자
            합니다.
          </p>
        </section>
      </header>


      {/* 프로필 */}
      <Section id="profile" title="프로필" className="flex gap-8">
        <Image src={penguinShirts} alt="penguin_on_shirts" 
          width={96}
        />

        <ul className="space-y-1">
          <li>이름: 방승현</li>
          <li>소속: 성균관대학교 소프트웨어학과</li>
          <li>이메일: gasidori@naver.com</li>
          <li>
            GitHub:{" "}
            <ExternalLink href="https://github.com/HypePenguin">
              @HypePenguin의 깃허브
            </ExternalLink>
          </li>
          <li>
            기술 블로그:{" "}
            <ExternalLink href="https://www.youtube.com/">
              없음
            </ExternalLink>
          </li>
        </ul>
      </Section>

      {/* 기술 */}
      <Section id="skills" title="기술">
        <ul className="list-disc list-inside space-y-1">
          <li>
            <span className="font-semibold">Frontend</span> – React, Next.js,
            Vue.js, TypeScript, JavaScript, Tailwind CSS, Shadcn UI
          </li>
          <li>
            <span className="font-semibold">Backend</span> – Spring Boot,
            Django, Express, REST API 설계
          </li>
          <li>
            <span className="font-semibold">DB & Infra</span> – MySQL, MariaDB,
            PostgreSQL, ORM / MyBatis, Vercel, Docker 기초
          </li>
          <li>
            <span className="font-semibold">CS & 기타</span> – 자료구조,
            알고리즘, 운영체제 기초, Git / GitHub 협업, 테스트·리팩토링 경험
          </li>
        </ul>
      </Section>

      {/* 경력 / 활동 (예시) */}
      <Section id="experience" title="경력 & 주요 경험">
        <div className="space-y-6">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-semibold">PuzzleAI 인턴 – 에너지 관리 대시보드</h3>
              <Badge>Frontend & Backend</Badge>
              <span className="text-xs text-slate-400">2025. 07 ~ 2025. 08</span>
            </div>
            <p className="mt-2">
              Vue.js + Spring Boot + MyBatis 기반의 에너지 사용량 대시보드
              기능을 개발했습니다. 시간별/일별 사용량 차트, 엑셀 업로드, 이미지
              기반 에너지 흐름도 등의 기능을 구현하며 실무적인 데이터 처리와
              화면 설계를 경험했습니다.
            </p>
            <p className="mt-1 text-slate-300">
              복잡한 SQL 쿼리와 백엔드 로직을 분석하여, 프론트엔드에서
              사용하기 쉬운 형태로 API를 정리하고 문서화하는 데 집중했습니다.
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Tech stack: Vue.js, Pinia, ApexCharts, Spring Boot, MyBatis,
              MariaDB
            </p>
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-semibold">스꾸딩 – 코드당 플랫폼 개발</h3>
              <Badge>동아리 프로젝트</Badge>
              <span className="text-xs text-slate-400">2024. 09 ~ 활동중</span>
            </div>
            <p className="mt-2">
              교내 알고리즘 대회 플랫폼 &quot;코드당&quot;의 프론트엔드 개발에
              참여하여, 리더보드, 문제 목록, 대회 관리 기능 등을 구현하고
              유지보수했습니다. 실제 학생들이 사용하는 서비스라서 사용성,
              안정성, 성능을 함께 고려하며 개발했습니다.
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Tech stack: Next.js, TypeScript, React Query, Tailwind CSS
            </p>
          </div>
        </div>
      </Section>

      {/* 프로젝트 */}
      <Section id="projects" title="프로젝트 개요">
        <div className="space-y-6">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-semibold">
                바(Bar) 예약 & 웨이팅 관리 서비스
              </h3>
              <Badge>Side Project</Badge>
              <span className="text-xs text-slate-400">2025. 05 ~ 진행중</span>
            </div>
            <p className="mt-2">
              학교 축제에서의 바 예약/웨이팅 문제를 해결하기 위해 만든
              서비스입니다. 실시간 대기열, 주문 관리, 좌석 배정을 포함한
              운영자용 대시보드를 제공하며, 실제 운영 환경에서 사용되는 것을
              목표로 개발하고 있습니다.
            </p>
            <ul className="mt-2 list-disc list-inside space-y-1">
              <li>Next.js + Zustand + Shadcn UI 기반 SPA 구성</li>
              <li>QR 코드 기반 입장/퇴장 처리 플로우 설계</li>
              <li>관리자 페이지에서 실시간 상태 모니터링 가능</li>
            </ul>
            <p className="mt-1 text-xs text-slate-400">
              GitHub / Demo 링크 자리 (추후 추가)
            </p>
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-semibold">Contest Statistics PRD & 웹 UI</h3>
              <Badge>Product Thinking</Badge>
            </div>
            <p className="mt-2">
              알고리즘 대회 참가자와 운영진이 실시간 통계를 확인할 수 있는
              &quot;Contest Statistics&quot; 기능을 직접 기획하고 PRD를 작성한
              뒤, 이를 기반으로 웹 UI를 설계·구현했습니다.
            </p>
            <ul className="mt-2 list-disc list-inside space-y-1">
              <li>순위 변동, 문제별 정답률, 제출 현황 등 핵심 지표 정의</li>
              <li>운영/참가자용 화면을 분리하여 정보 구조 설계</li>
              <li>실시간 업데이트를 고려한 API 요구사항 정리</li>
            </ul>
          </div>
        </div>
      </Section>

      {/* 교육 */}
      <Section id="education" title="교육">
        <div>
          <h3 className="font-semibold">성균관대학교 소프트웨어학과</h3>
          <p className="text-sm text-slate-300">2022. 03 ~ 재학중</p>
          <p className="mt-1 text-sm">
            소프트웨어 공학, 알고리즘, 운영체제, 컴퓨터 네트워크, 인공지능 등
            전공 과목을 수강하며 CS 기초를 쌓고 있습니다.
          </p>
        </div>
      </Section>

      {/* 푸터 */}
      <footer className="mt-12 pt-6 border-t border-slate-800 text-xs text-slate-500 flex flex-col gap-1 md:flex-row md:items-center md:justify-between">
        <span>© {new Date().getFullYear()} Bang SeungHyeon. All rights reserved.</span>
        <div>
          <span className="font-semibold">비즈니스 | 커피챗</span>{" "}
          <span className="ml-2">
            이메일: <span className="text-slate-300">gasidori@naver.com</span>
          </span>
        </div>
      </footer>
    </>
  );
}