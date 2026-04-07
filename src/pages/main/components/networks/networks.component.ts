// src/pages/main/components/networks/networks.component.ts

import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';

import { ScrollService } from '@lib/scroll.service';
import { UIInfoBlock } from '@ui/blocks';
import { UIIcon } from '@ui/kit';
import { IconName } from '@ui/kit/icon/types';

type TData = {
  icon: IconName;
  title: string;
  text: string;
  color: string[];
};

@Component({
  selector: 'section-networks',
  imports: [UIIcon, UIInfoBlock],
  templateUrl: './networks.component.html',
  styleUrl: './networks.component.scss',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NetworksSection {
  private scroll = inject(ScrollService);
  readonly data: TData[] = [
    {
      title: 'Ethereum',
      text: 'The most secure and liquid EVM network.',
      icon: 'ethereumChain',
      color: ['#627EEA', '#627EEA99'],
    },
    {
      title: 'Binance Smart Chain',
      text: 'High throughput and low fees for retail-friendly dApps.',
      icon: 'binanceChain',
      color: ['#F3BA2F', '#F3BA2F99'],
    },
    {
      title: 'Polygon PoS',
      text: 'Low-cost transactions with a massive ecosystem.',
      icon: 'polygonChain',
      color: ['#8247E5', '#8247E599'],
    },
    {
      title: 'Avalanche',
      text: 'Fast finality and EVM compatibility on the C-Chain.',
      icon: 'avalancheChain',
      color: ['#E84142', '#E8414299'],
    },
    {
      title: 'Gnosis',
      text: 'Low-cost EVM chain for payments, DAOs and everyday dApps.',
      icon: 'gnosisChain',
      color: ['#04795B', '#04795B99'],
    },
    {
      title: 'Arbitrum',
      text: 'Scalable L2 with deep DeFi liquidity and tooling.',
      icon: 'arbitrumChain',
      color: ['#28A0F0', '#28A0F099'],
    },
    {
      title: 'Optimism',
      text: 'EVM-equivalent L2 focused on simplicity and speed.',
      icon: 'optimismChain',
      color: ['#FF0420', '#FF042099'],
    },
    {
      title: 'Base',
      text: 'Coinbase-backed L2 with growing mainstream reach.',
      icon: 'baseChain',
      color: ['#0052FF', '#0052FF99'],
    },
    {
      title: 'Linea',
      text: 'Consensys zkEVM with strong developer tooling.',
      icon: 'lineaChain',
      color: ['#0B5CFF', '#0B5CFF99'],
    },
    {
      title: 'Scroll',
      text: 'ZK-EVM designed for native Ethereum experience.',
      icon: 'scrollChain',
      color: ['#FFE01B', '#FFE01B99'],
    },
  ];

  readonly opened = signal<number>(0);
  private readonly STEP = 4;

  readonly visibleCount = signal<number>(Math.min(this.STEP, this.data.length));

  readonly allVisible = computed(() => this.visibleCount() >= this.data.length);

  showMore() {
    const next = this.visibleCount() + this.STEP;
    this.visibleCount.set(Math.min(next, this.data.length));
  }

  hideExtra() {
    this.visibleCount.set(Math.min(this.STEP, this.data.length));
    this.opened.set(0);
  }

  goTo(id: string) {
    this.scroll.scrollTo(id);
  }
}
