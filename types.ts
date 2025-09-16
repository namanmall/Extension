export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

// FIX: Add View enum for different application views.
export enum View {
  Chat = 'chat',
  Summarize = 'summarize',
  Write = 'write',
}

// FIX: Simplify Model enum to only include the supported model.
export enum Model {
  Gemini = 'gemini',
}
