/* ================================================================
   ✏️ 일정은 이 파일(schedule.js)만 수정하세요!
   - date   : "YYYY-MM-DD" (시작일)
   - end    : 여러 날이면 마지막 날 "YYYY-MM-DD" (하루면 빼도 됨)
   - status : "open"(예약가능) / "few"(마감임박) / "closed"(예약마감)
   - note   : 손님께 보여줄 메모 (없으면 "" )
   ※ 공연 이름은 넣지 마세요 (손님 화면에 안 보이게)
   ================================================================ */
var SCHEDULE = [
  { date: "2026-11-06",                    status: "closed", note: "" },
  { date: "2026-11-07", end: "2026-11-08", status: "closed", note: "" },
  { date: "2026-11-14", end: "2026-11-15", status: "closed", note: "" },
  { date: "2026-11-21", end: "2026-11-22", status: "closed", note: "" },
  { date: "2026-11-29", end: "2026-12-01", status: "closed", note: "" },
  { date: "2026-12-03", end: "2026-12-06", status: "few",    note: "" },
  { date: "2026-12-10", end: "2026-12-13", status: "closed", note: "" },
  { date: "2026-12-17", end: "2026-12-20", status: "closed", note: "" },
  { date: "2026-12-24", end: "2026-12-24", status: "closed", note: "" },
  { date: "2026-12-25", end: "2026-12-25", status: "few",   note: "다음 날 휴일이라 3일 이상 대여만 가능" },
  { date: "2026-12-30", end: "2026-12-30", status: "closed",    note: "" },
  { date: "2027-01-01", end: "2027-01-02", status: "closed", note: "" },
  { date: "2027-01-08", end: "2027-01-09", status: "few", note: "" },
  { date: "2027-01-14", end: "2027-01-16", status: "closed", note: "" },
  { date: "2027-01-22", end: "2027-01-24", status: "few", note: "" },
];

/* ================================================================ */
