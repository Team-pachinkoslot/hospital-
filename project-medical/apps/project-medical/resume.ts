import {cases} from '../../fixtures/medical/cases';

const key = 'project-medical-session-v1';
type Session = {id:string; answer:string; cmd:string; hint:boolean; output:string[]};

export function readSession() {
  try {
    const value = JSON.parse(localStorage.getItem(key) || 'null');
    const stage = cases.find(c => c.id === value?.id);
    if (!stage || typeof value.answer !== 'string' || typeof value.cmd !== 'string'
        || typeof value.hint !== 'boolean' || !Array.isArray(value.output)
        || !value.output.every((s:unknown) => typeof s === 'string')) return null;
    return {stage, session:value as Session};
  } catch { return null; }
}

export function saveSession(session:Session | null) {
  try {
    if (!session) localStorage.removeItem(key);
    else localStorage.setItem(key,JSON.stringify({...session, output:session.output.slice(-100)}));
  } catch { /* Training still works when browser storage is disabled. */ }
}
