import { View, Model } from './types';

export const NAV_ITEMS = [
  {
    id: View.Chat,
    label: 'Chat',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
    ),
  },
  {
    id: View.Summarize,
    label: 'Summarize',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3h7a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-7m0-18H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7m0-18v18"></path><path d="M16 12H8"></path><path d="M16 8H8"></path><path d="M10 16H8"></path></svg>
    ),
  },
  {
    id: View.Write,
    label: 'Write',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>
    ),
  },
];

export const MODEL_OPTIONS = [
  {
    id: Model.Gemini,
    name: 'Gemini 2.5',
    icon: (
        <svg width="24" height="24" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M37.3333 19.3333C37.3333 18.2288 36.4379 17.3333 35.3333 17.3333C34.2288 17.3333 33.3333 18.2288 33.3333 19.3333C33.3333 20.4379 34.2288 21.3333 35.3333 21.3333C36.4379 21.3333 37.3333 20.4379 37.3333 19.3333Z" fill="url(#gemini-paint0_linear_1_2)"/>
            <path d="M21.3333 37.3333C21.3333 36.2288 20.4379 35.3333 19.3333 35.3333C18.2288 35.3333 17.3333 36.2288 17.3333 37.3333C17.3333 38.4379 18.2288 39.3333 19.3333 39.3333C20.4379 39.3333 21.3333 38.4379 21.3333 37.3333Z" fill="url(#gemini-paint1_linear_1_2)"/>
            <path d="M30.6667 9.66667C30.6667 15.1895 26.1895 19.6667 20.6667 19.6667C15.1438 19.6667 10.6667 15.1895 10.6667 9.66667C10.6667 4.14378 15.1438 -0.333328 20.6667 -0.333328C26.1895 -0.333328 30.6667 4.14378 30.6667 9.66667Z" fill="url(#gemini-paint2_linear_1_2)"/>
            <path d="M28.3333 30.6667C28.3333 26.1895 24.1895 22 19.6667 22C15.1438 22 11 26.1895 11 30.6667C11 35.1438 15.1438 39.3333 19.6667 39.3333C24.1895 39.3333 28.3333 35.1438 28.3333 30.6667Z" fill="url(#gemini-paint3_linear_1_2)"/>
            <defs>
                <linearGradient id="gemini-paint0_linear_1_2" x1="33.3333" y1="19.3333" x2="37.3333" y2="19.3333" gradientUnits="userSpaceOnUse"><stop stopColor="#FBCFE8"/><stop offset="1" stopColor="#A855F7"/></linearGradient>
                <linearGradient id="gemini-paint1_linear_1_2" x1="17.3333" y1="37.3333" x2="21.3333" y2="37.3333" gradientUnits="userSpaceOnUse"><stop stopColor="#67E8F9"/><stop offset="1" stopColor="#0EA5E9"/></linearGradient>
                <linearGradient id="gemini-paint2_linear_1_2" x1="10.6667" y1="9.66667" x2="30.6667" y2="9.66667" gradientUnits="userSpaceOnUse"><stop stopColor="#A5B4FC"/><stop offset="1" stopColor="#6366F1"/></linearGradient>
                <linearGradient id="gemini-paint3_linear_1_2" x1="11" y1="30.6667" x2="28.3333" y2="30.6667" gradientUnits="userSpaceOnUse"><stop stopColor="#FBCFE8"/><stop offset="1" stopColor="#A855F7"/></linearGradient>
            </defs>
        </svg>
    ),
  },
];
