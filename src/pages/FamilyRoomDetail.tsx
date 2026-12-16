import { useState, useRef, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Send, Mic, Image as ImageIcon, Play, HelpCircle, CalendarDays, Image as PhotoIcon, Users, Pause, Plus, RotateCcw, Trophy, Video, Square } from 'lucide-react';
import { useStore } from '../store';
import { timeAgo } from '../utils';
import type { VoiceMessage } from '../types';
import { Avatar, ImageWithFallback, DemoBadge } from '../components/ui';

type Tab = 'chat' | 'watch' | 'quiz' | 'events' | 'album';

const TABS: { key: Tab; label: string; icon: typeof Send }[] = [
  { key: 'chat', label: 'Chat', icon: Send },
  { key: 'watch', label: 'Watch', icon: Play },
  { key: 'quiz', label: 'Quiz', icon: HelpCircle },
  { key: 'events', label: 'Events', icon: CalendarDays },
  { key: 'album', label: 'Album', icon: PhotoIcon },
];

const QUIZ_QUESTIONS = [
  { q: 'What is the capital of Kenya?', options: ['Nairobi', 'Mombasa', 'Kisumu', 'Nakuru'], answer: 0, category: 'Geography' },
  { q: 'Who is considered the father of the Kenyan nation?', options: ['Jomo Kenyatta', 'Daniel arap Moi', 'Mzee Jomo', 'Raila Odinga'], answer: 0, category: 'African History' },
  { q: 'Complete the proverb: "Mgeni siku ya kwanza..."', options: ['...mpwaie', '...mjafula', '...chakula', '...harusi'], answer: 1, category: 'Proverbs' },
  { q: 'Which is the largest lake in Kenya?', options: ['Lake Victoria', 'Lake Turkana', 'Lake Naivasha', 'Lake Baringo'], answer: 1, category: 'Geography' },
  { q: 'What does "Jamii" mean in Kiswahili?', options: ['Family', 'Community/Society', 'Village', 'Home'], answer: 1, category: 'Language' },
  { q: 'Which animal appears on the Kenyan coat of arms?', options: ['Elephant and Lion', 'Lion and Cheetah', 'Two Lions', 'Giraffe and Zebra'], answer: 2, category: 'Kids' },
  { q: 'How many strings does a traditional nyatiti have?', options: ['4', '8', '10', '12'], answer: 1, category: 'Culture' },
  { q: 'What is Kenya\'s most famous long-distance race region?', options: ['Kilimanjaro', 'Rift Valley', 'Coast Province', 'Nyanza'], answer: 1, category: 'Geography' },
];

function VoiceBubble({ voice, mine }: { voice: VoiceMessage; mine: boolean }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="flex items-center gap-2 min-w-[160px]">
      <button
        onClick={() => setPlaying(!playing)}
        className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${mine ? 'bg-white/20 text-white' : 'bg-brand-purple text-white'}`}
        aria-label={playing ? 'Pause voice message' : 'Play voice message'}
      >
        {playing ? <Pause size={15} /> : <Play size={15} />}
      </button>
      <div className="flex items-end gap-[2px] h-6 flex-1">
        {voice.waveform.map((h, i) => (
          <div key={i} className={`w-[3px] rounded-full ${mine ? 'bg-white/50' : 'bg-brand-purple/30'}`} style={{ height: `${Math.max(20, h * 100)}%` }} />
        ))}
      </div>
      <span className={`text-[10px] ${mine ? 'text-white/70' : 'text-brand-inkLight'}`}>0:{String(voice.duration).padStart(2, '0')}</span>
    </div>
  );
}

function ChatTab({ roomId }: { roomId: string }) {
  const { state, userById, addRoomMessage, reactToMessage, bumpStreak } = useStore();
  const room = state.familyRooms.find((r) => r.id === roomId);
  const [text, setText] = useState('');
  const [recording, setRecording] = useState(false);
  const [recSeconds, setRecSeconds] = useState(0);
  const recTimer = useRef<ReturnType<typeof setInterval> | null>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [room?.messages.length]);

  useEffect(() => {
    return () => { if (recTimer.current) clearInterval(recTimer.current); };
  }, []);

  if (!room) return null;

  const send = () => {
    if (!text.trim()) return;
    addRoomMessage(roomId, { text: text.trim() });
    setText('');
    bumpStreak();
  };

  const sendVoice = () => {
    if (recording) {
      if (recTimer.current) clearInterval(recTimer.current);
      const duration = Math.max(1, recSeconds);
      const waveform = Array.from({ length: 22 }, () => 0.2 + Math.random() * 0.8);
      addRoomMessage(roomId, { voice: { duration, waveform } });
      setRecording(false);
      setRecSeconds(0);
      bumpStreak();
    } else {
      setRecording(true);
      setRecSeconds(0);
      recTimer.current = setInterval(() => setRecSeconds((s) => s + 1), 1000);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-260px)]">
      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
        {room.messages.map((m) => {
          const sender = userById(m.userId);
          const mine = m.userId === state.currentUserId;
          return (
            <div key={m.id} className={`flex gap-2 ${mine ? 'flex-row-reverse' : ''} animate-fadeUp`}>
              {!mine && <Avatar src={sender?.avatar} name={sender?.name || ''} size="w-8 h-8" />}
              <div className={`max-w-[75%] rounded-2xl px-4 py-2.5 ${mine ? 'bg-brand-purple text-white rounded-br-md' : 'bg-white shadow-card rounded-bl-md'}`}>
                {!mine && <p className="text-[11px] font-semibold text-brand-purple mb-0.5">{sender?.name}</p>}
                {m.image && <ImageWithFallback src={m.image} alt="Shared" className="rounded-xl mb-1 w-full aspect-video object-cover" />}
                {m.voice && <VoiceBubble voice={m.voice} mine={mine} />}
                {m.text && <p className="text-sm leading-relaxed">{m.text}</p>}
                <div className="flex items-center justify-between gap-2 mt-1">
                  <div className="flex gap-1">
                    {m.reactions.map((r) => (
                      <button key={r} onClick={() => reactToMessage(m.id, r)} className={`text-xs px-1 rounded-full ${mine ? 'bg-white/15' : 'bg-brand-purple-soft'}`}>{r}</button>
                    ))}
                    <button
                      onClick={() => reactToMessage(m.id, '❤️')}
                      className={`text-xs px-1 rounded-full opacity-50 hover:opacity-100 ${mine ? 'bg-white/15' : 'bg-brand-purple-soft'}`}
                      aria-label="React with heart"
                    >
                      +
                    </button>
                  </div>
                  <span className={`text-[10px] ${mine ? 'text-white/60' : 'text-brand-inkLight'}`}>{timeAgo(m.createdAt)}</span>
                </div>
              </div>
            </div>
          );
        })}
        <div ref={endRef} />
      </div>

      {recording && (
        <div className="px-4 py-2 bg-brand-purple-soft flex items-center gap-2 animate-fadeUp">
          <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
          <span className="text-sm font-medium text-brand-purple">Recording... {recSeconds}s</span>
          <span className="text-[11px] text-brand-inkLight ml-auto">Tap mic again to send</span>
        </div>
      )}

      <div className="flex items-center gap-2 px-3 py-3 border-t border-brand-purple/5 bg-white">
        <label className="p-2.5 text-brand-inkLight hover:text-brand-purple cursor-pointer transition-colors" aria-label="Attach photo">
          <ImageIcon size={22} />
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) {
                const url = URL.createObjectURL(f);
                addRoomMessage(roomId, { image: url });
                bumpStreak();
              }
            }}
          />
        </label>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && send()}
          placeholder="Message the family..."
          className="flex-1 bg-surface rounded-full px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-brand-purple/30"
        />
        <button onClick={sendVoice} aria-label={recording ? 'Send voice message' : 'Record voice message'} className={`p-2.5 rounded-full transition-colors ${recording ? 'bg-red-500 text-white' : 'text-brand-inkLight hover:text-brand-purple'}`}>
          {recording ? <Square size={20} /> : <Mic size={22} />}
        </button>
        <button onClick={send} disabled={!text.trim()} className="w-11 h-11 bg-brand-orange rounded-full flex items-center justify-center text-white disabled:opacity-40 hover:bg-brand-orange-dark transition-colors" aria-label="Send message">
          <Send size={18} />
        </button>
      </div>
    </div>
  );
}

function WatchTab({ roomId }: { roomId: string }) {
  const { state } = useStore();
  const room = state.familyRooms.find((r) => r.id === roomId);
  const [playing, setPlaying] = useState(false);
  const [chat, setChat] = useState('');
  const { addRoomMessage } = useStore();
  if (!room) return null;

  return (
    <div className="p-4 space-y-4">
      <div className="bg-white rounded-3xl overflow-hidden shadow-card">
        <div className="aspect-video bg-brand-purple-dark relative flex items-center justify-center">
          <ImageWithFallback src={room.image} alt="Watch together video" className="absolute inset-0 w-full h-full object-cover opacity-40" />
          <button
            onClick={() => setPlaying(!playing)}
            className="relative z-10 w-16 h-16 bg-white/90 backdrop-blur rounded-full flex items-center justify-center text-brand-purple hover:scale-105 transition-transform"
            aria-label={playing ? 'Pause video' : 'Play video'}
          >
            {playing ? <Pause size={26} /> : <Play size={26} className="ml-1" />}
          </button>
          <span className="absolute bottom-3 left-3 text-white/80 text-xs flex items-center gap-1"><Video size={12} /> Demo video: Family reunion highlights</span>
        </div>
        <div className="p-4">
          <div className="flex items-center justify-between mb-2">
            <p className="font-semibold text-sm text-brand-ink">Family Movie Night</p>
            <span className="text-[11px] text-brand-inkLight">{room.memberIds.length} participants</span>
          </div>
          <p className="text-[11px] text-brand-inkLight bg-brand-orange-soft rounded-xl p-2.5">
            <strong>Demo note:</strong> Synchronized playback requires a real-time backend. In this demo, play and pause only affect your own screen.
          </p>
          <div className="mt-3 space-y-2 max-h-40 overflow-y-auto">
            {room.messages.slice(-4).map((m) => {
              const u = state.users.find((usr) => usr.id === m.userId);
              return (
                <div key={m.id} className="flex gap-2 items-start">
                  <Avatar src={u?.avatar} name={u?.name || ''} size="w-6 h-6" />
                  <div className="bg-surface rounded-xl px-3 py-1.5 flex-1">
                    <p className="text-[11px] font-semibold text-brand-purple">{u?.name}</p>
                    <p className="text-xs text-brand-ink">{m.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
          <form onSubmit={(e) => { e.preventDefault(); if (chat.trim()) { addRoomMessage(roomId, { text: chat.trim() }); setChat(''); } }} className="flex gap-2 mt-3">
            <input value={chat} onChange={(e) => setChat(e.target.value)} placeholder="Chat while watching..." className="flex-1 bg-surface rounded-full px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-brand-purple/30" />
            <button type="submit" className="bg-brand-purple text-white px-4 rounded-full text-sm font-semibold">Send</button>
          </form>
        </div>
      </div>
      <div className="flex items-center gap-2 px-1">
        <DemoBadge />
        <p className="text-[11px] text-brand-inkLight">Connect a video provider for true synchronized playback.</p>
      </div>
    </div>
  );
}

function QuizTab() {
  const { bumpStreak } = useStore();
  const [started, setStarted] = useState(false);
  const [qIdx, setQIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);
  const q = QUIZ_QUESTIONS[qIdx];

  const answer = (i: number) => {
    if (selected !== null) return;
    setSelected(i);
    if (i === q.answer) setScore((s) => s + 10);
    setTimeout(() => {
      if (qIdx + 1 < QUIZ_QUESTIONS.length) {
        setQIdx(qIdx + 1);
        setSelected(null);
      } else {
        setFinished(true);
        bumpStreak();
      }
    }, 900);
  };

  const restart = () => { setStarted(true); setQIdx(0); setScore(0); setSelected(null); setFinished(false); };

  if (!started) {
    return (
      <div className="p-4">
        <div className="bg-gradient-to-br from-brand-orange to-brand-orange-dark rounded-3xl p-6 text-white text-center">
          <HelpCircle size={40} className="mx-auto mb-3" />
          <h2 className="font-display font-bold text-2xl">Family Quiz Night</h2>
          <p className="text-sm text-white/80 mt-2">{QUIZ_QUESTIONS.length} questions across African history, geography, proverbs, culture and kids' rounds.</p>
          <p className="text-xs text-white/60 mt-1">10 points per correct answer</p>
          <button onClick={() => setStarted(true)} className="mt-5 bg-white text-brand-orange-dark font-bold px-8 py-3 rounded-full text-sm hover:scale-105 transition-transform">Start Quiz</button>
        </div>
        <div className="mt-4 bg-white rounded-3xl p-4 shadow-card">
          <p className="text-xs font-semibold text-brand-inkLight uppercase tracking-wide mb-3">Scoreboard (this session)</p>
          {['Grandma Mary', 'Uncle Kevin', 'You'].map((n, i) => (
            <div key={n} className="flex items-center gap-3 py-2">
              <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${i === 0 ? 'bg-amber-100 text-amber-700' : i === 1 ? 'bg-gray-100 text-gray-600' : 'bg-brand-purple-soft text-brand-purple'}`}>{i + 1}</span>
              <span className="flex-1 text-sm text-brand-ink font-medium">{n}</span>
              <span className="text-sm font-bold text-brand-ink">{[30, 20, 10][i]} pts</span>
            </div>
          ))}
          <DemoBadge />
        </div>
      </div>
    );
  }

  if (finished) {
    const pct = (score / (QUIZ_QUESTIONS.length * 10)) * 100;
    return (
      <div className="p-4 text-center animate-fadeUp">
        <div className="bg-white rounded-3xl p-6 shadow-card">
          <Trophy size={48} className="mx-auto text-amber-500 mb-3" />
          <h2 className="font-display font-bold text-2xl text-brand-ink">{score} points!</h2>
          <p className="text-sm text-brand-inkLight mt-1">{pct >= 80 ? 'Amazing! The family is proud.' : pct >= 50 ? 'Good job! Keep learning.' : 'Every day is a chance to learn something new.'}</p>
          <div className="mt-4 bg-brand-purple-soft rounded-2xl p-4">
            <p className="text-sm font-semibold text-brand-purple">Family Scoreboard</p>
            <div className="mt-2 space-y-1 text-left">
              {[['You', score], ['Grandma Mary', 30], ['Uncle Kevin', 20]].sort((a, b) => (b[1] as number) - (a[1] as number)).map(([n, s], i) => (
                <div key={n as string} className="flex justify-between text-sm">
                  <span className="text-brand-ink font-medium">{i + 1}. {n}</span>
                  <span className="text-brand-inkLight">{s} pts</span>
                </div>
              ))}
            </div>
          </div>
          <button onClick={restart} className="mt-5 w-full bg-brand-orange text-white font-semibold py-3.5 rounded-2xl hover:bg-brand-orange-dark transition-colors flex items-center justify-center gap-2">
            <RotateCcw size={18} /> Play Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-semibold text-brand-inkLight">Question {qIdx + 1} of {QUIZ_QUESTIONS.length}</span>
        <span className="text-xs font-semibold text-brand-purple">{q.category}</span>
      </div>
      <div className="h-2 bg-brand-purple-soft rounded-full overflow-hidden mb-5">
        <div className="h-full bg-brand-orange transition-all duration-500" style={{ width: `${((qIdx + 1) / QUIZ_QUESTIONS.length) * 100}%` }} />
      </div>
      <div className="bg-white rounded-3xl p-5 shadow-card">
        <p className="font-display font-bold text-lg text-brand-ink leading-snug">{q.q}</p>
        <div className="mt-4 space-y-2">
          {q.options.map((opt, i) => {
            const isCorrect = selected !== null && i === q.answer;
            const isWrong = selected === i && i !== q.answer;
            return (
              <button
                key={i}
                onClick={() => answer(i)}
                className={`w-full text-left px-4 py-3.5 rounded-2xl text-sm font-medium transition-colors ${isCorrect ? 'bg-green-50 text-green-700 border-2 border-green-300' : isWrong ? 'bg-red-50 text-red-700 border-2 border-red-300' : 'bg-surface text-brand-ink hover:bg-brand-purple-soft border-2 border-transparent'}`}
              >
                {opt}
              </button>
            );
          })}
        </div>
        <p className="text-center text-xs text-brand-inkLight mt-4">Score: {score} pts</p>
      </div>
    </div>
  );
}

function EventsTab({ roomId }: { roomId: string }) {
  const { state, toggleRsvp, userById } = useStore();
  const room = state.familyRooms.find((r) => r.id === roomId);
  const [creating, setCreating] = useState(false);
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const { addRoomEvent } = useStore();
  if (!room) return null;

  const countdown = (dateStr: string) => {
    const diff = new Date(dateStr + 'T' + time).getTime() - Date.now();
    if (diff < 0) return 'Happening soon';
    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    return days > 0 ? `${days}d ${hours}h to go` : `${hours}h to go`;
  };

  return (
    <div className="p-4 space-y-4">
      <button onClick={() => setCreating(!creating)} className="w-full flex items-center justify-center gap-2 bg-brand-purple text-white font-semibold py-3.5 rounded-2xl text-sm hover:bg-brand-purple-dark transition-colors">
        <Plus size={18} /> Create Family Event
      </button>

      {creating && (
        <div className="bg-white rounded-3xl shadow-card p-4 space-y-3 animate-fadeUp">
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Event name (e.g. Grandma's Birthday)" className="w-full bg-surface rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-brand-purple/30" />
          <div className="flex gap-3">
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="flex-1 bg-surface rounded-xl px-4 py-3 text-sm outline-none" />
            <input type="time" value={time} onChange={(e) => setTime(e.target.value)} className="w-32 bg-surface rounded-xl px-4 py-3 text-sm outline-none" />
          </div>
          <button
            onClick={() => { if (title.trim() && date) { addRoomEvent(roomId, { title: title.trim(), date, time: time || '12:00' }); setCreating(false); setTitle(''); setDate(''); setTime(''); } }}
            className="w-full bg-brand-orange text-white font-semibold py-3 rounded-xl text-sm hover:bg-brand-orange-dark transition-colors"
          >
            Save Event
          </button>
        </div>
      )}

      {room.events.map((ev) => {
        const isRsvped = state.eventRsvps[ev.id];
        return (
          <div key={ev.id} className="bg-white rounded-3xl shadow-card p-4 animate-fadeUp">
            <div className="flex items-start justify-between">
              <div>
                <p className="font-semibold text-brand-ink">{ev.title}</p>
                <p className="text-xs text-brand-inkLight mt-0.5">{new Date(ev.date + 'T' + ev.time).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })} at {ev.time}</p>
              </div>
              <span className="text-[10px] font-semibold bg-brand-purple-soft text-brand-purple px-2 py-1 rounded-full capitalize">{ev.type}</span>
            </div>
            <p className="text-xs font-medium text-brand-orange mt-2">{countdown(ev.date)}</p>
            <div className="flex items-center justify-between mt-3 pt-3 border-t border-brand-purple/5">
              <div className="flex -space-x-2">
                {ev.rsvpIds.slice(0, 4).map((id) => {
                  const u = userById(id);
                  return u ? <Avatar key={id} src={u.avatar} name={u.name} size="w-7 h-7" /> : null;
                })}
                {ev.rsvpIds.length > 4 && <div className="w-7 h-7 rounded-full bg-brand-purple-soft flex items-center justify-center text-[10px] font-bold text-brand-purple border-2 border-white">+{ev.rsvpIds.length - 4}</div>}
              </div>
              <button
                onClick={() => toggleRsvp(roomId, ev.id)}
                className={`text-xs font-semibold px-4 py-2 rounded-full transition-colors ${isRsvped ? 'bg-green-50 text-green-700' : 'bg-brand-purple text-white hover:bg-brand-purple-dark'}`}
              >
                {isRsvped ? 'Going' : 'RSVP'}
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function AlbumTab({ roomId }: { roomId: string }) {
  const { state, addAlbumPhoto, userById } = useStore();
  const room = state.familyRooms.find((r) => r.id === roomId);
  const [adding, setAdding] = useState(false);
  const [caption, setCaption] = useState('');
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [photo, setPhoto] = useState<string | null>(null);
  if (!room) return null;

  const byDate = room.albumPhotos.reduce<Record<string, typeof room.albumPhotos>>((acc, p) => {
    (acc[p.date] = acc[p.date] || []).push(p);
    return acc;
  }, {});

  return (
    <div className="p-4 space-y-4">
      <button onClick={() => setAdding(!adding)} className="w-full flex items-center justify-center gap-2 bg-brand-purple text-white font-semibold py-3.5 rounded-2xl text-sm hover:bg-brand-purple-dark transition-colors">
        <Plus size={18} /> Add Memory to Album
      </button>

      {adding && (
        <div className="bg-white rounded-3xl shadow-card p-4 space-y-3 animate-fadeUp">
          <label className="block">
            <span className="text-xs font-semibold text-brand-inkLight">Photo</span>
            <input type="file" accept="image/*" onChange={(e) => { const f = e.target.files?.[0]; if (f) setPhoto(URL.createObjectURL(f)); }} className="mt-1 w-full text-xs text-brand-inkLight file:mr-2 file:px-3 file:py-1.5 file:rounded-full file:border-0 file:bg-brand-purple-soft file:text-brand-purple file:text-xs file:font-semibold" />
          </label>
          <input value={caption} onChange={(e) => setCaption(e.target.value)} placeholder="What is happening in this photo?" className="w-full bg-surface rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-brand-purple/30" />
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-full bg-surface rounded-xl px-4 py-3 text-sm outline-none" />
          <button
            onClick={() => { if (photo && caption.trim()) { addAlbumPhoto(roomId, { image: photo, caption: caption.trim(), date }); setAdding(false); setPhoto(null); setCaption(''); } }}
            className="w-full bg-brand-orange text-white font-semibold py-3 rounded-xl text-sm hover:bg-brand-orange-dark transition-colors"
          >
            Add to Album
          </button>
        </div>
      )}

      {Object.entries(byDate).sort(([a], [b]) => b.localeCompare(a)).map(([d, photos]) => (
        <div key={d}>
          <p className="text-xs font-semibold text-brand-inkLight uppercase tracking-wide mb-2">{new Date(d + 'T00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
          <div className="grid grid-cols-2 gap-2">
            {photos.map((p) => {
              const adder = userById(p.addedBy);
              return (
                <div key={p.id} className="rounded-2xl overflow-hidden bg-white shadow-card">
                  <ImageWithFallback src={p.image} alt={p.caption} className="w-full aspect-square object-cover" />
                  <div className="p-2">
                    <p className="text-xs text-brand-ink font-medium line-clamp-2">{p.caption}</p>
                    <p className="text-[10px] text-brand-inkLight mt-0.5">by {adder?.name}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function FamilyRoomDetail() {
  const { roomId } = useParams();
  const nav = useNavigate();
  const { state, toggleRoomMembership } = useStore();
  const [tab, setTab] = useState<Tab>('chat');
  const room = state.familyRooms.find((r) => r.id === roomId);

  if (!room) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] px-6 text-center">
        <Users size={40} className="text-brand-inkLight mb-3" />
        <p className="font-semibold text-brand-ink">Family room not found</p>
        <button onClick={() => nav('/family')} className="mt-4 text-brand-purple font-semibold text-sm">Back to Family Rooms</button>
      </div>
    );
  }

  const isMember = room.memberIds.includes(state.currentUserId);

  return (
    <div className="pb-6">
      <div className="relative">
        <ImageWithFallback src={room.image} alt={room.name} className="w-full h-32 object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/20" />
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
          <button onClick={() => nav('/family')} className="w-10 h-10 rounded-full bg-black/30 backdrop-blur flex items-center justify-center text-white" aria-label="Back">
            <ArrowLeft size={20} />
          </button>
          <div className="flex items-center gap-1.5 bg-black/30 backdrop-blur px-3 py-1.5 rounded-full">
            <Users size={13} className="text-white" />
            <span className="text-xs text-white font-medium">{room.memberIds.length}</span>
          </div>
        </div>
        <div className="absolute bottom-3 left-4 right-4">
          <h1 className="font-display font-bold text-xl text-white">{room.name}</h1>
          <p className="text-xs text-white/70">{room.description}</p>
        </div>
      </div>

      {!isMember && (
        <div className="px-4 pt-4">
          <button onClick={() => toggleRoomMembership(room.id)} className="w-full bg-brand-orange text-white font-semibold py-3 rounded-2xl text-sm hover:bg-brand-orange-dark transition-colors">
            Join This Family Room
          </button>
        </div>
      )}

      <div className="flex gap-1 px-4 py-3 overflow-x-auto no-scrollbar">
        {TABS.map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${tab === key ? 'bg-brand-purple text-white' : 'bg-white text-brand-inkLight shadow-card'}`}
          >
            <Icon size={13} /> {label}
          </button>
        ))}
      </div>

      {tab === 'chat' && <ChatTab roomId={room.id} />}
      {tab === 'watch' && <WatchTab roomId={room.id} />}
      {tab === 'quiz' && <QuizTab />}
      {tab === 'events' && <EventsTab roomId={room.id} />}
      {tab === 'album' && <AlbumTab roomId={room.id} />}
    </div>
  );
}
