import { ObjectionItem, ParsedPhases, RubricItem } from '../types';

export function parseScriptMarkdown(markdown: string) {
  // Extract Title / Product Name
  const titleMatch = markdown.match(/#\s*\[?(.*?)\]?\s*세일즈 전화 스크립트/i) || markdown.match(/#\s*(.*?)\n/);
  const productName = titleMatch ? titleMatch[1].replace(/\[|\]/g, '').trim() : '세일즈 전화 스크립트';

  // Extract Call Goal, Target Persona, Expected Duration from header quote
  const goalMatch = markdown.match(/통화\s*목표\*?:?\s*([^|\n]*)/i);
  const targetMatch = markdown.match(/타겟\s*직책\*?:?\s*([^|\n]*)/i);
  const durationMatch = markdown.match(/예상\s*통화\s*시간\*?:?\s*([^\n>]*)/i);

  const callGoal = goalMatch ? goalMatch[1].trim() : '30분 미팅 예약';
  const targetPersona = targetMatch ? targetMatch[1].trim() : '실무 담당자 및 결정권자';
  const expectedDuration = durationMatch ? durationMatch[1].trim() : '3~5분';

  // Extract Phase sections by matching headers
  const getSectionContent = (startPattern: RegExp, endPattern?: RegExp) => {
    const startIndex = markdown.search(startPattern);
    if (startIndex === -1) return '';

    const sub = markdown.slice(startIndex);
    if (endPattern) {
      const matchEnd = sub.slice(5).search(endPattern);
      if (matchEnd !== -1) {
        return sub.slice(0, matchEnd + 5).trim();
      }
    }
    return sub.trim();
  };

  const overview = getSectionContent(/\[Script Overview\]/i, /\[Phase 0:/i);
  const phase0Gatekeeper = getSectionContent(/\[Phase 0:/i, /\[Phase 1:/i);
  const phase1Hook = getSectionContent(/\[Phase 1:/i, /\[Phase 2:/i);
  const phase2Discovery = getSectionContent(/\[Phase 2:/i, /\[Phase 3:/i);
  const phase3Pitch = getSectionContent(/\[Phase 3:/i, /\[Phase 4:/i);
  const phase4Raw = getSectionContent(/\[Phase 4:/i, /\[Phase 5:/i);
  const phase5Closing = getSectionContent(/\[Phase 5:/i, /\[자가 평가표/i);
  const rubricRaw = getSectionContent(/\[자가 평가표/i, /CHANGE LOG/i);

  // Parse Objection Table from Phase 4
  const objectionItems: ObjectionItem[] = [];
  const tableRows = phase4Raw.split('\n').filter(line => line.includes('|') && !line.includes('---|---'));
  
  if (tableRows.length > 1) {
    // skip header row
    for (let i = 1; i < tableRows.length; i++) {
      const cols = tableRows[i].split('|').map(c => c.trim()).filter((_, idx, arr) => idx > 0 && idx < arr.length - 1);
      if (cols.length >= 4) {
        objectionItems.push({
          pattern: cols[0],
          koreanExpression: cols[1],
          psychology: cols[2],
          script: cols[3],
        });
      }
    }
  }

  // Parse Rubric Table
  const rubricItems: RubricItem[] = [];
  const rubricRows = rubricRaw.split('\n').filter(line => line.includes('|') && !line.includes('---|---'));
  if (rubricRows.length > 1) {
    for (let i = 1; i < rubricRows.length; i++) {
      const cols = rubricRows[i].split('|').map(c => c.trim()).filter((_, idx, arr) => idx > 0 && idx < arr.length - 1);
      if (cols.length >= 4) {
        const scoreNum = parseInt(cols[2].replace(/[^0-9]/g, ''), 10) || 10;
        rubricItems.push({
          category: cols[0],
          criterion: cols[1],
          score: scoreNum,
          comment: cols[3],
        });
      }
    }
  }

  // Extract Changelog if present
  const changelog: string[] = [];
  const changelogMatch = markdown.match(/CHANGE LOG 📝([\s\S]*)$/i);
  if (changelogMatch && changelogMatch[1]) {
    const lines = changelogMatch[1].split('\n');
    lines.forEach(l => {
      const clean = l.replace(/^[-*•]\s*/, '').trim();
      if (clean) changelog.push(clean);
    });
  }

  const parsedPhases: ParsedPhases = {
    overview,
    phase0Gatekeeper,
    phase1Hook,
    phase2Discovery,
    phase3Pitch,
    phase4Objections: objectionItems,
    phase5Closing,
    evaluationRubric: rubricItems,
  };

  return {
    productName,
    callGoal,
    targetPersona,
    expectedDuration,
    parsedPhases,
    changelog,
  };
}
