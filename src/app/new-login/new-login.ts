import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { CarouselModule } from 'primeng/carousel';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { CheckboxModule } from 'primeng/checkbox';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Login } from '../login/login';

@Component({
  selector: 'app-new-login',
  imports: [
    CommonModule,
    CarouselModule,
    ButtonModule,
    InputTextModule,
    CheckboxModule,
    FormsModule,
    Login,
  ],
  templateUrl: './new-login.html',
  styleUrl: './new-login.css',
})
export class NewLogin {
  constructor(private router: Router) {}
  showEmailForm: boolean = false;

  slides = [
    {
      id: 1,
      img: 'https://media.licdn.com/dms/image/v2/D5622AQEIF73ij7BUiQ/feedshare-shrink_800/B56ZvAchUVJEAg-/0/1768460260882?e=2147483647&v=beta&t=Ul6h9GwhmWks-2GB5M6LTBHAG9TiEYjJToRbSEIA0HY',
    },
    {
      id: 2,
      img: 'https://media.licdn.com/dms/image/v2/D5622AQEW9mFJpdKeBw/feedshare-shrink_800/B56ZsvvbbkIEAk-/0/1766032521846?e=2147483647&v=beta&t=-BfS4s16Wv5bk2K3-KV5PTuHnBknlYK6DovwRgcCLZo',
    },
    {
      id: 3,
      img: 'https://media.licdn.com/dms/image/v2/D5622AQHT70K-l41CXQ/feedshare-shrink_800/B56Zl1OAKQKEAg-/0/1758608232959?e=2147483647&v=beta&t=PmQSEGQaQIOepX7doZyu36rU5ALt2jRm_iRzzqoTF5Y',
    },
    {
      id: 4,
      img: 'https://media.licdn.com/dms/image/v2/D5622AQE2bIPA_IaSig/feedshare-shrink_800/B56Zl6eq7nI8Ak-/0/1758696490512?e=2147483647&v=beta&t=fYZa5_fV4U0kGi2fTBNdtaexSJAV4XHzaCM0GO6P-cU',
    },
    {
      id: 5,
      img: 'https://media.licdn.com/dms/image/v2/D5622AQFg7CLFp-xb7w/feedshare-shrink_800/B56ZoqOiBHJYAg-/0/1761645044444?e=2147483647&v=beta&t=susTZIiql0Mw1ncRxfPS-4tbxghv8KPmdiY-91oy14U',
    },
  ];
  responsiveOptions = [
    { breakpoint: '1200px', numVisible: 1, numScroll: 1 },
    { breakpoint: '768px', numVisible: 1, numScroll: 1 },
  ];

  toggleView() {
    this.showEmailForm = !this.showEmailForm;
  }
}
