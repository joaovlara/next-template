export interface PortfolioItem {
  id: number;
  label: string;
  desktopSpan: string;
  title: string;
  image: string;
  link: string;
  category?: string;
  description?: string;
}

export interface DescriptionContent {
  before: string;
  highlight?: string;
  after?: string;
}

export interface StatItem {
  value: string;
  suffix?: string;
  label: string;
}

export interface HighlightStatItem extends StatItem {
  prefix?: string;
}

export interface ServiceCardItem {
  id: number;
  title: string;
  description: DescriptionContent;
  primaryStat: StatItem;
  secondaryStat: StatItem;
  highlightStat: HighlightStatItem;
  activeVerticalBars: number;
  activeHorizontalBars: number;
}

export interface ServiceCard2Item {
  id: number;
  eyebrow: string;
  title: string;
  description: DescriptionContent;
  topCard: {
    badge: string;
    value: string;
    suffix?: string;
    label: string;
    bars: number[];
  };
  bottomCard: {
    value: string;
    suffix?: string;
    label: string;
    activeDots: number;
    tags: string[];
  };
}