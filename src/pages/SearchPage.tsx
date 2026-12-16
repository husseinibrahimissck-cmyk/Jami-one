import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search as SearchIcon, Users, Globe, GraduationCap, TrendingUp, Users2, Heart, BookOpen, GraduationCap as EduIcon, X } from 'lucide-react';
import { useStore } from '../store';
import { Avatar, ImageWithFallback, EmptyState, SectionTitle } from '../components/ui';

const CATEGORIES = [
  { id: 'kenya', label: 'Popular in Kenya', icon: TrendingUp },
  { id: 'creators', label: 'African Creators', icon: Users2 },
  { id: 'family', label: 'Family Moments', icon: Heart },
  { id: 'diaspora', label: 'Diaspora Stories', icon: Globe },
  { id: 'education', label: 'Educational Content', icon: EduIcon },
];

const CATEGORY_POSTS: Record<string, string[]> = {
  kenya: ['p5', 'p8', 'p7'],
  creators: ['p2', 'p4'],
  family: ['p1', 'p6', 'p7'],
  diaspora: ['p3', 'p4'],
  education: ['p5', 'p8'],
};

export default function SearchPage() {
  const { state, userById } = useStore();
  const [q, setQ] = useState('');
  const [activeCat, setActiveCat] = useState<string | null>(null);

  const query = q.trim().toLowerCase();

  const users = state.users.filter((u) => !query || u.name.toLowerCase().includes(query) || u.username.includes(query));
  const posts = state.posts.filter((p) => !query || p.caption.toLowerCase().includes(query) || p.tags?.some((t) => t.toLowerCase().includes(query)));
  const rooms = state.familyRooms.filter((r) => !query || r.name.toLowerCase().includes(query));
  const communities = state.communities.filter((c) => !query || c.name.toLowerCase().includes(query));
  const courses = state.courses.filter((c) => !query || c.title.toLowerCase().includes(query) || c.description.toLowerCase().includes(query));

  const hasQuery = query.length > 0;
  const catPosts = activeCat ? CATEGORY_POSTS[activeCat]?.map((id) => state.posts.find((p) => p.id === id)).filter(Boolean) : [];

  const clearAll = () => { setQ(''); setActiveCat(null); };

  return (
    <div className="px-4 py-4 pb-8">
      <div className="flex items-center gap-3 mb-4">
        <h1 className="font-display font-bold text-xl">Search</h1>
        {(hasQuery || activeCat) && (
          <button onClick={clearAll} className="ml-auto flex items-center gap-1 text-xs font-semibold text-brand-purple px-3 py-1.5 rounded-full bg-brand-purple-soft">
            <X size={13} /> Clear
          </button>
        )}
      </div>

      <div className="flex items-center gap-2 bg-white rounded-full px-4 py-3 shadow-card mb-4">
        <SearchIcon size={18} className="text-brand-inkLight" />
        <input
          value={q}
          onChange={(e) => { setQ(e.target.value); setActiveCat(null); }}
          placeholder="Search people, posts, rooms, communities..."
          className="flex-1 bg-transparent text-sm outline-none"
        />
        {q && <button onClick={() => setQ('')} aria-label="Clear search" className="text-brand-inkLight"><X size={16} /></button>}
      </div>

      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2 mb-4">
        {CATEGORIES.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => { setActiveCat(activeCat === id ? null : id); setQ(''); }}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${activeCat === id ? 'bg-brand-purple text-white' : 'bg-white text-brand-inkLight shadow-card'}`}
          >
            <Icon size={13} /> {label}
          </button>
        ))}
      </div>

      {activeCat && !hasQuery && (
        <div className="space-y-3 mb-6">
          <SectionTitle>{CATEGORIES.find((c) => c.id === activeCat)?.label}</SectionTitle>
          {(catPosts.length ? catPosts : []).map((p) => (
            <div key={p!.id} className="bg-white rounded-3xl shadow-card overflow-hidden">
              {p!.image && <ImageWithFallback src={p!.image} alt={p!.caption} className="w-full aspect-[2/1] object-cover" />}
              <div className="p-4">
                <p className="text-sm text-brand-ink">{p!.caption}</p>
                <p className="text-[11px] text-brand-inkLight mt-1">by {userById(p!.userId)?.name}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {hasQuery && (
        <div className="space-y-6">
          {users.length > 0 && (
            <div>
              <SectionTitle>People</SectionTitle>
              <div className="mt-2 space-y-1">
                {users.map((u) => (
                  <Link key={u.id} to={`/profile/${u.id}`} className="flex items-center gap-3 p-3 rounded-2xl hover:bg-white transition-colors">
                    <Avatar src={u.avatar} name={u.name} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-brand-ink truncate">{u.name}</p>
                      <p className="text-xs text-brand-inkLight truncate">@{u.username} · {u.location}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {rooms.length > 0 && (
            <div>
              <SectionTitle>Family Rooms</SectionTitle>
              <div className="mt-2 space-y-2">
                {rooms.map((r) => (
                  <Link key={r.id} to={`/family/${r.id}`} className="flex items-center gap-3 bg-white rounded-2xl p-3 shadow-card">
                    <div className="w-11 h-11 rounded-xl overflow-hidden shrink-0"><ImageWithFallback src={r.image} alt={r.name} className="w-full h-full object-cover" /></div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-brand-ink">{r.name}</p>
                      <p className="text-xs text-brand-inkLight">{r.memberIds.length} members</p>
                    </div>
                    <Users size={16} className="text-brand-inkLight" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          {communities.length > 0 && (
            <div>
              <SectionTitle>Diaspora Communities</SectionTitle>
              <div className="mt-2 space-y-2">
                {communities.map((c) => (
                  <Link key={c.id} to="/diaspora" className="flex items-center gap-3 bg-white rounded-2xl p-3 shadow-card">
                    <div className="w-11 h-11 rounded-xl overflow-hidden shrink-0"><ImageWithFallback src={c.image} alt={c.name} className="w-full h-full object-cover" /></div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-brand-ink">{c.name}</p>
                      <p className="text-xs text-brand-inkLight">{c.members.toLocaleString()} members</p>
                    </div>
                    <Globe size={16} className="text-brand-inkLight" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          {courses.length > 0 && (
            <div>
              <SectionTitle>Cultural Classes</SectionTitle>
              <div className="mt-2 space-y-2">
                {courses.map((c) => (
                  <Link key={c.id} to="/diaspora" className="flex items-center gap-3 bg-white rounded-2xl p-3 shadow-card">
                    <div className="w-11 h-11 rounded-xl overflow-hidden shrink-0"><ImageWithFallback src={c.image} alt={c.title} className="w-full h-full object-cover" /></div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-brand-ink">{c.title}</p>
                      <p className="text-xs text-brand-inkLight">{c.instructor} · {c.lessons.length} lessons</p>
                    </div>
                    <GraduationCap size={16} className="text-brand-inkLight" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          {posts.length > 0 && (
            <div>
              <SectionTitle>Posts</SectionTitle>
              <div className="mt-2 space-y-3">
                {posts.map((p) => (
                  <div key={p.id} className="bg-white rounded-3xl shadow-card overflow-hidden">
                    {p.image && <ImageWithFallback src={p.image} alt={p.caption} className="w-full aspect-[2/1] object-cover" />}
                    <div className="p-4">
                      <p className="text-sm text-brand-ink">{p.caption}</p>
                      <p className="text-[11px] text-brand-inkLight mt-1">by {userById(p.userId)?.name} · {p.likes} likes</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {users.length === 0 && posts.length === 0 && rooms.length === 0 && communities.length === 0 && courses.length === 0 && (
            <EmptyState icon={SearchIcon} title="No results" subtitle={`Nothing found for "${q}". Try another word.`} />
          )}
        </div>
      )}

      {!hasQuery && !activeCat && (
        <div className="space-y-4">
          <SectionTitle>Trending hashtags</SectionTitle>
          <div className="flex flex-wrap gap-2">
            {['#FamilyFirst', '#DiasporaLife', '#GrandmasKitchen', '#YoungTalent', '#KenyanCulture', '#AfricanFashion'].map((tag) => (
              <button key={tag} onClick={() => setQ(tag.replace('#', ''))} className="bg-white text-brand-purple text-sm font-semibold px-4 py-2 rounded-full shadow-card hover:bg-brand-purple-soft transition-colors">
                {tag}
              </button>
            ))}
          </div>
          <div className="bg-brand-purple-soft rounded-3xl p-5 mt-4">
            <BookOpen size={22} className="text-brand-purple mb-2" />
            <p className="font-semibold text-brand-ink">Discover JAMII ONE</p>
            <p className="text-sm text-brand-inkLight mt-1">Search for people, family rooms, diaspora communities and cultural classes all in one place.</p>
          </div>
        </div>
      )}
    </div>
  );
}
