import type { AppState } from '../types';

// Pexels-hosted demo media (free stock). Used so the demo feed looks real.
const P = (u: string) => u;

export const IMG = {
  grandmaAvatar: P('https://images.pexels.com/photos/20439765/pexels-photo-20439765.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'),
  kevinAvatar: P('https://images.pexels.com/photos/40494203/pexels-photo-40494203.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'),
  faithAvatar: P('https://images.pexels.com/photos/1820559/pexels-photo-1820559.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'),
  jayAvatar: P('https://images.pexels.com/photos/1535437/pexels-photo-1535437.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'),
  njorogeAvatar: P('https://images.pexels.com/photos/13445762/pexels-photo-13445762.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'),
  eliAvatar: P('https://images.pexels.com/photos/21967202/pexels-photo-21967202.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'),
  elderMan: P('https://images.pexels.com/photos/33023390/pexels-photo-33023390.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'),
  womanTrain: P('https://images.pexels.com/photos/41571124/pexels-photo-41571124.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'),
  girlDress: P('https://images.pexels.com/photos/38699090/pexels-photo-38699090.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'),

  nairobi1: P('https://images.pexels.com/photos/15496531/pexels-photo-15496531.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'),
  nairobi2: P('https://images.pexels.com/photos/29069329/pexels-photo-29069329.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'),
  familyDinner: P('https://images.pexels.com/photos/4262170/pexels-photo-4262170.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'),
  kwanzaa: P('https://images.pexels.com/photos/6192007/pexels-photo-6192007.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'),
  dance1: P('https://images.pexels.com/photos/30803489/pexels-photo-30803489.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'),
  dance2: P('https://images.pexels.com/photos/37548705/pexels-photo-37548705.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'),
  dance3: P('https://images.pexels.com/photos/27953752/pexels-photo-27953752.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'),
  savannaSunset: P('https://images.pexels.com/photos/11811982/pexels-photo-11811982.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'),
  elephants: P('https://images.pexels.com/photos/38852645/pexels-photo-38852645.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'),
  zebras: P('https://images.pexels.com/photos/19171291/pexels-photo-19171291.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'),
  market: P('https://images.pexels.com/photos/35856106/pexels-photo-35856106.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'),
  market2: P('https://images.pexels.com/photos/16274226/pexels-photo-16274226.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'),
  london: P('https://images.pexels.com/photos/38633979/pexels-photo-38633979.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'),
  dubai: P('https://images.pexels.com/photos/5577693/pexels-photo-5577693.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'),
  usa: P('https://images.pexels.com/photos/18388935/pexels-photo-18388935.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'),
  canada: P('https://images.pexels.com/photos/25696388/pexels-photo-25696388.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'),
  australia: P('https://images.pexels.com/photos/33378301/pexels-photo-33378301.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'),
  europe: P('https://images.pexels.com/photos/31482953/pexels-photo-31482953.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'),
  cooking: P('https://images.pexels.com/photos/37190253/pexels-photo-37190253.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'),
  cooking2: P('https://images.pexels.com/photos/39219563/pexels-photo-39219563.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'),
  football: P('https://images.pexels.com/photos/31533073/pexels-photo-31533073.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'),
  football2: P('https://images.pexels.com/photos/31948291/pexels-photo-31948291.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'),
  wedding: P('https://images.pexels.com/photos/11618945/pexels-photo-11618945.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'),
  wedding2: P('https://images.pexels.com/photos/35199542/pexels-photo-35199542.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'),
  album: P('https://images.pexels.com/photos/6274899/pexels-photo-6274899.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'),
  album2: P('https://images.pexels.com/photos/8848784/pexels-photo-8848784.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'),
  storyHands: P('https://images.pexels.com/photos/18317485/pexels-photo-18317485.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'),
};

const MIN = 60_000;
const HOUR = 3_600_000;
const DAY = 86_400_000;
const now = Date.now();

export function buildSeed(): AppState {
  const users = [
    {
      id: 'u1',
      name: 'You',
      username: 'you',
      avatar: IMG.kevinAvatar,
      cover: IMG.savannaSunset,
      bio: 'Building bridges between generations. Proud member of the Jamii One family.',
      location: 'Eldoret, Kenya',
      joined: 'January 2025',
      privacy: { privateAccount: false, hideFromKids: false, allowMentions: true, allowMessagesFrom: 'everyone' },
      creatorStats: { reelViews: 1240, reactions: 356, shares: 41 },
    },
    {
      id: 'u2',
      name: 'Grandma Mary',
      username: 'grandma_mary',
      avatar: IMG.grandmaAvatar,
      cover: IMG.album,
      bio: 'Sharing family memories, wisdom, and traditional recipes.',
      location: 'Eldoret, Kenya',
      joined: 'March 2024',
      isElder: true,
      verified: true,
      birthday: '12-24',
      privacy: { privateAccount: false, hideFromKids: false, allowMentions: true, allowMessagesFrom: 'everyone' },
      creatorStats: { reelViews: 8420, reactions: 1930, shares: 212 },
    },
    {
      id: 'u3',
      name: 'Uncle Kevin',
      username: 'kevin_abroad',
      avatar: IMG.kevinAvatar,
      cover: IMG.london,
      bio: 'A Kenyan abroad staying connected with home.',
      location: 'London, United Kingdom',
      joined: 'February 2024',
      verified: true,
      privacy: { privateAccount: false, hideFromKids: false, allowMentions: true, allowMessagesFrom: 'everyone' },
      creatorStats: { reelViews: 5210, reactions: 1102, shares: 96 },
    },
    {
      id: 'u4',
      name: 'Aunty Faith',
      username: 'aunty_faith',
      avatar: IMG.faithAvatar,
      cover: IMG.dubai,
      bio: 'Family, travel, and beautiful moments.',
      location: 'Dubai, UAE',
      joined: 'April 2024',
      birthday: '06-15',
      privacy: { privateAccount: false, hideFromKids: false, allowMentions: true, allowMessagesFrom: 'everyone' },
      creatorStats: { reelViews: 3320, reactions: 780, shares: 63 },
    },
    {
      id: 'u5',
      name: 'Young Dancer Jay',
      username: 'dancer_jay',
      avatar: IMG.jayAvatar,
      cover: IMG.dance1,
      bio: 'Young talent. Dance is my language.',
      location: 'Eldoret, Kenya',
      joined: 'June 2024',
      isKid: true,
      birthday: '03-02',
      privacy: { privateAccount: true, hideFromKids: false, allowMentions: false, allowMessagesFrom: 'following' },
      creatorStats: { reelViews: 15600, reactions: 4210, shares: 380 },
    },
    {
      id: 'u6',
      name: 'Mama Njoroge',
      username: 'mama_njoroge',
      avatar: IMG.njorogeAvatar,
      cover: IMG.nairobi1,
      bio: 'Celebrating Kenyan culture and family life.',
      location: 'Nairobi, Kenya',
      joined: 'May 2024',
      verified: true,
      birthday: '09-08',
      privacy: { privateAccount: false, hideFromKids: false, allowMentions: true, allowMessagesFrom: 'everyone' },
      creatorStats: { reelViews: 4470, reactions: 1240, shares: 130 },
    },
    {
      id: 'u7',
      name: 'Kid Eli',
      username: 'kid_eli',
      avatar: IMG.eliAvatar,
      cover: IMG.football,
      bio: 'Learning, playing, and sharing happy moments.',
      location: 'Eldoret, Kenya',
      joined: 'August 2024',
      isKid: true,
      birthday: '11-19',
      privacy: { privateAccount: true, hideFromKids: false, allowMentions: false, allowMessagesFrom: 'following' },
      creatorStats: { reelViews: 980, reactions: 240, shares: 12 },
    },
  ];

  const stories = [
    { id: 's1', userId: 'u2', image: IMG.cooking2, caption: 'Cooking with my granddaughter today', createdAt: now - 2 * HOUR, viewed: false },
    { id: 's2', userId: 'u3', image: IMG.london, caption: 'Missing home but London is treating me well', createdAt: now - 4 * HOUR, viewed: false },
    { id: 's3', userId: 'u4', image: IMG.dubai, caption: 'Evenings in Dubai', createdAt: now - 6 * HOUR, viewed: false },
    { id: 's4', userId: 'u5', image: IMG.dance1, caption: 'New routine loading...', createdAt: now - 8 * HOUR, viewed: false },
    { id: 's5', userId: 'u6', image: IMG.market, caption: 'Market day in Nairobi', createdAt: now - 10 * HOUR, viewed: false },
    { id: 's6', userId: 'u7', image: IMG.football, caption: 'Scored two goals today!', createdAt: now - 12 * HOUR, viewed: false },
  ];

  const posts = [
    {
      id: 'p1',
      userId: 'u2',
      caption: 'Sunday dinner with the whole family. This is what life is all about. Pilau, chapati, and laughter all around. 🍲',
      image: IMG.familyDinner,
      location: 'Eldoret, Kenya',
      audience: 'family' as const,
      likes: 48,
      likedByMe: false,
      createdAt: now - 3 * HOUR,
      tags: ['FamilyFirst'],
      comments: [
        { id: 'c1', postId: 'p1', userId: 'u3', text: 'Wish I was there! Save me a plate Grandma.', createdAt: now - 2.5 * HOUR, reactions: ['❤️'] },
        { id: 'c2', postId: 'p1', userId: 'u6', text: 'Nobody cooks pilau like you Mama Mary!', createdAt: now - 2 * HOUR, reactions: [] },
      ],
      saved: false,
    },
    {
      id: 'p2',
      userId: 'u5',
      caption: 'Placed 2nd in the county dance competition! Thank you for believing in me. This is just the beginning. 💃',
      image: IMG.dance2,
      location: 'Eldoret Town',
      audience: 'public' as const,
      likes: 124,
      likedByMe: false,
      createdAt: now - 5 * HOUR,
      tags: ['YoungTalent', 'DanceLife'],
      comments: [
        { id: 'c3', postId: 'p2', userId: 'u2', text: 'So proud of you my grandson! Keep dancing!', createdAt: now - 4 * HOUR, reactions: ['🎉'] },
      ],
      saved: false,
    },
    {
      id: 'p3',
      userId: 'u3',
      caption: 'Six months since I left home. London taught me a lot but nothing beats Kenyan sunsets. Sending love to the family back home. 🌍',
      image: IMG.london,
      location: 'London, United Kingdom',
      audience: 'public' as const,
      likes: 89,
      likedByMe: false,
      createdAt: now - 9 * HOUR,
      tags: ['DiasporaLife'],
      comments: [
        { id: 'c4', postId: 'p3', userId: 'u4', text: 'Home is where the heart is brother!', createdAt: now - 8 * HOUR, reactions: ['❤️'] },
        { id: 'c5', postId: 'p3', userId: 'u2', text: 'Come visit soon Kevin. Your room is ready.', createdAt: now - 7 * HOUR, reactions: [] },
      ],
      saved: false,
    },
    {
      id: 'p4',
      userId: 'u4',
      caption: 'Fri-yay in Dubai! Teaching my colleagues some Swahili. "Hakuna matata" is officially part of office vocabulary now. 😄',
      image: IMG.dubai,
      location: 'Dubai, UAE',
      audience: 'public' as const,
      likes: 67,
      likedByMe: false,
      createdAt: now - 14 * HOUR,
      tags: ['DiasporaStories'],
      comments: [],
      saved: false,
    },
    {
      id: 'p5',
      userId: 'u6',
      caption: 'Visited the Nairobi National Museum with the kids today. Teaching them our history is the greatest gift we can give. 🇰🇪',
      image: IMG.nairobi2,
      location: 'Nairobi, Kenya',
      audience: 'public' as const,
      likes: 93,
      likedByMe: false,
      createdAt: now - DAY - 2 * HOUR,
      tags: ['KenyanCulture', 'FamilyTime'],
      comments: [
        { id: 'c6', postId: 'p5', userId: 'u7', text: 'The elephant exhibit was my favourite!', createdAt: now - DAY - 1 * HOUR, reactions: ['🐘'] },
      ],
      saved: true,
    },
    {
      id: 'p6',
      userId: 'u7',
      caption: 'Goal of the season! Coach says I might make the school team. Mum said I can have ice cream tonight. 🎽',
      image: IMG.football,
      location: 'Eldoret Sports Club',
      audience: 'family' as const,
      likes: 34,
      likedByMe: false,
      createdAt: now - DAY - 5 * HOUR,
      tags: ['YoungStars'],
      comments: [],
      saved: false,
    },
    {
      id: 'p7',
      userId: 'u2',
      caption: 'My secret to soft chapati? Patience and a warm heart. Grandchildren, come learn this Saturday. 🥘',
      image: IMG.cooking,
      location: 'Eldoret, Kenya',
      audience: 'public' as const,
      likes: 156,
      likedByMe: false,
      createdAt: now - 2 * DAY,
      tags: ['GrandmasKitchen'],
      comments: [
        { id: 'c7', postId: 'p7', userId: 'u6', text: 'Please share the recipe with us here too Mama!', createdAt: now - DAY - 20 * HOUR, reactions: ['👏'] },
      ],
      saved: true,
    },
    {
      id: 'p8',
      userId: 'u6',
      caption: 'Maasai Market finds today. The colours of our people never disappoint. 🧵',
      image: IMG.market2,
      location: 'Maasai Market, Nairobi',
      audience: 'public' as const,
      likes: 78,
      likedByMe: false,
      createdAt: now - 3 * DAY,
      tags: ['AfricanFashion'],
      comments: [],
      saved: false,
    },
  ];

  const conversations = [
    { id: 'cv1', participantIds: ['u1', 'u2'], isGroup: false, unread: 2 },
    { id: 'cv2', participantIds: ['u1', 'u3'], isGroup: false, unread: 1 },
    { id: 'cv3', participantIds: ['u1', 'u4'], isGroup: false, unread: 0 },
    { id: 'cv4', participantIds: ['u1', 'u2', 'u3', 'u6'], isGroup: true, groupName: 'Eldoret Family', groupImage: IMG.familyDinner, unread: 0 },
    { id: 'cv5', participantIds: ['u1', 'u5'], isGroup: false, unread: 0 },
  ];

  const messages = [
    // cv1 - Grandma Mary
    { id: 'm1', conversationId: 'cv1', userId: 'u2', text: 'My dear, have you eaten today?', createdAt: now - 3 * HOUR, reactions: [], read: true },
    { id: 'm2', conversationId: 'cv1', userId: 'u1', text: 'Yes Grandma, I cooked rice and beans.', createdAt: now - 2.8 * HOUR, reactions: [], read: true },
    { id: 'm3', conversationId: 'cv1', userId: 'u2', text: 'Good. Come for avocados this weekend, the tree is full.', createdAt: now - 2.7 * HOUR, reactions: ['❤️'], read: false },
    { id: 'm4', conversationId: 'cv1', userId: 'u2', text: 'Your cousin Jay also passed by yesterday, that boy can dance!', createdAt: now - 1 * HOUR, reactions: [], read: false },
    // cv2 - Uncle Kevin
    { id: 'm5', conversationId: 'cv2', userId: 'u3', text: 'Hey! I found some Kenyan tea here in London, reminds me of home.', createdAt: now - 5 * HOUR, reactions: [], read: false },
    { id: 'm6', conversationId: 'cv2', userId: 'u3', text: 'How is Grandma Mary doing? Tell her I will call on Sunday.', createdAt: now - 4.9 * HOUR, reactions: [], read: false },
    // cv3 - Aunty Faith
    { id: 'm7', conversationId: 'cv3', userId: 'u4', text: 'Sent you some photos from the desert safari!', createdAt: now - 2 * DAY, reactions: [], read: true },
    { id: 'm8', conversationId: 'cv3', userId: 'u1', text: 'They were amazing! Next time take me with you 😄', createdAt: now - 2 * DAY + 20 * MIN, reactions: [], read: true },
    // cv4 - Group
    { id: 'm9', conversationId: 'cv4', userId: 'u6', text: 'Family, reminder: Sunday dinner at Mama Mary\'s place at 1pm.', createdAt: now - DAY, reactions: ['👍', '❤️'], read: true },
    { id: 'm10', conversationId: 'cv4', userId: 'u2', text: 'I will make enough pilau for everyone. Karibuni!', createdAt: now - DAY + 15 * MIN, reactions: [], read: true },
    { id: 'm11', conversationId: 'cv4', userId: 'u3', text: 'I will join by video call as usual. Save my seat!', createdAt: now - DAY + 30 * MIN, reactions: ['😂'], read: true },
    // cv5 - Jay
    { id: 'm12', conversationId: 'cv5', userId: 'u5', text: 'Did you see my dance video? I got 2nd place!', createdAt: now - 4 * HOUR, reactions: [], read: true },
    { id: 'm13', conversationId: 'cv5', userId: 'u1', text: 'Saw it! You were incredible Jay. Keep it up.', createdAt: now - 3.5 * HOUR, reactions: ['🎉'], read: true },
  ];

  const notifications = [
    { id: 'n1', type: 'follow' as const, userId: 'u6', text: 'Mama Njoroge started following you', createdAt: now - 20 * MIN, read: false },
    { id: 'n2', type: 'like' as const, userId: 'u2', text: 'Grandma Mary liked your post', createdAt: now - 1 * HOUR, read: false },
    { id: 'n3', type: 'comment' as const, userId: 'u3', text: 'Uncle Kevin commented: "Looks amazing! Next time video call me in"', createdAt: now - 3 * HOUR, read: false },
    { id: 'n4', type: 'invite' as const, userId: 'u2', text: 'Grandma Mary invited you to the family room "My Family Eldoret"', createdAt: now - 6 * HOUR, read: false },
    { id: 'n5', type: 'event' as const, userId: 'u6', text: 'New family event: Njoroge Family Reunion on Dec 28', createdAt: now - 12 * HOUR, read: true },
    { id: 'n6', type: 'message' as const, userId: 'u5', text: 'Young Dancer Jay sent you a message', createdAt: now - 4 * HOUR, read: true },
    { id: 'n7', type: 'community' as const, userId: 'u3', text: 'Kenyans in London: New announcement about the December meet-up', createdAt: now - 2 * DAY, read: true },
  ];

  const familyRooms = [
    {
      id: 'fr1',
      name: 'My Family Eldoret',
      image: IMG.familyDinner,
      memberIds: ['u1', 'u2', 'u5', 'u7'],
      description: 'The home base. Eldoret family room for everyone near and far.',
      messages: [
        { id: 'fm1', conversationId: 'fr1', userId: 'u2', text: 'Good morning my family. Remember Sunday dinner is at 1pm.', createdAt: now - DAY, reactions: ['❤️', '👍'], read: true },
        { id: 'fm2', conversationId: 'fr1', userId: 'u7', text: 'Can I bring my friend?.', createdAt: now - 20 * HOUR, reactions: [], read: true },
        { id: 'fm3', conversationId: 'fr1', userId: 'u2', text: 'Of course Eli, the more the merrier!', createdAt: now - 19 * HOUR, reactions: ['😂'], read: true },
        { id: 'fm4', conversationId: 'fr1', userId: 'u5', text: 'I will perform my competition dance after dinner!', createdAt: now - 2 * HOUR, reactions: ['🎉', '👏'], read: false },
      ],
      albumPhotos: [
        { id: 'ap1', image: IMG.familyDinner, caption: 'Christmas 2024 at Grandma\'s', date: '2024-12-25', addedBy: 'u2' },
        { id: 'ap2', image: IMG.kwanzaa, caption: 'Kwanzaa celebration', date: '2024-12-26', addedBy: 'u6' },
        { id: 'ap3', image: IMG.wedding, caption: 'Aunty Faith\'s wedding', date: '2024-06-15', addedBy: 'u4' },
      ],
      events: [
        { id: 'fe1', title: 'Sunday Family Dinner', type: 'gathering' as const, date: '2026-12-20', time: '13:00', rsvpIds: ['u1', 'u2'] },
        { id: 'fe2', title: 'Grandma Mary\'s Birthday', type: 'birthday' as const, date: '2026-12-24', time: '16:00', rsvpIds: ['u1', 'u2', 'u5'] },
        { id: 'fe3', title: 'Family Reunion 2027', type: 'reunion' as const, date: '2027-01-15', time: '10:00', rsvpIds: [] },
      ],
    },
    {
      id: 'fr2',
      name: 'Sunday Dinner',
      image: IMG.kwanzaa,
      memberIds: ['u1', 'u2', 'u3', 'u4', 'u6'],
      description: 'Every Sunday, one table, one family.',
      messages: [
        { id: 'fm5', conversationId: 'fr2', userId: 'u6', text: 'This week\'s menu: pilau, kachumbari and chapati. Vote for the soup!', createdAt: now - 2 * DAY, reactions: ['👍'], read: true },
        { id: 'fm6', conversationId: 'fr2', userId: 'u3', text: 'Video calling in from London. Smells good already.', createdAt: now - 30 * HOUR, reactions: ['😂'], read: true },
      ],
      albumPhotos: [
        { id: 'ap4', image: IMG.familyDinner, caption: 'Last Sunday', date: '2026-12-13', addedBy: 'u2' },
      ],
      events: [
        { id: 'fe4', title: 'This Sunday Dinner', type: 'gathering' as const, date: '2026-12-20', time: '13:00', rsvpIds: ['u1', 'u2', 'u3'] },
      ],
    },
    {
      id: 'fr3',
      name: 'The Njoroge Family',
      image: IMG.nairobi1,
      memberIds: ['u1', 'u6', 'u7'],
      description: 'The Njoroge household, Nairobi branch.',
      messages: [
        { id: 'fm7', conversationId: 'fr3', userId: 'u6', text: 'School holiday trip planning starts now. Ideas?', createdAt: now - 3 * DAY, reactions: [], read: true },
        { id: 'fm8', conversationId: 'fr3', userId: 'u7', text: 'Mombasa! I want to see the ocean!', createdAt: now - 2.8 * DAY, reactions: ['❤️'], read: true },
      ],
      albumPhotos: [
        { id: 'ap5', image: IMG.nairobi2, caption: 'Museum day out', date: '2026-12-12', addedBy: 'u6' },
        { id: 'ap6', image: IMG.football, caption: 'Eli\'s football match', date: '2026-12-11', addedBy: 'u1' },
      ],
      events: [
        { id: 'fe5', title: 'Njoroge Family Reunion', type: 'reunion' as const, date: '2026-12-28', time: '12:00', rsvpIds: ['u6'] },
      ],
    },
  ];

  const communities = [
    {
      id: 'cm1',
      name: 'Kenyans in London',
      image: IMG.london,
      members: 128400,
      description: 'For Kenyans living in or around London. Meet-ups, advice, and a taste of home.',
      announcements: ['December meet-up on 19th December at Cargo, Shoreditch.', 'Send love home this festive season with reduced fees.'],
      posts: [
        { id: 'cp1', userId: 'u3', text: 'Anyone know where to get good ugali flour in East London? Asking for a friend (it is me).', createdAt: now - 3 * HOUR, likes: 24, likedByMe: false },
        { id: 'cp2', userId: 'u4', text: 'Kenyan community Christmas carols this Saturday. Bring the kids!', createdAt: now - 8 * HOUR, likes: 56, likedByMe: false },
      ],
    },
    {
      id: 'cm2',
      name: 'Kenyans in USA',
      image: IMG.usa,
      members: 342100,
      description: 'The largest Kenyan diaspora community. From Atlanta to Seattle, this is your village.',
      announcements: ['Thanksgiving potluck sign-ups are open.', 'J1 Community scholarship applications close Jan 31.'],
      posts: [
        { id: 'cp3', userId: 'u4', text: 'Baltimore chapter meeting was packed today. Great energy!', createdAt: now - 1 * DAY, likes: 78, likedByMe: false },
        { id: 'cp4', userId: 'u3', text: 'First snow of the season in Boston. Where are my warm Kenyans at?', createdAt: now - 2 * DAY, likes: 45, likedByMe: false },
      ],
    },
    {
      id: 'cm3',
      name: 'Kenyans in Dubai',
      image: IMG.dubai,
      members: 89200,
      description: 'Connecting Kenyans across the Emirates. Career growth, community and culture.',
      announcements: ['Desert safari family day on 27th December.', 'New visa advice thread pinned.'],
      posts: [
        { id: 'cp5', userId: 'u4', text: 'Dubai Kenyans football league starts January. We need one more striker!', createdAt: now - 4 * HOUR, likes: 32, likedByMe: false },
      ],
    },
    {
      id: 'cm4',
      name: 'Kenyans in Canada',
      image: IMG.canada,
      members: 76400,
      description: 'From Toronto to Vancouver. Winter is cold but the community is warm.',
      announcements: ['Snow gear drive for newcomers this month.'],
      posts: [
        { id: 'cp6', userId: 'u3', text: 'Toronto chapter just hit 10,000 members! Asante sana.', createdAt: now - 6 * HOUR, likes: 91, likedByMe: false },
      ],
    },
    {
      id: 'cm5',
      name: 'Kenyans in Australia',
      image: IMG.australia,
      members: 34100,
      description: 'Aussie Kenyans, this is your digital shamba.',
      announcements: ['Sydney BBQ rescheduled to 22nd due to weather.'],
      posts: [
        { id: 'cp7', userId: 'u6', text: 'Melbourne meet-up photos are up. Great turn out!', createdAt: now - 1 * DAY, likes: 41, likedByMe: false },
      ],
    },
    {
      id: 'cm6',
      name: 'Kenyans in Europe',
      image: IMG.europe,
      members: 92800,
      description: 'From Berlin to Rome, the European Kenyan community.',
      announcements: ['EU-Kenya cultural exchange programme open.'],
      posts: [
        { id: 'cp8', userId: 'u4', text: 'Paris chapter Christmas dinner tickets are live.', createdAt: now - 12 * HOUR, likes: 29, likedByMe: false },
      ],
    },
    {
      id: 'cm7',
      name: 'Kenyans Everywhere',
      image: IMG.savannaSunset,
      members: 512000,
      description: 'Wherever you are, this is home. The global Kenyan family.',
      announcements: ['Merry Christmas from the Jamii One team!'],
      posts: [
        { id: 'cp9', userId: 'u2', text: 'To all our children abroad: you are remembered, you are loved. Come home when you can.', createdAt: now - 5 * HOUR, likes: 412, likedByMe: false },
        { id: 'cp10', userId: 'u6', text: 'Jamii ni familia. One family, one world. 🌍', createdAt: now - 2 * DAY, likes: 233, likedByMe: false },
      ],
    },
  ];

  const courses = [
    {
      id: 'cs1', title: 'Learn Swahili', image: IMG.savannaSunset,
      description: 'Start speaking Kiswahili with everyday phrases, greetings and songs.',
      instructor: 'Bibi Amani', lessons: ['Greetings & Introductions', 'Numbers & Family', 'Food & Market', 'Everyday Phrases', 'Songs & Lullabies'],
      progress: 40,
    },
    {
      id: 'cs2', title: 'Kenyan Proverbs', image: IMG.storyHands,
      description: 'Wisdom of our ancestors, one proverb at a time. Meaning, context and use.',
      instructor: 'Mzee Jomo', lessons: ['Proverbs about Unity', 'Proverbs about Wisdom', 'Proverbs about Family', 'Daily Application'],
      progress: 0,
    },
    {
      id: 'cs3', title: 'Cooking With Grandma', image: IMG.cooking,
      description: 'Traditional recipes passed down generations. Cook along with real grandmothers.',
      instructor: 'Grandma Mary', lessons: ['Perfect Chapati', 'Pilau Secrets', 'Ugali & Sukuma', 'Mukimo', 'Chai ya Tangawizi'],
      progress: 20,
    },
    {
      id: 'cs4', title: 'African History', image: IMG.elephants,
      description: 'From ancient kingdoms to independence. Know where you come from.',
      instructor: 'Prof. Wanjiku', lessons: ['Ancient Kingdoms', 'Trade Routes', 'Colonial Era', 'Independence Movements', 'Modern Africa'],
      progress: 0,
    },
    {
      id: 'cs5', title: 'Traditional African Stories', image: IMG.storyHands,
      description: 'Folktales under the moonlight. Hare, Elephant, and the clever tortoise.',
      instructor: 'Kaka Hadithi', lessons: ['The Hare and the Elephant', 'Why the Hen Pecks', 'The Tortoise and the Drum', 'Stories by the Fire'],
      progress: 0,
    },
    {
      id: 'cs6', title: 'Kenyan Culture', image: IMG.market,
      description: 'Customs, weddings, naming ceremonies and the meaning behind our traditions.',
      instructor: 'Mama Njoroge', lessons: ['Naming Ceremonies', 'Wedding Traditions', 'Rites of Passage', 'Community Life'],
      progress: 0,
    },
    {
      id: 'cs7', title: 'Basic Language Lessons', image: IMG.nairobi2,
      description: 'Simple words and phrases for kids and beginners. Learn together as a family.',
      instructor: 'Bibi Amani', lessons: ['Hello & Thank You', 'Colours & Animals', 'My Family', 'At the Market'],
      progress: 0,
    },
  ];

  const tree = [
    { id: 't1', name: 'Babu Joseph (Grandpa)', relation: 'Grandfather', generation: 0, photo: IMG.elderMan },
    { id: 't2', name: 'Grandma Mary', relation: 'Grandmother', generation: 0, photo: IMG.grandmaAvatar },
    { id: 't3', name: 'Uncle Kevin', relation: 'Uncle', generation: 1, photo: IMG.kevinAvatar },
    { id: 't4', name: 'Aunty Faith', relation: 'Aunt', generation: 1, photo: IMG.faithAvatar },
    { id: 't5', name: 'You', relation: 'You', generation: 1, photo: IMG.kevinAvatar },
    { id: 't6', name: 'Young Dancer Jay', relation: 'Cousin', generation: 2, photo: IMG.jayAvatar },
    { id: 't7', name: 'Kid Eli', relation: 'Nephew', generation: 2, photo: IMG.eliAvatar },
  ];

  const memories = [
    { id: 'mem1', image: IMG.album, year: '1998', title: 'The village harvest', story: 'The whole village came together for the harvest. Grandma Mary cooked for three days straight.', addedBy: 'u2' },
    { id: 'mem2', image: IMG.album2, year: '2005', title: 'First trip to Nairobi', story: 'Kevin\'s first time seeing the big city. He would not stop talking about it for weeks.', addedBy: 'u2' },
    { id: 'mem3', image: IMG.wedding2, year: '2024', title: 'Aunty Faith\'s wedding', story: 'The whole family flew to Dubai. The dancing did not stop until sunrise.', addedBy: 'u4' },
  ];

  const grandmaPosts = [
    {
      id: 'gc1', userId: 'u2', kind: 'recipe' as const, title: 'Perfect Pilau',
      body: '1. Toast rice in a dry pan until it smells nutty.\n2. Blend onions, garlic, ginger and a generous amount of pilau masala.\n3. Layer flavours: onions first, then spices, then stock, then rice.\n4. Do not stir too much. Let the pot do the work.\n5. Cook on low heat and let everyone find their way to the kitchen by the smell alone.',
      image: IMG.familyDinner, likes: 89, likedByMe: false,
    },
    {
      id: 'gc2', userId: 'u2', kind: 'proverb' as const, title: 'Proverb of the week',
      body: '"Msalaba ni wa kila mtu" - Everyone has their own cross to bear. Be kind. You never know what someone else is quietly carrying.', likes: 67, likedByMe: false,
    },
    {
      id: 'gc3', userId: 'u2', kind: 'story' as const, title: 'The night the lions came',
      body: 'We were young then, living near the forest. One night the dogs barked and refused to stop. My father said "Stay inside." In the morning we found big paw prints near the cattle pen. Nobody was hurt. We sang songs of thanks all day.', likes: 134, likedByMe: false,
    },
    {
      id: 'gc4', userId: 'u2', kind: 'lesson' as const, title: 'Life lesson: the gentle broom',
      body: 'A single stick cannot sweep the compound. But tied together, brooms clean the whole home. Family is the same. Stay tied together and nothing is too hard.', likes: 98, likedByMe: false,
    },
  ];

  const badges = [
    { id: 'b1', name: 'First Post', icon: '🎉', earned: true },
    { id: 'b2', name: 'Family Streak 7', icon: '🔥', earned: true },
    { id: 'b3', name: 'Storyteller', icon: '📖', earned: true },
    { id: 'b4', name: 'Quiz Champion', icon: '🏆', earned: false },
    { id: 'b5', name: 'Culture Keeper', icon: '🌍', earned: true },
    { id: 'b6', name: 'Voice of the Family', icon: '🎙️', earned: false },
  ];

  return {
    users,
    currentUserId: 'u1',
    stories,
    posts,
    following: ['u2', 'u4', 'u6'],
    followers: ['u2', 'u3', 'u4', 'u5', 'u6'],
    conversations,
    messages,
    calls: [],
    typing: [],
    notifications,
    familyRooms,
    invites: [],
    reports: [],
    blockedUserIds: [],
    mutedUserIds: [],
    communities,
    courses,
    tree,
    memories,
    grandmaPosts,
    streak: { days: 12, lastActive: new Date().toDateString(), weeklyGoal: 5, weeklyProgress: 4 },
    badges,
    joinedCommunities: ['cm1', 'cm7'],
    eventRsvps: {},
    savedPostIds: ['p5', 'p7'],
    pollVotes: {},
  } as AppState;
}
