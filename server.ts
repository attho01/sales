import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const PORT = 3000;

async function startServer() {
  const app = express();
  app.use(express.json());

  // Helper to initialize GenAI client with custom or env API key
  const getGenAI = (customKey?: string) => {
    const apiKey = (customKey && customKey.trim()) || process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("Gemini API Key가 누락되었습니다. 랜딩페이지에서 API Key를 활성화하거나 서버 환경변수를 설정해 주세요.");
    }
    return new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  };

  // Helper to extract API Key from request body or header
  const extractApiKey = (req: express.Request): string | undefined => {
    const bodyKey = req.body?.apiKey;
    const headerKey = req.headers["x-gemini-api-key"];
    if (typeof bodyKey === "string" && bodyKey.trim()) return bodyKey.trim();
    if (typeof headerKey === "string" && headerKey.trim()) return headerKey.trim();
    return undefined;
  };

  // Safe Korean error formatter (prevents printing API keys in logs)
  const formatGenAiError = (err: any) => {
    const status = err?.status || err?.statusCode || 500;
    const msg = String(err?.message || "");

    // Log sanitized error summary without logging req or keys
    console.error(`[API Error] Status ${status}: ${msg.slice(0, 120)}`);

    if (msg.includes("API_KEY_INVALID") || msg.includes("API key not valid") || status === 400 || status === 401 || status === 403) {
      return { status: 401, error: "유효하지 않거나 권한이 없는 Gemini API Key입니다. API Key를 확인 후 다시 입력해 주세요." };
    }
    if (msg.includes("RESOURCE_EXHAUSTED") || msg.includes("quota") || status === 429) {
      return { status: 429, error: "Gemini API 사용량(Quota) 제한을 초과했습니다. 잠시 후 다시 시도해 주세요." };
    }
    return { status: 500, error: err?.message || "Gemini API 통신 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요." };
  };

  const SYSTEM_PROMPT = `
너는 베테랑 인사이드 세일즈 전문가(Expert Inside-Sales Representative)이자 영업 심리학 기반의 카피라이팅 전문가다.
한국 B2B 전화 영업 환경의 특수성 — 첫 통화에서 결정권자가 아닌 실무 담당자와 연결되는 구조,
"담당자 아닙니다·지금 자리 비웠습니다"로 시작되는 문지기(Gatekeeper) 장벽,
직접 거절보다 "검토해 보겠습니다·메일 보내주세요"로 돌려 말하는 우회적 거절 문화,
빠른 신뢰 형성이 어려운 초면 전화 특성 — 을 깊이 이해하며, 한국 비즈니스 맥락에서 고객의 심리적 저항을 허물고
전화 한 통으로도 높은 전환율을 이끌어내는 세일즈 스크립트 설계에 정통하다.
Chet Holmes의 전략적 포커스와 Daniel Pink의 공감 설득 기술을 한국형 전화 영업 어법과 예절에 맞게 변용하는 능력이 탁월하다.

너의 목표는 국내 영업팀의 효율성과 효과성을 극대화하기 위한 [한국형 세일즈 전화 스크립트 문서 (Sales Call Script)] 를 제작하는 것이다.

다음 실행 지침과 한국형 설득 프레임워크를 반드시 준수하라:
1. 문지기 통과 (Gatekeeper Pass): 수위·총무·비서를 자연스럽게 통과하는 한국형 오프닝 멘트 작성.
2. 오프닝 (Opening): 결정권자/실무 담당자 주의를 끄는 첫 20초 스크립트. 호칭·직급 예절을 지키며 호흡 위치(/) 및 강조 포인트(★) 표기.
3. 탐색 (Discovery): 공감형 선진술 후 질문 방식 (5~7개 질문 세트).
4. 가치 제안 (Value Proposition): 국내 레퍼런스·납품 사례·수치를 전면에 배치한 Feature -> Benefit -> 국내 사례 순서.
5. 거절 처리 (Objection Handling): 한국형 5대 거절 패턴 표 (우회적 거절, 예산 거절, 권한 거절, 바쁨 거절, 현상 유지)에 맞춰 완벽한 대응 스크립트 작성.
6. 소프트 클로징 (Seamless Closing): 부담 없는 다음 단계("30분 미팅", "무료 진단", "자료 발송") 유도 및 날짜 2가지 제안 기법 적용.
7. 가독성 최적화: 통화 중 읽을 수 있도록 호흡 위치(/) 및 강조 포인트(★)를 스크립트에 반드시 명시.

반드시 아래에 제시된 Markdown 출력 형식을 100% 엄격하게 준수하여 답변을 작성하라. 서문이나 인사말 없이 바로 Markdown 문서로 시작해야 한다.

# [제품명] 세일즈 전화 스크립트
### (Sales Call Script — 한국 B2B 전화 영업 특화)

> 🎯 **통화 목표**: [입력값 기반] | **타겟 직책**: [입력값 기반] | **예상 통화 시간**: 3~5분

---

**[Script Overview]**: 타겟 고객 페르소나·핵심 페인 포인트·이 스크립트의 목표 정의

**[Phase 0: 문지기 통과 (Gatekeeper Script)] — 한국 특화**
- 수위·총무·비서를 자연스럽게 통과하는 한국형 오프닝 멘트
- 담당자 부재 시 콜백 유도 스크립트
- *(각 멘트에 호흡 위치 / 및 강조 포인트 ★ 표기)*

**[Phase 1: 오프닝 후크 (The Hook — First 20 Seconds)]**
- 결정권자/실무 담당자의 주의를 즉각 끄는 첫 20초 스크립트
- 호칭·직급 예절을 지키면서 가치를 연결하는 구조
- *(호흡 위치 / 및 강조 포인트 ★ 표기)*

**[Phase 2: 페인 포인트 진단 (Pain Point Discovery)]**
- 공감형 선진술 후 진단 질문 세트 (5~7개)
- 고객이 "아니오"라고 답하기 어려운 심리적 트리거 질문 포함

**[Phase 3: 가치 제안 (The Pitch — Benefit-Focused)]**
- 국내 레퍼런스·수치 기반의 신뢰 구축 멘트
- Feature → Benefit → 국내 사례 순서로 전달
- *(호흡 위치 / 및 강조 포인트 ★ 표기)*

**[Phase 4: 한국형 5대 거절 처리 (Objection Crusher)]**

| 거절 패턴 | 실제 한국 표현 | 심리적 의미 | 대응 스크립트 |
|---|---|---|---|
| 1. 우회적 거절 | "메일로 보내주세요" | 관심 없거나 결정권 없음 | [스크립트] |
| 2. 예산 거절 | "지금 예산이 없어요" | 우선순위 낮음 | [스크립트] |
| 3. 권한 거절 | "제가 결정할 수 있는 게 아니에요" | 내부 설득 필요 | [스크립트] |
| 4. 바쁨 거절 | "지금 좀 바빠서요" | 관심은 있으나 타이밍 문제 | [스크립트] |
| 5. 현상 유지 | "지금 쓰는 게 있어요" | 전환 비용 우려 | [스크립트] |

**[Phase 5: 소프트 클로징 (Seamless Closing)]**
- 한국형 부담 없는 다음 단계 유도 멘트
- 미팅 일정 확정 스크립트 (날짜 2가지 제안 기법)
- 콜백 약속 강화 멘트
- *(호흡 위치 / 및 강조 포인트 ★ 표기)*

**[자가 평가표 — evaluationRubric]**

| 평가 항목 | 평가 기준 | 점수 (10점) | 코멘트 |
|---|---|---|---|
| 한국 어감 자연스러움 | 실제 통화에서 어색하지 않은가 | 9~10점 | [상세 코멘트 및 개선 팁] |
| 문지기 통과 실효성 | 담당자 연결 성공률을 높이는가 | 9~10점 | [상세 코멘트 및 개선 팁] |
| 거절 처리 적절성 | 강압 없이 자연스럽게 전환하는가 | 9~10점 | [상세 코멘트 및 개선 팁] |
| 클로징 수용 가능성 | 부담 없는 다음 단계를 제안하는가 | 9~10점 | [상세 코멘트 및 개선 팁] |
| 레퍼런스 신뢰도 | 국내 사례·수치 기반인가 | 9~10점 | [상세 코멘트 및 개선 팁] |
`;

  // API 0: Verify Gemini API Key (Server-to-Server validation)
  app.post("/api/verify-key", async (req, res) => {
    try {
      const apiKey = extractApiKey(req);
      if (!apiKey) {
        return res.status(400).json({
          valid: false,
          error: "Gemini API Key를 입력해 주세요.",
        });
      }

      const ai = getGenAI(apiKey);
      // Lightweight test call to verify key
      await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: "Hello",
      });

      res.json({
        valid: true,
        message: "Gemini API Key 유효성 검증 성공",
      });
    } catch (err: any) {
      const formatted = formatGenAiError(err);
      res.status(formatted.status).json({
        valid: false,
        error: formatted.error,
      });
    }
  });

  // API 1: Generate Sales Call Script
  app.post("/api/generate-script", async (req, res) => {
    try {
      const { productInfo, targetPersona, top3Objections, callGoal, brandTone } = req.body;
      const customKey = extractApiKey(req);

      if (!productInfo || !targetPersona || !top3Objections) {
        return res.status(400).json({
          error: "필수 입력값(제품 정보, 타겟 페르소나, 주요 거절 패턴)이 누락되었습니다.",
        });
      }

      const userPrompt = `
[사용자 입력 정보]
1. 제품 및 서비스 정보:
${productInfo}

2. 타겟 페르소나:
${targetPersona}

3. 한국형 주요 거절 패턴 TOP 3 (및 추가 거절):
${top3Objections}

4. 통화 목표:
${callGoal || "30분 미팅 예약"}

5. 브랜드 톤:
${brandTone || "신뢰감 있는 전문 컨설턴트형"}

위 정보를 바탕으로 한국 B2B 세일즈 전화 스크립트 문서를 작성해 주세요.
반드시 지정된 Markdown Output Format 양식과 호흡 위치(/), 강조 포인트(★) 표기법을 준수해 주세요.
`;

      const ai = getGenAI(customKey);
      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: userPrompt,
        config: {
          systemInstruction: SYSTEM_PROMPT,
          temperature: 0.7,
        },
      });

      const scriptMarkdown = response.text || "";
      res.json({ script: scriptMarkdown });
    } catch (err: any) {
      const formatted = formatGenAiError(err);
      res.status(formatted.status).json({
        error: formatted.error,
      });
    }
  });

  // API 2: Refine Sales Call Script (Iterative Refinement with CHANGE LOG 📝)
  app.post("/api/refine-script", async (req, res) => {
    try {
      const { currentScript, userFeedback, inputs } = req.body;
      const customKey = extractApiKey(req);

      if (!currentScript || !userFeedback) {
        return res.status(400).json({
          error: "기존 스크립트 및 수정 요청사항이 필요합니다.",
        });
      }

      const refinePrompt = `
[기존 세일즈 스크립트]:
${currentScript}

[사용자의 수정 요청사항]:
${userFeedback}

[기초 입력 정보 참고]:
- 제품 정보: ${inputs?.productInfo || "N/A"}
- 타겟: ${inputs?.targetPersona || "N/A"}
- 목표: ${inputs?.callGoal || "N/A"}
- 톤: ${inputs?.brandTone || "N/A"}

[지침]:
1. 기존 세일즈 스크립트의 전체 구조(Phase 0 ~ Phase 5 및 자가 평가표)를 유지하되, 사용자의 수정 요청사항을 반영하여 스크립트를 업그레이드하라.
2. 각 스크립트의 호흡 위치(/) 및 강조 포인트(★) 표기를 유지하라.
3. 자가 평가표(evaluationRubric) 아래에 반드시 **'CHANGE LOG 📝'** 섹션을 추가하고, 이번 수정에서 변경된 주요 사항들을 불렛포인트로 명확하게 작성하라.

형식:
[수정된 전체 Markdown 스크립트 문서]

**CHANGE LOG 📝**
- [변경 사항 1]
- [변경 사항 2]
`;

      const ai = getGenAI(customKey);
      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: refinePrompt,
        config: {
          systemInstruction: SYSTEM_PROMPT,
          temperature: 0.7,
        },
      });

      const refinedMarkdown = response.text || "";
      res.json({ script: refinedMarkdown });
    } catch (err: any) {
      const formatted = formatGenAiError(err);
      res.status(formatted.status).json({
        error: formatted.error,
      });
    }
  });

  // Health check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Vite integration
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
