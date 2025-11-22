export enum ProcessingStatus {
  IDLE = 'IDLE',
  PROCESSING = 'PROCESSING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}

export interface DocumentData {
  fileName: string;
  htmlContent: string;
  originalType: 'docx' | 'html' | null;
  messages?: any[];
}

export interface EditorState {
  content: string;
  lastUpdated: number;
}