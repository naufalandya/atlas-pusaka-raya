import React from 'react';
import { Timer, Flag } from 'lucide-react';
import { JourneyStage } from '../types';
import { QUEST_STAGES_CONFIG } from '../constants/gameData';
import { Panel, Pemisah, Label, Angka } from './HudPrimitif';

interface GtaQuestTrackerProps {
  currentStage: JourneyStage;
  timeTrialTimer: number | null;
  timeTrialCheckpoint: number;
}

/** Pelacak misi. Ikon emoji pada data tidak dirender; babak dan perintahnya
 *  yang dibaca, dengan bentuk yang sama seperti bilah HUD lain. */
export const GtaQuestTracker: React.FC<GtaQuestTrackerProps> = ({
  currentStage,
  timeTrialTimer,
  timeTrialCheckpoint
}) => {
  const stageInfo = QUEST_STAGES_CONFIG[currentStage] || QUEST_STAGES_CONFIG.free_roam;
  const babak = stageInfo.chapter.split(':')[0];

  return (
    <div className="min-w-0 max-w-[34rem] pointer-events-none">
      <Panel className="h-11 px-3.5 flex items-center gap-2.5">
        <Flag className="w-3.5 h-3.5 text-nila shrink-0" strokeWidth={1.9} />

        <Label className="shrink-0 hidden sm:inline">{babak}</Label>

        <Pemisah className="hidden sm:block" />

        <span className="font-sans text-[13px] font-semibold text-tinta truncate">
          {stageInfo.instruction(timeTrialCheckpoint)}
        </span>

        {timeTrialTimer !== null && (
          <>
            <Pemisah />
            <span className="shrink-0 inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-merah-soft border border-merah">
              <Timer className="w-3.5 h-3.5 text-merah" strokeWidth={2} />
              <Angka className="text-[12.5px] font-bold text-merah">{timeTrialTimer}s</Angka>
            </span>
          </>
        )}
      </Panel>
    </div>
  );
};
