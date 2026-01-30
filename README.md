# Next.js App Router - Token Refresh Example

Next.js App Router에서 Access Token 만료 시 자동으로 Refresh Token을 사용하여 갱신하는 예제입니다.

## 주요 특징

- **Error Boundary 기반 토큰 갱신**: 401 응답 시 Error Boundary가 캐치하여 자동 갱신
- **Suspense 통합**: 토큰 갱신 중 Loading fallback 표시

## 인증 흐름




### 토큰 만료 시 자동 갱신
```
accessToken 만료 → API 401 응답
    → withAuth에서 UnauthorizedError throw
    → RefreshTokenErrorBoundary가 캐치
    → RefreshTokenClient 렌더링 (fallback UI 표시)
    → refreshTokenAction 실행
    → POST /api/auth/refresh
    → 새 accessToken 쿠키 설정
    → Error Boundary reset
    → 컴포넌트 재렌더링
```

## 핵심 컴포넌트

### `withAuth(fetch)`
서버 컴포넌트에서 인증이 필요한 API 호출 시 사용합니다.

```typescript
// 사용 예시
const response = await withAuth(fetch)("http://localhost:3000/api/user");
```

- 자동으로 Authorization 헤더에 accessToken 추가
- 401 응답 시 `UnauthorizedError` throw → Error Boundary가 캐치

### `AuthSuspense`
Suspense와 Error Boundary를 조합한 컴포넌트입니다.

```tsx
<AuthSuspense fallback={<div>Loading...</div>}>
  <ProtectedComponent />
</AuthSuspense>
```

- 로딩 중: Suspense fallback 표시
- 401 에러 시: 토큰 갱신 후 자동 재시도

### `RefreshTokenClient`
토큰 갱신을 실행하는 클라이언트 컴포넌트입니다.

- Singleton promise로 중복 갱신 방지
- 갱신 성공 시 모든 Error Boundary reset

## 설계 원칙

### 1. Middleware에서 토큰 검증 fetch 수행하지 않음
- Middleware는 쿠키 존재 여부만 확인
- 실제 토큰 유효성은 API 호출 시점에 검증
- 불필요한 네트워크 요청 방지

### 2. 서버 검증 기반 만료 처리
- accessToken은 시간 만료 외에도 서버에서 만료 가능 (중복 로그인 등)
- 클라이언트가 아닌 서버 응답(401)을 기준으로 갱신 결정

### 3. Loading 상태 처리
- 토큰 갱신 중 사용자에게 Loading fallback 표시
- Error Boundary + Suspense 조합으로 UX 개선

## 요구사항

- [x] accessToken 만료 시 refreshToken으로 자동 갱신
- [x] 서버 기반 토큰 검증 (중복 로그인 등)
- [x] 토큰 갱신 중 Loading fallback 표시
- [x] Middleware에서 매 요청마다 토큰 검증 fetch 미수행
