import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft, Search, Send, Mic, Image as ImageIcon, Phone, Video, MoreVertical, Users,
  Square, Play, Pause, CheckCheck, Check, UserPlus, PhoneOff, MicOff, VideoOff, X, Flag, Ban,
} from 'lucide-react';
import { useStore } from '../store';
import { timeAgo } from '../utils';
import { Avatar, ImageWithFallback, EmptyState } from '../components/ui';
import type { VoiceMessage } from '../types';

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

function CallScreen({ name, avatar, kind, onEnd }: { name: string; avatar?: string; kind: 'audio' | 'video'; onEnd: (durationSec: number) => void }) {
  const [seconds, setSeconds] = useState(0);
  const [micOn, setMicOn] = useState(true);
  const [camOn, setCamOn] = useState(true);
  const [connecting, setConnecting] = useState(true);

  useEffect(() => {
    const connectT = setTimeout(() => setConnecting(false), 1800);
    const t = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => { clearTimeout(connectT); clearInterval(t); };
  }, []);

  const mmss = `0:${String(seconds).padStart(2, '0')}`;

  return (
    <div className="fixed inset-0 z-[70] bg-gradient-to-b from-brand-ink via-[#3a2f4d] to-brand-ink flex flex-col items-center justify-between py-16 animate-fadeUp">
      <div className="flex flex-col items-center">
        <div className="relative">
          <Avatar src={avatar} name={name} size="w-32 h-32" ring />
          <span className="absolute bottom-2 right-2 w-5 h-5 bg-green-500 rounded-full border-4 border-brand-ink" />
        </div>
        <p className="text-white font-display font-bold text-2xl mt-5">{name}</p>
        <p className="text-white/60 text-sm mt-1">{connecting ? 'Connecting…' : kind === 'audio' ? `Audio call · ${mmss}` : `Video call · ${mmss}`}</p>
        {kind === 'audio' && !connecting && (
          <div className="flex items-end gap-1 h-8 mt-6">
            {[0.4, 0.8, 0.5, 1, 0.6, 0.9, 0.3].map((h, i) => (
              <span key={i} className="w-1.5 bg-brand-orange rounded-full animate-pulse" style={{ height: `${h * 100}%`, animationDelay: `${i * 120}ms` }} />
            ))}
          </div>
        )}
        {kind === 'video' && !connecting && (
          <div className="mt-8 w-64 h-40 rounded-3xl bg-white/10 backdrop-blur flex items-center justify-center border border-white/15">
            <p className="text-white/60 text-xs">{camOn ? 'Your camera is sharing' : 'Camera is off'}</p>
          </div>
        )}
        <p className="text-white/40 text-[11px] mt-6 px-10 text-center">Demo call — real calls connect through a secure video provider.</p>
      </div>
      <div className="flex items-center gap-4">
        <button onClick={() => setMicOn(!micOn)} aria-label={micOn ? 'Mute' : 'Unmute'} className={`w-14 h-14 rounded-full flex items-center justify-center transition-colors ${micOn ? 'bg-white/15 text-white' : 'bg-white text-brand-ink'}`}>
          {micOn ? <Mic size={22} /> : <MicOff size={22} />}
        </button>
        {kind === 'video' && (
          <button onClick={() => setCamOn(!camOn)} aria-label={camOn ? 'Camera off' : 'Camera on'} className={`w-14 h-14 rounded-full flex items-center justify-center transition-colors ${camOn ? 'bg-white/15 text-white' : 'bg-white text-brand-ink'}`}>
            {camOn ? <Video size={22} /> : <VideoOff size={22} />}
          </button>
        )}
        <button onClick={() => onEnd(seconds)} aria-label="End call" className="w-16 h-16 rounded-full bg-red-500 text-white flex items-center justify-center hover:bg-red-600 transition-colors">
          <PhoneOff size={26} />
        </button>
      </div>
    </div>
  );
}

function ConversationView({ conversationId }: { conversationId: string }) {
  const { state, userById, sendMessage, markConversationRead, reactToMessage, startCall, endCall, blockUser, reportContent } = useStore();
  const nav = useNavigate();
  const [text, setText] = useState('');
  const [recording, setRecording] = useState(false);
  const [recSeconds, setRecSeconds] = useState(0);
  const [replyTo, setReplyTo] = useState<string | null>(null);
  const [call, setCall] = useState<{ kind: 'audio' | 'video' } | null>(null);
  const [showMenu, setShowMenu] = useState(false);
  const [showReport, setShowReport] = useState(false);
  const recTimer = useRef<ReturnType<typeof setInterval> | null>(null);
  const endRef = useRef<HTMLDivElement>(null);

  const conv = state.conversations.find((c) => c.id === conversationId);
  const msgs = state.messages.filter((m) => m.conversationId === conversationId);
  const typingHere = state.typing.filter((t) => t.conversationId === conversationId && t.until > Date.now());

  useEffect(() => {
    markConversationRead(conversationId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [conversationId]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [msgs.length, typingHere.length]);

  useEffect(() => () => { if (recTimer.current) clearInterval(recTimer.current); }, []);

  if (!conv) return <EmptyState icon={Users} title="Conversation not found" subtitle="This conversation may have been removed." />;

  const other = userById(conv.participantIds.find((p) => p !== state.currentUserId) || '');
  const title = conv.isGroup ? conv.groupName || 'Group chat' : other?.name || 'Chat';
  const otherUser = conv.isGroup ? undefined : other;
  const online = otherUser?.id === 'u2' || otherUser?.id === 'u5';

  const send = () => {
    if (!text.trim()) return;
    sendMessage(conversationId, { text: text.trim(), replyToId: replyTo || undefined });
    setText('');
    setReplyTo(null);
  };

  const sendVoice = () => {
    if (recording) {
      if (recTimer.current) clearInterval(recTimer.current);
      sendMessage(conversationId, {
        voice: { duration: Math.max(1, recSeconds), waveform: Array.from({ length: 22 }, () => 0.2 + Math.random() * 0.8) },
        replyToId: replyTo || undefined,
      });
      setRecording(false);
      setRecSeconds(0);
      setReplyTo(null);
    } else {
      setRecording(true);
      setRecSeconds(0);
      recTimer.current = setInterval(() => setRecSeconds((s) => s + 1), 1000);
    }
  };

  return (
    <div className="flex flex-col h-screen max-w-full overflow-x-hidden">
      <div className="flex items-center gap-3 px-4 py-3 border-b border-brand-purple/5 bg-white sticky top-0 z-10">
        <button onClick={() => nav('/messages')} className="p-2 -ml-2 text-brand-ink" aria-label="Back"><ArrowLeft size={22} /></button>
        {conv.isGroup ? (
          <div className="w-10 h-10 rounded-full overflow-hidden bg-brand-purple-soft flex items-center justify-center">
            <ImageWithFallback src={conv.groupImage || ''} alt={title} className="w-full h-full object-cover" />
          </div>
        ) : (
          <div className="relative">
            <Avatar src={other?.avatar} name={title} />
            {online && <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white" />}
          </div>
        )}
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-brand-ink truncate">{title}</p>
          <p className="text-[11px] text-green-600 font-medium h-4">
            {typingHere.length > 0
              ? `${userById(typingHere[0].userId)?.name?.split(' ')[0] || 'Someone'} is typing…`
              : conv.isGroup
                ? `${conv.participantIds.length} members`
                : online
                  ? 'Active now'
                  : 'Offline'}
          </p>
        </div>
        <button onClick={() => { startCall(conversationId, 'audio'); setCall({ kind: 'audio' }); }} className="p-2 text-brand-inkLight hover:text-brand-purple" aria-label="Audio call"><Phone size={20} /></button>
        <button onClick={() => { startCall(conversationId, 'video'); setCall({ kind: 'video' }); }} className="p-2 text-brand-inkLight hover:text-brand-purple" aria-label="Video call"><Video size={20} /></button>
        <div className="relative">
          <button onClick={() => setShowMenu(!showMenu)} className="p-2 text-brand-inkLight" aria-label="More"><MoreVertical size={20} /></button>
          {showMenu && (
            <div className="absolute right-0 top-9 bg-white rounded-2xl shadow-card border border-brand-purple/5 py-2 w-44 z-20 animate-popIn">
              {!conv.isGroup && other && (
                <Link to={`/profile/${other.id}`} onClick={() => setShowMenu(false)} className="w-full text-left px-4 py-2.5 text-sm text-brand-ink hover:bg-brand-purple-soft/60 transition-colors block">
                  View profile
                </Link>
              )}
              {!conv.isGroup && other && (
                <button onClick={() => { blockUser(other.id); setShowMenu(false); nav('/messages'); }} className="w-full text-left px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors flex items-center gap-2">
                  <Ban size={14} /> Block {other.name.split(' ')[0]}
                </button>
              )}
              <button onClick={() => { setShowReport(true); setShowMenu(false); }} className="w-full text-left px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors flex items-center gap-2">
                <Flag size={14} /> Report conversation
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-surface">
        {msgs.map((m) => {
          const sender = userById(m.userId);
          const mine = m.userId === state.currentUserId;
          const replyTarget = m.replyToId ? msgs.find((x) => x.id === m.replyToId) : null;
          const lastReadByOther = mine && otherUser && m.read;
          return (
            <div key={m.id} className={`flex gap-2 ${mine ? 'flex-row-reverse' : ''} animate-fadeUp`}>
              {!mine && <Avatar src={sender?.avatar} name={sender?.name || ''} size="w-8 h-8" />}
              <div className={`max-w-[75%] rounded-2xl px-4 py-2.5 ${mine ? 'bg-brand-purple text-white rounded-br-md' : 'bg-white shadow-card rounded-bl-md'}`}>
                {conv.isGroup && !mine && <p className="text-[11px] font-semibold text-brand-purple mb-0.5">{sender?.name}</p>}
                {replyTarget && (
                  <div className={`text-[11px] border-l-2 pl-2 mb-1 ${mine ? 'border-white/40 text-white/70' : 'border-brand-purple/30 text-brand-inkLight'}`}>
                    {replyTarget.text ? `Replying to: ${replyTarget.text.slice(0, 40)}` : 'Replying to voice message'}
                  </div>
                )}
                {m.image && <ImageWithFallback src={m.image} alt="Shared photo" className="rounded-xl mb-1 w-full aspect-video object-cover" />}
                {m.voice && <VoiceBubble voice={m.voice} mine={mine} />}
                {m.text && <p className="text-sm leading-relaxed">{m.text}</p>}
                <div className="flex items-center justify-between gap-2 mt-1">
                  <div className="flex gap-1">
                    {m.reactions.map((r) => (
                      <button key={r} onClick={() => reactToMessage(m.id, r)} className={`text-xs px-1 rounded-full ${mine ? 'bg-white/15' : 'bg-brand-purple-soft'}`}>{r}</button>
                    ))}
                    <button
                      onClick={() => reactToMessage(m.id, '❤️')}
                      className={`text-[10px] px-1.5 rounded-full ${mine ? 'bg-white/15 text-white/80' : 'bg-brand-purple-soft text-brand-inkLight'}`}
                      aria-label="React with heart"
                    >
                      +
                    </button>
                    <button
                      onClick={() => setReplyTo(m.id)}
                      className={`text-[10px] px-1.5 rounded-full ${mine ? 'bg-white/15 text-white/80' : 'bg-brand-purple-soft text-brand-inkLight'}`}
                      aria-label="Reply to message"
                    >
                      reply
                    </button>
                  </div>
                  <span className={`text-[10px] flex items-center gap-1 ${mine ? 'text-white/60' : 'text-brand-inkLight'}`}>
                    {timeAgo(m.createdAt)}
                    {mine && (lastReadByOther ? <CheckCheck size={12} className="text-blue-300" /> : <Check size={12} />)}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
        {typingHere.length > 0 && (
          <div className="flex gap-2">
            <Avatar src={other?.avatar} name={other?.name || ''} size="w-8 h-8" />
            <div className="bg-white shadow-card rounded-2xl rounded-bl-md px-4 py-3 flex gap-1 items-center">
              {[0, 1, 2].map((i) => (
                <span key={i} className="w-2 h-2 bg-brand-purple/40 rounded-full animate-pulse" style={{ animationDelay: `${i * 200}ms` }} />
              ))}
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      {replyTo && (
        <div className="px-4 py-2 bg-brand-purple-soft flex items-center justify-between text-xs animate-fadeUp">
          <span className="text-brand-purple font-medium">Replying to a message</span>
          <button onClick={() => setReplyTo(null)} aria-label="Cancel reply" className="text-brand-inkLight">✕</button>
        </div>
      )}

      {recording && (
        <div className="px-4 py-2 bg-brand-purple-soft flex items-center gap-2 animate-fadeUp">
          <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
          <span className="text-sm font-medium text-brand-purple">Recording... {recSeconds}s</span>
          <span className="text-[11px] text-brand-inkLight ml-auto">Tap mic again to send</span>
        </div>
      )}

      <div className="flex items-center gap-2 px-3 py-3 border-t border-brand-purple/5 bg-white" style={{ paddingBottom: 'max(12px, env(safe-area-inset-bottom))' }}>
        <label className="p-2.5 text-brand-inkLight hover:text-brand-purple cursor-pointer transition-colors" aria-label="Attach photo">
          <ImageIcon size={22} />
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) sendMessage(conversationId, { image: URL.createObjectURL(f) });
            }}
          />
        </label>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && send()}
          placeholder="Type a message..."
          className="flex-1 bg-surface rounded-full px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-brand-purple/30"
        />
        <button onClick={sendVoice} aria-label={recording ? 'Send voice message' : 'Record voice message'} className={`p-2.5 rounded-full transition-colors ${recording ? 'bg-red-500 text-white' : 'text-brand-inkLight hover:text-brand-purple'}`}>
          {recording ? <Square size={20} /> : <Mic size={22} />}
        </button>
        <button onClick={send} disabled={!text.trim()} className="w-11 h-11 bg-brand-orange rounded-full flex items-center justify-center text-white disabled:opacity-40 hover:bg-brand-orange-dark transition-colors" aria-label="Send message">
          <Send size={18} />
        </button>
      </div>

      {call && other && (
        <CallScreen
          name={conv.isGroup ? title : other.name}
          avatar={conv.isGroup ? conv.groupImage : other.avatar}
          kind={call.kind}
          onEnd={(secs) => { endCall(`call-${Date.now()}`.replace('call-', '') && state.calls[0]?.id || '', secs >= 1 ? 'completed' : 'completed'); setCall(null); }}
        />
      )}

      {showReport && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-end justify-center sm:items-center" onClick={() => setShowReport(false)}>
          <div className="bg-white w-full max-w-md rounded-t-3xl sm:rounded-3xl p-5 animate-fadeUp" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <p className="font-display font-bold">Report conversation</p>
              <button onClick={() => setShowReport(false)} aria-label="Close" className="p-1.5 hover:bg-brand-purple-soft rounded-full"><X size={20} /></button>
            </div>
            {['Harassment', 'Spam or scam', 'Impersonation', 'Something else'].map((r) => (
              <button
                key={r}
                onClick={() => {
                  reportContent({ targetType: 'message', targetId: conversationId, reason: r });
                  setShowReport(false);
                }}
                className="w-full text-left px-4 py-3 rounded-xl text-sm font-medium text-brand-ink hover:bg-red-50 transition-colors"
              >
                {r}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function NewChatSheet({ onClose }: { onClose: () => void }) {
  const { state, createConversation, createGroup } = useStore();
  const nav = useNavigate();
  const [mode, setMode] = useState<'direct' | 'group'>('direct');
  const [groupName, setGroupName] = useState('');
  const [selected, setSelected] = useState<string[]>([]);
  const candidates = state.users.filter((u) => u.id !== state.currentUserId && !state.blockedUserIds.includes(u.id));

  const go = (userId: string) => {
    const id = createConversation(userId);
    onClose();
    nav(`/messages/${id}`);
  };

  const createTheGroup = () => {
    if (!groupName.trim() || selected.length < 1) return;
    const id = createGroup(groupName.trim(), selected);
    onClose();
    nav(`/messages/${id}`);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-end justify-center sm:items-center" onClick={onClose}>
      <div className="bg-white w-full max-w-md rounded-t-3xl sm:rounded-3xl p-5 max-h-[80vh] overflow-y-auto animate-fadeUp" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-4">
          <p className="font-display font-bold">New conversation</p>
          <button onClick={onClose} aria-label="Close" className="p-1.5 hover:bg-brand-purple-soft rounded-full"><X size={20} /></button>
        </div>
        <div className="flex bg-surface rounded-full p-1 mb-4">
          {(['direct', 'group'] as const).map((m) => (
            <button key={m} onClick={() => setMode(m)} className={`flex-1 py-2 rounded-full text-xs font-semibold transition-colors ${mode === m ? 'bg-brand-purple text-white' : 'text-brand-inkLight'}`}>
              {m === 'direct' ? 'Direct message' : 'Group chat'}
            </button>
          ))}
        </div>
        {mode === 'group' && (
          <input value={groupName} onChange={(e) => setGroupName(e.target.value)} placeholder="Group name (e.g. Christmas Planning)" className="w-full bg-surface rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-brand-purple/30 mb-3" />
        )}
        <div className="space-y-1">
          {candidates.map((u) => {
            const picked = selected.includes(u.id);
            return mode === 'direct' ? (
              <button key={u.id} onClick={() => go(u.id)} className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-brand-purple-soft/60 transition-colors text-left">
                <Avatar src={u.avatar} name={u.name} size="w-10 h-10" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-brand-ink truncate">{u.name}</p>
                  <p className="text-[11px] text-brand-inkLight truncate">@{u.username}</p>
                </div>
                <Send size={15} className="text-brand-inkLight" />
              </button>
            ) : (
              <button key={u.id} onClick={() => setSelected(picked ? selected.filter((s) => s !== u.id) : [...selected, u.id])} className={`w-full flex items-center gap-3 p-3 rounded-xl transition-colors text-left ${picked ? 'bg-brand-purple-soft' : 'hover:bg-brand-purple-soft/60'}`}>
                <Avatar src={u.avatar} name={u.name} size="w-10 h-10" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-brand-ink truncate">{u.name}</p>
                </div>
                <span className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${picked ? 'bg-brand-purple border-brand-purple' : 'border-brand-purple/30'}`}>
                  {picked && <Check size={12} className="text-white" strokeWidth={3} />}
                </span>
              </button>
            );
          })}
        </div>
        {mode === 'group' && (
          <button onClick={createTheGroup} disabled={!groupName.trim() || selected.length < 1} className="mt-4 w-full bg-brand-purple text-white font-semibold py-3 rounded-2xl text-sm disabled:opacity-40 hover:bg-brand-purple-dark transition-colors">
            Create group ({selected.length} selected)
          </button>
        )}
      </div>
    </div>
  );
}

export default function Messenger() {
  const { conversationId } = useParams();
  const { state, userById } = useStore();
  const [q, setQ] = useState('');
  const [showNew, setShowNew] = useState(false);

  if (conversationId) return <ConversationView conversationId={conversationId} />;

  const convs = state.conversations
    .map((c) => {
      const msgs = state.messages.filter((m) => m.conversationId === c.id);
      const last = msgs[msgs.length - 1];
      const other = userById(c.participantIds.find((p) => p !== state.currentUserId) || '');
      return { conv: c, last, other, title: c.isGroup ? c.groupName || 'Group' : other?.name || 'Chat', image: c.isGroup ? c.groupImage : other?.avatar };
    })
    .filter(({ title }) => title.toLowerCase().includes(q.toLowerCase()))
    .sort((a, b) => (b.last?.createdAt || 0) - (a.last?.createdAt || 0));

  return (
    <div className="px-4 py-4 pb-8 max-w-full overflow-x-hidden">
      <div className="flex items-center justify-between mb-4">
        <h1 className="font-display font-bold text-xl">Messenger</h1>
        <button onClick={() => setShowNew(true)} className="flex items-center gap-1.5 bg-brand-purple text-white text-xs font-semibold px-4 py-2.5 rounded-full hover:bg-brand-purple-dark transition-colors">
          <UserPlus size={14} /> New chat
        </button>
      </div>
      <div className="flex items-center gap-2 bg-white rounded-full px-4 py-3 shadow-card mb-5">
        <Search size={18} className="text-brand-inkLight" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search conversations" className="flex-1 bg-transparent text-sm outline-none" />
      </div>

      {convs.length === 0 ? (
        <EmptyState icon={Search} title="No conversations found" subtitle="Try a different name or start a new chat." />
      ) : (
        <div className="space-y-1">
          {convs.map(({ conv, last, title, image }) => {
            const other = userById(conv.participantIds.find((p) => p !== state.currentUserId) || '');
            const online = other && (other.id === 'u2' || other.id === 'u5');
            return (
              <Link key={conv.id} to={`/messages/${conv.id}`} className="flex items-center gap-3 p-3 rounded-2xl hover:bg-white transition-colors">
                <div className="relative shrink-0">
                  {conv.isGroup ? (
                    <div className="w-[52px] h-[52px] rounded-full overflow-hidden bg-brand-purple-soft flex items-center justify-center">
                      {conv.groupImage ? <img src={conv.groupImage} alt={title} className="w-full h-full object-cover" /> : <Users size={20} className="text-brand-purple" />}
                    </div>
                  ) : (
                    <Avatar src={image} name={title} size="w-[52px] h-[52px]" />
                  )}
                  {online && <span className="absolute bottom-0.5 right-0.5 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-surface" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`text-[15px] truncate ${conv.unread > 0 ? 'font-bold text-brand-ink' : 'font-medium text-brand-ink'}`}>{title}</p>
                  <p className={`text-xs truncate ${conv.unread > 0 ? 'text-brand-ink font-semibold' : 'text-brand-inkLight'}`}>
                    {last?.voice ? 'Voice message' : last?.image ? 'Photo' : last?.text || 'Start the conversation'}
                  </p>
                </div>
                {conv.unread > 0 && (
                  <span className="w-5 h-5 bg-brand-orange text-white text-[10px] font-bold rounded-full flex items-center justify-center shrink-0">{conv.unread}</span>
                )}
              </Link>
            );
          })}
        </div>
      )}

      {showNew && <NewChatSheet onClose={() => setShowNew(false)} />}
    </div>
  );
}
