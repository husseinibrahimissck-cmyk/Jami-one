import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import type {
  AppState, Post, Message, User, Story, Memory, GrandmaPost, TreeMember,
  FamilyInvite, Report, Notification,
} from './types';
import { buildSeed } from './data/seed';

const KEY = 'jamii-one-state-v1';

function load(): AppState {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<AppState>;
      if (parsed && parsed.users?.length && parsed.posts) {
        // Merge over a fresh seed so fields added in later versions always exist.
        const seed = buildSeed();
        return { ...seed, ...parsed } as AppState;
      }
    }
  } catch {
    // fall through to fresh seed
  }
  const seed = buildSeed();
  try {
    localStorage.setItem(KEY, JSON.stringify(seed));
  } catch {
    // storage unavailable; demo continues in memory
  }
  return seed;
}

const AUTO_REPLIES = [
  'Karibu! Good to hear from you.',
  'Haha, that made my day!',
  'Okay, I will call you later today.',
  'Sending you love and blessings.',
  'The family misses you so much!',
  'Nzuri sana! Let us talk on Sunday.',
  'I saw that post — so proud of you!',
  'Please send my regards to everyone at home.',
];

const ENGAGEMENT_COMMENTS = [
  'This is beautiful! ❤️',
  'We are so proud of you!',
  'Great moment, thanks for sharing.',
  'Asante for keeping the family close.',
  'Lovely! Greetings from abroad.',
];

interface Store {
  state: AppState;
  currentUser: User;
  userById: (id: string) => User | undefined;
  isBlocked: (userId: string) => boolean;
  visiblePosts: () => Post[];
  toggleLike: (postId: string) => void;
  addComment: (postId: string, text: string) => void;
  reactToComment: (postId: string, commentId: string, emoji: string) => void;
  toggleSave: (postId: string) => void;
  toggleFollow: (userId: string) => void;
  addPost: (post: Partial<Post>) => string;
  deletePost: (postId: string) => void;
  repost: (postId: string) => void;
  votePoll: (postId: string, optionId: string) => void;
  updateProfile: (updates: Partial<User>) => void;
  addStory: (story: Partial<Story>) => void;
  markStoryViewed: (id: string) => void;
  sendMessage: (conversationId: string, msg: Partial<Message>) => void;
  markConversationRead: (conversationId: string) => void;
  reactToMessage: (messageId: string, emoji: string) => void;
  sendTyping: (conversationId: string) => void;
  startCall: (conversationId: string, kind: 'audio' | 'video') => string;
  endCall: (callId: string, status: 'completed' | 'missed') => void;
  createConversation: (userId: string) => string;
  createGroup: (name: string, memberIds: string[], image?: string) => string;
  markAllNotificationsRead: () => void;
  markNotificationRead: (id: string) => void;
  pushNotification: (n: Partial<Notification>) => void;
  addFamilyRoom: (name: string, description: string) => string;
  toggleRoomMembership: (roomId: string) => void;
  toggleRsvp: (roomId: string, eventId: string) => void;
  addRoomMessage: (roomId: string, msg: Partial<Message>) => void;
  addRoomEvent: (roomId: string, event: { title: string; date: string; time: string }) => void;
  addAlbumPhoto: (roomId: string, photo: { image: string; caption: string; date: string }) => void;
  createInvite: (roomId: string, inviteeName: string, relation: string) => FamilyInvite;
  acceptInvite: (inviteId: string) => void;
  declineInvite: (inviteId: string) => void;
  toggleCommunityMembership: (communityId: string) => void;
  likeCommunityPost: (communityId: string, postId: string) => void;
  addCommunityPost: (communityId: string, text: string) => void;
  setCourseProgress: (courseId: string, progress: number) => void;
  addTreeMember: (member: Partial<TreeMember>) => void;
  removeTreeMember: (id: string) => void;
  addMemory: (memory: Partial<Memory>) => void;
  likeGrandmaPost: (id: string) => void;
  addGrandmaPost: (post: Partial<GrandmaPost>) => void;
  blockUser: (userId: string) => void;
  unblockUser: (userId: string) => void;
  muteUser: (userId: string) => void;
  unmuteUser: (userId: string) => void;
  reportContent: (r: Omit<Report, 'id' | 'createdAt' | 'status'>) => void;
  bumpStreak: () => void;
  resetDemo: () => void;
}

const StoreContext = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(load);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      // storage full or unavailable; demo continues in memory
    }
  }, [state]);

  useEffect(() => () => { timers.current.forEach(clearTimeout); timers.current = []; }, []);

  const later = (fn: () => void, ms: number) => {
    const t = setTimeout(fn, ms);
    timers.current.push(t);
  };

  const currentUser = state.users.find((u) => u.id === state.currentUserId) || state.users[0];

  const userById = (id: string) => state.users.find((u) => u.id === id);

  const isBlocked = (userId: string) => state.blockedUserIds.includes(userId);

  const visiblePosts = () => {
    const me = currentUser;
    return state.posts.filter((p) => {
      const author = state.users.find((u) => u.id === p.userId);
      if (!author) return false;
      if (p.userId !== me.id && (state.blockedUserIds.includes(p.userId) || state.mutedUserIds.includes(p.userId))) return false;

      const isSelf = p.userId === me.id;
      const followsAuthor = state.following.includes(p.userId);
      if (isSelf) return true;
      if (me.isKid && author.privacy?.hideFromKids) return false;
      if (author.privacy?.privateAccount && !followsAuthor) return false;

      switch (p.audience) {
        case 'public':
          return true;
        case 'followers':
        case 'family':
          return followsAuthor;
        case 'private':
          return false;
      }
    });
  };

  const pushNotification = (n: Partial<Notification>) =>
    setState((s) => ({
      ...s,
      notifications: [
        {
          id: `n-${Date.now()}-${Math.floor(Math.random() * 999)}`,
          type: n.type || 'community',
          userId: n.userId,
          text: n.text || '',
          createdAt: Date.now(),
          read: false,
          link: n.link,
        },
        ...s.notifications,
      ],
    }));

  // Simulated organic engagement on new posts: a family member likes and comments,
  // producing real notification entries and unread badges.
  const simulateEngagement = (postId: string) => {
    later(() => {
      setState((s) => {
        const liker = s.users.filter((u) => u.id !== s.currentUserId && !s.blockedUserIds.includes(u.id));
        if (!liker.length) return s;
        const pick = liker[Math.floor(Math.random() * liker.length)];
        const commenter = s.users.filter((u) => u.id !== pick.id && u.id !== s.currentUserId)[0];
        return {
          ...s,
          posts: s.posts.map((p) =>
            p.id === postId
              ? {
                  ...p,
                  likes: p.likes + 1,
                  likedByMe: p.likedByMe,
                  comments: [
                    ...p.comments,
                    {
                      id: `c-${Date.now()}`,
                      postId,
                      userId: commenter?.id || pick.id,
                      text: ENGAGEMENT_COMMENTS[Math.floor(Math.random() * ENGAGEMENT_COMMENTS.length)],
                      createdAt: Date.now(),
                      reactions: [],
                    },
                  ],
                }
              : p
          ),
          notifications: [
            { id: `n-${Date.now()}`, type: 'like' as const, userId: pick.id, text: `${pick.name} liked your post`, createdAt: Date.now(), read: false },
            { id: `n-${Date.now()}-c`, type: 'comment' as const, userId: commenter?.id, text: `${commenter?.name} commented on your post`, createdAt: Date.now(), read: false },
            ...s.notifications,
          ],
        };
      });
    }, 5000);
  };

  const store: Store = {
    state,
    currentUser,
    userById,
    isBlocked,
    visiblePosts,
    toggleLike: (postId) =>
      setState((s) => ({
        ...s,
        posts: s.posts.map((p) =>
          p.id === postId ? { ...p, likedByMe: !p.likedByMe, likes: p.likes + (p.likedByMe ? -1 : 1) } : p
        ),
      })),
    addComment: (postId, text) =>
      setState((s) => ({
        ...s,
        posts: s.posts.map((p) =>
          p.id === postId
            ? {
                ...p,
                comments: [
                  ...p.comments,
                  { id: `c-${Date.now()}`, postId, userId: s.currentUserId, text, createdAt: Date.now(), reactions: [] },
                ],
              }
            : p
        ),
      })),
    reactToComment: (postId, commentId, emoji) =>
      setState((s) => ({
        ...s,
        posts: s.posts.map((p) =>
          p.id === postId
            ? {
                ...p,
                comments: p.comments.map((c) =>
                  c.id === commentId
                    ? { ...c, reactions: c.reactions.includes(emoji) ? c.reactions.filter((r) => r !== emoji) : [...c.reactions, emoji] }
                    : c
                ),
              }
            : p
        ),
      })),
    toggleSave: (postId) =>
      setState((s) => {
        const post = s.posts.find((p) => p.id === postId);
        const savedPostIds = post?.saved
          ? s.savedPostIds.filter((id) => id !== postId)
          : [...s.savedPostIds, postId];
        return {
          ...s,
          savedPostIds,
          posts: s.posts.map((p) => (p.id === postId ? { ...p, saved: !p.saved } : p)),
        };
      }),
    toggleFollow: (userId) =>
      setState((s) => {
        if (s.blockedUserIds.includes(userId)) return s;
        const wasFollowing = s.following.includes(userId);
        return {
          ...s,
          following: wasFollowing ? s.following.filter((f) => f !== userId) : [...s.following, userId],
          followers: wasFollowing
            ? s.followers.filter((f) => f !== userId)
            : s.followers.includes(userId)
              ? s.followers
              : [...s.followers, userId],
        };
      }),
    addPost: (post) => {
      const id = `p-${Date.now()}`;
      setState((s) => {
        const me = s.users.find((u) => u.id === s.currentUserId);
        const newPost: Post = {
          id,
          userId: s.currentUserId,
          caption: post.caption || '',
          image: post.image,
          video: post.video,
          videoName: post.videoName,
          location: post.location,
          audience: post.audience || (me?.isKid ? 'family' : 'public'),
          likes: 0,
          likedByMe: false,
          comments: [],
          saved: false,
          createdAt: Date.now(),
          tags: post.tags,
          poll: post.poll,
        };
        return { ...s, posts: [newPost, ...s.posts] };
      });
      simulateEngagement(id);
      return id;
    },
    deletePost: (postId) =>
      setState((s) => ({ ...s, posts: s.posts.filter((p) => p.id !== postId) })),
    repost: (postId) =>
      setState((s) => {
        const already = s.posts.find((p) => p.id === postId)?.repostedByMe;
        return {
          ...s,
          posts: s.posts.map((p) =>
            p.id === postId
              ? { ...p, repostedByMe: !p.repostedByMe, repostCount: (p.repostCount || 0) + (already ? -1 : 1) }
              : p
          ),
        };
      }),
    votePoll: (postId, optionId) =>
      setState((s) => {
        const post = s.posts.find((p) => p.id === postId);
        if (!post?.poll || post.poll.options.some((o) => o.votedByMe)) return s;
        return {
          ...s,
          posts: s.posts.map((p) =>
            p.id === postId && p.poll
              ? {
                  ...p,
                  poll: {
                    ...p.poll,
                    options: p.poll.options.map((o) =>
                      o.id === optionId ? { ...o, votes: o.votes + 1, votedByMe: true } : o
                    ),
                    totalVotes: p.poll.totalVotes + 1,
                  },
                }
              : p
          ),
        };
      }),
    updateProfile: (updates) =>
      setState((s) => ({
        ...s,
        users: s.users.map((u) => (u.id === s.currentUserId ? { ...u, ...updates } : u)),
      })),
    addStory: (story) =>
      setState((s) => {
        const newStory: Story = {
          id: `s-${Date.now()}`,
          userId: s.currentUserId,
          image: story.image || '',
          caption: story.caption || '',
          createdAt: Date.now(),
          viewed: false,
        };
        return { ...s, stories: [newStory, ...s.stories] };
      }),
    markStoryViewed: (id) =>
      setState((s) => ({ ...s, stories: s.stories.map((st) => (st.id === id ? { ...st, viewed: true } : st)) })),
    sendMessage: (conversationId, msg) => {
      const id = `m-${Date.now()}`;
      setState((s) => {
        const conv = s.conversations.find((c) => c.id === conversationId);
        const otherId = conv?.participantIds.find((p) => p !== s.currentUserId);
        const other = s.users.find((u) => u.id === otherId);
        const myMsg: Message = {
          id,
          conversationId,
          userId: s.currentUserId,
          text: msg.text,
          image: msg.image,
          voice: msg.voice,
          createdAt: Date.now(),
          reactions: [],
          replyToId: msg.replyToId,
          read: true,
        };
        const notif = other
          ? [{ id: `n-${id}`, type: 'message' as const, userId: other.id, text: `${other.name} replied to your message`, createdAt: Date.now() + 1, read: false }]
          : [];
        return {
          ...s,
          messages: [...s.messages, myMsg],
          notifications: other && !s.blockedUserIds.includes(other.id) ? [...notif, ...s.notifications] : s.notifications,
        };
      });
      // Simulated typing indicator then contextual reply from the other participant.
      setState((s) => {
        const conv = s.conversations.find((c) => c.id === conversationId);
        const otherId = conv?.participantIds.find((p) => p !== s.currentUserId);
        if (!otherId || s.blockedUserIds.includes(otherId)) return s;
        return {
          ...s,
          typing: [...s.typing.filter((t) => t.conversationId !== conversationId), { conversationId, userId: otherId, until: Date.now() + 2600 }],
        };
      });
      later(() => {
        setState((s) => {
          const conv = s.conversations.find((c) => c.id === conversationId);
          const otherId = conv?.participantIds.find((p) => p !== s.currentUserId);
          if (!otherId) return s;
          const reply: Message = {
            id: `m-${Date.now()}-r`,
            conversationId,
            userId: otherId,
            text: AUTO_REPLIES[Math.floor(Math.random() * AUTO_REPLIES.length)],
            createdAt: Date.now(),
            reactions: [],
            read: false,
          };
          const unreadConv = s.conversations.some((c) => c.id === conversationId);
          return {
            ...s,
            typing: s.typing.filter((t) => t.conversationId !== conversationId),
            messages: [...s.messages, reply],
            conversations: unreadConv
              ? s.conversations.map((c) => (c.id === conversationId ? { ...c, unread: c.unread + 1 } : c))
              : s.conversations,
          };
        });
      }, 3000);
    },
    markConversationRead: (conversationId) =>
      setState((s) => ({
        ...s,
        messages: s.messages.map((m) => (m.conversationId === conversationId ? { ...m, read: true } : m)),
        conversations: s.conversations.map((c) => (c.id === conversationId ? { ...c, unread: 0 } : c)),
      })),
    reactToMessage: (messageId, emoji) =>
      setState((s) => ({
        ...s,
        messages: s.messages.map((m) =>
          m.id === messageId
            ? { ...m, reactions: m.reactions.includes(emoji) ? m.reactions.filter((r) => r !== emoji) : [...m.reactions, emoji] }
            : m
        ),
      })),
    sendTyping: (conversationId) => {
      // In this single-view demo only the other side can appear to type; nothing to persist.
      void conversationId;
    },
    startCall: (conversationId, kind) => {
      const id = `call-${Date.now()}`;
      setState((s) => ({
        ...s,
        calls: [{ id, conversationId, userId: s.currentUserId, kind, status: 'completed', startedAt: Date.now(), durationSec: 0 }, ...s.calls],
      }));
      return id;
    },
    endCall: (callId, status) =>
      setState((s) => ({
        ...s,
        calls: s.calls.map((c) =>
          c.id === callId
            ? { ...c, status, durationSec: Math.max(1, Math.round((Date.now() - c.startedAt) / 1000)) }
            : c
        ),
      })),
    createConversation: (userId) => {
      const existing = state.conversations.find(
        (c) => !c.isGroup && c.participantIds.includes(userId) && c.participantIds.includes(state.currentUserId)
      );
      if (existing) return existing.id;
      const id = `cv-${Date.now()}`;
      setState((s) => ({
        ...s,
        conversations: [{ id, participantIds: [s.currentUserId, userId], isGroup: false, unread: 0 }, ...s.conversations],
      }));
      return id;
    },
    createGroup: (name, memberIds, image) => {
      const id = `cv-${Date.now()}`;
      setState((s) => ({
        ...s,
        conversations: [
          { id, participantIds: [s.currentUserId, ...memberIds], isGroup: true, groupName: name, groupImage: image, unread: 0, adminId: s.currentUserId },
          ...s.conversations,
        ],
      }));
      return id;
    },
    markAllNotificationsRead: () =>
      setState((s) => ({ ...s, notifications: s.notifications.map((n) => ({ ...n, read: true })) })),
    markNotificationRead: (id) =>
      setState((s) => ({ ...s, notifications: s.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)) })),
    pushNotification,
    addFamilyRoom: (name, description) => {
      const id = `fr-${Date.now()}`;
      setState((s) => ({
        ...s,
        familyRooms: [
          ...s.familyRooms,
          {
            id,
            name,
            image: 'https://images.pexels.com/photos/4262170/pexels-photo-4262170.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
            memberIds: [s.currentUserId],
            description,
            messages: [],
            albumPhotos: [],
            events: [],
            pendingInviteIds: [],
          },
        ],
      }));
      return id;
    },
    toggleRoomMembership: (roomId) =>
      setState((s) => {
        const room = s.familyRooms.find((r) => r.id === roomId);
        if (!room) return s;
        const isMember = room.memberIds.includes(s.currentUserId);
        return {
          ...s,
          familyRooms: s.familyRooms.map((r) =>
            r.id === roomId
              ? {
                  ...r,
                  memberIds: isMember ? r.memberIds.filter((m) => m !== s.currentUserId) : [...r.memberIds, s.currentUserId],
                }
              : r
          ),
        };
      }),
    toggleRsvp: (roomId, eventId) =>
      setState((s) => ({
        ...s,
        eventRsvps: { ...s.eventRsvps, [eventId]: !s.eventRsvps[eventId] },
        familyRooms: s.familyRooms.map((r) =>
          r.id === roomId
            ? {
                ...r,
                events: r.events.map((e) =>
                  e.id === eventId
                    ? {
                        ...e,
                        rsvpIds: e.rsvpIds.includes(s.currentUserId)
                          ? e.rsvpIds.filter((i) => i !== s.currentUserId)
                          : [...e.rsvpIds, s.currentUserId],
                      }
                    : e
                ),
              }
            : r
        ),
      })),
    addRoomMessage: (roomId, msg) =>
      setState((s) => ({
        ...s,
        familyRooms: s.familyRooms.map((r) =>
          r.id === roomId
            ? {
                ...r,
                messages: [
                  ...r.messages,
                  {
                    id: `fm-${Date.now()}`,
                    conversationId: roomId,
                    userId: s.currentUserId,
                    text: msg.text,
                    image: msg.image,
                    voice: msg.voice,
                    createdAt: Date.now(),
                    reactions: [],
                    replyToId: msg.replyToId,
                    read: true,
                  },
                ],
              }
            : r
        ),
      })),
    addRoomEvent: (roomId, event) =>
      setState((s) => ({
        ...s,
        familyRooms: s.familyRooms.map((r) =>
          r.id === roomId
            ? {
                ...r,
                events: [
                  ...r.events,
                  { id: `fe-${Date.now()}`, title: event.title, type: 'gathering' as const, date: event.date, time: event.time, rsvpIds: [s.currentUserId] },
                ],
              }
            : r
        ),
      })),
    addAlbumPhoto: (roomId, photo) =>
      setState((s) => ({
        ...s,
        familyRooms: s.familyRooms.map((r) =>
          r.id === roomId
            ? {
                ...r,
                albumPhotos: [
                  { id: `ap-${Date.now()}`, image: photo.image, caption: photo.caption, date: photo.date, addedBy: s.currentUserId },
                  ...r.albumPhotos,
                ],
              }
            : r
        ),
      })),
    createInvite: (roomId, inviteeName, relation) => {
      const room = state.familyRooms.find((r) => r.id === roomId);
      const invite: FamilyInvite = {
        id: `inv-${Date.now()}`,
        roomId,
        roomName: room?.name || 'Family Room',
        inviteeName,
        relation,
        code: `JAMII-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
        status: 'pending',
        createdAt: Date.now(),
        invitedBy: state.currentUserId,
      };
      setState((s) => ({
        ...s,
        invites: [invite, ...s.invites],
        familyRooms: s.familyRooms.map((r) =>
          r.id === roomId ? { ...r, pendingInviteIds: [...(r.pendingInviteIds || []), invite.id] } : r
        ),
      }));
      return invite;
    },
    acceptInvite: (inviteId) =>
      setState((s) => {
        const inv = s.invites.find((i) => i.id === inviteId);
        if (!inv || inv.status === 'accepted') return s;
        return {
          ...s,
          invites: s.invites.map((i) => (i.id === inviteId ? { ...i, status: 'accepted' as const } : i)),
          familyRooms: s.familyRooms.map((r) =>
            r.id === inv.roomId && !r.memberIds.includes(s.currentUserId)
              ? { ...r, memberIds: [...r.memberIds, s.currentUserId] }
              : r
          ),
          notifications: [
            { id: `n-${Date.now()}`, type: 'invite' as const, text: `You joined ${inv.roomName} — karibu to the family room!`, createdAt: Date.now(), read: false },
            ...s.notifications,
          ],
        };
      }),
    declineInvite: (inviteId) =>
      setState((s) => ({ ...s, invites: s.invites.filter((i) => i.id !== inviteId) })),
    toggleCommunityMembership: (communityId) =>
      setState((s) => ({
        ...s,
        joinedCommunities: s.joinedCommunities.includes(communityId)
          ? s.joinedCommunities.filter((c) => c !== communityId)
          : [...s.joinedCommunities, communityId],
      })),
    likeCommunityPost: (communityId, postId) =>
      setState((s) => ({
        ...s,
        communities: s.communities.map((c) =>
          c.id === communityId
            ? {
                ...c,
                posts: c.posts.map((p) =>
                  p.id === postId ? { ...p, likedByMe: !p.likedByMe, likes: p.likes + (p.likedByMe ? -1 : 1) } : p
                ),
              }
            : c
        ),
      })),
    addCommunityPost: (communityId, text) =>
      setState((s) => ({
        ...s,
        communities: s.communities.map((c) =>
          c.id === communityId
            ? {
                ...c,
                posts: [{ id: `cp-${Date.now()}`, userId: s.currentUserId, text, createdAt: Date.now(), likes: 0, likedByMe: false }, ...c.posts],
              }
            : c
        ),
      })),
    setCourseProgress: (courseId, progress) =>
      setState((s) => ({
        ...s,
        courses: s.courses.map((c) => (c.id === courseId ? { ...c, progress: Math.max(0, Math.min(100, progress)) } : c)),
      })),
    addTreeMember: (member) =>
      setState((s) => ({
        ...s,
        tree: [...s.tree, { id: `t-${Date.now()}`, name: member.name || 'New member', relation: member.relation || 'Relative', generation: member.generation ?? 1, photo: member.photo }],
      })),
    removeTreeMember: (id) => setState((s) => ({ ...s, tree: s.tree.filter((t) => t.id !== id) })),
    addMemory: (memory) =>
      setState((s) => ({
        ...s,
        memories: [
          {
            id: `mem-${Date.now()}`,
            image: memory.image || '',
            year: memory.year || String(new Date().getFullYear()),
            title: memory.title || 'Family memory',
            story: memory.story || '',
            addedBy: s.currentUserId,
          },
          ...s.memories,
        ],
      })),
    likeGrandmaPost: (id) =>
      setState((s) => ({
        ...s,
        grandmaPosts: s.grandmaPosts.map((g) => (g.id === id ? { ...g, likedByMe: !g.likedByMe, likes: g.likes + (g.likedByMe ? -1 : 1) } : g)),
      })),
    addGrandmaPost: (post) =>
      setState((s) => ({
        ...s,
        grandmaPosts: [
          { id: `gc-${Date.now()}`, userId: s.currentUserId, kind: post.kind || 'lesson', title: post.title || '', body: post.body || '', image: post.image, likes: 0, likedByMe: false },
          ...s.grandmaPosts,
        ],
      })),
    blockUser: (userId) =>
      setState((s) => ({
        ...s,
        blockedUserIds: s.blockedUserIds.includes(userId) ? s.blockedUserIds : [...s.blockedUserIds, userId],
        following: s.following.filter((f) => f !== userId),
      })),
    unblockUser: (userId) =>
      setState((s) => ({ ...s, blockedUserIds: s.blockedUserIds.filter((b) => b !== userId) })),
    muteUser: (userId) =>
      setState((s) => ({
        ...s,
        mutedUserIds: s.mutedUserIds.includes(userId) ? s.mutedUserIds : [...s.mutedUserIds, userId],
      })),
    unmuteUser: (userId) =>
      setState((s) => ({ ...s, mutedUserIds: s.mutedUserIds.filter((m) => m !== userId) })),
    reportContent: (r) =>
      setState((s) => ({
        ...s,
        reports: [
          { ...r, id: `rep-${Date.now()}`, createdAt: Date.now(), status: 'open' as const },
          ...s.reports,
        ],
        notifications: [
          { id: `n-${Date.now()}`, type: 'moderation' as const, text: `Your report was received. Our team reviews reports within 24 hours.`, createdAt: Date.now(), read: false },
          ...s.notifications,
        ],
      })),
    bumpStreak: () =>
      setState((s) => {
        const today = new Date().toDateString();
        if (s.streak.lastActive === today) return s;
        return { ...s, streak: { ...s.streak, days: s.streak.days + 1, lastActive: today, weeklyProgress: Math.min(s.streak.weeklyGoal, s.streak.weeklyProgress + 1) } };
      }),
    resetDemo: () => {
      localStorage.removeItem(KEY);
      setState(buildSeed());
    },
  };

  return <StoreContext.Provider value={store}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}
