# Hatch & Speak

알에서 깨어난 3D 친구 레오, 피코와 함께 영어 발음을 연습하는 웹앱이에요.
영어 음성학 IC-PBL 팀 프로젝트 프로토타입입니다.

- 1대륙 ‘소리 군도’: 8개 소리섬(th, ð, r·l, f·v, ɪ·i, æ·ɛ, 연음, t 약화) × 5단계 = 40단계
- 소리 세계 지도: 리듬·억양·이음·리얼톡 대륙이 Coming soon으로 예고돼요 (지도 탭 → 🌍 전체 지도)
- 레이어드 피드백
  - 기본 화면: 색으로 본 발음 정확도 + 가장 시급한 교정 1개
  - 자세히 보기: 🟢 색(단어별 초록·노랑·빨강) · IPA(틀린 음소) · 강세·리듬(굵기=강세, 이음줄=연음, 글자 폭=리듬, 높낮이=억양) · 👄 입 모양 비교(내 입 ↔ 원어민 입, 셀프 체크)
- 발음 정확도 80% 목표: 정확도 링 게이지, 80% 목표선, 리포트의 정확도 추이 그래프
- 실제 영상 클립: 따라 듣기 단계에서 Yarn(getyarn.io)의 드라마·영화 장면을 함께 봐요
- 캐릭터별 3D 세계: 피코는 남극 빙하 마을, 레오는 고생대~중생대 고사리 숲
- 오답 노트, 리포트, 캐릭터 성장(알 → 다 큰 친구), 꾸미기

## 폴더 구성

```
hatch-and-speak/
├─ index.html                 앱 전체 (화면, 3D, 발음 평가)
├─ favicon.svg, icons/        앱 아이콘
├─ manifest.webmanifest       휴대폰 홈 화면에 추가할 때 쓰는 정보
├─ netlify.toml               Netlify 설정 (마이크 허용 등)
├─ netlify/functions/ai.mjs   AI 코칭용 서버 함수 (선택)
└─ netlify/functions/yarn.mjs 실제 영상 클립 찾기 (Yarn 검색)
```

---

## 1. GitHub에 올리기 (git 몰라도 돼요)

1. https://github.com 에 로그인하고 오른쪽 위 **+ → New repository**를 눌러요.
2. Repository name에 `hatch-and-speak`를 쓰고, **Public**을 고른 뒤 **Create repository**를 눌러요.
3. 새 저장소 화면에서 **uploading an existing file** 링크를 눌러요.
4. 압축을 푼 `hatch-and-speak` 폴더 **안의 내용물 전부**(index.html, icons 폴더, netlify 폴더 등)를 끌어다 놓아요.
   - 폴더째 올리면 주소가 한 단계 깊어지니, 꼭 **안의 파일들**을 올려 주세요.
   - `.gitignore`처럼 점으로 시작하는 파일은 안 보일 수 있어요. 없어도 괜찮아요.
5. 아래 **Commit changes**를 눌러요.

> 팀원과 같이 수정하려면 저장소 **Settings → Collaborators**에서 팀원 GitHub 아이디를 초대해요.

## 2. Netlify로 배포하기

1. https://app.netlify.com 에 **GitHub 계정으로 로그인**해요.
2. **Add new site → Import an existing project → GitHub**를 눌러요.
3. 처음이면 Netlify가 GitHub 접근 권한을 물어요. `hatch-and-speak` 저장소를 허용해 주세요.
4. 저장소를 고르면 설정 화면이 나와요. `netlify.toml`이 있어서 **아무것도 바꾸지 않고 Deploy**를 누르면 돼요.
   - Build command: 비워 둠
   - Publish directory: `.`
5. 1분쯤 뒤 `https://무작위이름.netlify.app` 주소가 생겨요.
6. **Site configuration → Change site name**에서 `hatch-and-speak` 같은 이름으로 바꿀 수 있어요.

이제 GitHub에 파일을 새로 올릴 때마다 Netlify가 자동으로 다시 배포해요.

## 3. 마이크와 발음 평가

- Netlify 주소는 `https://`라서 마이크가 작동해요. 처음 녹음할 때 뜨는 창에서 **허용**을 눌러요.
- 발음 인식은 **크롬**(컴퓨터, 안드로이드)에서 가장 잘 돼요. 아이폰 사파리는 인식이 제한될 수 있어요.
- 홈의 **마이크 점검**으로 먼저 확인해 보세요.

## 4. (선택) AI 코칭 켜기

AI 코치 한마디와 AI 맞춤 문장은 Claude API를 써요. 키가 없어도 앱은 기본 설명으로 잘 작동해요.

1. https://console.anthropic.com 에서 API 키를 만들어요. (사용한 만큼 요금이 나가요)
2. Netlify 사이트 화면에서 **Site configuration → Environment variables → Add a variable**
   - Key: `ANTHROPIC_API_KEY`
   - Value: 만든 키
3. **Deploys → Trigger deploy → Deploy site**로 다시 배포해요.

> ⚠️ API 키는 절대 `index.html`이나 GitHub에 쓰지 마세요. 공개 저장소에 올라가면 누구나 볼 수 있어요.
> 사이트 주소를 아는 사람은 누구나 AI 기능을 쓸 수 있으니, 시연이 끝나면 키를 지우거나 Anthropic 콘솔에서 사용 한도를 정해 두세요.

## 5. 실제 영상 클립 (Yarn)

- 따라 듣기 화면의 **🎬 실제 영상 속 이 표현** 카드에서 문장의 핵심 표현이 나오는 장면을 보여 줘요.
- Netlify에 올리면 `yarn.mjs`가 Yarn에서 장면을 자동으로 찾아요. 설정할 것은 없어요.
- 자동으로 못 찾거나 마음에 안 들면: **Yarn에서 찾기 ↗** → 클립 열기 → 주소 복사 → 붙여 넣고 **클립 넣기**.
- **이 클립 고정**을 누르면 그 문장에서는 항상 그 장면이 나와요. (브라우저에 저장)
- 영상은 Yarn 공식 임베드로 재생돼요. 영상 파일을 복사하거나 저장하지 않아요.

## 6. 내 컴퓨터에서 미리 보기

`index.html`을 크롬에 끌어다 놓으면 열려요. 다만 파일로 열면 마이크가 막힐 수 있으니, 발음 평가는 Netlify 주소에서 확인하는 게 정확해요.

## 알려진 한계

- 받아 적은 철자가 달라도 소리가 같으면(there/their 등) 정답으로 봐요. 숫자(3 → three)와 축약(I have → I've)도 맞춰서 비교해요.
- 발음 판정은 브라우저 음성 인식이 **어떤 단어로 알아들었는지**를 기준으로 해요. "내 발음 IPA"도 인식된 단어의 사전 발음이에요.
- 강세, 연음, 리듬, 억양은 녹음 소리의 세기, 쉼, 길이, 높낮이로 **대략** 측정해요.
- 기록은 각자 브라우저에만 저장돼요. (서버, 로그인 없음)
- Yarn 사이트 구조가 바뀌면 자동 찾기가 안 될 수 있어요. 그때는 주소 붙여 넣기로 쓰면 돼요.
- 실제 서비스로 키운다면 음소 단위 발음 평가 API로 바꾸는 것을 추천해요.
