// ① Firebase에서 복사한 값을 따옴표 안에 넣어주세요.
const firebaseConfig = {
  apiKey: "AIzaSyAbVqhwqRMEldlAabewvUjhJ4HP5ttr4tg",
  authDomain: "when-we-meet-dbdf3.firebaseapp.com",
  projectId: "when-we-meet-dbdf3",
  storageBucket: "when-we-meet-dbdf3.firebasestorage.app",
  messagingSenderId: "947756436366",
  appId: "1:947756436366:web:1d95b5f399d662ccb8b2df"
};

// ② 모임 설정. 다음에 또 쓸 때는 id와 start만 바꾸면 새 투표가 돼요.
const meeting = {
  id: "2027-01",            // 영어, 숫자, - 만 사용
  title: "우리 언제 볼까?",
  start: "2026-12-31",      // 후보 첫날 (한국 날짜)
  days: 31                  // 며칠 동안 고를 수 있게 할지
};
