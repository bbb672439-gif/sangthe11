export enum ApiKeySource {
  DEFAULT = 'DEFAULT',
  CUSTOM = 'CUSTOM',
}

export interface Settings {
  apiKeySource: ApiKeySource;
  customApiKeys: string[];
  currentApiKeyIndex: number;
}

// FIX: Add missing properties to WorldCreationState to match usage in GameState and components.
export interface WorldCreationState {
  description: string;
  isNsfw: boolean;
  character: {
    name: string;
    gender: 'Nam' | 'Nữ' | 'Tự định nghĩa';
    customGender: string;
    personality?: string;
    skills?: string;
  };
}

export interface GameTurn {
  selectedEvent: string | null;
  storyText: string;
  omniscientInterlude?: {
    title: string;
    text: string;
  }
}

export interface NPC {
  id: string;
  name: string;
  // QUY TẮC CỐT LÕI: Giới tính và Mô tả là bất biến sau khi được tạo.
  // Logic của trò chơi sẽ luôn bảo toàn các giá trị ban đầu của chúng.
  gender: string;
  /** A short, immutable description of the NPC's appearance and personality. */
  description: string;
  isProtected?: boolean;
  sortOrder?: number;
}

export interface ChronicleEntry {
  turnNumber: number;
  timestamp: string;
  isoTimestamp?: string;
  summary: string;
}

// Dummy GameState for UI showcase
export interface GameState {
  history: GameTurn[];
  worldContext: WorldCreationState;
  npcs: NPC[];
  chronicleHistory: ChronicleEntry[];
  currentChoices?: string[];
}

export type ViewMode = 'desktop' | 'mobile';

export interface SaveGame {
  id: string; // ISO timestamp string for unique ID
  name: string;
  timestamp: string; // ISO timestamp string
  turnNumber: number;
  characterName: string;
  gameState: GameState;
}

export interface AnalysisTag {
  tag: string;
  description: string;
}

export type NpcTalkativeness = 'RESERVED' | 'NORMAL' | 'CHATTY' | 'VERBOSE';

export type DescriptionFrequency = 'SUBTLE' | 'NORMAL' | 'PROMINENT';

export type ProtagonistPresence = 'PERSPECTIVE_SHIFT' | 'NORMAL' | 'SUBTLE' | 'NONE';