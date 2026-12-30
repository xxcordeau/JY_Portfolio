-- 블로그 새 글 두 개를 넣는다. 다시 실행해도 같은 내용으로 덮어쓴다.
-- 썸네일은 비워 둔다. 관리자 화면에서 나중에 올릴 수 있다.

INSERT INTO blog_posts (id, title_ko, title_en, excerpt_ko, excerpt_en, category_ko, category_en, read_time_ko, read_time_en, tags, thumbnail_url, status, date, content_ko, content_en)
VALUES (
  'snapclub-missing-video',
  $q$첫 번째 추측이 틀렸어요, 사라진 촬영 영상을 찾기까지$q$,
  $q$My First Guess Was Wrong: Finding the Missing Booth Videos$q$,
  $q$포토부스에서 손님 영상이 사라졌어요. 원인을 두 번 잘못 짚은 뒤, 로그부터 고치고 나서야 진짜 원인을 찾은 과정을 적었어요.$q$,
  $q$Customer videos went missing from a photo booth. I guessed the cause wrong twice, and only found it after fixing the logs first.$q$,
  '개발', 'Development', '7분', '7 min',
  ARRAY['React', 'Electron', '디버깅', '장애 대응'],
  NULL, 'published', '2026-12-30',
  $q$포토부스 키오스크를 운영하다가 손님 영상이 사라지는 문제를 만났어요. 원인을 찾기까지 두 번 틀렸고, 그 과정에서 배운 게 원인 자체보다 많았어요.

## 발단

매장에서 연락이 왔어요. 몇몇 부스에서 손님이 QR로 받는 촬영 영상이 전부 없다고요. 사진은 정상이었고 영상만 빠졌어요.

DB를 확인해 보니 대부분의 부스는 영상이 100% 있었고, 몇 대에서만 절반 넘게 빠져 있었어요.

## 첫 번째 오진, 통계를 잘못 읽었어요

업로드 기록을 3주 치로 뽑았더니 며칠 전까지의 영상 비율이 전부 0%로 나왔어요. 그걸 보고 "그날 들어간 변경 때문에 모든 매장의 영상이 끊겼다"고 판단했어요.

틀렸어요. 영상은 3일만 보관하고 지워요. 0%로 보인 날들은 장애가 아니라 보관 기간이 지나 지워진 날이었어요. 서버 로그에는 그 기간에도 영상을 정상으로 받은 기록이 남아 있었어요. 서버 로그를 먼저 봤으면 5분이면 알 수 있었어요.

## 두 번째 오진, 그럴듯한 가설로 고쳤어요

다음으로 의심한 건 캔버스였어요. 영상은 라이브뷰 캔버스를 `captureStream()`으로 잡아서 `MediaRecorder`로 녹화해요. 스트림을 잡은 뒤에 캔버스 크기를 바꾸면 녹화가 죽을 수 있어요. 마침 며칠 전에 화질을 올리려고 캔버스 크기를 다루는 코드를 고쳤고요.

그래서 "스트림을 잡은 뒤에는 캔버스 크기를 바꾸지 않는다"로 고쳐서 배포했어요. 다만 이 경로는 실제 부스에서만 돌아서 제 컴퓨터에서는 재현할 수 없었어요. 확인하지 못한 채로 고친 거예요.

이것도 틀렸어요. 나중에 현장 로그를 보니 캔버스 크기가 바뀐 적이 한 번도 없었어요.

## 왜 계속 틀렸을까요

로그가 없었어요. 부스에서 올라오는 로그에는 Electron 메인 프로세스의 로그만 있었고, 화면 쪽(렌더러) 로그는 한 줄도 없었어요. 촬영과 녹화는 전부 화면 쪽에서 일어나는데요.

그래서 로그가 아니라 DB 숫자를 보고 원인을 거꾸로 짐작하고 있었어요. 짐작은 그럴듯했지만 확인할 방법이 없었어요.

원인을 찾기 전에 이것부터 고쳤어요. 화면 쪽 콘솔 로그도 파일로 남겨서 서버로 올라오게 했어요.

## 진짜 원인

로그를 모으기 시작한 뒤 첫 촬영에서 바로 보였어요.

```
[clipRecorder] Clip recorded: 125 KB    // 컷마다 녹화는 됐어요
[video] No capture clips recorded       // 그런데 저장된 건 없어요
```

녹화는 되는데 저장이 안 되고 있었어요. 코드를 줄이면 이런 모양이에요.

```tsx
useEffect(() => {
  const recorder = startClip();

  // 셔터를 누른 뒤 1초를 더 찍고 저장해요
  const tail = setTimeout(async () => {
    saveClip(slot, await recorder.stop());
  }, 1000);

  return () => {
    clearTimeout(tail);
    recorder.stop(); // 저장하지 않고 버려요
  };
}, [slot]);
```

셔터 직후의 표정까지 담으려고 1초를 더 녹화하게 바꿨는데, 화면은 0.8초 뒤에 다음 컷으로 넘어가요. 0.8초가 1초보다 먼저 오니까 저장 타이머는 한 번도 울리지 않았어요. 컷이 바뀌면서 정리 코드가 돌았고, 그 코드가 찍던 영상을 버렸어요.

부스마다 달랐던 이유도 여기서 풀렸어요. 1초 더 찍는 변경이 들어간 새 버전을 받은 부스에서만 영상이 사라졌어요. 부스 버전과 유실 수를 나란히 놓으면 정확히 겹쳤어요. 이 표는 처음부터 뽑을 수 있었는데 하루 늦게 봤어요.

## 해결

정리 코드가 찍던 영상을 버리지 않고 저장하게 했어요.

```tsx
return () => {
  clearTimeout(tail);
  // 화면이 먼저 넘어가도 찍던 영상은 저장해요
  recorder.stop().then((clip) => saveClip(slot, clip));
};
```

이번에는 "고쳤다"고 말하기 전에 현장에서 확인했어요. 문제가 있던 부스에 새 버전을 올리고, 첫 촬영에서 컷마다 저장 로그가 찍히는 것과 서버에 영상이 올라온 것을 봤어요.

## 다시 안 생기게 한 것

- 화면 쪽 로그를 서버로 모아요.
- 컷 영상이 0개면 바로 관리자 화면에 알려요.
- 부스별 영상 비율을 매시간 확인하고, 떨어지면 알려요.

## 배운 것

- **통계를 읽기 전에 그 숫자가 어떻게 만들어지는지 확인해요.** 3일 보관이라는 조건을 빼먹고 0을 장애로 읽었어요.
- **가설로 고친 건 고친 게 아니에요.** 현장에서 그 코드가 실제로 돈 로그를 보기 전까지는 가설이에요.
- **정리 코드는 하던 일을 버리면 안 돼요.** 끝내고 저장하거나, 분명히 넘겨야 해요. 타이머 두 개의 순서가 바뀔 수 있으면 정리 쪽에서도 같은 결과가 나와야 해요.
- **볼 수 없는 곳은 고칠 수 없어요.** 원인보다 로그부터 고친 게 가장 빠른 길이었어요.$q$,
  $q$I ran into missing customer videos while operating a photo booth kiosk. I was wrong twice before I found the cause, and I learned more from that than from the cause itself.

## How it started

A store got in touch. In a few booths, the videos customers download by QR were all missing. Photos were fine. Only the videos were gone.

The database showed that most booths had 100% of their videos, and only a few were missing more than half.

## First wrong call: I misread the numbers

I pulled three weeks of upload records, and the video rate was 0% for every day up to a few days earlier. I decided that a change released on that day had cut video for every store.

That was wrong. Videos are kept for three days and then deleted. The 0% days were not an outage. They were days past the retention period. The server log showed videos arriving normally during that whole time. If I had read the server log first, it would have taken five minutes.

## Second wrong call: I fixed a plausible guess

Next I suspected the canvas. The video is recorded with `MediaRecorder` from a live view canvas captured with `captureStream()`. Changing the canvas size after the stream is captured can kill the recording. A few days earlier I had touched the canvas size code to raise video quality.

So I shipped a fix: never resize the canvas after the stream is captured. But that path only runs on a real booth, so I could not reproduce it on my computer. I fixed it without confirming it.

That was wrong too. The on-site logs later showed the canvas size had never changed at all.

## Why I kept being wrong

There were no logs. The logs uploaded from the booths had only the Electron main process, and not one line from the renderer. Capture and recording all happen in the renderer.

So I was guessing the cause backwards from database numbers. The guesses sounded right, but I had no way to check them.

I fixed this before looking for the cause. Renderer console logs now go to a file and are uploaded to the server.

## The real cause

It showed up in the first session after log collection started.

```
[clipRecorder] Clip recorded: 125 KB    // each shot was recorded
[video] No capture clips recorded       // but nothing was saved
```

Recording worked, and saving did not. Simplified, the code looked like this.

```tsx
useEffect(() => {
  const recorder = startClip();

  // record one more second after the shutter, then save
  const tail = setTimeout(async () => {
    saveClip(slot, await recorder.stop());
  }, 1000);

  return () => {
    clearTimeout(tail);
    recorder.stop(); // dropped without saving
  };
}, [slot]);
```

I had changed it to record one more second to catch the expression right after the shutter, but the screen moves to the next shot after 0.8 seconds. Since 0.8 seconds comes before 1 second, the save timer never fired. The cleanup ran when the shot changed, and it threw away the clip being recorded.

That also explained why only some booths were affected. Videos disappeared only on booths that had received the new version with the extra second. Booth versions and missing counts lined up exactly. I could have pulled that table from the start, and I looked at it a day late.

## The fix

The cleanup now saves the clip instead of dropping it.

```tsx
return () => {
  clearTimeout(tail);
  // save the clip even if the screen moves on first
  recorder.stop().then((clip) => saveClip(slot, clip));
};
```

This time I confirmed it on site before saying it was fixed. I put the new version on an affected booth, and in the first session I saw the save log for each shot and the video arriving on the server.

## What I added so it does not happen again

- Renderer logs are collected on the server.
- If a session ends with zero clips, the admin is told right away.
- The video rate per booth is checked every hour, with an alert when it drops.

## What I learned

- **Before reading a number, check how it is produced.** I forgot the three-day retention and read zero as an outage.
- **A fix based on a guess is not a fix.** It stays a guess until I see logs of that code running on site.
- **Cleanup code must not throw away work in progress.** It should finish and save, or hand it over clearly. If two timers can swap order, the cleanup path has to give the same result.
- **You cannot fix what you cannot see.** Fixing the logs before the cause was the fastest way.$q$
)
ON CONFLICT (id) DO UPDATE SET
  title_ko = EXCLUDED.title_ko, title_en = EXCLUDED.title_en,
  excerpt_ko = EXCLUDED.excerpt_ko, excerpt_en = EXCLUDED.excerpt_en,
  category_ko = EXCLUDED.category_ko, category_en = EXCLUDED.category_en,
  read_time_ko = EXCLUDED.read_time_ko, read_time_en = EXCLUDED.read_time_en,
  tags = EXCLUDED.tags, status = EXCLUDED.status, date = EXCLUDED.date,
  content_ko = EXCLUDED.content_ko, content_en = EXCLUDED.content_en;

INSERT INTO blog_posts (id, title_ko, title_en, excerpt_ko, excerpt_en, category_ko, category_en, read_time_ko, read_time_en, tags, thumbnail_url, status, date, content_ko, content_en)
VALUES (
  'mock-api-before-server',
  $q$서버가 없는데 화면부터 만들어야 했어요$q$,
  $q$Building the Screens Before the Server Existed$q$,
  $q$서버와 화면 개발이 같은 날 시작했어요. 가짜 서버와 실제 서버를 같은 모양으로 두고, 기다리지 않고 화면을 먼저 만든 방법을 적었어요.$q$,
  $q$Server and screen work started on the same day. This is how I kept a mock server and the real server in the same shape and built the screens without waiting.$q$,
  '개발', 'Development', '6분', '6 min',
  ARRAY['React', 'TypeScript', 'Mock API', '협업'],
  NULL, 'published', '2026-12-30',
  $q$관리자 시스템을 새로 만드는 프로젝트에서 프론트엔드를 맡았어요. 서버 개발과 화면 개발이 같은 날 시작했어요. 화면을 만들려면 부를 API가 있어야 하는데, 그 API는 몇 주 뒤에나 나올 예정이었어요.

기다리지 않고 화면을 먼저 만든 방법을 적어요.

## 먼저 정한 것, 데이터 모양

코드보다 문서를 먼저 썼어요. 기능마다 "이 주소로 무엇을 보내면 무엇이 온다"를 팀이 문서로 정했어요. 서버는 그 문서대로 만들고, 저는 그 문서대로 화면을 만들었어요.

이게 없으면 가짜 데이터는 제 상상일 뿐이에요. 나중에 진짜 서버가 오면 화면을 다시 만들어야 해요.

## 화면은 api 객체 하나만 불러요

화면 코드에서는 서버 주소도, `fetch`도 직접 쓰지 않아요. `api`라는 객체 하나만 불러요.

```tsx
// 화면
const { data } = useQuery({
  queryKey: ['entries', query],
  queryFn: () => api.getEntries(query),
});
```

`api` 뒤에 무엇이 있는지는 빌드 설정이 정해요.

```ts
// api/index.ts
export const api = REAL_API ? realApi : mockApi;
```

가짜 서버(`mockApi`)와 실제 서버(`realApi`)는 같은 타입을 따라요. 함수 이름도, 받는 값도, 돌려주는 값도 같아요. 모양이 다르면 타입 검사에서 걸려요.

## 가짜 서버는 실패도 만들어요

가짜 서버를 "정해 둔 목록을 돌려주는 함수"로만 만들면 성공하는 화면만 보게 돼요. 그래서 실패 상황도 넣었어요.

- 인증 서버에 연결하지 못했을 때
- 비밀번호를 여러 번 틀려 계정이 잠겼을 때
- 입력값이 잘못됐을 때
- 한 번에 너무 많은 줄을 붙여 넣었을 때

실제 서버로는 일부러 만들기 어려운 상황이에요. 가짜 서버에서는 정해 둔 값을 입력하면 그 실패가 나오게 했어요. 그래서 오류 화면을 서버가 나오기 전에 다 확인했어요.

## 서버가 준비되면 표시 하나만 지워요

아직 서버가 없는 화면은 메뉴 목록에 표시를 달아 뒀어요.

```ts
{ to: '/ops/alerts', key: 'alerts', mockOnly: true },
```

실제 서버용 빌드에서는 이 표시가 달린 화면이 메뉴와 주소에서 함께 빠져요. 서버 기능이 준비되면 실제 서버 쪽 함수를 채우고 이 표시를 지워요. 화면 코드는 그대로예요.

이 방식 덕분에 "가짜 서버로는 되는데 실제로는 안 되는 화면"이 사용자에게 보일 일이 없어요.

## 결과

- 11월 30일에 가짜 서버로 1차와 2차 화면을 만들었어요.
- 12월 4일에 첫 기능들을 실제 서버에 연결했어요. 그 뒤로는 서버가 준비되는 순서대로 하나씩 연결했어요.
- 시연이 필요할 때는 서버 없이 가짜 서버용 빌드를 그대로 썼어요.

## 그래도 어긋난 곳은 있었어요

문서대로 만들어도 실제 서버를 붙이면 다른 점이 나와요. 오류 코드를 화면에 어떻게 보여 줄지, 입력값을 화면에서 먼저 검사할지 같은 것들이에요.

이건 서버가 완성된 뒤에 문서와 화면을 하나씩 대조해서 잡았어요. 대조한 결과를 요청서로 받아서 다른 부분을 고쳤어요. 가짜 서버가 있다고 이 단계를 건너뛸 수는 없었어요.

## 배운 것

- **가짜 서버보다 문서가 먼저예요.** 같은 문서를 보고 양쪽이 만들어야 나중에 맞아요.
- **화면이 아는 건 하나여야 해요.** `api` 객체 하나만 알면, 뒤를 바꿔도 화면은 안 바뀌어요.
- **실패를 먼저 만들어요.** 성공 화면은 누구나 확인해요. 실패 화면은 일부러 만들지 않으면 아무도 못 봐요.
- **대조는 따로 해요.** 가짜 서버는 기다리는 시간을 없애 줄 뿐, 맞는지 확인해 주지는 않아요.$q$,
  $q$I was the frontend developer on a project to build a new admin system. Server work and screen work started on the same day. Screens need an API to call, and that API was weeks away.

Here is how I built the screens without waiting.

## What we decided first: the shape of the data

We wrote documents before code. For each feature, the team agreed in writing on what is sent to which address and what comes back. The server was built to that document, and I built the screens to it.

Without this, mock data is only my imagination. When the real server arrives, the screens have to be rebuilt.

## Screens call a single api object

Screen code never writes a server address or calls `fetch` directly. It only calls one object named `api`.

```tsx
// screen
const { data } = useQuery({
  queryKey: ['entries', query],
  queryFn: () => api.getEntries(query),
});
```

The build setting decides what sits behind `api`.

```ts
// api/index.ts
export const api = REAL_API ? realApi : mockApi;
```

The mock server (`mockApi`) and the real server (`realApi`) follow the same type. Function names, arguments, and return values match. If the shapes differ, the type check catches it.

## The mock server fails too

If the mock server only returns a fixed list, you only ever see screens that succeed. So I added failures.

- The auth server cannot be reached
- An account is locked after too many wrong passwords
- The input is invalid
- Too many lines are pasted at once

These are hard to produce on purpose with a real server. On the mock server, entering a preset value triggers that failure. That let me check every error screen before the server existed.

## When the server is ready, remove one flag

Screens with no server yet carry a flag in the menu list.

```ts
{ to: '/ops/alerts', key: 'alerts', mockOnly: true },
```

In the real server build, screens with this flag are left out of both the menu and the routes. When the server feature is ready, I fill in the real function and delete the flag. The screen code stays the same.

Because of this, users never see a screen that works on the mock server and breaks on the real one.

## Results

- On November 30, the phase 1 and phase 2 screens were built on the mock server.
- On December 4, the first features were connected to the real server. After that, features were connected one by one as the server became ready.
- For demos, I used the mock build as it was, with no server.

## Some things still did not match

Even when both sides follow the document, differences appear once the real server is connected. How to show an error code on screen, or whether to validate an input on the screen first, for example.

I caught these after the server was finished by comparing the document and the screens one by one. The results came to me as a request list, and I fixed the differences. Having a mock server did not let me skip this step.

## What I learned

- **The document comes before the mock server.** Both sides have to build from the same document for things to match later.
- **The screen should know one thing.** If it only knows the `api` object, you can swap what is behind it and the screen does not change.
- **Build the failures first.** Everyone checks the success screen. Nobody sees the failure screen unless someone makes it on purpose.
- **Compare separately.** A mock server removes the waiting. It does not confirm that things match.$q$
)
ON CONFLICT (id) DO UPDATE SET
  title_ko = EXCLUDED.title_ko, title_en = EXCLUDED.title_en,
  excerpt_ko = EXCLUDED.excerpt_ko, excerpt_en = EXCLUDED.excerpt_en,
  category_ko = EXCLUDED.category_ko, category_en = EXCLUDED.category_en,
  read_time_ko = EXCLUDED.read_time_ko, read_time_en = EXCLUDED.read_time_en,
  tags = EXCLUDED.tags, status = EXCLUDED.status, date = EXCLUDED.date,
  content_ko = EXCLUDED.content_ko, content_en = EXCLUDED.content_en;

-- 확인: 두 줄이 나오고 ok 가 모두 true 여야 한다
SELECT id, date, status, length(content_ko) AS ko_len, length(content_en) AS en_len,
       (status = 'published' AND length(content_ko) > 1000 AND length(content_en) > 1000) AS ok
FROM blog_posts
WHERE id IN ('snapclub-missing-video', 'mock-api-before-server')
ORDER BY id;
