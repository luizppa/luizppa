import { Component, HostListener, OnInit, ElementRef } from '@angular/core';

@Component({
  selector: 'app-nav-links',
  templateUrl: './nav-links.component.html',
  styleUrls: ['./nav-links.component.css']
})
export class NavLinksComponent implements OnInit {


  constructor(private navbar: ElementRef<HTMLElement>) { }

  ngOnInit(): void {
  }

  public scrollToSection(sectionId: string) {
    const offset = this.navbar.nativeElement.offsetHeight + Number(this. navbar.nativeElement.style.top);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start',  });
      // window.scrollBy(0, -offset); // Adjust the scroll position to account for the header
    }
  }

}
