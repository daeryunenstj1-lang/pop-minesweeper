/**
 * 팡팡 지뢰찾기 — Google Apps Script ↔ GitHub 실시간 연동 래퍼
 *
 * 사용법:
 * 1) https://script.google.com 에서 새 프로젝트 생성
 * 2) Code.gs 내용을 이 파일로 붙여넣기
 * 3) [배포] → [새 배포] → 유형: [웹 앱] → 액세스 권한: [모든 사용자]
 * 4) 발급된 웹 앱 URL을 휴대폰 브라우저로 열어 [홈 화면에 추가]!
 *
 * GitHub main 브랜치에 index.html을 push하면 자동으로 최신 버전이 반영됩니다.
 */
const GITHUB_HTML_URL =
  'https://raw.githubusercontent.com/daeryunenstj1-lang/pop-minesweeper/main/index.html';

function doGet() {
  const res = UrlFetchApp.fetch(GITHUB_HTML_URL, {
    muteHttpExceptions: true,
    headers: { 'Cache-Control': 'no-cache' },
  });

  if (res.getResponseCode() !== 200) {
    return HtmlService.createHtmlOutput(
      '<h3>게임을 불러오지 못했어요. GitHub 연결을 확인해주세요!</h3>'
    );
  }

  return HtmlService.createHtmlOutput(res.getContentText())
    .setTitle('팡팡 지뢰찾기 — 핑크공주 & 최애콘서트')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
    .addMetaTag(
      'viewport',
      'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover'
    );
}
