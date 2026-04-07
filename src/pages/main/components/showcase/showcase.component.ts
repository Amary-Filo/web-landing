// src/pages/main/components/showcase/showcase.component.ts

import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { ScrollService } from '@lib/scroll.service';
import { UIInfoBlock } from '@ui/blocks';
import { UIIcon } from '@ui/kit';
import { IconName } from '@ui/kit/icon/types';

type TData = {
  icon: IconName;
  title: string;
  text: string;
  color: string;
  badges: TBageKeys[];
};

type TBageKeys = 'poc' | 'mvp' | 'admin' | 'nft';

type TBage = {
  icon: IconName;
  title: string;
  color: string;
};

@Component({
  selector: 'section-showcase',
  standalone: true,
  imports: [UIIcon, UIInfoBlock],
  templateUrl: './showcase.component.html',
  styleUrl: './showcase.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ShowcaseSection {
  private scroll = inject(ScrollService);

  readonly badge: Record<TBageKeys, TBage> = {
    poc: {
      title: 'POC',
      icon: 'fireFill',
      color: 'blue-1',
    },
    mvp: {
      title: 'MVP',
      icon: 'diamondFill',
      color: 'orange-2',
    },
    admin: {
      title: 'Admin',
      icon: 'diamondFill',
      color: 'blue-1',
    },
    nft: {
      title: 'NFT',
      icon: 'diamondFill',
      color: 'blue-1',
    },
  };

  readonly data: TData[] = [
    {
      icon: 'rocket2Fill',
      title: 'DeFi dApp MVP',
      text: 'Wallet onboarding, EVM integrations and branded UI connected to your contracts with a live testnet demo.',
      color: 'orange-2',
      badges: ['poc'],
    },
    {
      icon: 'exchange2Fill',
      title: 'DEX UI ',
      text: 'Production-ready UI blocks for swaps, pools and farming with clear pricing, slippage and confirmations.',
      color: 'sky-2',
      badges: ['poc'],
    },
    {
      icon: 'calendarScheduleFill',
      title: 'Vesting & Token',
      text: 'Cliff & linear schedules, claims, roles and exports, all in a clean, auditable interface.',
      color: 'red-5',
      badges: ['poc'],
    },
    {
      icon: 'handCoinFill',
      title: 'Staking & Rewards',
      text: 'Wallet onboarding, EVM integrations and branded UI connected to your contracts with a live testnet demo.',
      color: 'purple-3',
      badges: ['poc'],
    },
    {
      icon: 'barChartBoxAiFill',
      title: 'Dashboards & Admin',
      text: 'Metrics, filters and role-based controls to run your Web3 product with confidence.',
      color: 'green-2',
      badges: ['mvp'],
    },
  ];

  goTo(id: string) {
    this.scroll.scrollTo(id);
  }
}
