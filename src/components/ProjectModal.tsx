import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  FileText,
  Layers,
  Play,
  Sparkles,
  X,
} from 'lucide-react';
import { ULTRA_INTAKE_SAMPLES } from '../data/portfolioData';
import type { ProjectItem } from '../types/portfolio';

interface ProjectModalProps {
  project: ProjectItem;
  initialTab: 'architecture' | 'interactive';
  onClose: () => void;
}

const LAYER_BADGE_STYLES: Record<string, string> = {
  Ingestion: 'bg-blue-500/15 text-blue-700 dark:text-blue-300 border-blue-500/30',
  Processing: 'bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border-cyan-500/30',
  Orchestration: 'bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border-indigo-500/30',
  Storage: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
  'UI / API': 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30',
};

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  initialTab,
  onClose,
}) => {
  const hasInteractive = Boolean(project.hasLiveMapper || project.hasRuleSimulator);
  const [activeTab, setActiveTab] = useState<'architecture' | 'interactive'>(
    hasInteractive ? initialTab : 'architecture'
  );

  // Ultra Intake live mapper state
  const [sampleIndex, setSampleIndex] = useState(0);
  const [pipelineStage, setPipelineStage] = useState<'parsed' | 'standardized'>('standardized');
  const [copiedJson, setCopiedJson] = useState(false);

  // HRMS rule simulator state
  const [shiftStart, setShiftStart] = useState('09:30');
  const [punchIn, setPunchIn] = useState('09:38');
  const [punchOut, setPunchOut] = useState('19:45');
  const [graceMinutes, setGraceMinutes] = useState(15);
  const [adjacentHolidaySandwich, setAdjacentHolidaySandwich] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const activeSample = ULTRA_INTAKE_SAMPLES[sampleIndex];
  const outputJson =
    pipelineStage === 'parsed'
      ? JSON.stringify(activeSample.parsedExtraction, null, 2)
      : JSON.stringify(activeSample.standardizedJson, null, 2);

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(outputJson);
      setCopiedJson(true);
      setTimeout(() => setCopiedJson(false), 1800);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  // Simple deterministic calculation for HRMS Rule Engine Demo
  const toMinutes = (hhmm: string) => {
    const [h, m] = hhmm.split(':').map(Number);
    return h * 60 + m;
  };
  const shiftStartMins = toMinutes(shiftStart);
  const punchInMins = toMinutes(punchIn);
  const punchOutMins = toMinutes(punchOut);
  const lateBy = Math.max(0, punchInMins - shiftStartMins);
  const isWithinGrace = lateBy <= graceMinutes;
  const roundedPunchInMins =
    Math.round(punchInMins / 15) * 15;
  const workedMinutes = Math.max(0, punchOutMins - punchInMins);
  const standardShiftMinutes = 9 * 60;
  const overtimeMinutes = Math.max(0, workedMinutes - standardShiftMinutes);

  const formatMinsToHHMM = (mins: number) => {
    const h = Math.floor(mins / 60)
      .toString()
      .padStart(2, '0');
    const m = (mins % 60).toString().padStart(2, '0');
    return `${h}:${m}`;
  };

  const hrmsOutputJson = JSON.stringify(
    {
      shiftPolicy: 'CORP-FLEX-09H',
      shiftStart,
      rawPunch: { in: punchIn, out: punchOut },
      roundedPunchIn: formatMinsToHHMM(roundedPunchInMins),
      lateMinutes: lateBy,
      graceThresholdMinutes: graceMinutes,
      attendanceStatus: adjacentHolidaySandwich
        ? 'LOP_SANDWICH_APPLIED'
        : isWithinGrace
          ? 'PRESENT_ON_TIME'
          : 'PRESENT_LATE_PENALTY_APPLIED',
      payableHours: Number((workedMinutes / 60).toFixed(2)),
      overtimeEligibleHours: Number((overtimeMinutes / 60).toFixed(2)),
      payrollSyncReady: true,
    },
    null,
    2
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700/80 dark:bg-[#0b1324]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-4 dark:border-slate-800">
          <div>
            <span className="font-mono text-xs font-semibold text-blue-600 dark:text-blue-400">
              {project.domain} · {project.period}
            </span>
            <h3
              id="modal-project-title"
              className="mt-0.5 text-xl font-bold text-slate-900 sm:text-2xl dark:text-white"
            >
              {project.title} — {project.subtitle}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg border border-slate-200 p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        {/* Modal Tabs */}
        {hasInteractive && (
          <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-50 px-6 py-2.5 dark:border-slate-800 dark:bg-[#080f1e]">
            <button
              type="button"
              onClick={() => setActiveTab('architecture')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                activeTab === 'architecture'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-200/70 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              System Architecture Flow
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('interactive')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                activeTab === 'interactive'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-200/70 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              {project.hasLiveMapper ? (
                <>
                  <Sparkles className="h-3.5 w-3.5" />
                  Interactive Unstructured Text → JSON Mapper
                </>
              ) : (
                <>
                  <Clock className="h-3.5 w-3.5" />
                  Interactive Attendance Rule Engine
                </>
              )}
            </button>
          </div>
        )}

        {/* Modal Body */}
        <div className="custom-scrollbar flex-1 overflow-y-auto p-6">
          {activeTab === 'architecture' && (
            <div className="space-y-6">
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {project.summary}
              </p>

              {/* Visual Architecture Flow */}
              <div>
                <h4 className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  End-to-End Pipeline &amp; Execution Flow
                </h4>
                <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                  {project.architectureFlow.map((node, index) => (
                    <div
                      key={node.step}
                      className="relative flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/60"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-xs font-bold text-blue-600 dark:text-blue-400">
                            STEP {node.step}
                          </span>
                          <span
                            className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold ${
                              LAYER_BADGE_STYLES[node.layer] ?? ''
                            }`}
                          >
                            {node.layer}
                          </span>
                        </div>
                        <h5 className="mt-2 text-sm font-bold text-slate-900 dark:text-white">
                          {node.title}
                        </h5>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                          {node.detail}
                        </p>
                      </div>

                      {index < project.architectureFlow.length - 1 && (
                        <div className="mt-3 flex items-center gap-1 font-mono text-[10px] text-slate-400">
                          <span>Flows to Step {project.architectureFlow[index + 1].step}</span>
                          <ArrowRight className="h-3 w-3 text-emerald-500" />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Engineering Highlights */}
              <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/40">
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Key Engineering Outcomes
                </h4>
                <ul className="mt-3 space-y-2">
                  {project.highlights.map((bullet, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* Live Ultra Intake PDF-to-JSON Mapper */}
          {activeTab === 'interactive' && project.hasLiveMapper && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-500/25 bg-emerald-500/5 px-4 py-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                    Sample Document:
                  </span>
                  {ULTRA_INTAKE_SAMPLES.map((sample, idx) => (
                    <button
                      key={sample.id}
                      type="button"
                      onClick={() => setSampleIndex(idx)}
                      className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
                        sampleIndex === idx
                          ? 'bg-emerald-600 text-white'
                          : 'border border-slate-200 bg-white text-slate-700 hover:border-emerald-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                      }`}
                    >
                      {sample.label}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white p-1 dark:border-slate-700 dark:bg-slate-900">
                  <button
                    type="button"
                    onClick={() => setPipelineStage('parsed')}
                    className={`rounded-md px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors ${
                      pipelineStage === 'parsed'
                        ? 'bg-blue-600 text-white'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    Stage 1: Parsed Tokens
                  </button>
                  <button
                    type="button"
                    onClick={() => setPipelineStage('standardized')}
                    className={`rounded-md px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors ${
                      pipelineStage === 'standardized'
                        ? 'bg-emerald-600 text-white'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    Stage 2: Standardized JSON
                  </button>
                </div>
              </div>

              <div className="grid gap-4 lg:grid-cols-2">
                {/* Left: Raw Unstructured PDF Extracted Text */}
                <div className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-[#070d19]">
                  <div className="flex items-center justify-between border-b border-slate-200 px-4 py-2.5 dark:border-slate-800">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-slate-700 dark:text-slate-300">
                      <FileText className="h-3.5 w-3.5 text-blue-500" />
                      {activeSample.sourceDocName}
                    </span>
                    <span className="rounded bg-amber-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-amber-700 dark:text-amber-300">
                      Unstructured Input
                    </span>
                  </div>
                  <pre className="custom-scrollbar flex-1 overflow-auto p-4 font-mono text-xs leading-6 whitespace-pre-wrap text-slate-700 dark:text-slate-300">
                    {activeSample.unstructuredText}
                  </pre>
                </div>

                {/* Right: Transformed JSON Output */}
                <div className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-slate-900 text-slate-100 dark:border-slate-800 dark:bg-[#050912]">
                  <div className="flex items-center justify-between border-b border-slate-800 px-4 py-2.5">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-emerald-400">
                      <Play className="h-3 w-3 fill-current" />
                      {pipelineStage === 'parsed'
                        ? 'raw-extraction.json'
                        : 'ich-e2b-standardized.json'}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyJson}
                      className="inline-flex items-center gap-1 rounded-md border border-slate-700 bg-slate-800 px-2 py-1 font-mono text-[11px] text-slate-200 hover:border-emerald-500"
                    >
                      {copiedJson ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-400" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          Copy JSON
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="custom-scrollbar max-h-80 flex-1 overflow-auto p-4 font-mono text-xs leading-5 text-emerald-300">
                    {outputJson}
                  </pre>
                </div>
              </div>

              {/* Transformation Notes */}
              <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-900/50">
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  TypeScript Mapper Transformations Applied
                </h4>
                <ul className="mt-2.5 space-y-1.5">
                  {activeSample.mappingNotes.map((note, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* Interactive HRMS Attendance Rule Engine */}
          {activeTab === 'interactive' && project.hasRuleSimulator && (
            <div className="space-y-5">
              <div className="grid gap-5 lg:grid-cols-2">
                <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/50">
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                    Configure Policy &amp; Biometric Punches
                  </h4>

                  <div className="grid grid-cols-2 gap-3">
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                      Assigned Shift Start
                      <input
                        type="time"
                        value={shiftStart}
                        onChange={(e) => setShiftStart(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-xs dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                      />
                    </label>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                      Grace Window (mins)
                      <input
                        type="number"
                        min={0}
                        max={60}
                        value={graceMinutes}
                        onChange={(e) => setGraceMinutes(Number(e.target.value) || 0)}
                        className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-xs dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                      />
                    </label>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                      Biometric Punch IN
                      <input
                        type="time"
                        value={punchIn}
                        onChange={(e) => setPunchIn(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-xs dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                      />
                    </label>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                      Biometric Punch OUT
                      <input
                        type="time"
                        value={punchOut}
                        onChange={(e) => setPunchOut(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-xs dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                      />
                    </label>
                  </div>

                  <label className="flex cursor-pointer items-center gap-2.5 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                    <input
                      type="checkbox"
                      checked={adjacentHolidaySandwich}
                      onChange={(e) => setAdjacentHolidaySandwich(e.target.checked)}
                      className="h-4 w-4 rounded accent-blue-600"
                    />
                    Simulate Adjacent Unapproved Leave (Sandwich Rule Trigger)
                  </label>
                </div>

                <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-900 text-slate-100 dark:border-slate-800 dark:bg-[#050912]">
                  <div className="border-b border-slate-800 px-4 py-2.5 font-mono text-xs font-semibold text-blue-400">
                    attendance-calculation-output.json
                  </div>
                  <pre className="custom-scrollbar overflow-auto p-4 font-mono text-xs leading-6 text-cyan-300">
                    {hrmsOutputJson}
                  </pre>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
