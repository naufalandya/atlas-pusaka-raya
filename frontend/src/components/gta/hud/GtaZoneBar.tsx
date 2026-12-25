import React from 'react';

interface GtaZoneBarProps {
  currentZone: 'park' | 'museum' | 'peak' | 'sanctum';
  onExitToPark?: () => void;
  onTakeElevatorToPeak?: () => void;
  onTakeElevatorToMuseum?: () => void;
}

/**
 * @deprecated Integrated directly into GtaTopHud for cleaner, non-overlapping HUD layout
 */
export const GtaZoneBar: React.FC<GtaZoneBarProps> = () => {
  return null;
};
