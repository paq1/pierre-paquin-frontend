import {AfterViewInit, Component, ElementRef, HostListener, Renderer2} from '@angular/core';
import {RouterLink} from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [
    RouterLink
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements AfterViewInit {

  constructor(
    private elRef: ElementRef<HTMLElement>,
    private renderer: Renderer2
  ) {}

  ngAfterViewInit(): void {
    this.animatePlanets();
  }

  @HostListener('window:scroll')
  @HostListener('window:resize')
  onWindowChange(): void {
    this.animatePlanets();
  }

  private animatePlanets(): void {
    const planets = this.elRef.nativeElement.querySelectorAll<HTMLElement>('.MainItem');
    const details = this.elRef.nativeElement.querySelectorAll<HTMLElement>('.bg-detail');

    const scroll = window.scrollY;
    const maxScroll = document.body.scrollHeight - window.innerHeight;
    const progress = maxScroll > 0 ? scroll / maxScroll : 0;

    planets.forEach((planet, i) => {
      const offset = i * 0.22;
      let p = (progress - offset) * 4.2;
      p = Math.max(0, Math.min(1, p));

      const x = (p - 0.5) * 1000;
      const scale = 0.55 + Math.sin(p * Math.PI) * 1.35;
      const opacity = Math.sin(p * Math.PI);
      const rotate = (p - 0.5) * 140;

      this.renderer.setStyle(
        planet,
        'transform',
        `translate(calc(-50% + ${x}px), -50%) scale(${scale}) rotate(${rotate}deg)`
      );
      this.renderer.setStyle(planet, 'opacity', opacity);
      this.renderer.setStyle(planet, 'z-index', Math.round(scale * 100));
    });

    details.forEach((detail, i) => {
      const offset = i * 0.22;
      let p = (progress - offset) * 4.2;
      p = Math.max(0, Math.min(1, p));

      const opacity = Math.sin(p * Math.PI) * 0.95;
      const scale = 0.9 + Math.sin(p * Math.PI) * 0.14;

      this.renderer.setStyle(detail, 'opacity', opacity);
      this.renderer.setStyle(detail, 'transform', `translate(-50%, -50%) scale(${scale})`);
    });
  }

}
