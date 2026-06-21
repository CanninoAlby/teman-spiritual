'use client';

import { useChat } from '@ai-sdk/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Bot, User, Send, BookOpen } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

export default function Chat() {
  const { messages, sendMessage, status } = useChat();
  console.log('Current Messages:', JSON.stringify(messages, null, 2));
  const [input, setInput] = useState('');
  const isLoading = status === 'in-progress' || status === 'streaming' || status === 'submitted';
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    sendMessage({ text: input });
    setInput('');
  };

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-zinc-950 p-4 font-sans">
      <Card className="w-full max-w-2xl h-[85vh] flex flex-col border-zinc-800 bg-zinc-900 text-zinc-100 shadow-2xl overflow-hidden">
        <CardHeader className="border-b border-zinc-800 bg-zinc-900/50">
          <CardTitle className="text-xl font-medium text-emerald-400 flex items-center gap-2">
            <Bot size={24} />
            Teman Spiritual (Prototype)
          </CardTitle>
        </CardHeader>
        
        <CardContent className="flex-1 overflow-hidden p-0 relative">
          <ScrollArea className="h-full p-4" ref={scrollRef}>
            <div className="flex flex-col space-y-6 pb-4">
              {messages.length === 0 && (
                <div className="flex h-full flex-col items-center justify-center space-y-4 text-center text-zinc-400 mt-20">
                  <div className="p-4 rounded-full bg-emerald-900/20">
                    <Bot className="h-12 w-12 text-emerald-500/70" />
                  </div>
                  <div className="max-w-md">
                    <p className="text-lg text-zinc-300 font-medium">Assalamu'alaikum.</p>
                    <p className="mt-2 text-sm leading-relaxed">Saya di sini untuk mendengarkan. Apa yang sedang membebani hatimu hari ini? Ceritakanlah dengan santai.</p>
                  </div>
                </div>
              )}
              
              {messages.map(m => (
                <div key={m.id} className={`flex items-start gap-3 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
                  <Avatar className="w-8 h-8 shrink-0 mt-1">
                    <AvatarFallback className={m.role === 'user' ? 'bg-emerald-600' : 'bg-zinc-800 border border-zinc-700'}>
                      {m.role === 'user' ? <User size={16} /> : <Bot size={16} className="text-emerald-400" />}
                    </AvatarFallback>
                  </Avatar>
                  <div className={`rounded-xl px-5 py-3 max-w-[85%] ${m.role === 'user' ? 'bg-emerald-600 text-white rounded-tr-none' : 'bg-zinc-800 text-zinc-200 rounded-tl-none border border-zinc-700'}`}>
                    {m.parts ? m.parts.map((part: any, index: number) => {
                      if (part.type === 'text') {
                        return <p key={index} className="whitespace-pre-wrap text-sm leading-relaxed">{part.text}</p>;
                      }
                      
                      // Handle tool invocation UI bubble
                      const toolName = part.toolName || part.toolInvocation?.toolName;
                      const isQuranTool = toolName === 'getQuranVerse' || part.type === 'tool-getQuranVerse';
                      
                      if (isQuranTool) {
                        const toolCallId = part.toolCallId || part.toolInvocation?.toolCallId;
                        const state = part.state || part.toolInvocation?.state || (part.type === 'tool-result' ? 'result' : 'call');
                        const result = part.result || part.output || part.toolInvocation?.result;
                        
                        // Check if a result already exists for this exact tool call in the parts array
                        const hasResult = m.parts.some((p: any) => 
                          (p.type === 'tool-result' || p.toolInvocation?.state === 'result' || p.output) && 
                          (p.toolCallId === toolCallId || p.toolInvocation?.toolCallId === toolCallId)
                        );
                        
                        // If this is the "call" part but we already have a "result" part, skip rendering the call
                        if (state !== 'result' && hasResult) {
                          return null;
                        }

                        if (state !== 'result') {
                          return (
                            <div key={index} className="mb-2 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-zinc-900/50 border border-zinc-700 text-zinc-300 text-xs font-medium">
                              <BookOpen size={12} className="opacity-70 animate-pulse" />
                              <span>Mencari referensi ayat...</span>
                            </div>
                          );
                        } else if (result) {
                          let parsedResult = result;
                          if (typeof result === 'string') {
                            try { parsedResult = JSON.parse(result); } catch (e) {}
                          }
                          
                          if (parsedResult?.error) return null;
                          
                          const surah = parsedResult.surah;
                          const ayahNumber = parsedResult.ayahNumber;
                          if (!surah || !ayahNumber) return null;
                          
                          return (
                            <div key={index} className="mb-3 mt-1 flex flex-col gap-2 rounded-lg bg-emerald-900/20 border border-emerald-800/40 p-4">
                              <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-1">
                                <BookOpen size={14} className="opacity-80" />
                                <span>QS. {surah} : {ayahNumber}</span>
                              </div>
                              <p className="text-right font-arabic text-xl leading-loose text-zinc-100" dir="rtl">
                                {parsedResult.arabic}
                              </p>
                              <p className="text-sm text-emerald-100/80 leading-relaxed italic border-l-2 border-emerald-700/50 pl-3 mt-2">
                                "{parsedResult.translation}"
                              </p>
                            </div>
                          );
                        }
                      }
                      return null;
                    }) : (
                      <>
                        {m.content && <p className="whitespace-pre-wrap text-sm leading-relaxed">{m.content}</p>}
                        {m.toolInvocations?.map((tool: any, index: number) => {
                          if (tool.toolName === 'getQuranVerse') {
                            if (tool.state !== 'result') {
                              return (
                                <div key={index} className="mt-3 mb-2 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-zinc-900/50 border border-zinc-700 text-zinc-300 text-xs font-medium">
                                  <BookOpen size={12} className="opacity-70 animate-pulse" />
                                  <span>Mencari referensi ayat...</span>
                                </div>
                              );
                            } else if (tool.result && !tool.result.error) {
                              return (
                                <div key={index} className="mb-3 mt-3 flex flex-col gap-2 rounded-lg bg-emerald-900/20 border border-emerald-800/40 p-4">
                                  <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-1">
                                    <BookOpen size={14} className="opacity-80" />
                                    <span>QS. {tool.result.surah} : {tool.result.ayahNumber}</span>
                                  </div>
                                  <p className="text-right font-arabic text-xl leading-loose text-zinc-100" dir="rtl">
                                    {tool.result.arabic}
                                  </p>
                                  <p className="text-sm text-emerald-100/80 leading-relaxed italic border-l-2 border-emerald-700/50 pl-3 mt-2">
                                    "{tool.result.translation}"
                                  </p>
                                </div>
                              );
                            }
                          }
                          return null;
                        })}
                      </>
                    )}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex items-start gap-3">
                  <Avatar className="w-8 h-8 shrink-0 mt-1">
                    <AvatarFallback className="bg-zinc-800 border border-zinc-700">
                      <Bot size={16} className="text-emerald-400 animate-pulse" />
                    </AvatarFallback>
                  </Avatar>
                  <div className="rounded-xl px-5 py-3 bg-zinc-800 text-zinc-200 rounded-tl-none border border-zinc-700">
                    <p className="text-sm flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce"></span>
                      <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce [animation-delay:-.15s]"></span>
                      <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce [animation-delay:-.3s]"></span>
                    </p>
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>
        </CardContent>

        <CardFooter className="border-t border-zinc-800 p-4 bg-zinc-900/50">
          <form onSubmit={handleSubmit} className="flex w-full space-x-3 items-end">
            <input 
              value={input || ''} 
              onChange={(e) => setInput(e.target.value)} 
              placeholder="Ceritakan perasaanmu..." 
              className="flex-1 bg-zinc-800/50 border border-zinc-700 text-zinc-100 placeholder:text-zinc-500 min-h-[44px] rounded-xl px-4 outline-none focus:border-emerald-500 transition-colors"
            />
            <Button type="submit" disabled={isLoading || !(input || '').trim()} className="bg-emerald-600 hover:bg-emerald-700 text-white h-[44px] w-[44px] p-0 shrink-0 rounded-xl transition-all">
              <Send className="h-5 w-5 ml-1" />
            </Button>
          </form>
        </CardFooter>
      </Card>
    </div>
  );
}
