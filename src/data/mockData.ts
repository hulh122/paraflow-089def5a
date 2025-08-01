import type { TravelRecord } from '../types';

export const mockTravelRecords: TravelRecord[] = [
  {
    id: '1',
    title: '在日落时分遇见最美的山景',
    description: '黄山的日落总是让人心醉，金色的阳光洒在群山之间，美得令人窒息。',
    imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
    author: {
      id: '1',
      name: '小雨',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b86106bb?w=100&h=100&fit=crop&crop=face'
    },
    location: '黄山',
    category: 'scenery',
    likes: 123,
    comments: 45,
    isLiked: true,
    createdAt: '2024-03-20'
  },
  {
    id: '2',
    title: '探寻老北京胡同里的美食',
    description: '走进胡同深处，发现了这家传承三代的小店，每一道菜都有着浓浓的老北京味道。',
    imageUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&h=300&fit=crop',
    author: {
      id: '2',
      name: '老王',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face'
    },
    location: '北京',
    category: 'food',
    likes: 89,
    comments: 32,
    isLiked: false,
    createdAt: '2024-03-19'
  },
  {
    id: '3',
    title: '千年古寺的静谧时光',
    description: '漫步在古寺中，听着梵音阵阵，心灵得到了前所未有的宁静。',
    imageUrl: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=400&h=300&fit=crop',
    author: {
      id: '3',
      name: '阿明',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face'
    },
    location: '杭州',
    category: 'culture',
    likes: 67,
    comments: 18,
    isLiked: false,
    createdAt: '2024-03-18'
  },
  {
    id: '4',
    title: '樱花盛开的京都之行',
    description: '春天的京都，粉色的樱花如云朵般飘洒，每一个转角都是一幅绝美的画卷。',
    imageUrl: 'https://images.unsplash.com/photo-1522383225653-ed111181a951?w=400&h=300&fit=crop',
    author: {
      id: '1',
      name: '小雨',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b86106bb?w=100&h=100&fit=crop&crop=face'
    },
    location: '京都',
    category: 'scenery',
    likes: 156,
    comments: 23,
    isLiked: true,
    createdAt: '2024-03-15'
  },
  {
    id: '5',
    title: '成都街头巷尾的火锅传说',
    description: '没有什么是一顿火锅解决不了的，如果有，那就两顿！成都的火锅文化让人流连忘返。',
    imageUrl: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400&h=300&fit=crop',
    author: {
      id: '4',
      name: '川妹子',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face'
    },
    location: '成都',
    category: 'food',
    likes: 245,
    comments: 67,
    isLiked: false,
    createdAt: '2024-03-10'
  },
  {
    id: '6',
    title: '故宫里的历史印记',
    description: '走过朱红色的宫墙，仿佛能听到历史的回响，每一块砖瓦都诉说着古老的故事。',
    imageUrl: 'https://images.unsplash.com/photo-1599894988654-3b72ec6bb32c?w=400&h=300&fit=crop',
    author: {
      id: '5',
      name: '文史君',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face'
    },
    location: '北京',
    category: 'culture',
    likes: 189,
    comments: 44,
    isLiked: true,
    createdAt: '2024-03-08'
  }
];