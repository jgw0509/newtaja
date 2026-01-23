---
description: 도커를 사용하여 프로젝트 전체(클라이언트, 서버, DB)를 실행하는 방법
---

### 준비 사항
1. Docker Desktop이 설치되어 있고 실행 중인지 확인하세요.
2. 현재 실행 중인 로컬 서버(npm run dev 등)가 있다면 포트 충돌 방지를 위해 종료하는 것이 좋습니다.

### 실행 단계

1. **프로젝트 루트 디렉토리에서 터미널을 엽니다.**
2. **다음 명령어를 입력하여 컨테이너를 빌드하고 실행합니다:**
   ```bash
   docker-compose up --build
   ```
3. **실행 확인:**
   - 클라이언트: `http://localhost:5173`
   - 서버 API: `http://localhost:3000`
4. **활동 로그 확인 (도커 데스크탑):**
   - Docker Desktop을 엽니다.
   - `Containers` 탭에서 실행 중인 프로젝트 그룹을 찾습니다.
   - `server` 컨테이너의 로그를 클릭하여 실시간 활동(Level Started, Step Changed 등)을 확인합니다.

### 종료 방법
터미널에서 `Ctrl + C`를 누르거나 다음 명령어를 사용하세요:
```bash
docker-compose down
```
