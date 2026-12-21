# cjcus-forms

Claude 견적 스킬의 입력 양식 화면 코드입니다. 회사 정보·고객 데이터는 들어 있지 않습니다.
데이터는 스킬이 실행될 때 `window.CQ`로 넘겨줍니다.

- `quote-form.js` — 스킬이 불러오는 압축본
- `quote-form.src.js` — 원본

수정 후에는 push하고, 스킬(ledger.py)의 `FORM_JS_URL`에 새 커밋 SHA를 넣습니다.
