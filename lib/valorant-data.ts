// Valorant Esports Data

export type Role = 'Duelist' | 'Controller' | 'Initiator' | 'Sentinel';

export interface Player {
  id: number;
  name: string;
  realName: string;
  team: string;
  country: string;
  role: Role;
  mainAgents: string[];
  acs: number; // Average Combat Score
  kd: number; // K/D Ratio
  adr: number; // Average Damage per Round
  kast: number; // Kill, Assist, Survive, Trade %
  headshot: number; // Headshot %
  clutchRate: number;
  firstKillRate: number;
  winRate: number;
  earnings: string;
  age: number;
  twitter?: string;
}

export interface Team {
  id: number;
  name: string;
  shortName: string;
  region: string;
  country: string;
  ranking: number;
  winRate: number;
  mapWinRate: number;
  roundWinRate: number;
  players: string[];
  bestMaps: string[];
  worstMaps: string[];
  recentForm: ('W' | 'L')[];
  earnings: string;
  founded: string;
  coach: string;
  achievements: string[];
  avgACS: number;
  avgKD: number;
}

export interface Tournament {
  id: number;
  name: string;
  date: string;
  location: string;
  prizePool: string;
  winner: string;
  runnerUp: string;
  mvp: string;
  teams: number;
  type: 'International' | 'Regional' | 'Masters';
}

export interface MapStats {
  name: string;
  pickRate: number;
  avgRoundLength: number;
  attackWinRate: number;
  defenseWinRate: number;
}

export interface AgentStats {
  name: string;
  role: Role;
  pickRate: number;
  winRate: number;
  avgACS: number;
  topPlayers: string[];
}

// Top 50 Players Data
export const players: Player[] = [
  { id: 1, name: 'TenZ', realName: 'Tyson Ngo', team: 'Sentinels', country: 'Canada', role: 'Duelist', mainAgents: ['Jett', 'Raze', 'Reyna'], acs: 268.4, kd: 1.32, adr: 162.5, kast: 74.2, headshot: 28.6, clutchRate: 15.2, firstKillRate: 18.3, winRate: 62.4, earnings: '$485,000', age: 23, twitter: '@TenZ' },
  { id: 2, name: 'yay', realName: 'Jaccob Whiteaker', team: 'Cloud9', country: 'USA', role: 'Duelist', mainAgents: ['Jett', 'Chamber', 'Raze'], acs: 271.2, kd: 1.41, adr: 165.8, kast: 76.5, headshot: 31.2, clutchRate: 18.7, firstKillRate: 21.2, winRate: 68.5, earnings: '$520,000', age: 25, twitter: '@yaboreallyay' },
  { id: 3, name: 'Aspas', realName: 'Erick Santos', team: 'LOUD', country: 'Brazil', role: 'Duelist', mainAgents: ['Raze', 'Jett', 'Reyna'], acs: 274.8, kd: 1.38, adr: 168.2, kast: 75.8, headshot: 26.4, clutchRate: 16.8, firstKillRate: 22.5, winRate: 71.2, earnings: '$450,000', age: 21, twitter: '@Aspas' },
  { id: 4, name: 'Derke', realName: 'Nikita Sirmitev', team: 'Fnatic', country: 'Finland', role: 'Duelist', mainAgents: ['Jett', 'Raze', 'Neon'], acs: 265.6, kd: 1.29, adr: 159.4, kast: 73.6, headshot: 29.8, clutchRate: 14.5, firstKillRate: 19.8, winRate: 69.8, earnings: '$380,000', age: 21, twitter: '@Derke' },
  { id: 5, name: 'Chronicle', realName: 'Timofey Khromov', team: 'Fnatic', country: 'Russia', role: 'Sentinel', mainAgents: ['Killjoy', 'Cypher', 'Sage'], acs: 218.4, kd: 1.12, adr: 138.6, kast: 78.2, headshot: 24.6, clutchRate: 22.4, firstKillRate: 12.4, winRate: 69.8, earnings: '$380,000', age: 23, twitter: '@ChronicleVAL' },
  { id: 6, name: 'Less', realName: 'Felipe de Loyola', team: 'LOUD', country: 'Brazil', role: 'Initiator', mainAgents: ['Sova', 'Fade', 'Skye'], acs: 225.2, kd: 1.18, adr: 142.8, kast: 77.4, headshot: 23.8, clutchRate: 17.2, firstKillRate: 14.6, winRate: 71.2, earnings: '$450,000', age: 20, twitter: '@Lesszzz' },
  { id: 7, name: 'Alfajer', realName: 'Emir Beder', team: 'Fnatic', country: 'Turkey', role: 'Duelist', mainAgents: ['Raze', 'Jett', 'Iso'], acs: 262.8, kd: 1.28, adr: 156.2, kast: 74.8, headshot: 27.2, clutchRate: 15.8, firstKillRate: 20.2, winRate: 69.8, earnings: '$380,000', age: 19, twitter: '@Alfajer' },
  { id: 8, name: 'Demon1', realName: 'Max Mazanov', team: 'Evil Geniuses', country: 'Russia', role: 'Duelist', mainAgents: ['Jett', 'Raze', 'Reyna'], acs: 269.2, kd: 1.35, adr: 164.2, kast: 75.2, headshot: 30.4, clutchRate: 16.2, firstKillRate: 21.8, winRate: 65.4, earnings: '$320,000', age: 20, twitter: '@Demon1VAL' },
  { id: 9, name: 'Marved', realName: 'Jimmy Nguyen', team: 'OpTic Gaming', country: 'Canada', role: 'Controller', mainAgents: ['Omen', 'Brimstone', 'Astra'], acs: 232.6, kd: 1.15, adr: 145.8, kast: 76.8, headshot: 25.2, clutchRate: 19.4, firstKillRate: 13.8, winRate: 64.2, earnings: '$410,000', age: 26, twitter: '@Marved6' },
  { id: 10, name: 'Boaster', realName: 'Jake Howlett', team: 'Fnatic', country: 'UK', role: 'Controller', mainAgents: ['Brimstone', 'Omen', 'Harbor'], acs: 198.4, kd: 0.98, adr: 128.4, kast: 72.6, headshot: 22.4, clutchRate: 13.8, firstKillRate: 11.2, winRate: 69.8, earnings: '$380,000', age: 28, twitter: '@Boaster' },
  { id: 11, name: 'Sacy', realName: 'Gustavo Rossi', team: 'Sentinels', country: 'Brazil', role: 'Initiator', mainAgents: ['Sova', 'Fade', 'Breach'], acs: 215.8, kd: 1.08, adr: 136.2, kast: 75.4, headshot: 24.2, clutchRate: 16.8, firstKillRate: 13.2, winRate: 62.4, earnings: '$485,000', age: 28, twitter: '@Sfreyy' },
  { id: 12, name: 'cNed', realName: 'Mehmet Ipek', team: 'Natus Vincere', country: 'Turkey', role: 'Duelist', mainAgents: ['Jett', 'Chamber', 'Raze'], acs: 258.6, kd: 1.26, adr: 154.8, kast: 73.2, headshot: 32.4, clutchRate: 15.6, firstKillRate: 18.8, winRate: 58.6, earnings: '$295,000', age: 22, twitter: '@clogged' },
  { id: 13, name: 'Cryo', realName: 'Matthew Panganiban', team: '100 Thieves', country: 'USA', role: 'Duelist', mainAgents: ['Jett', 'Raze', 'Chamber'], acs: 256.4, kd: 1.24, adr: 152.6, kast: 74.6, headshot: 28.8, clutchRate: 14.8, firstKillRate: 19.4, winRate: 61.2, earnings: '$185,000', age: 21, twitter: '@Cryo' },
  { id: 14, name: 'MaKo', realName: 'Kim Myeong-kwan', team: 'DRX', country: 'Korea', role: 'Controller', mainAgents: ['Omen', 'Astra', 'Viper'], acs: 224.8, kd: 1.14, adr: 140.2, kast: 76.2, headshot: 25.6, clutchRate: 18.2, firstKillRate: 12.8, winRate: 66.8, earnings: '$520,000', age: 25, twitter: '@MaKo' },
  { id: 15, name: 'Rb', realName: 'Kim Su-gil', team: 'DRX', country: 'Korea', role: 'Duelist', mainAgents: ['Jett', 'Raze', 'Neon'], acs: 252.4, kd: 1.22, adr: 150.8, kast: 73.8, headshot: 27.4, clutchRate: 15.2, firstKillRate: 18.6, winRate: 66.8, earnings: '$520,000', age: 22, twitter: '@Rb' },
  { id: 16, name: 'BuZz', realName: 'Yu Byung-chul', team: 'DRX', country: 'Korea', role: 'Sentinel', mainAgents: ['Killjoy', 'Chamber', 'Cypher'], acs: 212.6, kd: 1.08, adr: 134.2, kast: 77.4, headshot: 26.2, clutchRate: 20.8, firstKillRate: 11.8, winRate: 66.8, earnings: '$520,000', age: 24, twitter: '@BuZzVAL' },
  { id: 17, name: 'Crashies', realName: 'Austin Roberts', team: 'OpTic Gaming', country: 'USA', role: 'Initiator', mainAgents: ['Sova', 'Fade', 'Skye'], acs: 208.4, kd: 1.06, adr: 132.6, kast: 76.8, headshot: 24.8, clutchRate: 16.4, firstKillRate: 12.6, winRate: 64.2, earnings: '$410,000', age: 24, twitter: '@Crashies' },
  { id: 18, name: 'Victor', realName: 'Victor Wong', team: 'OpTic Gaming', country: 'USA', role: 'Duelist', mainAgents: ['Neon', 'Raze', 'Phoenix'], acs: 248.6, kd: 1.18, adr: 148.4, kast: 73.4, headshot: 26.8, clutchRate: 14.2, firstKillRate: 17.8, winRate: 64.2, earnings: '$410,000', age: 25, twitter: '@Victor' },
  { id: 19, name: 'something', realName: 'Kim Sung-won', team: 'Global Esports', country: 'Korea', role: 'Controller', mainAgents: ['Omen', 'Astra', 'Viper'], acs: 218.2, kd: 1.12, adr: 138.4, kast: 75.6, headshot: 24.4, clutchRate: 17.6, firstKillRate: 13.2, winRate: 58.4, earnings: '$145,000', age: 24, twitter: '@something' },
  { id: 20, name: 'f0rsakeN', realName: 'Jason Susanto', team: 'Paper Rex', country: 'Indonesia', role: 'Duelist', mainAgents: ['Raze', 'Jett', 'Reyna'], acs: 264.2, kd: 1.28, adr: 158.6, kast: 74.2, headshot: 27.8, clutchRate: 15.6, firstKillRate: 20.4, winRate: 67.8, earnings: '$285,000', age: 21, twitter: '@f0rsakeNVAL' },
  { id: 21, name: 'Jinggg', realName: 'Wang Jing Jie', team: 'Paper Rex', country: 'Singapore', role: 'Duelist', mainAgents: ['Raze', 'Jett', 'Neon'], acs: 266.8, kd: 1.30, adr: 160.4, kast: 74.6, headshot: 26.2, clutchRate: 16.2, firstKillRate: 21.2, winRate: 67.8, earnings: '$285,000', age: 20, twitter: '@Jinggg' },
  { id: 22, name: 'd4v41', realName: 'Muhammad Khalif Hisyam', team: 'Paper Rex', country: 'Indonesia', role: 'Initiator', mainAgents: ['Skye', 'Fade', 'KAY/O'], acs: 218.6, kd: 1.10, adr: 136.8, kast: 76.2, headshot: 25.2, clutchRate: 17.4, firstKillRate: 13.8, winRate: 67.8, earnings: '$285,000', age: 22, twitter: '@d4v41' },
  { id: 23, name: 'mindfreak', realName: 'Aaron Leonhart', team: 'Paper Rex', country: 'Indonesia', role: 'Controller', mainAgents: ['Omen', 'Brimstone', 'Harbor'], acs: 206.4, kd: 1.02, adr: 130.2, kast: 74.8, headshot: 23.6, clutchRate: 15.8, firstKillRate: 12.4, winRate: 67.8, earnings: '$285,000', age: 26, twitter: '@mindfreak' },
  { id: 24, name: 'Enzo', realName: 'Enzo Mestari', team: 'Karmine Corp', country: 'France', role: 'Duelist', mainAgents: ['Jett', 'Raze', 'Reyna'], acs: 262.4, kd: 1.28, adr: 156.8, kast: 73.8, headshot: 29.4, clutchRate: 15.4, firstKillRate: 19.6, winRate: 64.6, earnings: '$165,000', age: 20, twitter: '@EnzoVAL' },
  { id: 25, name: 'Leo', realName: 'Leo Jannesson', team: 'Fnatic', country: 'Sweden', role: 'Initiator', mainAgents: ['Fade', 'Sova', 'KAY/O'], acs: 212.8, kd: 1.10, adr: 135.4, kast: 76.4, headshot: 24.8, clutchRate: 17.2, firstKillRate: 13.6, winRate: 69.8, earnings: '$380,000', age: 22, twitter: '@LeoVAL' },
  { id: 26, name: 'ZmjjKK', realName: 'Zheng Yongkang', team: 'EDward Gaming', country: 'China', role: 'Duelist', mainAgents: ['Jett', 'Raze', 'Chamber'], acs: 258.2, kd: 1.26, adr: 154.2, kast: 74.2, headshot: 28.6, clutchRate: 15.8, firstKillRate: 19.2, winRate: 63.4, earnings: '$225,000', age: 21, twitter: '@ZmjjKK' },
  { id: 27, name: 'Suygetsu', realName: 'Dmitry Ilyushin', team: 'Natus Vincere', country: 'Russia', role: 'Sentinel', mainAgents: ['Killjoy', 'Cypher', 'Sage'], acs: 204.6, kd: 1.06, adr: 130.8, kast: 76.8, headshot: 25.4, clutchRate: 21.2, firstKillRate: 11.4, winRate: 58.6, earnings: '$295,000', age: 21, twitter: '@Suygetsu' },
  { id: 28, name: 'Shao', realName: 'Andrey Kiprsky', team: 'Fnatic', country: 'Russia', role: 'Initiator', mainAgents: ['Fade', 'KAY/O', 'Sova'], acs: 208.4, kd: 1.08, adr: 132.6, kast: 75.8, headshot: 25.6, clutchRate: 16.8, firstKillRate: 14.2, winRate: 69.8, earnings: '$380,000', age: 24, twitter: '@ShaoVAL' },
  { id: 29, name: 'Mazino', realName: 'Kim Tae-woo', team: 'DRX', country: 'Korea', role: 'Initiator', mainAgents: ['Fade', 'Sova', 'Breach'], acs: 206.2, kd: 1.06, adr: 131.4, kast: 76.2, headshot: 24.6, clutchRate: 17.8, firstKillRate: 12.8, winRate: 66.8, earnings: '$520,000', age: 23, twitter: '@Mazino' },
  { id: 30, name: 'Zekken', realName: 'Zachary Patrone', team: 'Sentinels', country: 'USA', role: 'Duelist', mainAgents: ['Raze', 'Jett', 'Reyna'], acs: 254.8, kd: 1.24, adr: 152.4, kast: 74.4, headshot: 27.6, clutchRate: 15.2, firstKillRate: 18.8, winRate: 62.4, earnings: '$485,000', age: 19, twitter: '@Zekken' },
  { id: 31, name: 'Sayaplayer', realName: 'Ha Jung-woo', team: 'T1', country: 'Korea', role: 'Duelist', mainAgents: ['Jett', 'Chamber', 'Raze'], acs: 248.6, kd: 1.20, adr: 148.8, kast: 73.8, headshot: 30.2, clutchRate: 14.6, firstKillRate: 17.8, winRate: 59.2, earnings: '$175,000', age: 25, twitter: '@Sayaplayer' },
  { id: 32, name: 'Ethan', realName: 'Ethan Arnold', team: '100 Thieves', country: 'USA', role: 'Initiator', mainAgents: ['Fade', 'Sova', 'Skye'], acs: 202.4, kd: 1.04, adr: 128.6, kast: 75.6, headshot: 24.2, clutchRate: 16.2, firstKillRate: 12.4, winRate: 61.2, earnings: '$185,000', age: 24, twitter: '@EthanVAL' },
  { id: 33, name: 'Jawgemo', realName: 'Alexander Mor', team: 'Evil Geniuses', country: 'Thailand', role: 'Duelist', mainAgents: ['Raze', 'Neon', 'Jett'], acs: 252.2, kd: 1.22, adr: 150.4, kast: 74.2, headshot: 26.4, clutchRate: 15.4, firstKillRate: 18.6, winRate: 65.4, earnings: '$320,000', age: 20, twitter: '@Jawgemo' },
  { id: 34, name: 'Scream', realName: 'Adil Benrlitom', team: 'Team Heretics', country: 'Belgium', role: 'Duelist', mainAgents: ['Jett', 'Reyna', 'Phoenix'], acs: 246.8, kd: 1.18, adr: 147.2, kast: 73.4, headshot: 34.2, clutchRate: 14.8, firstKillRate: 17.4, winRate: 57.8, earnings: '$245,000', age: 29, twitter: '@ScreaM_' },
  { id: 35, name: 'nAts', realName: 'Ayaz Akhmetshin', team: 'Team Liquid', country: 'Russia', role: 'Sentinel', mainAgents: ['Cypher', 'Killjoy', 'Viper'], acs: 196.4, kd: 1.02, adr: 126.8, kast: 77.2, headshot: 28.6, clutchRate: 24.6, firstKillRate: 10.8, winRate: 55.4, earnings: '$215,000', age: 22, twitter: '@nAts' },
  { id: 36, name: 'cauanzin', realName: 'Cauã Vinicius', team: 'LOUD', country: 'Brazil', role: 'Sentinel', mainAgents: ['Killjoy', 'Cypher', 'Chamber'], acs: 198.6, kd: 1.04, adr: 128.4, kast: 76.8, headshot: 25.8, clutchRate: 21.4, firstKillRate: 11.2, winRate: 71.2, earnings: '$450,000', age: 18, twitter: '@cauanzin' },
  { id: 37, name: 'Tuyz', realName: 'Arthur Bordignon', team: 'LOUD', country: 'Brazil', role: 'Controller', mainAgents: ['Omen', 'Astra', 'Harbor'], acs: 194.2, kd: 0.98, adr: 124.6, kast: 74.6, headshot: 23.4, clutchRate: 15.6, firstKillRate: 11.8, winRate: 71.2, earnings: '$450,000', age: 22, twitter: '@Tuyzin' },
  { id: 38, name: 'sScary', realName: 'Patiphan Posri', team: 'Gen.G', country: 'Thailand', role: 'Duelist', mainAgents: ['Jett', 'Raze', 'Iso'], acs: 256.4, kd: 1.24, adr: 153.2, kast: 74.4, headshot: 27.8, clutchRate: 15.6, firstKillRate: 19.4, winRate: 62.8, earnings: '$195,000', age: 20, twitter: '@sScary' },
  { id: 39, name: 'Mistic', realName: 'James Orfila', team: 'Team Vitality', country: 'Spain', role: 'Controller', mainAgents: ['Omen', 'Viper', 'Astra'], acs: 202.4, kd: 1.04, adr: 129.2, kast: 75.2, headshot: 24.6, clutchRate: 17.4, firstKillRate: 12.2, winRate: 56.8, earnings: '$165,000', age: 26, twitter: '@MisticVAL' },
  { id: 40, name: 'Trexx', realName: 'Nikita Cherednichenko', team: 'FUT Esports', country: 'Russia', role: 'Duelist', mainAgents: ['Jett', 'Raze', 'Reyna'], acs: 254.2, kd: 1.22, adr: 151.6, kast: 73.6, headshot: 28.4, clutchRate: 15.2, firstKillRate: 18.4, winRate: 61.4, earnings: '$125,000', age: 21, twitter: '@Trexx' },
  { id: 41, name: 'Stax', realName: 'Kim Gu-taek', team: 'DRX', country: 'Korea', role: 'Initiator', mainAgents: ['Fade', 'Breach', 'KAY/O'], acs: 192.8, kd: 0.96, adr: 122.4, kast: 74.2, headshot: 23.8, clutchRate: 14.6, firstKillRate: 11.4, winRate: 66.8, earnings: '$520,000', age: 26, twitter: '@Stax' },
  { id: 42, name: 'Asuna', realName: 'Peter Mazuryk', team: '100 Thieves', country: 'USA', role: 'Duelist', mainAgents: ['Raze', 'Jett', 'Phoenix'], acs: 244.6, kd: 1.16, adr: 146.2, kast: 72.8, headshot: 26.2, clutchRate: 14.4, firstKillRate: 17.2, winRate: 61.2, earnings: '$185,000', age: 20, twitter: '@Asuna' },
  { id: 43, name: 'Ange1', realName: 'Kyrylo Karasov', team: 'Natus Vincere', country: 'Ukraine', role: 'Controller', mainAgents: ['Omen', 'Astra', 'Brimstone'], acs: 188.4, kd: 0.94, adr: 120.6, kast: 73.4, headshot: 23.2, clutchRate: 13.8, firstKillRate: 10.8, winRate: 58.6, earnings: '$295,000', age: 31, twitter: '@Ange1' },
  { id: 44, name: 'Shyy', realName: 'Patryk Kozlowski', team: 'Team Heretics', country: 'Poland', role: 'Sentinel', mainAgents: ['Killjoy', 'Cypher', 'Chamber'], acs: 198.2, kd: 1.04, adr: 127.8, kast: 76.4, headshot: 26.2, clutchRate: 19.8, firstKillRate: 11.6, winRate: 57.8, earnings: '$245,000', age: 22, twitter: '@Shyy' },
  { id: 45, name: 'Soulcas', realName: 'Dom Sulcas', team: 'Team Liquid', country: 'UK', role: 'Initiator', mainAgents: ['Skye', 'Fade', 'KAY/O'], acs: 204.6, kd: 1.06, adr: 130.4, kast: 75.4, headshot: 25.4, clutchRate: 16.4, firstKillRate: 12.8, winRate: 55.4, earnings: '$215,000', age: 24, twitter: '@Soulcas' },
  { id: 46, name: 'Trent', realName: 'Trent Cairns', team: 'Evil Geniuses', country: 'USA', role: 'Sentinel', mainAgents: ['Killjoy', 'Cypher', 'Viper'], acs: 192.4, kd: 1.02, adr: 124.8, kast: 76.2, headshot: 24.8, clutchRate: 20.4, firstKillRate: 10.6, winRate: 65.4, earnings: '$320,000', age: 19, twitter: '@Trent' },
  { id: 47, name: 'nukkye', realName: 'Žygimantas Chmieliauskas', team: 'Team Heretics', country: 'Lithuania', role: 'Duelist', mainAgents: ['Chamber', 'Jett', 'Sage'], acs: 238.4, kd: 1.14, adr: 142.6, kast: 74.2, headshot: 29.8, clutchRate: 16.2, firstKillRate: 16.4, winRate: 57.8, earnings: '$245,000', age: 26, twitter: '@nukkye' },
  { id: 48, name: 'xand', realName: 'Alexandre Zizi', team: 'FURIA', country: 'Brazil', role: 'Duelist', mainAgents: ['Jett', 'Raze', 'Reyna'], acs: 252.8, kd: 1.22, adr: 151.2, kast: 73.8, headshot: 27.2, clutchRate: 15.4, firstKillRate: 18.8, winRate: 59.6, earnings: '$135,000', age: 23, twitter: '@xand' },
  { id: 49, name: 'AvovA', realName: 'Efe Baykal', team: 'FUT Esports', country: 'Turkey', role: 'Controller', mainAgents: ['Omen', 'Astra', 'Viper'], acs: 196.8, kd: 1.02, adr: 126.4, kast: 75.4, headshot: 24.4, clutchRate: 17.2, firstKillRate: 12.2, winRate: 61.4, earnings: '$125,000', age: 24, twitter: '@AvovA' },
  { id: 50, name: 'BaNKs', realName: 'Neil Murphy', team: 'Giants Gaming', country: 'Ireland', role: 'Initiator', mainAgents: ['Fade', 'Sova', 'Skye'], acs: 208.2, kd: 1.08, adr: 132.4, kast: 75.8, headshot: 25.2, clutchRate: 16.6, firstKillRate: 13.4, winRate: 54.2, earnings: '$95,000', age: 25, twitter: '@BaNKs' },
];

// Top 10 Teams Data
export const teams: Team[] = [
  {
    id: 1, name: 'LOUD', shortName: 'LOUD', region: 'Americas', country: 'Brazil', ranking: 1,
    winRate: 71.2, mapWinRate: 68.5, roundWinRate: 52.8,
    players: ['Aspas', 'Less', 'cauanzin', 'Tuyz', 'Saadhak'],
    bestMaps: ['Lotus', 'Split', 'Ascent'], worstMaps: ['Breeze', 'Icebox'],
    recentForm: ['W', 'W', 'W', 'L', 'W'], earnings: '$1,850,000', founded: '2019',
    coach: 'Micano', achievements: ['VCT Champions 2022', 'VCT Masters São Paulo 2024', 'VCT Americas 2023'],
    avgACS: 224.6, avgKD: 1.14
  },
  {
    id: 2, name: 'Fnatic', shortName: 'FNC', region: 'EMEA', country: 'UK', ranking: 2,
    winRate: 69.8, mapWinRate: 67.2, roundWinRate: 52.4,
    players: ['Derke', 'Alfajer', 'Chronicle', 'Boaster', 'Leo'],
    bestMaps: ['Ascent', 'Haven', 'Lotus'], worstMaps: ['Bind', 'Fracture'],
    recentForm: ['W', 'L', 'W', 'W', 'W'], earnings: '$1,650,000', founded: '2004',
    coach: 'Mini', achievements: ['VCT Masters Tokyo 2023', 'VCT Lock//In 2023', 'VCT EMEA 2023'],
    avgACS: 218.4, avgKD: 1.12
  },
  {
    id: 3, name: 'Paper Rex', shortName: 'PRX', region: 'Pacific', country: 'Singapore', ranking: 3,
    winRate: 67.8, mapWinRate: 65.4, roundWinRate: 51.8,
    players: ['f0rsakeN', 'Jinggg', 'd4v41', 'mindfreak', 'Benkai'],
    bestMaps: ['Lotus', 'Pearl', 'Haven'], worstMaps: ['Bind', 'Breeze'],
    recentForm: ['W', 'W', 'L', 'W', 'W'], earnings: '$1,125,000', founded: '2020',
    coach: 'alecks', achievements: ['VCT Masters Copenhagen 2022', 'VCT Pacific 2023'],
    avgACS: 226.8, avgKD: 1.16
  },
  {
    id: 4, name: 'DRX', shortName: 'DRX', region: 'Pacific', country: 'Korea', ranking: 4,
    winRate: 66.8, mapWinRate: 64.2, roundWinRate: 51.4,
    players: ['Rb', 'BuZz', 'MaKo', 'Stax', 'Mazino'],
    bestMaps: ['Ascent', 'Haven', 'Bind'], worstMaps: ['Lotus', 'Pearl'],
    recentForm: ['L', 'W', 'W', 'W', 'L'], earnings: '$1,420,000', founded: '2016',
    coach: 'termi', achievements: ['VCT Champions 2024', 'VCT Pacific 2024'],
    avgACS: 212.4, avgKD: 1.08
  },
  {
    id: 5, name: 'Evil Geniuses', shortName: 'EG', region: 'Americas', country: 'USA', ranking: 5,
    winRate: 65.4, mapWinRate: 62.8, roundWinRate: 51.2,
    players: ['Demon1', 'Jawgemo', 'Trent', 'Boostio', 'C0M'],
    bestMaps: ['Split', 'Ascent', 'Icebox'], worstMaps: ['Haven', 'Lotus'],
    recentForm: ['W', 'W', 'L', 'L', 'W'], earnings: '$980,000', founded: '1999',
    coach: 'Christine Chi', achievements: ['VCT Americas 2024', 'VCT Masters Tokyo 2024'],
    avgACS: 222.8, avgKD: 1.12
  },
  {
    id: 6, name: 'Sentinels', shortName: 'SEN', region: 'Americas', country: 'USA', ranking: 6,
    winRate: 62.4, mapWinRate: 60.2, roundWinRate: 50.8,
    players: ['TenZ', 'Zekken', 'Sacy', 'Pancada', 'Johnqt'],
    bestMaps: ['Bind', 'Haven', 'Split'], worstMaps: ['Lotus', 'Ascent'],
    recentForm: ['W', 'L', 'W', 'L', 'W'], earnings: '$1,280,000', founded: '2016',
    coach: 'Kaplan', achievements: ['VCT Masters Reykjavik 2021', 'VCT NA Stage 1 2021'],
    avgACS: 218.6, avgKD: 1.10
  },
  {
    id: 7, name: 'Cloud9', shortName: 'C9', region: 'Americas', country: 'USA', ranking: 7,
    winRate: 61.8, mapWinRate: 59.4, roundWinRate: 50.6,
    players: ['yay', 'leaf', 'Xeppaa', 'vanity', 'Zellsis'],
    bestMaps: ['Icebox', 'Bind', 'Fracture'], worstMaps: ['Haven', 'Pearl'],
    recentForm: ['L', 'W', 'W', 'L', 'W'], earnings: '$750,000', founded: '2013',
    coach: 'Curry', achievements: ['VCT Champions 2023 Finalist'],
    avgACS: 216.4, avgKD: 1.08
  },
  {
    id: 8, name: 'OpTic Gaming', shortName: 'OPTC', region: 'Americas', country: 'USA', ranking: 8,
    winRate: 64.2, mapWinRate: 61.8, roundWinRate: 51.0,
    players: ['Victor', 'Marved', 'Crashies', 'FNS', 'yay'],
    bestMaps: ['Bind', 'Icebox', 'Pearl'], worstMaps: ['Lotus', 'Fracture'],
    recentForm: ['W', 'W', 'W', 'L', 'L'], earnings: '$1,450,000', founded: '2006',
    coach: 'Chet', achievements: ['VCT Masters Reykjavik 2022', 'VCT Champions 2022 Finalist'],
    avgACS: 214.2, avgKD: 1.06
  },
  {
    id: 9, name: 'Natus Vincere', shortName: 'NAVI', region: 'EMEA', country: 'Ukraine', ranking: 9,
    winRate: 58.6, mapWinRate: 56.2, roundWinRate: 49.8,
    players: ['cNed', 'Suygetsu', 'Ange1', 'ANGE1', 'Shao'],
    bestMaps: ['Ascent', 'Split', 'Bind'], worstMaps: ['Haven', 'Lotus'],
    recentForm: ['L', 'W', 'L', 'W', 'W'], earnings: '$685,000', founded: '2009',
    coach: 'Engh', achievements: ['VCT EMEA 2024 Playoff'],
    avgACS: 202.6, avgKD: 1.02
  },
  {
    id: 10, name: 'Team Liquid', shortName: 'TL', region: 'EMEA', country: 'Netherlands', ranking: 10,
    winRate: 55.4, mapWinRate: 53.6, roundWinRate: 49.2,
    players: ['nAts', 'Soulcas', 'Jamppi', 'Sayf', 'dimasick'],
    bestMaps: ['Bind', 'Ascent', 'Haven'], worstMaps: ['Lotus', 'Pearl'],
    recentForm: ['L', 'L', 'W', 'W', 'L'], earnings: '$580,000', founded: '2000',
    coach: 'sliggy', achievements: ['VCT EMEA Stage 1 2022'],
    avgACS: 198.4, avgKD: 0.98
  },
];

// Tournament Data
export const tournaments: Tournament[] = [
  { id: 1, name: 'VCT Champions 2024', date: 'August 2024', location: 'Seoul, Korea', prizePool: '$2,250,000', winner: 'DRX', runnerUp: 'LOUD', mvp: 'Rb', teams: 16, type: 'International' },
  { id: 2, name: 'VCT Masters Shanghai 2024', date: 'May 2024', location: 'Shanghai, China', prizePool: '$1,000,000', winner: 'Gen.G', runnerUp: 'Fnatic', mvp: 'sScary', teams: 12, type: 'Masters' },
  { id: 3, name: 'VCT Masters Madrid 2024', date: 'March 2024', location: 'Madrid, Spain', prizePool: '$1,000,000', winner: 'Fnatic', runnerUp: 'Paper Rex', mvp: 'Derke', teams: 12, type: 'Masters' },
  { id: 4, name: 'VCT Champions 2023', date: 'August 2023', location: 'Los Angeles, USA', prizePool: '$2,250,000', winner: 'Evil Geniuses', runnerUp: 'Cloud9', mvp: 'Demon1', teams: 16, type: 'International' },
  { id: 5, name: 'VCT Masters Tokyo 2023', date: 'June 2023', location: 'Tokyo, Japan', prizePool: '$1,000,000', winner: 'Fnatic', runnerUp: 'Paper Rex', mvp: 'Boaster', teams: 12, type: 'Masters' },
  { id: 6, name: 'VCT Lock//In 2023', date: 'February 2023', location: 'São Paulo, Brazil', prizePool: '$500,000', winner: 'Fnatic', runnerUp: 'LOUD', mvp: 'Alfajer', teams: 32, type: 'International' },
  { id: 7, name: 'VCT Champions 2022', date: 'September 2022', location: 'Istanbul, Turkey', prizePool: '$1,500,000', winner: 'LOUD', runnerUp: 'OpTic Gaming', mvp: 'Aspas', teams: 16, type: 'International' },
  { id: 8, name: 'VCT Masters Copenhagen 2022', date: 'July 2022', location: 'Copenhagen, Denmark', prizePool: '$650,000', winner: 'Paper Rex', runnerUp: 'OpTic Gaming', mvp: 'f0rsakeN', teams: 12, type: 'Masters' },
  { id: 9, name: 'VCT Masters Reykjavik 2022', date: 'April 2022', location: 'Reykjavik, Iceland', prizePool: '$650,000', winner: 'OpTic Gaming', runnerUp: 'LOUD', mvp: 'yay', teams: 12, type: 'Masters' },
  { id: 10, name: 'VCT Americas 2024', date: 'June 2024', location: 'Online/LAN', prizePool: '$500,000', winner: 'Evil Geniuses', runnerUp: 'Sentinels', mvp: 'Demon1', teams: 10, type: 'Regional' },
];

// Map Stats
export const mapStats: MapStats[] = [
  { name: 'Ascent', pickRate: 18.4, avgRoundLength: 1.42, attackWinRate: 48.2, defenseWinRate: 51.8 },
  { name: 'Haven', pickRate: 16.2, avgRoundLength: 1.38, attackWinRate: 49.4, defenseWinRate: 50.6 },
  { name: 'Split', pickRate: 15.8, avgRoundLength: 1.35, attackWinRate: 47.8, defenseWinRate: 52.2 },
  { name: 'Lotus', pickRate: 14.6, avgRoundLength: 1.45, attackWinRate: 50.2, defenseWinRate: 49.8 },
  { name: 'Bind', pickRate: 13.2, avgRoundLength: 1.32, attackWinRate: 48.6, defenseWinRate: 51.4 },
  { name: 'Icebox', pickRate: 11.4, avgRoundLength: 1.48, attackWinRate: 47.2, defenseWinRate: 52.8 },
  { name: 'Pearl', pickRate: 10.4, avgRoundLength: 1.40, attackWinRate: 49.8, defenseWinRate: 50.2 },
];

// Agent Stats
export const agentStats: AgentStats[] = [
  { name: 'Jett', role: 'Duelist', pickRate: 32.4, winRate: 51.2, avgACS: 248.6, topPlayers: ['TenZ', 'yay', 'Derke'] },
  { name: 'Raze', role: 'Duelist', pickRate: 28.6, winRate: 52.4, avgACS: 252.4, topPlayers: ['Aspas', 'f0rsakeN', 'Jinggg'] },
  { name: 'Omen', role: 'Controller', pickRate: 45.2, winRate: 50.8, avgACS: 198.2, topPlayers: ['MaKo', 'Marved', 'mindfreak'] },
  { name: 'Killjoy', role: 'Sentinel', pickRate: 42.8, winRate: 51.6, avgACS: 186.4, topPlayers: ['Chronicle', 'BuZz', 'cauanzin'] },
  { name: 'Sova', role: 'Initiator', pickRate: 26.4, winRate: 50.4, avgACS: 192.8, topPlayers: ['Less', 'Crashies', 'Sacy'] },
  { name: 'Fade', role: 'Initiator', pickRate: 38.6, winRate: 51.8, avgACS: 196.4, topPlayers: ['Leo', 'Shao', 'd4v41'] },
  { name: 'Viper', role: 'Controller', pickRate: 22.4, winRate: 52.2, avgACS: 178.6, topPlayers: ['nAts', 'MaKo', 'something'] },
  { name: 'Chamber', role: 'Sentinel', pickRate: 18.2, winRate: 50.2, avgACS: 224.8, topPlayers: ['yay', 'cNed', 'Rb'] },
  { name: 'Cypher', role: 'Sentinel', pickRate: 24.6, winRate: 49.8, avgACS: 182.4, topPlayers: ['nAts', 'Suygetsu', 'Chronicle'] },
  { name: 'Skye', role: 'Initiator', pickRate: 28.8, winRate: 51.4, avgACS: 194.2, topPlayers: ['d4v41', 'Soulcas', 'Ethan'] },
  { name: 'Reyna', role: 'Duelist', pickRate: 14.2, winRate: 49.6, avgACS: 246.8, topPlayers: ['TenZ', 'Aspas', 'ScreaM'] },
  { name: 'Breach', role: 'Initiator', pickRate: 12.8, winRate: 50.6, avgACS: 188.4, topPlayers: ['Stax', 'Mazino', 'Sacy'] },
  { name: 'Brimstone', role: 'Controller', pickRate: 16.4, winRate: 51.2, avgACS: 186.2, topPlayers: ['Boaster', 'mindfreak', 'Ange1'] },
  { name: 'Neon', role: 'Duelist', pickRate: 12.6, winRate: 50.8, avgACS: 244.2, topPlayers: ['Victor', 'Jawgemo', 'Jinggg'] },
  { name: 'Astra', role: 'Controller', pickRate: 8.4, winRate: 49.2, avgACS: 172.6, topPlayers: ['MaKo', 'Marved', 'something'] },
  { name: 'KAY/O', role: 'Initiator', pickRate: 18.6, winRate: 50.2, avgACS: 198.6, topPlayers: ['Leo', 'Shao', 'd4v41'] },
  { name: 'Sage', role: 'Sentinel', pickRate: 15.2, winRate: 49.4, avgACS: 168.4, topPlayers: ['nukkye', 'Chronicle', 'Suygetsu'] },
  { name: 'Phoenix', role: 'Duelist', pickRate: 6.8, winRate: 48.6, avgACS: 232.4, topPlayers: ['Victor', 'Asuna', 'ScreaM'] },
  { name: 'Harbor', role: 'Controller', pickRate: 14.8, winRate: 51.4, avgACS: 176.8, topPlayers: ['Boaster', 'mindfreak', 'Tuyz'] },
  { name: 'Iso', role: 'Duelist', pickRate: 8.2, winRate: 50.4, avgACS: 238.6, topPlayers: ['Alfajer', 'sScary', 'Demon1'] },
];

// Team Performance on Maps
export const teamMapPerformance: Record<string, Record<string, { winRate: number; roundDiff: number; gamesPlayed: number }>> = {
  'LOUD': {
    'Lotus': { winRate: 78.4, roundDiff: +42, gamesPlayed: 28 },
    'Split': { winRate: 74.2, roundDiff: +36, gamesPlayed: 24 },
    'Ascent': { winRate: 72.8, roundDiff: +28, gamesPlayed: 22 },
    'Haven': { winRate: 68.4, roundDiff: +18, gamesPlayed: 20 },
    'Bind': { winRate: 62.5, roundDiff: +8, gamesPlayed: 16 },
    'Breeze': { winRate: 52.4, roundDiff: -4, gamesPlayed: 12 },
    'Icebox': { winRate: 48.6, roundDiff: -12, gamesPlayed: 14 },
  },
  'Fnatic': {
    'Ascent': { winRate: 82.4, roundDiff: +52, gamesPlayed: 32 },
    'Haven': { winRate: 76.8, roundDiff: +38, gamesPlayed: 26 },
    'Lotus': { winRate: 74.2, roundDiff: +32, gamesPlayed: 24 },
    'Split': { winRate: 68.6, roundDiff: +22, gamesPlayed: 18 },
    'Pearl': { winRate: 62.4, roundDiff: +12, gamesPlayed: 16 },
    'Bind': { winRate: 54.2, roundDiff: +2, gamesPlayed: 14 },
    'Fracture': { winRate: 48.4, roundDiff: -8, gamesPlayed: 12 },
  },
  'Paper Rex': {
    'Lotus': { winRate: 76.8, roundDiff: +44, gamesPlayed: 30 },
    'Pearl': { winRate: 72.4, roundDiff: +32, gamesPlayed: 22 },
    'Haven': { winRate: 70.6, roundDiff: +26, gamesPlayed: 24 },
    'Split': { winRate: 66.2, roundDiff: +18, gamesPlayed: 18 },
    'Ascent': { winRate: 62.8, roundDiff: +12, gamesPlayed: 16 },
    'Bind': { winRate: 52.4, roundDiff: -2, gamesPlayed: 14 },
    'Breeze': { winRate: 46.8, roundDiff: -14, gamesPlayed: 12 },
  },
};

// Get role color
export function getRoleColor(role: Role): string {
  switch (role) {
    case 'Duelist': return 'text-red-400';
    case 'Controller': return 'text-purple-400';
    case 'Initiator': return 'text-green-400';
    case 'Sentinel': return 'text-yellow-400';
    default: return 'text-muted-foreground';
  }
}

export function getRoleBgColor(role: Role): string {
  switch (role) {
    case 'Duelist': return 'bg-red-500/20 border-red-500/30';
    case 'Controller': return 'bg-purple-500/20 border-purple-500/30';
    case 'Initiator': return 'bg-green-500/20 border-green-500/30';
    case 'Sentinel': return 'bg-yellow-500/20 border-yellow-500/30';
    default: return 'bg-muted';
  }
}
