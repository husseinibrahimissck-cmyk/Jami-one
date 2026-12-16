import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Plus, Users, MessageCircle, Play, HelpCircle, CalendarDays, Image as ImageIcon, ChevronRight, Check, UserPlus, X, Copy } from 'lucide-react';
import { useStore } from '../store';
import { ImageWithFallback, DemoBadge } from '../components/ui';

export default function FamilyRooms() {
  const { state, userById, addFamilyRoom, createInvite } = useStore();
  const nav = useNavigate();
  const [creating, setCreating] = useState(false);
  const [name, setName] = useState('');
  const [desc, setDesc] = useState('');
  const [newRoomId, setNewRoomId] = useState<string | null>(null);
  const [inviteRoom, setInviteRoom] = useState<string | null>(null);
  const [inviteName, setInviteName] = useState('');
  const [inviteRelation, setInviteRelation] = useState('Cousin');
  const [lastInvite, setLastInvite] = useState<{ name: string; code: string } | null>(null);

  const createRoom = () => {
    if (!name.trim()) return;
    const id = addFamilyRoom(name.trim(), desc.trim() || 'A new family space.');
    setNewRoomId(id);
    setCreating(false);
    setName('');
    setDesc('');
  };

  return (
    <div className="px-4 py-4 pb-8">
      <div className="flex items-center justify-between mb-5">
        <button onClick={() => nav(-1)} className="p-2 -ml-2 text-brand-ink" aria-label="Back"><ArrowLeft size={22} /></button>
        <h1 className="font-display font-bold text-lg">Family Room</h1>
        <button onClick={() => setCreating(!creating)} className="w-10 h-10 bg-brand-orange rounded-full flex items-center justify-center text-white shadow-story" aria-label="Create family room">
          <Plus size={22} strokeWidth={2.5} />
        </button>
      </div>

      <div className="bg-gradient-to-br from-brand-purple to-brand-purple-dark rounded-3xl p-5 text-white mb-5">
        <h2 className="font-display font-bold text-xl">Bring families together</h2>
        <p className="text-sm text-white/70 mt-1">One private space for your family to chat, celebrate, learn and stay close — no matter the distance.</p>
      </div>

      {creating && (
        <div className="bg-white rounded-3xl shadow-card p-4 mb-5 animate-fadeUp space-y-3">
          <p className="font-display font-bold text-sm">Create New Family Room</p>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Family room name" className="w-full bg-surface rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-brand-purple/30" />
          <input value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="What is this room about?" className="w-full bg-surface rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-brand-purple/30" />
          <button onClick={createRoom} className="w-full bg-brand-purple text-white font-semibold py-3 rounded-xl text-sm hover:bg-brand-purple-dark transition-colors">Create Room</button>
        </div>
      )}

      <div className="space-y-3">
        {state.familyRooms.map((room) => {
          const lastMsg = room.messages[room.messages.length - 1];
          const sender = lastMsg ? userById(lastMsg.userId) : null;
          return (
            <Link key={room.id} to={`/family/${room.id}`} className="block bg-white rounded-3xl shadow-card overflow-hidden hover:shadow-soft transition-shadow">
              <div className="flex items-center gap-4 p-4">
                <div className="w-14 h-14 rounded-2xl overflow-hidden shrink-0">
                  <ImageWithFallback src={room.image} alt={room.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-brand-ink">{room.name}</p>
                  <p className="text-xs text-brand-inkLight truncate">{lastMsg ? `${sender?.name.split(' ')[0]}: ${lastMsg.text}` : room.description}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <Users size={11} className="text-brand-inkLight" />
                    <span className="text-[11px] text-brand-inkLight">{room.memberIds.length} members</span>
                  </div>
                </div>
                <ChevronRight size={18} className="text-brand-inkLight shrink-0" />
              </div>
              <button
                onClick={(e) => { e.preventDefault(); setInviteRoom(room.id); }}
                className="w-full border-t border-brand-purple/5 py-2.5 flex items-center justify-center gap-1.5 text-xs font-semibold text-brand-purple hover:bg-brand-purple-soft/50 transition-colors"
              >
                <UserPlus size={13} /> Invite family member
              </button>
              {newRoomId === room.id && (
                <div className="bg-green-50 px-4 py-2 flex items-center gap-2">
                  <Check size={14} className="text-green-600" />
                  <p className="text-xs text-green-700 font-medium">Room created and saved. Tap to open it.</p>
                </div>
              )}
            </Link>
          );
        })}
      </div>

      {inviteRoom && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-end justify-center sm:items-center" onClick={() => setInviteRoom(null)}>
          <div className="bg-white w-full max-w-md rounded-t-3xl sm:rounded-3xl p-5 animate-fadeUp" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <p className="font-display font-bold">Invite to family</p>
              <button onClick={() => setInviteRoom(null)} aria-label="Close" className="p-1.5 hover:bg-brand-purple-soft rounded-full"><X size={20} /></button>
            </div>
            {lastInvite ? (
              <div className="text-center py-2">
                <div className="w-14 h-14 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-3">
                  <Check size={26} className="text-green-600" />
                </div>
                <p className="font-semibold text-brand-ink">Invite ready for {lastInvite.name}</p>
                <p className="text-xs text-brand-inkLight mt-1">Share this code with them — they enter it to join.</p>
                <button
                  onClick={() => navigator.clipboard?.writeText(lastInvite.code).catch(() => {})}
                  className="mt-3 flex items-center gap-2 mx-auto bg-brand-purple-soft text-brand-purple font-mono font-bold px-5 py-2.5 rounded-xl text-sm"
                >
                  {lastInvite.code} <Copy size={14} />
                </button>
                <button onClick={() => { setLastInvite(null); setInviteRoom(null); }} className="mt-4 w-full bg-brand-purple text-white font-semibold py-3 rounded-2xl text-sm">Done</button>
              </div>
            ) : (
              <div className="space-y-3">
                <input value={inviteName} onChange={(e) => setInviteName(e.target.value)} placeholder="Family member's name" className="w-full bg-surface rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-brand-purple/30" />
                <select value={inviteRelation} onChange={(e) => setInviteRelation(e.target.value)} className="w-full bg-surface rounded-xl px-4 py-3 text-sm outline-none">
                  {['Grandparent', 'Parent', 'Sibling', 'Aunt/Uncle', 'Cousin', 'Nephew/Niece', 'Friend'].map((r) => <option key={r}>{r}</option>)}
                </select>
                <button
                  onClick={() => {
                    if (!inviteName.trim()) return;
                    const inv = createInvite(inviteRoom, inviteName.trim(), inviteRelation);
                    setLastInvite({ name: inv.inviteeName, code: inv.code });
                    setInviteName('');
                  }}
                  disabled={!inviteName.trim()}
                  className="w-full bg-brand-purple text-white font-semibold py-3 rounded-2xl text-sm disabled:opacity-40 hover:bg-brand-purple-dark transition-colors"
                >
                  Create invitation
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      <div className="mt-6 grid grid-cols-2 gap-3">
        {[
          { icon: MessageCircle, label: 'Chat', desc: 'Messages, voice & media' },
          { icon: Play, label: 'Watch Together', desc: 'Shared video rooms' },
          { icon: HelpCircle, label: 'Quiz Night', desc: 'Fun family trivia' },
          { icon: CalendarDays, label: 'Events', desc: 'Birthdays & reunions' },
          { icon: ImageIcon, label: 'Album', desc: 'Shared photo memories' },
        ].slice(0, 4).map(({ icon: Icon, label, desc }) => (
          <div key={label} className="bg-white rounded-2xl p-4 shadow-card">
            <Icon size={20} className="text-brand-purple mb-2" />
            <p className="text-sm font-semibold text-brand-ink">{label}</p>
            <p className="text-[11px] text-brand-inkLight">{desc}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-center gap-2 px-1">
        <DemoBadge />
        <p className="text-[11px] text-brand-inkLight">Family rooms sync in real time when connected to the live backend.</p>
      </div>
    </div>
  );
}
