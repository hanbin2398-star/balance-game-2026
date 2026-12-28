/*
 * CHAPTER 2026 : 완결 그리고 시작 — 실시간 밸런스 게임 설정
 *
 * Firebase Realtime Database에 연결되어 있습니다.
 * firebase 값이 모두 비어 있으면 자동으로 '체험 모드'(같은 브라우저의 운영자 탭 + 참여자 탭 동기화)로 동작합니다.
 * 새 Firebase 프로젝트로 바꿀 때는 SETUP_GUIDE.md를 보고 아래 값을 다시 채워 주세요.
 */
window.GAME_CONFIG = {
  eventTitle: "CHAPTER 2026 : 완결 그리고 시작",
  eventSubtitle: "대학부 3팀 송년회 · 실시간 밸런스 게임",
  roomId: "chapter2026",
  hostPin: "2026",
  defaultTimer: 15,
  firebase: {
    apiKey: "AIzaSyBYS4HARgo0KTvo9mdHr4tThC3S_LynCXc",
    authDomain: "qoffjs.firebaseapp.com",
    databaseURL: "https://qoffjs-default-rtdb.firebaseio.com",
    projectId: "qoffjs",
    storageBucket: "qoffjs.firebasestorage.app",
    messagingSenderId: "414765793634",
    appId: "1:414765793634:web:8d433225b512499ba3ac3b"
  }
};
