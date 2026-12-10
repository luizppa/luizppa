import { Component, HostListener, OnInit } from '@angular/core';
import { I18nService } from 'src/app/services/i18n.service';

@Component({
  selector: 'app-parallax',
  templateUrl: './parallax.component.html',
  styleUrls: ['./parallax.component.css']
})
export class ParallaxComponent implements OnInit {
  private blurIntensity = 15;

  constructor(
    public i18n: I18nService) {
  }

  ngOnInit(): void {
  }

  @HostListener("window:scroll", ["$event"])
  onWindowScroll(event) {
    const imageElement = document.getElementById('parallax-image');
    if(imageElement){
      const normalizedScroll = (window.scrollY/800) ** 2;
      const blurAmount = normalizedScroll * this.blurIntensity;
      imageElement.style.filter = `blur(${blurAmount}px)`;
    }
  }

}
