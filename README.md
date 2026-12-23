# 직구통관

해외직구 화물의 통관 진행 상황을 조회하고, 결제 전에 관부가세를 미리 계산하는 서비스예요.
관세청 UNI-PASS 공개 데이터를 활용하며, 관세청 공식 서비스가 아니에요.

## 폴더 구성
- `index.html` 소개 사이트
- `app/index.html` 웹 버전 (통관 조회 · 세금 계산 · 합산과세 · 내 화물, 한국어/영어)
- `privacy.html` 개인정보처리방침
- `assets/` 이미지
- `netlify/functions/unipass.mjs` 관세청 API 중계 함수 (API 키를 서버에만 두기 위해 사용)

## Netlify 배포
1. Netlify에서 이 저장소를 연결해요. (Build command 비움, Publish directory `.`)
2. Site configuration → Environment variables 에 키 3개를 넣어요.
   - `CARGO_KEY` 화물통관 진행정보
   - `FX_KEY` 관세 환율
   - `TARIFF_KEY` 관세율 기본 조회
3. 다시 배포하면 웹 버전에서 실제 운송장 조회가 돼요.

API 키는 이 저장소에 넣지 마세요. Netlify 설정에만 둬요.

문의: kimdovin0218@gmail.com
