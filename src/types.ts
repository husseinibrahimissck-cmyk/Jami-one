export type Audience = 'public' | 'followers' | 'family' | 'private';

export interface User {
  id: string;
  name: string;
  username: string;
  avatar: string;
  cover: string;
  bio: string;
  location: string;
  joined: string;
  isKid?: boolean;
  isElder?: boolean;
  verified?: boolean;
  birthday?: string; // MM-DD, month-day only
  privacy?: UserPrivacy;
  creatorStats?: { reelViews: number; reactions: number; shares: number };
}

export interface UserPrivacy {
  privateAccount: boolean;
  hideFromKids: boolean;
  allowMentions: boolean;
  allowMessagesFrom: 'everyone' | 'following';
}

export interface Story {
  id: string;
  userId: string;
  image: string;
  caption: string;
  createdAt: number;
  viewed: boolean;
}

export interface Comment {
  id: string;
  postId: string;
  userId: string;
  text: string;
  voiceDuration?: number;
  createdAt: number;
  reactions: string[];
}

export interface PollOption {
  id: string;
  label: string;
  votes: number;
  votedByMe: boolean;
}

export interface Poll {
  question: string;
  options: PollOption[];
  totalVotes: number;
}

export interface Post {
  id: string;
  userId: string;
  caption: string;
  image?: string;
  video?: string;
  videoName?: string; // original upload name for local video playback
  location?: string;
  audience: Audience;
  likes: number;
  likedByMe: boolean;
  comments: Comment[];
  saved: boolean;
  createdAt: number;
  tags?: string[];
  poll?: Poll;
  repostedByMe?: boolean;
  repostCount?: number;
  originalPostId?: string; // set on repost cards pointing at the source post
  isRepostOf?: string; // set on the original post when reposted
}

export interface VoiceMessage {
  duration: number; // seconds
  waveform: number[];
}

export interface Message {
  id: string;
  conversationId: string;
  userId: string;
  text?: string;
  image?: string;
  voice?: VoiceMessage;
  createdAt: number;
  reactions: string[];
  replyToId?: string;
  read: boolean;
}

export interface Conversation {
  id: string;
  participantIds: string[];
  isGroup: boolean;
  groupName?: string;
  groupImage?: string;
  unread: number;
  adminId?: string;
}

export interface CallRecord {
  id: string;
  conversationId: string;
  userId: string; // caller
  kind: 'audio' | 'video';
  status: 'completed' | 'missed';
  startedAt: number;
  durationSec: number;
}

export interface TypingState {
  conversationId: string;
  userId: string;
  until: number; // timestamp after which typing indicator hides
}

export interface FamilyInvite {
  id: string;
  roomId: string;
  roomName: string;
  inviteeName: string;
  relation: string;
  code: string;
  status: 'pending' | 'accepted';
  createdAt: number;
  invitedBy: string;
}

export interface Notification {
  id: string;
  type: 'follow' | 'like' | 'comment' | 'mention' | 'invite' | 'message' | 'community' | 'event' | 'repost' | 'poll' | 'moderation';
  userId?: string;
  text: string;
  createdAt: number;
  read: boolean;
  link?: string;
}

export interface Report {
  id: string;
  targetType: 'post' | 'user' | 'message' | 'comment';
  targetId: string;
  reason: string;
  details?: string;
  createdAt: number;
  status: 'open' | 'reviewed';
}

export interface FamilyRoom {
  id: string;
  name: string;
  image: string;
  memberIds: string[];
  description: string;
  messages: Message[];
  albumPhotos: { id: string; image: string; caption: string; date: string; addedBy: string }[];
  events: FamilyEvent[];
  pendingInviteIds?: string[];
}

export interface FamilyEvent {
  id: string;
  title: string;
  type: 'birthday' | 'wedding' | 'reunion' | 'gathering';
  date: string;
  time: string;
  rsvpIds: string[];
}

export interface Community {
  id: string;
  name: string;
  image: string;
  members: number;
  description: string;
  announcements: string[];
  posts: CommunityPost[];
  country?: string;
}

export interface CommunityPost {
  id: string;
  userId: string;
  text: string;
  createdAt: number;
  likes: number;
  likedByMe: boolean;
}

export interface Course {
  id: string;
  title: string;
  image: string;
  description: string;
  instructor: string;
  lessons: string[];
  progress: number;
}

export interface TreeMember {
  id: string;
  name: string;
  relation: string;
  generation: number;
  photo?: string;
}

export interface Memory {
  id: string;
  image: string;
  year: string;
  title: string;
  story: string;
  addedBy: string;
}

export interface GrandmaPost {
  id: string;
  userId: string;
  kind: 'recipe' | 'lesson' | 'proverb' | 'story';
  title: string;
  body: string;
  image?: string;
  likes: number;
  likedByMe: boolean;
}

export interface Badge {
  id: string;
  name: string;
  icon: string;
  earned: boolean;
}

export interface AppState {
  users: User[];
  currentUserId: string;
  stories: Story[];
  posts: Post[];
  following: string[];
  followers: string[]; // user ids of accounts following me (derived-ish but persisted for demo)
  conversations: Conversation[];
  messages: Message[];
  calls: CallRecord[];
  typing: TypingState[];
  notifications: Notification[];
  familyRooms: FamilyRoom[];
  invites: FamilyInvite[];
  reports: Report[];
  blockedUserIds: string[];
  mutedUserIds: string[];
  communities: Community[];
  courses: Course[];
  tree: TreeMember[];
  memories: Memory[];
  grandmaPosts: GrandmaPost[];
  streak: { days: number; lastActive: string; weeklyGoal: number; weeklyProgress: number };
  badges: Badge[];
  joinedCommunities: string[];
  eventRsvps: Record<string, boolean>;
  savedPostIds: string[]; // explicit saved list for quick lookup
  pollVotes: Record<string, string>; // postId -> optionId chosen by me
}
