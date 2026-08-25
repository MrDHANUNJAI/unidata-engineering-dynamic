import React, { useState, useEffect, useRef } from 'react';
import {
  MessageSquare,
  X,
  Send,
  Bot,
  User,
  PhoneCall,
  Sparkles,
  AlertCircle,
  FileText,
} from 'lucide-react';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  isCta?: boolean;
  isWhatsApp?: boolean;
  originalQuestion?: string;
}

interface ChatAssistantProps {
  onOpenConsultation: (serviceTitle?: string) => void;
}

/*
 * IMPORTANT:
 * Replace this number with your real WhatsApp number.
 * Include country code without +, spaces, or brackets.
 */
const WHATSAPP_NUMBER = '6512345678';

const QUICK_ACTIONS = [
  {
    text: 'What services do you offer?',
    query: 'What services does UNIDATA offer?',
  },
  {
    text: 'Explain Pipe Stress Analysis',
    query:
      'Tell me about your Pipe Stress Analysis and ASME code compliance.',
  },
  {
    text: 'How to submit a project inquiry?',
    query:
      'How can I submit a project inquiry or contact your engineers?',
  },
  {
    text: 'Do you support FEA & CFD?',
    query:
      'What are your Finite Element Analysis (FEA) and Computational Fluid Dynamics (CFD) capabilities?',
  },
];

const WEBSITE_ONLY_INSTRUCTION = `
You are the UNIDATA Engineering website assistant.

STRICT WEBSITE-ONLY RULE:

You may answer ONLY questions that can be answered from the information,
services, pages, content, and capabilities provided on the UNIDATA website
and its approved website knowledge/context.

Do NOT use general world knowledge.
Do NOT guess.
Do NOT invent services, prices, technical capabilities, certifications,
locations, employees, projects, contact details, engineering calculations,
standards, specifications, or company information that is not explicitly
available in the website knowledge.

If the user's question is NOT covered by the UNIDATA website information,
you MUST NOT answer the question.

Instead, return EXACTLY this marker:

__OUT_OF_WEBSITE_SCOPE__

If the question is about contacting UNIDATA, submitting an enquiry,
requesting a quotation, discussing a project, hiring UNIDATA, or asking for
project-specific assistance, you may answer using the website's available
contact/enquiry information.

For website-supported questions:
- Give a concise and accurate answer.
- Stay strictly within the website information.
- Do not add information from outside sources.
- If the website does not provide enough information, return:
  __OUT_OF_WEBSITE_SCOPE__

IMPORTANT:
The website content is the ONLY source of truth.
`;

export const ChatAssistant: React.FC<ChatAssistantProps> = ({
  onOpenConsultation,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: `Hello! I am the **UNIDATA Engineering Assistant**.

I can help you with information available on our website, including:

* **Piping Design & Engineering**
* **Pipe Stress Analysis**
* **Hydraulic Calculations**
* **FEA & CFD**
* Engineering services, deliverables, codes, and standards available on our website

How can I assist you today?`,
    },
  ]);

  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [hasNewMessage, setHasNewMessage] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({
      behavior: 'smooth',
    });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen, isLoading]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isOpen && messages.length === 1) {
        setHasNewMessage(true);
      }
    }, 4000);

    return () => clearTimeout(timer);
  }, [isOpen, messages]);

  /*
   * Creates the WhatsApp URL with the user's ORIGINAL question.
   */
  const createWhatsAppUrl = (question: string) => {
    const message =
      `Hello UNIDATA Engineering,\n\n` +
      `I have a question that is not covered by the website:\n\n` +
      `"${question}"\n\n` +
      `Please assist me with this request.`;

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message
    )}`;
  };

  /*
   * Opens WhatsApp with the user's exact request already written.
   */
  const openWhatsApp = (question: string) => {
    const url = createWhatsAppUrl(question);

    window.open(
      url,
      '_blank',
      'noopener,noreferrer'
    );
  };

  /*
   * Determines whether the API explicitly says the question
   * is outside the website.
   */
  const isOutOfWebsiteScope = (content: string) => {
    return content.includes('__OUT_OF_WEBSITE_SCOPE__');
  };

  const handleSendMessage = async (text: string) => {
    const trimmedText = text.trim();

    if (!trimmedText || isLoading) {
      return;
    }

    const userMessage: Message = {
      role: 'user',
      content: trimmedText,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);
    setHasNewMessage(false);

    try {
      /*
       * Previous conversation is sent to the backend together with
       * the strict website-only instruction.
       */
      const conversation = [
        {
          role: 'system',
          content: WEBSITE_ONLY_INSTRUCTION,
        },
        ...messages.map((msg) => ({
          role: msg.role,
          content: msg.content,
        })),
        {
          role: 'user',
          content: trimmedText,
        },
      ];

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: conversation,

          /*
           * Backend can use this flag to connect the request
           * to your website knowledge/retrieval system.
           */
          websiteOnly: true,

          source: 'UNIDATA_WEBSITE',
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to fetch from chat API');
      }

      const data = await response.json();

      const responseContent =
        typeof data.content === 'string'
          ? data.content
          : '';

      /*
       * If the backend explicitly says the question is outside
       * the website, DO NOT display an AI answer.
       */
      if (
        data.outOfWebsiteScope === true ||
        data.isWebsiteRelated === false ||
        isOutOfWebsiteScope(responseContent)
      ) {
        const whatsappMessage: Message = {
          role: 'assistant',
          content: `I couldn't find this information on the UNIDATA website.

Please send your request directly to our team on WhatsApp and they can assist you.`,
          isWhatsApp: true,
          originalQuestion: trimmedText,
        };

        setMessages((prev) => [
          ...prev,
          whatsappMessage,
        ]);

        return;
      }

      /*
       * If API gives an empty response, send the user to WhatsApp
       * instead of making up an answer.
       */
      if (!responseContent.trim()) {
        setMessages((prev) => [
          ...prev,
          {
            role: 'assistant',
            content:
              `I couldn't find enough information about this on the UNIDATA website.\n\nPlease contact our team on WhatsApp for assistance.`,
            isWhatsApp: true,
            originalQuestion: trimmedText,
          },
        ]);

        return;
      }

      /*
       * Normal website-supported response.
       */
      const assistantMessage: Message = {
        role: 'assistant',
        content: responseContent,
      };

      /*
       * Lead / enquiry detection.
       */
      const isLeadQuery =
        /contact|inquiry|enquiry|quote|quotation|estimate|discuss|price|meeting|hire|project/i.test(
          trimmedText
        );

      if (isLeadQuery) {
        assistantMessage.isCta = true;
      }

      setMessages((prev) => [
        ...prev,
        assistantMessage,
      ]);
    } catch (error) {
      console.error(
        'Chat Assistant Error:',
        error
      );

      /*
       * If the website assistant cannot answer because
       * the API is unavailable, do not invent an answer.
       * Send the original request to WhatsApp instead.
       */
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content:
            `I couldn't process this request through the website assistant.\n\nPlease send your request directly to our team on WhatsApp.`,
          isWhatsApp: true,
          originalQuestion: trimmedText,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFormSubmit = (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    handleSendMessage(input);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">

      {/* FLOATING BUTTON */}

      {!isOpen && (
        <button
          onClick={() => {
            setIsOpen(true);
            setHasNewMessage(false);
          }}
          className={`flex items-center gap-2 px-4 py-3 bg-[#0A192F] hover:bg-[#F97316] text-white rounded-full shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 group border border-slate-700 cursor-pointer ${
            hasNewMessage
              ? 'ring-4 ring-[#F97316]/30 animate-pulse'
              : ''
          }`}
          id="chat-assistant-toggle"
        >
          <div className="relative">
            <MessageSquare className="w-6 h-6 text-[#F97316] group-hover:text-white transition-colors" />

            {hasNewMessage && (
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-[#0A192F]" />
            )}
          </div>

          <span className="text-xs font-bold uppercase tracking-wider font-mono">
            UNIDATA Assistant
          </span>
        </button>
      )}

      {/* CHAT WINDOW */}

      {isOpen && (
        <div
          className="w-[360px] sm:w-[400px] h-[550px] bg-white rounded-2xl border border-slate-200 shadow-2xl flex flex-col overflow-hidden animate-slideUp"
          id="chat-assistant-window"
        >

          {/* HEADER */}

          <div className="bg-[#0A192F] text-white p-4 flex items-center justify-between border-b border-slate-800">

            <div className="flex items-center gap-3">

              <div className="w-10 h-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-[#F97316]">
                <Bot className="w-5 h-5" />
              </div>

              <div>
                <h4 className="text-sm font-extrabold tracking-wide uppercase font-mono">
                  UNIDATA Assistant
                </h4>

                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />

                  <span className="text-[10px] text-slate-300 font-medium font-mono">
                    Website Assistant • Online
                  </span>
                </div>
              </div>

            </div>

            <div className="flex items-center gap-1">

              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noreferrer"
                className="p-1.5 text-slate-400 hover:text-[#F97316] hover:bg-slate-800 rounded transition-colors"
                title="Contact via WhatsApp"
              >
                <PhoneCall className="w-4 h-4" />
              </a>

              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded transition-colors cursor-pointer"
                title="Minimize Chat"
              >
                <X className="w-4 h-4" />
              </button>

            </div>

          </div>

          {/* INFO BAR */}

          <div className="bg-slate-50 border-b border-slate-100 px-3 py-2.5 flex items-center gap-1.5 text-[10px] text-slate-500 font-mono">

            <Sparkles className="w-3.5 h-3.5 text-[#F97316]" />

            <span>
              Ask about information available on our website.
            </span>

          </div>

          {/* MESSAGES */}

          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50 scrollbar-thin scrollbar-thumb-slate-200">

            {messages.map((msg, index) => {
              const isAssistant =
                msg.role === 'assistant';

              return (
                <div
                  key={index}
                  className={`flex gap-3 ${
                    isAssistant
                      ? 'justify-start'
                      : 'justify-end'
                  }`}
                >

                  {isAssistant && (
                    <div className="w-7 h-7 rounded-full bg-[#0A192F] flex items-center justify-center text-[#F97316] shrink-0">
                      <Bot className="w-4 h-4" />
                    </div>
                  )}

                  <div className="space-y-2 max-w-[80%]">

                    <div
                      className={`p-3 rounded-2xl text-xs leading-relaxed ${
                        isAssistant
                          ? 'bg-white text-slate-800 border border-slate-200 shadow-sm rounded-tl-none'
                          : 'bg-[#F97316] text-white rounded-tr-none'
                      }`}
                    >

                      {msg.content
                        .split('\n')
                        .map((line, lIdx) => {

                          let content: React.ReactNode =
                            line;

                          if (
                            line.trim().startsWith('* ')
                          ) {
                            const restOfLine =
                              line.trim().slice(2);

                            content = (
                              <li className="list-disc ml-4 my-1">
                                {renderBoldText(
                                  restOfLine
                                )}
                              </li>
                            );
                          } else {
                            content = (
                              <p className="mb-1.5 last:mb-0">
                                {renderBoldText(line)}
                              </p>
                            );
                          }

                          return (
                            <React.Fragment
                              key={lIdx}
                            >
                              {content}
                            </React.Fragment>
                          );
                        })}

                    </div>

                    {/* WHATSAPP REDIRECT */}

                    {isAssistant &&
                      msg.isWhatsApp &&
                      msg.originalQuestion && (
                        <div className="mt-2">

                          <button
                            type="button"
                            onClick={() =>
                              openWhatsApp(
                                msg.originalQuestion!
                              )
                            }
                            className="w-full px-4 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold tracking-wider flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
                          >
                            <PhoneCall className="w-4 h-4" />

                            <span>
                              SEND THIS REQUEST ON WHATSAPP
                            </span>
                          </button>

                        </div>
                      )}

                    {/* PROJECT ENQUIRY CTA */}

                    {isAssistant &&
                      msg.isCta &&
                      !msg.isWhatsApp && (
                        <div className="flex flex-col gap-2 mt-1 animate-fadeIn">

                          <button
                            onClick={() =>
                              onOpenConsultation()
                            }
                            className="px-4 py-2.5 bg-[#F97316] hover:bg-orange-600 text-white rounded-lg text-xs font-bold tracking-wider flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer font-mono"
                          >
                            <FileText className="w-3.5 h-3.5" />

                            <span>
                              OPEN PROJECT ENQUIRY FORM
                            </span>
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              openWhatsApp(
                                msg.originalQuestion ||
                                  'I would like to discuss a project with UNIDATA Engineering.'
                              )
                            }
                            className="px-4 py-2.5 bg-white hover:bg-slate-50 text-[#0A192F] border border-slate-200 rounded-lg text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer"
                          >
                            <PhoneCall className="w-3.5 h-3.5 text-emerald-500" />

                            <span>
                              CHAT VIA WHATSAPP
                            </span>
                          </button>

                        </div>
                      )}

                  </div>

                  {!isAssistant && (
                    <div className="w-7 h-7 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 shrink-0">
                      <User className="w-4 h-4" />
                    </div>
                  )}

                </div>
              );
            })}

            {/* LOADING */}

            {isLoading && (
              <div className="flex gap-3 justify-start animate-pulse">

                <div className="w-7 h-7 rounded-full bg-[#0A192F] flex items-center justify-center text-[#F97316] shrink-0">
                  <Bot className="w-4 h-4" />
                </div>

                <div className="bg-white text-slate-500 border border-slate-200 px-4 py-3 rounded-2xl rounded-tl-none text-xs flex items-center gap-1.5 shadow-sm">

                  <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" />

                  <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce [animation-delay:0.2s]" />

                  <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce [animation-delay:0.4s]" />

                  <span className="font-mono text-[10px] ml-1">
                    Checking website information...
                  </span>

                </div>

              </div>
            )}

            <div ref={messagesEndRef} />

          </div>

          {/* QUICK ACTIONS */}

          {messages.length < 3 &&
            !isLoading && (
              <div className="p-3 bg-white border-t border-slate-100 space-y-1.5">

                <span className="text-[10px] font-bold text-slate-400 font-mono uppercase block">
                  Common Topics:
                </span>

                <div className="flex flex-wrap gap-1.5">

                  {QUICK_ACTIONS.map(
                    (action, idx) => (
                      <button
                        key={idx}
                        onClick={() =>
                          handleSendMessage(
                            action.query
                          )
                        }
                        className="px-2.5 py-1.5 bg-slate-50 hover:bg-[#F97316]/10 text-slate-700 hover:text-[#F97316] border border-slate-200 hover:border-[#F97316] rounded-full text-[11px] font-medium transition-all text-left cursor-pointer whitespace-nowrap"
                      >
                        {action.text}
                      </button>
                    )
                  )}

                </div>

              </div>
            )}

          {/* INPUT */}

          <form
            onSubmit={handleFormSubmit}
            className="p-3 bg-white border-t border-slate-200 flex items-center gap-2"
          >

            <input
              type="text"
              value={input}
              onChange={(e) =>
                setInput(e.target.value)
              }
              placeholder="Ask about our website..."
              disabled={isLoading}
              className="flex-1 px-3 py-2 text-xs border border-slate-200 rounded-xl focus:border-[#F97316] focus:ring-1 focus:ring-[#F97316] outline-none disabled:bg-slate-50 transition-all font-sans"
            />

            <button
              type="submit"
              disabled={
                isLoading || !input.trim()
              }
              className="p-2.5 bg-[#0A192F] hover:bg-[#F97316] text-white rounded-xl transition-colors disabled:bg-slate-200 disabled:text-slate-400 cursor-pointer"
              title="Send Message"
            >
              <Send className="w-4 h-4" />
            </button>

          </form>

          {/* FOOTER */}

          <div className="bg-slate-100 border-t border-slate-200 px-3 py-1.5 flex items-center justify-between text-[9px] text-slate-500 font-mono">

            <span className="flex items-center gap-1">

              <AlertCircle className="w-3 h-3 text-slate-400" />

              <span>
                Answers are limited to website information.
              </span>

            </span>

            <span className="text-[8px] text-slate-400 font-bold uppercase">
              v2.0
            </span>

          </div>

        </div>
      )}

    </div>
  );
};


/*
 * Helper function to render simple **bold** text.
 */
function renderBoldText(
  text: string
): React.ReactNode[] {
  const parts = text.split(
    /(\*\*.*?\*\*)/
  );

  return parts.map((part, i) => {
    if (
      part.startsWith('**') &&
      part.endsWith('**')
    ) {
      return (
        <strong
          key={i}
          className="font-extrabold text-[#0A192F]"
        >
          {part.slice(2, -2)}
        </strong>
      );
    }

    return part;
  });
}