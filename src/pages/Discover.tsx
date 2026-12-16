import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Search as SearchIcon, TrendingUp, Users2, Play, Globe, Flame, BadgeCheck, Heart,
  MessageCircle, X, Compass,
} from 'lucide-react';
import { useStore } from '../store';
import { formatCount } from '../utils';
import { Avatar, ImageWithFallback, EmptyState, SectionTitle } from '../components/ui';

type Tab = 'trending' | 'people' | 'videos' | 'communities';

export default function Discover() {
  const { state, toggleFollow, toggleCommunityMembership } = useStore();
  const [q, setQ] = useState('');
  const [tab, setTab] = useState<Tab>('trending');
  const query = q.trim().toLowerCase();

  const trendingTags = [...new Set(state.posts.flatMap((p) => p.tags || []))]
    .map((t) => ({ tag: t, count: state.posts.filter((p) => p.tags?.includes(t)).length }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 8);

  const trendingPosts = [...state.posts].sort((a, b) => b.likes - a.likes).slice(0, 6);
  const people = state.users.filter(
    (u) => u.id !== state.currentUserId && !state.blockedUserIds.includes(u.id) &&
      (!query || u.name.toLowerCase().includes(query) || u.username.includes(query))
  );
  const videos = state.posts.filter((p) => p.video || p.tags?.some((t) => ['DanceLife', 'YoungTalent', 'KenyanCulture'].includes(t)));
  const filteredVideos = videos.filter((p) => !query || p.caption.toLowerCase().includes(query) || p.tags?.some((t) => t.toLowerCase().includes(query)));
  const communities = state.communities.filter((c) => !query || c.name.toLowerCase().includes(query) || c.description.toLowerCase().includes(query));

  const TABS: { id: Tab; label: string; icon: typeof TrendingUp }[] = [
    { id: 'trending', label: 'Trending', icon: TrendingUp },
    { id: 'people', label: 'People', icon: Users2 },
    { id: 'videos', label: 'Videos', icon: Play },
    { id: 'communities', label: 'Communities', icon: Globe },
  ];

  return (
    <div className="px-4 py-4 pb-8 max-w-full overflow-x-hidden">
      <div className="flex items-center gap-3 mb-4">
        <div>
          <h1 className="font-display font-bold text-xl">Discover</h1>
          <p className="text-xs text-brand-inkLight">Trending across the Jamii family worldwide.</p>
        </div>
        <Compass size={26} className="text-brand-purple ml-auto" />
      </div>

      <div className="flex items-center gap-2 bg-white rounded-full px-4 py-3 shadow-card mb-4">
        <SearchIcon size={18} className="text-brand-inkLight" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search creators, videos, communities..."
          className="flex-1 bg-transparent text-sm outline-none"
        />
        {q && <button onClick={() => setQ('')} aria-label="Clear search" className="text-brand-inkLight"><X size={16} /></button>}
      </div>

      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2 mb-4">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
              tab === id ? 'bg-brand-purple text-white' : 'bg-white text-brand-inkLight shadow-card'
            }`}
          >
            <Icon size={13} /> {label}
          </button>
        ))}
      </div>

      {tab === 'trending' && (
        <div className="space-y-5">
          <div>
            <SectionTitle>Trending hashtags</SectionTitle>
            <div className="flex flex-wrap gap-2 mt-2">
              {trendingTags.map(({ tag, count }) => (
                <button
                  key={tag}
                  onClick={() => { setQ(tag); setTab('videos'); }}
                  className="bg-white text-brand-purple text-sm font-semibold px-4 py-2 rounded-full shadow-card hover:bg-brand-purple-soft transition-colors"
                >
                  #{tag} <span className="text-[10px] text-brand-inkLight font-normal">· {count} posts</span>
                </button>
              ))}
              {trendingTags.length === 0 && <p className="text-sm text-brand-inkLight">No hashtags yet.</p>}
            </div>
          </div>
          <div>
            <SectionTitle>Hot right now</SectionTitle>
            <div className="mt-2 space-y-3">
              {trendingPosts.map((p, i) => {
                const u = state.users.find((usr) => usr.id === p.userId);
                return (
                  <div key={p.id} className="bg-white rounded-3xl shadow-card overflow-hidden flex">
                    <div className="w-6 bg-brand-purple flex items-start justify-center pt-3 shrink-0">
                      <span className="text-white text-xs font-bold">{i + 1}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      {p.image && <ImageWithFallback src={p.image} alt={p.caption} className="w-full h-24 object-cover" />}
                      <div className="p-3">
                        <p className="text-sm text-brand-ink line-clamp-2">{p.caption}</p>
                        <div className="flex items-center gap-3 mt-2 text-[11px] text-brand-inkLight">
                          <Link to={`/profile/${p.userId}`} className="font-semibold text-brand-purple truncate">{u?.name}</Link>
                          <span className="flex items-center gap-0.5"><Heart size={11} /> {formatCount(p.likes)}</span>
                          <span className="flex items-center gap-0.5"><MessageCircle size={11} /> {p.comments.length}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {tab === 'people' && (
        people.length === 0 ? (
          <EmptyState icon={Users2} title="No people found" subtitle="Try another name or username." />
        ) : (
          <div className="space-y-2">
            {people.map((u) => (
              <div key={u.id} className="bg-white rounded-2xl p-3 shadow-card flex items-center gap-3">
                <Link to={`/profile/${u.id}`}><Avatar src={u.avatar} name={u.name} size="w-12 h-12" /></Link>
                <div className="flex-1 min-w-0">
                  <Link to={`/profile/${u.id}`} className="flex items-center gap-1">
                    <p className="text-sm font-semibold text-brand-ink truncate">{u.name}</p>
                    {u.verified && <BadgeCheck size={14} className="text-brand-purple shrink-0" />}
                  </Link>
                  <p className="text-[11px] text-brand-inkLight truncate">@{u.username} · {u.location}</p>
                </div>
                <button
                  onClick={() => toggleFollow(u.id)}
                  className={`text-xs font-semibold px-4 py-2 rounded-full transition-colors shrink-0 ${
                    state.following.includes(u.id) ? 'bg-brand-purple-soft text-brand-purple' : 'bg-brand-purple text-white hover:bg-brand-purple-dark'
                  }`}
                >
                  {state.following.includes(u.id) ? 'Following' : 'Follow'}
                </button>
              </div>
            ))}
          </div>
        )
      )}

      {tab === 'videos' && (
        filteredVideos.length === 0 ? (
          <EmptyState icon={Play} title="No videos found" subtitle="Try a different search or hashtag." />
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {filteredVideos.map((p) => {
              const u = state.users.find((usr) => usr.id === p.userId);
              return (
                <Link key={p.id} to="/entertainment" className="rounded-2xl overflow-hidden bg-white shadow-card block">
                  <div className="relative aspect-[9/13]">
                    <ImageWithFallback src={p.image || ''} alt={p.caption} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <span className="absolute bottom-2 left-2 right-2 text-white text-[11px] font-medium line-clamp-2">{p.caption}</span>
                    <span className="absolute top-2 right-2 flex items-center gap-1 text-white text-[10px] font-bold bg-black/40 backdrop-blur px-2 py-0.5 rounded-full">
                      <Play size={9} fill="currentColor" /> {formatCount(p.likes * 37 + 500)}
                    </span>
                  </div>
                  <div className="p-2 flex items-center gap-1.5">
                    <Avatar src={u?.avatar} name={u?.name || ''} size="w-5 h-5" />
                    <span className="text-[10px] text-brand-inkLight truncate">{u?.name}</span>
                  </div>
                </Link>
              );
            })}
          </div>
        )
      )}

      {tab === 'communities' && (
        communities.length === 0 ? (
          <EmptyState icon={Globe} title="No communities found" subtitle="Try a country or city name." />
        ) : (
          <div className="space-y-3">
            {communities.map((c) => {
              const joined = state.joinedCommunities.includes(c.id);
              return (
                <div key={c.id} className="bg-white rounded-3xl shadow-card overflow-hidden flex items-center">
                  <div className="w-16 h-16 shrink-0">
                    <ImageWithFallback src={c.image} alt={c.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0 p-3">
                    <p className="text-sm font-semibold text-brand-ink truncate">{c.name}</p>
                    <p className="text-[11px] text-brand-inkLight flex items-center gap-1"><Flame size={10} /> {formatCount(c.members)} members</p>
                  </div>
                  <button
                    onClick={() => toggleCommunityMembership(c.id)}
                    className={`text-xs font-semibold px-4 py-2 rounded-full m-3 transition-colors shrink-0 ${
                      joined ? 'bg-green-50 text-green-700' : 'bg-brand-purple text-white hover:bg-brand-purple-dark'
                    }`}
                  >
                    {joined ? 'Joined' : 'Join'}
                  </button>
                </div>
              );
            })}
          </div>
        )
      )}
    </div>
  );
}
