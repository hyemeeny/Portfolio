import Tag from '@/components/Tag/Tag';
import s from '@/app/about/About.module.scss';
import Container from '@/components/Layout/Container';

const About = () => {
  return (
    <section className={s.aboutPage}>
      <Container>
        <Tag tagName='html' hasAttr attr='lang' attrValue='ko' />
        <Tag tagName='head' padding='medium' />
        <Tag tagName='title' padding='large'>
          <p>
            안녕하세요! 👋 <br />
            사용자에게는 편리한 경험을, 운영자에게는 효율적인 환경을 만드는 웹 퍼블리셔 지혜민입니다.
          </p>
        </Tag>
        <Tag tagName='title' isClosed padding='large' />
        <Tag tagName='head' isClosed padding='medium' />
        <Tag tagName='body' padding='medium' />
        <Tag tagName='header' hasAttr attr='class' attrValue='자기소개' padding='large'>
          <ul className={s.introduce}>
            <li>
              <p>약 5년간 이커머스, 학회, 면세 분야의 웹사이트를 구축하고 운영하며 반응형 웹과 프로모션 페이지 제작, UI 개선을 경험했습니다.</p>
              <p>다양한 서비스의 요구사항을 파악하고 사용자에게 필요한 정보와 기능을 직관적으로 전달하는 화면을 구현해 왔습니다.</p>
              <p>이벤트 페이지 템플릿과 공용 UI 구조를 제작해 운영 효율과 유지보수성을 높였으며, React·Next.js 기반 UI 구현 경험도 갖추고 있습니다.</p>
            </li>
          </ul>

          <ul className={s.introduce}>
            <li>
              <h2 className={s.subTitle}>✨ 사용자 경험을 고려한 웹 UI 구현</h2>
              <p>시맨틱 마크업과 반응형 웹을 기반으로 다양한 디바이스에서 일관된 화면을 구현합니다.</p>
              <p>웹 접근성과 크로스 브라우징을 고려하고, 사용자가 필요한 정보를 쉽게 찾고 기능을 편리하게 이용할 수 있는 UI를 만듭니다.</p>
            </li>
            <li>
              <h2 className={s.subTitle}>✨ 재사용성과 운영 효율을 높이는 구조 설계</h2>
              <p>SCSS 변수와 믹스인을 활용해 스타일을 모듈화하고, 공용 UI 컴포넌트와 반복 페이지 템플릿을 제작해 코드 일관성과 유지보수성을 높였습니다.</p>
              <p>퍼블리싱 가이드를 작성해 팀 내 작업 기준을 공유하고, 여러 담당자가 효율적으로 작업할 수 있는 구조를 마련했습니다.</p>
            </li>
            <li>
              <h2 className={s.subTitle}>✨ 퍼블리싱을 기반으로 한 프론트엔드 UI 구현</h2>
              <p>Figma 시안을 분석해 디자인을 정확하게 구현하고, JavaScript 기반 인터랙션부터 React·Next.js 기반 UI 개발과 유지보수까지 경험했습니다.</p>
              <p>프로젝트의 요구사항과 구조에 맞춰 적절한 기술을 활용해 UI를 구현합니다.</p>
            </li>
          </ul>
        </Tag>
        <Tag tagName='header' isClosed padding='large' />
        <Tag tagName='main' hasAttr attr='class' attrValue='기술과 경험, 그리고 경력' padding='large' className={s.marginTop}>
          <div className={s.workExperience}>
            <ul className={s.aboutbox}>
              <li>
                <h2 className={s.subTitle}>✍️ Skills</h2>
                <h3 className={s.title}>
                  <em>HTML / CSS</em>
                </h3>
                <div className={s.description}>
                  <p>시맨틱 마크업을 기반으로 웹 표준과 접근성을 고려한 HTML 구조를 구현합니다.</p>
                  <p>PC, 태블릿, 모바일 등 다양한 디바이스에 대응하는 반응형 웹을 구현합니다.</p>
                  <p>크로스 브라우징을 고려해 다양한 브라우저 환경에서 일관된 UI를 제공합니다.</p>
                </div>
              </li>

              <li>
                <h3 className={s.title}>
                  <em>Styling</em>
                </h3>
                <div className={s.description}>
                  <p>SCSS 변수와 믹스인을 활용해 스타일을 모듈화하고 코드 일관성과 유지보수성을 높입니다.</p>
                  <p>공통 스타일과 브레이크포인트를 관리해 다양한 화면 크기에 대응합니다.</p>
                  <p>CSS Modules, Styled-Components, TailwindCSS 등 프로젝트에 적합한 스타일링 방식을 적용합니다.</p>
                </div>
              </li>

              <li>
                <h3 className={s.title}>
                  <em>JavaScript / jQuery</em>
                </h3>
                <div className={s.description}>
                  <p>탭, 토글, 슬라이드, 팝업 등 사용자 인터랙션이 필요한 UI를 구현합니다.</p>
                  <p>IntersectionObserver를 활용한 스크롤 연동 인터랙션과 이미지 지연 로딩을 적용했습니다.</p>
                </div>
              </li>

              <li>
                <h3 className={s.title}>
                  <em>React / Next.js</em>
                </h3>
                <div className={s.description}>
                  <p>React, Next.js 기반 웹사이트와 솔루션의 UI 구현 및 유지보수 경험이 있습니다.</p>
                  <p>컴포넌트 단위로 UI를 구조화하고 공용 컴포넌트를 설계해 재사용성과 유지보수성을 높입니다.</p>
                  <p>React 기반 반응형 페이지 전환과 데이터 구조 개선, Zustand를 활용한 공용 UI 상태 관리를 경험했습니다.</p>
                </div>
              </li>

              <li>
                <h3 className={s.title}>
                  <em>SEO / Web Performance</em>
                </h3>
                <div className={s.description}>
                  <p>메타태그, sitemap, robots.txt 설정과 검색엔진 등록을 통해 검색 노출 환경을 구성합니다.</p>
                  <p>Google Search Console과 네이버 서치어드바이저를 활용한 검색 등록 및 관리 경험이 있습니다.</p>
                  <p>Lighthouse를 활용해 접근성과 SEO를 점검하고 이미지 지연 로딩 등 성능 개선을 적용했습니다.</p>
                </div>
              </li>

              <li>
                <h3 className={s.title}>
                  <em>Collaboration</em>
                </h3>
                <div className={s.description}>
                  <p>Figma 시안을 바탕으로 디자인 요구사항을 파악하고 퍼블리싱 작업 기준을 정리합니다.</p>
                  <p>Git/GitHub, Jira를 활용한 형상 관리와 작업 이력 공유 및 협업 경험이 있습니다.</p>
                </div>
              </li>
            </ul>

            <ul className={s.aboutbox}>
              <li>
                <h2 className={s.subTitle}>💻 경력</h2>
                <h3 className={s.title}>
                  <em>커넥트웨이브</em> <span>웹 퍼블리싱 및 UI 개발 2025.05 ~ 2026.03</span>
                </h3>
                <div className={s.description}>
                  <p>이커머스 플랫폼 및 솔루션의 웹 UI 구현과 운영, 유지보수</p>
                  <p>이벤트·프로모션 페이지 반응형 퍼블리싱 및 탭, 토글, 무한 슬라이드, 스크롤 연동 인터랙션 구현</p>
                  <p>마케팅팀이 이미지 파일명 교체만으로 페이지를 제작할 수 있도록 이벤트 페이지 템플릿 제작</p>
                  <p>React 기반 이용요금 페이지 반응형 전환 및 데이터 구조 개선, Lighthouse 접근성 72→88점, SEO 92→100점 개선</p>
                  <p>셀핏AI 상품 상세페이지 에디터: Figma 시안 기반 퍼블리싱 가이드 작성 및 28개 스킨 중 15개 퍼블리싱</p>
                  <p>AngularJS 기반 솔루션 클레임 화면 모달 4종과 이메일 퍼블리싱, 크로스 브라우징 대응</p>
                  <p>Git/GitHub, Jira를 활용해 기획·디자인·개발·마케팅·영업팀과 협업</p>
                </div>
              </li>
              <li>
                <h3 className={s.title}>
                  <em>한국학술정보</em> <span>웹 퍼블리셔 2020.10 ~ 2024.04</span>
                </h3>
                <div className={s.description}>
                  <p>학회 및 연구원 홈페이지 37개 신규 구축, 70여 개 고객사 웹사이트 운영 및 유지보수</p>
                  <p>시안 분석부터 서브페이지 디자인, 반응형 퍼블리싱, 사이트 오픈까지 구축 전반 수행</p>
                  <p>
                    SCSS 변수와 믹스인을 활용한 공통 스타일 모듈화, 시맨틱 마크업 및 SEO 적용으로 신규 구축 사이트 대부분 Lighthouse 접근성 90점 이상, SEO 100점
                    달성
                  </p>
                  <p>sitemap, robots.txt 설정 및 Google Search Console, 네이버 서치어드바이저 검색 등록</p>
                  <p>사전등록·초록등록·회비납부 화면 구현 및 비회원 이메일 인증 조회, 다중 참가자 일괄 입력 기능 개선</p>
                  <p>기능 개선 이후 전체 사전등록 770건 중 추가 참가자 187건 등록, 추가 결제에 따른 결제 금액 증가에 기여</p>
                  <p>고객사 요구사항 조율, 사이트 QA 및 DB 이전·도메인 연결·SSL 적용 등 사이트 운영 지원, 논문 투고 시스템(JOSS) 관리자 UI 유지보수</p>
                </div>
              </li>
              <li>
                <h3 className={s.title}>
                  <em>경복궁면세점(엔타스듀티프리)</em> <span>웹 퍼블리셔 2019.04 ~ 2019.11</span>
                </h3>
                <div className={s.description}>
                  <p>자사 인터넷 면세점 국문몰·중문몰 운영 및 유지보수, PC·모바일 화면 수정</p>
                  <p>성년의 날·향수 기획전·웨딩샵 리뉴얼 등 프로모션 페이지 퍼블리싱 및 하나멤버스 이벤트 페이지 연동</p>
                  <p>JSP 기반 환경에서 마크업 구조 개선 및 스타일 코드 정리</p>
                </div>
              </li>
            </ul>
          </div>
        </Tag>
        <Tag tagName='main' isClosed padding='large' />
        <Tag tagName='footer' hasAttr attr='class' attrValue='교육 및 자격증' padding='large' className={s.marginTop}>
          <ul className={s.aboutbox}>
            <li>
              <h3 className={s.title}>
                <em>프론트엔드 엔지니어 부트캠프</em> <span>2024.07 ~ 2024.12</span>
              </h3>
              <div className={s.description}>
                <p>코드잇 프론트엔드 엔지니어 부트캠프 9기 수료 (총 1,248시간)</p>
                <p>React, Next.js, TypeScript, JavaScript, Git 등 프론트엔드 기술 학습</p>
                <p>3개 팀 프로젝트 참여 및 SCSS 변수·브레이크포인트·믹스인을 활용한 반응형 스타일 구현</p>
                <p>GitHub 코드 리뷰와 피드백 반영을 통한 협업 경험</p>
              </div>
            </li>
            <li className={s.education}>
              <div className={s.educationWrap}>
                <div>
                  <h3 className={s.title}>
                    <em>한국방송통신대학교</em> <span>2021.03 ~ 2023.08</span>
                  </h3>
                  <div className={s.description}>
                    <p>컴퓨터과학과 편입/졸업</p>
                    <p>학점 4.2 / 4.5</p>
                  </div>
                </div>
                <div>
                  <h3 className={s.title}>
                    <em>경인여자대학교</em> <span>2015.02 ~ 2017.02</span>
                  </h3>
                  <div className={s.description}>
                    <p>스마트미디어과 졸업</p>
                    <p>학점 4.22 / 4.5</p>
                  </div>
                </div>
              </div>
              <div className={s.certification}>
                <h3 className={s.title}>
                  <em>자격증</em>
                </h3>
                <div className={s.description}>
                  <p>
                    정보처리기사 | 한국산업인력공단<span>2022.06</span>
                  </p>
                  <p>
                    웹디자인기능사 | 한국산업인력공단<span>2018.06</span>
                  </p>
                  <p>
                    정보처리산업기사 | 한국산업인력공단<span>2016.07</span>
                  </p>
                  <p>
                    GTQ포토샵1급 | 한국생산성본부 &#40;KPC&#41;<span>2016.06</span>
                  </p>
                </div>
              </div>
            </li>
          </ul>
        </Tag>
        <Tag tagName='footer' isClosed padding='large' />
        <Tag tagName='body' isClosed padding='medium' />
        <Tag tagName='html' isClosed />
      </Container>
    </section>
  );
};

export default About;
