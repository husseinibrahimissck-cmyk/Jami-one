import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Users, Network, Image as ImageIcon, Heart, Flame, Plus, X, Sparkles, ChevronRight, Mic, Cake, Gift, UserPlus, Check,
} from 'lucide-react';
import { useStore } from '../store';
import { Avatar, ImageWithFallback, SectionTitle, DemoBadge, EmptyState } from '../components/ui';

function FamilyTree() {
  const { state, addTreeMember, removeTreeMember } = useStore();
  // removeTreeMember is wired to a second tap on a relative below.
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState({ name: '', relation: 'Cousin', generation: 1 });
  const [confirmRemove, setConfirmRemove] = useState<string | null>(null);

  const gens = [0, 1, 2].map((g) => state.tree.filter((t) => t.generation === g));
  const genLabels = ['Grandparents', 'Parents & Elders', 'Children & Cousins'];

  return (
    <div className="bg-white rounded-3xl shadow-card p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Network size={18} className="text-brand-purple" />
          <h2 className="font-display font-bold">Family Tree</h2>
        </div>
        <button onClick={() => setAdding(!adding)} className="w-9 h-9 bg-brand-purple-soft rounded-full flex items-center justify-center text-brand-purple" aria-label="Add family member">
          <Plus size={18} />
        </button>
      </div>

      {adding && (
        <div className="bg-surface rounded-2xl p-4 mb-4 space-y-2 animate-fadeUp">
          <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Name" className="w-full bg-white rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-brand-purple/30" />
          <div className="flex gap-2">
            <select value={form.relation} onChange={(e) => setForm({ ...form, relation: e.target.value })} className="flex-1 bg-white rounded-xl px-4 py-2.5 text-sm outline-none">
              {['Grandparent', 'Parent', 'Child', 'Sibling', 'Aunt/Uncle', 'Cousin', 'Nephew/Niece', 'Friend'].map((r) => <option key={r}>{r}</option>)}
            </select>
            <select value={form.generation} onChange={(e) => setForm({ ...form, generation: Number(e.target.value) })} className="w-28 bg-white rounded-xl px-4 py-2.5 text-sm outline-none">
              <option value={0}>Grandparent</option>
              <option value={1}>Parent</option>
              <option value={2}>Child</option>
            </select>
          </div>
          <button
            onClick={() => { if (form.name.trim()) { addTreeMember({ name: form.name.trim(), relation: form.relation, generation: form.generation }); setForm({ name: '', relation: 'Cousin', generation: 1 }); setAdding(false); } }}
            className="w-full bg-brand-purple text-white font-semibold py-2.5 rounded-xl text-sm"
          >
            Add to Tree
          </button>
        </div>
      )}

      <div className="space-y-4">
        {gens.map((members, gi) => (
          members.length > 0 && (
            <div key={gi}>
              <p className="text-[10px] font-semibold text-brand-inkLight uppercase tracking-wide mb-2">{genLabels[gi]}</p>
              <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                {members.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => {
                      if (confirmRemove === t.id) {
                        removeTreeMember(t.id);
                        setConfirmRemove(null);
                      } else {
                        setConfirmRemove(t.id);
                      }
                    }}
                    className="shrink-0 w-20 flex flex-col items-center"
                  >
                    <div className="relative">
                      <Avatar src={t.photo} name={t.name} size="w-14 h-14" />
                      {confirmRemove === t.id && (
                        <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center animate-popIn">
                          <X size={11} className="text-white" />
                        </span>
                      )}
                    </div>
                    <p className="text-[10px] font-semibold text-brand-ink mt-1 truncate w-full text-center">{t.name.split(' ')[0]}</p>
                    <p className="text-[9px] text-brand-inkLight truncate w-full text-center">{t.relation}</p>
                  </button>
                ))}
              </div>
              {gi < 2 && <div className="w-px h-4 bg-brand-purple/20 mx-auto mt-2" />}
            </div>
          )
        ))}
      </div>
      <p className="text-[10px] text-brand-inkLight mt-3">Tap a relative to remove them from the tree.</p>
    </div>
  );
}

function MemoryLane() {
  const { state, addMemory, userById } = useStore();
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState({ title: '', story: '', year: String(new Date().getFullYear()), image: '' });
  const years = [...new Set(state.memories.map((m) => m.year))].sort((a, b) => b.localeCompare(a));

  return (
    <div className="bg-white rounded-3xl shadow-card p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <ImageIcon size={18} className="text-brand-purple" />
          <h2 className="font-display font-bold">Memory Lane</h2>
        </div>
        <button onClick={() => setAdding(!adding)} className="w-9 h-9 bg-brand-purple-soft rounded-full flex items-center justify-center text-brand-purple" aria-label="Add memory">
          <Plus size={18} />
        </button>
      </div>

      {adding && (
        <div className="bg-surface rounded-2xl p-4 mb-4 space-y-2 animate-fadeUp">
          <label className="block">
            <span className="text-xs font-semibold text-brand-inkLight">Old photograph</span>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => { const f = e.target.files?.[0]; if (f) setForm({ ...form, image: URL.createObjectURL(f) }); }}
              className="mt-1 w-full text-xs text-brand-inkLight file:mr-2 file:px-3 file:py-1.5 file:rounded-full file:border-0 file:bg-brand-purple-soft file:text-brand-purple file:text-xs file:font-semibold"
            />
          </label>
          <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Memory title" className="w-full bg-white rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-brand-purple/30" />
          <textarea value={form.story} onChange={(e) => setForm({ ...form, story: e.target.value })} placeholder="Tell the story behind this photo..." rows={2} className="w-full bg-white rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-brand-purple/30 resize-none" />
          <input value={form.year} onChange={(e) => setForm({ ...form, year: e.target.value.replace(/\D/g, '').slice(0, 4) })} placeholder="Year (e.g. 1998)" className="w-full bg-white rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-brand-purple/30" />
          <button
            onClick={() => { if (form.title.trim() && form.image) { addMemory({ ...form, title: form.title.trim() }); setForm({ title: '', story: '', year: String(new Date().getFullYear()), image: '' }); setAdding(false); } }}
            className="w-full bg-brand-orange text-white font-semibold py-2.5 rounded-xl text-sm"
          >
            Save Memory
          </button>
        </div>
      )}

      {state.memories.length === 0 ? (
        <EmptyState icon={ImageIcon} title="No memories yet" subtitle="Upload an old photograph and tell its story." />
      ) : (
        <div className="space-y-5">
          {years.map((y) => (
            <div key={y}>
              <p className="text-xs font-bold text-brand-purple mb-2">{y}</p>
              <div className="space-y-3">
                {state.memories.filter((m) => m.year === y).map((m) => {
                  const adder = userById(m.addedBy);
                  return (
                    <div key={m.id} className="rounded-2xl overflow-hidden bg-surface">
                      <ImageWithFallback src={m.image} alt={m.title} className="w-full aspect-[2/1] object-cover" />
                      <div className="p-3">
                        <p className="text-sm font-semibold text-brand-ink">{m.title}</p>
                        <p className="text-xs text-brand-inkLight mt-1 leading-relaxed">{m.story}</p>
                        <p className="text-[10px] text-brand-inkLight mt-1.5">Shared by {adder?.name}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function GrandmasCorner() {
  const { state, userById, likeGrandmaPost, addGrandmaPost } = useStore();
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState({ kind: 'lesson', title: '', body: '' });
  const kindLabels: Record<string, string> = { recipe: 'Traditional Recipe', lesson: 'Life Lesson', proverb: 'Proverb', story: 'Childhood Story' };

  return (
    <div className="bg-white rounded-3xl shadow-card p-5">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <Heart size={18} className="text-brand-orange" />
          <h2 className="font-display font-bold">Grandma's Corner</h2>
        </div>
        <button onClick={() => setAdding(!adding)} className="w-9 h-9 bg-brand-orange-soft rounded-full flex items-center justify-center text-brand-orange-dark" aria-label="Add wisdom">
          <Plus size={18} />
        </button>
      </div>
      <p className="text-xs text-brand-inkLight mb-4">Recipes, life lessons, proverbs and stories from our elders.</p>

      {adding && (
        <div className="bg-surface rounded-2xl p-4 mb-4 space-y-2 animate-fadeUp">
          <select value={form.kind} onChange={(e) => setForm({ ...form, kind: e.target.value })} className="w-full bg-white rounded-xl px-4 py-2.5 text-sm outline-none">
            {Object.entries(kindLabels).map(([k, l]) => <option key={k} value={k}>{l}</option>)}
          </select>
          <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Title" className="w-full bg-white rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-brand-purple/30" />
          <textarea value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })} placeholder="Share the wisdom..." rows={3} className="w-full bg-white rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-brand-purple/30 resize-none" />
          <button
            onClick={() => { if (form.title.trim() && form.body.trim()) { addGrandmaPost({ kind: form.kind as 'recipe', title: form.title.trim(), body: form.body.trim() }); setForm({ kind: 'lesson', title: '', body: '' }); setAdding(false); } }}
            className="w-full bg-brand-orange text-white font-semibold py-2.5 rounded-xl text-sm"
          >
            Share
          </button>
        </div>
      )}

      <div className="space-y-3">
        {state.grandmaPosts.map((g) => {
          const author = userById(g.userId);
          return (
            <div key={g.id} className="bg-surface rounded-2xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <Avatar src={author?.avatar} name={author?.name || ''} size="w-7 h-7" />
                <div className="flex-1">
                  <p className="text-xs font-semibold text-brand-ink">{author?.name}</p>
                  <span className="text-[10px] font-semibold text-brand-orange-dark">{kindLabels[g.kind]}</span>
                </div>
              </div>
              <p className="text-sm font-semibold text-brand-ink">{g.title}</p>
              {g.image && <ImageWithFallback src={g.image} alt={g.title} className="mt-2 w-full aspect-[2/1] object-cover rounded-xl" />}
              <p className="text-xs text-brand-inkLight mt-1.5 whitespace-pre-line leading-relaxed">{g.body}</p>
              <button onClick={() => likeGrandmaPost(g.id)} className={`mt-2 flex items-center gap-1 text-xs font-semibold ${g.likedByMe ? 'text-red-500' : 'text-brand-inkLight'}`}>
                <Heart size={13} fill={g.likedByMe ? 'currentColor' : 'none'} /> {g.likes}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Birthdays({ daysUntil }: { daysUntil: (b: string) => number }) {
  const { state } = useStore();
  const withBirthdays = state.users
    .filter((u) => u.birthday && u.id !== state.currentUserId)
    .map((u) => ({ user: u, days: daysUntil(u.birthday!) }))
    .sort((a, b) => a.days - b.days);
  if (withBirthdays.length === 0) return null;
  return (
    <div className="bg-white rounded-3xl shadow-card p-5">
      <div className="flex items-center gap-2 mb-3">
        <Cake size={18} className="text-brand-orange" />
        <h2 className="font-display font-bold">Upcoming Birthdays</h2>
      </div>
      <div className="space-y-2">
        {withBirthdays.slice(0, 3).map(({ user, days }) => (
          <div key={user.id} className="flex items-center gap-3 bg-surface rounded-2xl p-3">
            <Avatar src={user.avatar} name={user.name} size="w-10 h-10" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-brand-ink truncate">{user.name}</p>
              <p className="text-[11px] text-brand-inkLight">
                {days === 0 ? 'Today! 🎉' : days === 1 ? 'Tomorrow' : `In ${days} days · ${user.birthday}`}
              </p>
            </div>
            <Link to={`/family/rooms`} className="text-[11px] font-semibold text-brand-purple bg-brand-purple-soft px-3 py-1.5 rounded-full shrink-0">
              Plan party
            </Link>
          </div>
        ))}
      </div>
      <p className="text-[10px] text-brand-inkLight mt-3">Birthdays come from each family member's profile.</p>
    </div>
  );
}

function FamilyStreak() {
  const { state } = useStore();
  const { streak, badges } = state;
  const pct = Math.min(100, (streak.weeklyProgress / streak.weeklyGoal) * 100);

  return (
    <div className="bg-gradient-to-br from-brand-orange to-brand-orange-dark rounded-3xl p-5 text-white">
      <div className="flex items-center gap-2 mb-3">
        <Flame size={20} />
        <h2 className="font-display font-bold">Family Streak</h2>
      </div>
      <div className="flex items-end gap-2">
        <span className="font-display font-extrabold text-4xl">{streak.days}</span>
        <span className="text-sm text-white/80 mb-1">days of family connection</span>
      </div>
      <div className="mt-4">
        <div className="flex justify-between text-xs mb-1">
          <span className="text-white/80">Weekly goal: {streak.weeklyGoal} days of interaction</span>
          <span className="font-semibold">{streak.weeklyProgress}/{streak.weeklyGoal}</span>
        </div>
        <div className="h-2 bg-white/25 rounded-full overflow-hidden">
          <div className="h-full bg-white rounded-full transition-all duration-500" style={{ width: `${pct}%` }} />
        </div>
      </div>
      <div className="mt-4 flex gap-2 overflow-x-auto no-scrollbar">
        {badges.map((b) => (
          <div key={b.id} className={`shrink-0 rounded-2xl px-3 py-2 text-center ${b.earned ? 'bg-white/20' : 'bg-white/10 opacity-50'}`}>
            <p className="text-lg">{b.icon}</p>
            <p className="text-[9px] font-semibold mt-0.5 whitespace-nowrap">{b.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Family() {
  const { state, acceptInvite, declineInvite } = useStore();
  const dailyQuestions = [
    'What is your favourite childhood memory?',
    'Which Kenyan tradition should never disappear?',
    'What advice would you give your younger self?',
    'Who in the family makes you laugh the most?',
    'What song always reminds you of home?',
    'What is the best meal you have ever shared?',
    'What are you most grateful for today?',
  ];
  const dailyQ = dailyQuestions[new Date().getDate() % dailyQuestions.length];

  const daysUntil = (md: string) => {
    const [m, d] = md.split('-').map(Number);
    const now = new Date();
    let next = new Date(now.getFullYear(), m - 1, d);
    if (next < new Date(now.getFullYear(), now.getMonth(), now.getDate())) {
      next = new Date(now.getFullYear() + 1, m - 1, d);
    }
    return Math.round((next.getTime() - new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()) / 86_400_000);
  };
  const pendingInvites = state.invites.filter((i) => i.status === 'pending');

  return (
    <div className="px-4 py-4 pb-8 space-y-5">
      <div>
        <h1 className="font-display font-bold text-xl">Family</h1>
        <p className="text-xs text-brand-inkLight">Everything that keeps your family close.</p>
      </div>

      <FamilyStreak />

      {/* Family invitations */}
      <div className="bg-white rounded-3xl shadow-card p-5">
        <div className="flex items-center gap-2 mb-3">
          <Gift size={18} className="text-brand-purple" />
          <h2 className="font-display font-bold">Family Invitations</h2>
          {pendingInvites.length > 0 && (
            <span className="w-5 h-5 bg-brand-orange text-white text-[10px] font-bold rounded-full flex items-center justify-center">{pendingInvites.length}</span>
          )}
        </div>
        {pendingInvites.length === 0 ? (
          <p className="text-sm text-brand-inkLight">No pending invites. Create one inside any Family Room.</p>
        ) : (
          <div className="space-y-2">
            {pendingInvites.map((inv) => (
              <div key={inv.id} className="bg-surface rounded-2xl p-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-brand-ink truncate">{inv.inviteeName}</p>
                    <p className="text-[11px] text-brand-inkLight">{inv.relation} · invited to {inv.roomName}</p>
                    <p className="text-[10px] font-mono text-brand-purple mt-0.5">Code: {inv.code}</p>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <button onClick={() => declineInvite(inv.id)} className="text-xs font-semibold text-brand-inkLight px-3 py-1.5 rounded-full bg-white">Decline</button>
                    <button onClick={() => acceptInvite(inv.id)} className="text-xs font-semibold text-white px-3 py-1.5 rounded-full bg-brand-purple flex items-center gap-1"><Check size={12} /> Accept</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Birthdays daysUntil={daysUntil} />

      {/* Daily question */}
      <div className="bg-white rounded-3xl shadow-card p-5">
        <div className="flex items-center gap-2 mb-2">
          <Sparkles size={17} className="text-brand-purple" />
          <h2 className="font-display font-bold">Daily Family Question</h2>
        </div>
        <p className="text-[15px] text-brand-ink leading-relaxed">{dailyQ}</p>
        <Link to="/family" className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-purple">
          <Mic size={13} /> Answer it in a Family Room chat
        </Link>
      </div>

      {/* Rooms shortcut */}
      <div>
        <SectionTitle>Family Rooms</SectionTitle>
        <div className="mt-2 space-y-2">
          {state.familyRooms.slice(0, 3).map((r) => (
            <Link key={r.id} to={`/family/${r.id}`} className="flex items-center gap-3 bg-white rounded-2xl p-3 shadow-card">
              <div className="w-11 h-11 rounded-xl overflow-hidden shrink-0"><ImageWithFallback src={r.image} alt={r.name} className="w-full h-full object-cover" /></div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-brand-ink">{r.name}</p>
                <p className="text-xs text-brand-inkLight">{r.memberIds.length} members · chat, events & album</p>
              </div>
              <ChevronRight size={17} className="text-brand-inkLight" />
            </Link>
          ))}
        </div>
        <Link to="/family/rooms" className="mt-2 flex items-center justify-center gap-1.5 text-xs font-semibold text-brand-purple py-2">
          <Users size={14} /> All family rooms
        </Link>
        <Link to="/family/rooms" className="mt-1 flex items-center justify-center gap-1.5 text-xs font-semibold text-brand-orange py-2">
          <UserPlus size={14} /> Invite a family member
        </Link>
      </div>

      <FamilyTree />
      <MemoryLane />
      <GrandmasCorner />

      <div className="flex items-center gap-2 px-1">
        <DemoBadge />
        <p className="text-[11px] text-brand-inkLight">Family features sync across relatives in the production build.</p>
      </div>
    </div>
  );
}
