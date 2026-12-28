# CHAPTER 2026 밸런스 게임 — Firebase 연결 5분 가이드

이 가이드는 **중학생도 그대로 따라 할 수 있게**, Firebase 무료(Spark) Realtime Database를 만드는 순서를 한 줄씩 정리한 것입니다.  
지금 이 프로젝트는 이미 Firebase(`qoffjs` 프로젝트)에 연결되어 있어서, 여러 사람이 각자 휴대폰으로 바로 참여할 수 있어요.  
이 문서는 **나중에 새 Firebase 프로젝트로 옮기거나, 설정이 꼬였을 때 다시 연결할 때** 보는 안내서예요.  
`config.js`의 Firebase 값이 모두 비어 있으면 자동으로 **체험 모드**(같은 브라우저의 운영자 탭 + 참여자 탭 동기화)로 동작합니다.

> 준비물: Google 계정 1개, 컴퓨터의 크롬/엣지 브라우저, 5분 정도의 시간  
> 이미 연결된 지금은 5단계의 **연결 확인하기**만 해 보면 돼요.

---

## 0. 먼저 알아 둘 것 (30초)

- Firebase **Realtime Database**는 여러 휴대폰의 선택을 **실시간으로 한곳에 모아 주는 무료 데이터 창고**예요.
- 무료 **Spark 플랜**으로 이번 송년회 규모(수십 명)는 충분합니다. 카드 등록도 필요 없어요.
- 콘솔에서 만든 설정값 7개를 복사해 **피클에게 보내 주거나 `config.js`에 붙여 넣으면** 끝!

---

## 1단계. Firebase 프로젝트 만들기 (1분)

1. 컴퓨터 크롬을 열고 <https://console.firebase.google.com> 에 접속해요.
2. Google 계정으로 로그인해요.
3. **프로젝트 만들기**(또는 **프로젝트 추가**) 버튼을 눌러요.
4. 프로젝트 이름에 `chapter2026-balance-game` 처럼 알아보기 쉬운 이름을 적어요.
   - 프로젝트 ID는 자동으로 만들어지는데, 옆에 이상한 글자가 붙어도 그대로 두면 돼요.
5. **Google 애널리틱스 사용 설정**은 **꺼 두세요.** (켜지 않아도 게임에는 아무 문제 없어요.)
6. **프로젝트 만들기**를 누르고 잠시 기다려요. 다 되면 **계속**을 눌러요.

---

## 2단계. Realtime Database 만들기 + 규칙 넣기 (2분)

1. 왼쪽 메뉴에서 **빌드 > Realtime Database**를 눌러요.
2. **데이터베이스 만들기** 버튼을 눌러요.
3. **데이터베이스 위치**는 가까운 **싱가포르(asia-southeast1)** 를 골라요. (서울은 없어요. 가까운 곳이면 충분해요.)
4. 보안 규칙에서 **잠금 모드로 시작**을 골라요.
5. **사용 설정**을 누르고 데이터베이스가 만들어질 때까지 기다려요.
6. 화면 위쪽의 **규칙(Rules)** 탭을 눌러요. 지금 보이는 글을 **전부 지우고**, 아래 글을 그대로 붙여 넣어요.

```json
{
  "rules": {
    "rooms": {
      "chapter2026": {
        ".read": true,
        ".write": true
      }
    }
  }
}
```

7. 오른쪽 위 **게시(Publish)** 버튼을 눌러요.
   - `chapter2026`은 `config.js`의 `roomId`와 같은 이름이에요. `roomId`를 바꾸면 여기의 `chapter2026`도 같은 이름으로 바꿔 주세요.

> **왜 이 규칙인가요?**  
> 이 게임은 로그인 없이 링크만 아는 사람이 투표하게 만드는 행사용 앱이에요. 그래서 이 방(`rooms/chapter2026`)만 읽고 쓸 수 있게 열어 둡니다.  
> 행사가 끝나면 규칙을 다시 `"read": false, "write": false`로 바꾸거나, Realtime Database의 데이터 탭에서 `chapter2026` 방을 지우면 아무도 접근할 수 없어요.  
> 이름·전화번호 같은 민감한 개인정보는 넣지 마세요. `hostPin`은 화면에 잘못 들어가는 것을 막는 간단한 잠금일 뿐, 서버 보안 비밀번호가 아니에요.

---

## 3단계. 웹 앱 등록하고 설정값 복사하기 (1분)

1. 왼쪽 위 **톱니바퀴(⚙️) > 프로젝트 설정**을 눌러요.
2. 아래로 내려가 **내 앱** 영역에서 **웹** 아이콘 `</>`을 눌러요.
3. 앱 닉네임에 `CHAPTER2026 웹앱` 이라고 적어요.
4. **이 앱에 Firebase Hosting도 설정합니다** 체크박스는 **체크하지 말아요.** (나중에 GitHub Pages를 쓸 거예요.)
5. **앱 등록**을 눌러요.
6. 잠시 후 **SDK 설정 및 구성**에 나오는 `const firebaseConfig = { ... };` 부분이 보여요.  
   중괄호 `{`부터 `}`까지 안의 7줄을 그대로 복사해요.

```js
const firebaseConfig = {
  apiKey: "AIza...",
  authDomain: "chapter2026-balance-game.firebaseapp.com",
  databaseURL: "https://chapter2026-balance-game-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "chapter2026-balance-game",
  storageBucket: "chapter2026-balance-game.firebasestorage.app",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef123456"
};
```

7. **`databaseURL`이 안 보인다면?**  
   왼쪽 **Realtime Database > 데이터** 탭 위쪽에 `https://...firebaseio.com` 또는 `https://...firebasedatabase.app` 같은 주소가 보여요. 그 주소를 복사해서 `databaseURL` 값으로 직접 넣으면 돼요.
8. 복사한 7줄을 **피클에게 메시지로 보내 주세요.** (또는 아래 4단계처럼 `config.js`에 직접 붙여 넣어도 돼요.)

---

## 4단계. `config.js`에 넣기 (새 프로젝트로 바꿀 때)

`balance-game/config.js` 파일을 열면 `firebase: { ... }` 안에 7개의 값이 있어요.  
지금은 `qoffjs` 프로젝트 값이 이미 들어가 있습니다. 새 프로젝트로 바꿀 때는 각 줄의 `" "` 안을 새 값으로 바꾸면 돼요. 예를 들면:

```js
firebase: {
  apiKey: "AIza...",
  authDomain: "chapter2026-balance-game.firebaseapp.com",
  databaseURL: "https://chapter2026-balance-game-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "chapter2026-balance-game",
  storageBucket: "chapter2026-balance-game.firebasestorage.app",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef123456"
}
```

- 따옴표 `"`와 쉼표 `,`를 지우지 않도록 조심해요.
- 저장한 뒤 페이지를 새로고침하면, 운영자 화면의 `체험 모드` 배너가 사라지고 **실시간 연결됨** 표시가 나와요.

---

## 5단계. 연결 확인하기

1. 운영자 화면을 열어요: 배포된 주소 뒤에 `?host`를 붙여요.  
   예: `https://내주소.github.io/balance-game/?host`
2. 대기실에 **실시간 연결됨** 표시가 나오는지 봐요.
3. 휴대폰 카메라로 화면의 QR을 찍거나, 참여 링크를 다른 기기 브라우저에 열어요.
4. 닉네임을 입력해 입장한 뒤, 운영자 화면 대기실에 그 닉네임이 **1초 안에 나타나면 성공**이에요.
5. 연습으로 `게임 시작`을 눌러 타이머·투표·결과 공개를 한 번 해 보고, `전체 초기화`로 지우면 돼요.

> 체험 모드에서 연습할 때는 **같은 브라우저에서 운영자 탭과 참여자 탭을 각각** 열면 돼요.  
> 단, 체험 모드는 같은 브라우저 안에서만 동기화되므로 휴대폰으로는 연결되지 않아요. 휴대폰 참여는 Firebase를 연결한 뒤에 돼요.

---

## 새 프로젝트로 옮길 때 체크리스트

아래 7개가 모두 들어 있으면 돼요. (Google 계정 비밀번호는 절대 보내지 마세요.)

> 참고: Firebase 웹 설정값(`apiKey` 등)은 웹 앱을 구분하는 **공개 식별자**라서 사이트 코드에 들어가도 돼요. 비밀번호나 서버 비밀키가 아니며, 실제 보안은 2단계의 Realtime Database 규칙으로 합니다.

- [ ] `apiKey`
- [ ] `authDomain`
- [ ] `databaseURL` ← **이게 가장 중요해요!** 이 값이 있어야 체험 모드에서 실시간 모드로 바뀝니다.
- [ ] `projectId`
- [ ] `storageBucket`
- [ ] `messagingSenderId`
- [ ] `appId`
- [ ] 2단계의 보안 규칙을 **게시(Publish)** 했는지

---

## 문제가 생기면

| 증상 | 원인일 가능성이 큰 것 | 해결 |
| --- | --- | --- |
| 운영자 화면에 계속 `체험 모드`가 보여요 | `config.js`의 `databaseURL`이 비어 있음 | 3단계에서 `databaseURL`을 복사해 `config.js`에 넣고 새로고침 (지금 `qoffjs` 값이 들어 있다면 보이지 않아야 정상) |
| `실시간 데이터에 접근할 수 없어요` / `PERMISSION_DENIED` | 2단계 보안 규칙이 게시되지 않음 | Realtime Database > 규칙 탭에서 위 코드가 들어 있는지 확인하고 **게시** |
| QR은 보이는데 휴대폰에서 페이지가 안 열려요 | 아직 GitHub Pages에 배포하지 않았거나 잘못된 주소 | 배포된 주소(`https://hanbin2398-star.github.io/balance-game-2026/`)로 접속했는지 확인 |
| QR 이미지가 깨져 보여요 | 인터넷이 잠깐 끊김 | 페이지 새로고침. 링크 복사 버튼으로 링크를 직접 보내도 돼요 |
| 같은 닉네임으로 입장이 안 돼요 | 이미 그 닉네임을 누군가 사용 중 | 다른 닉네임을 입력해요 |
| 연습 기록을 깨끗하게 지우고 싶어요 | 이전 투표·접속자가 남아 있음 | 운영자 화면 위쪽 **전체 초기화** (편집한 문항은 그대로 남고, 접속자·투표·진행만 지워져요) |

---

## 행사가 끝난 뒤 (잊지 말기)

- 운영자 화면에서 **전체 초기화**를 눌러 접속자·투표를 지워요.
- Firebase Console > Realtime Database > 데이터 탭에서 `rooms/chapter2026`을 삭제하거나, 규칙을 아래처럼 잠가 두세요.

```json
{
  "rules": {
    "rooms": {
      "chapter2026": {
        ".read": false,
        ".write": false
      }
    }
  }
}
```

- 이 앱은 행사용 1회성 게임이라 이름 외의 개인정보는 저장하지 않아요.
