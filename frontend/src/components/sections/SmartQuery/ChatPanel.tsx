import ReactMarkdown from 'react-markdown';
import { assetUrl } from '@/lib/basePath';
import type { Message } from '@/types';
import { HIDE_SCROLLBAR, EXAMPLE_QUESTIONS } from './constants';

interface ChatPanelProps {
  messages: Message[];
  isLoading: boolean;
  input: string;
  onInputChange: (value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  onShowInfo: () => void;
  onExampleClick: (question: string) => void;
  scrollRef: React.RefObject<HTMLDivElement | null>;
  inputRef: React.RefObject<HTMLInputElement | null>;
}

export default function ChatPanel({
  messages,
  isLoading,
  input,
  onInputChange,
  onSubmit,
  onShowInfo,
  onExampleClick,
  scrollRef,
  inputRef,
}: ChatPanelProps) {
  return (
    <>
      {/* Messages */}
      <div
        ref={scrollRef}
        className={`flex-1 min-h-0 overflow-y-auto space-y-4 pt-3 mb-6 scroll-smooth ${HIDE_SCROLLBAR}`}
      >
        {messages.map((msg, index) => (
          <div key={msg.id} className="leading-relaxed text-sm">
            {msg.role === 'user' ? (
              <p className="text-black font-bold">
                <span className="text-black/60">{'>'} </span>
                {msg.content}
              </p>
            ) : (
              <div className="text-black/80 pl-4 chat-markdown">
                <ReactMarkdown>{msg.content}</ReactMarkdown>
              </div>
            )}
            {/* Show example questions after the first assistant message */}
            {index === 0 && msg.role === 'assistant' && (
              <div className="mt-4 pl-4 space-y-3">
                <p className="text-black text-sm font-bold tracking-wider">[EXAMPLE QUERIES - click to use]</p>
                {Object.values(EXAMPLE_QUESTIONS).map((category) => (
                  <div key={category.title}>
                    <p className="text-black/70 text-sm font-medium mb-1">// {category.title}</p>
                    <div className="flex flex-col">
                      {category.questions.map((question) => (
                        <span
                          key={question}
                          onClick={() => onExampleClick(question)}
                          className="text-sm text-black/80 font-medium cursor-pointer text-left pl-2"
                        >
                          {'>'} {question}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
        {isLoading && (
          <p className="text-black/60 pl-4 text-sm animate-pulse">_ processing...</p>
        )}
      </div>

      {/* Input */}
      <form onSubmit={onSubmit}>
        <div className="flex items-center text-sm border-t-2 border-black/30 pt-4">
          <span className="text-black font-bold mr-2">{'>'}</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => onInputChange(e.target.value)}
            disabled={isLoading}
            placeholder="enter query_"
            className="flex-1 bg-transparent focus:outline-none text-black placeholder:text-black/40 disabled:opacity-50 font-mono"
            autoComplete="off"
            spellCheck={false}
            aria-label="Query input"
            aria-describedby="query-hint"
          />
          <span className="text-[#01adef] animate-pulse">█</span>
        </div>
      </form>

      <footer className="mt-4 flex items-center justify-between text-sm text-black font-medium tracking-wider">
        <span id="query-hint">[ENTER] submit</span>
        <button
          type="button"
          onClick={onShowInfo}
          className="p-1 opacity-60 hover:opacity-100 transition-opacity"
          aria-label="Show project info"
        >
          <img
            src={assetUrl("/info-circle.svg")}
            alt="Info"
            width={20}
            height={20}
          />
        </button>
      </footer>
    </>
  );
}
