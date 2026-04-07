// src/pages/main/main.page.ts

import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  HeroSection,
  BenefitsSection,
  ProductSection,
  SmartContractsSection,
  AboutSection,
  ComparisonSection,
  ShowcaseSection,
  NetworksSection,
  ProcessSection,
  CreateProjectSection,
  FaqSection,
  StackToolsSection,
  BannerSection,
} from './components';

import { UIArrowLine } from '@ui/blocks';
import { WidgetHeader, WidgetFooter } from '@widgets';

@Component({
  selector: 'page-main',
  standalone: true,
  imports: [
    WidgetHeader,
    WidgetFooter,

    HeroSection,
    BenefitsSection,
    ProductSection,
    SmartContractsSection,
    AboutSection,
    ComparisonSection,
    ShowcaseSection,
    NetworksSection,
    ProcessSection,
    CreateProjectSection,
    FaqSection,
    StackToolsSection,
    BannerSection,

    UIArrowLine,
  ],
  templateUrl: './main.page.html',
  styleUrl: './main.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MainPage {}
