import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { DomSanitizer } from '@angular/platform-browser';
import { RevealDirective } from '../core/animations/reveal.directive';
import { SplitTextDirective } from '../core/animations/split-text.directive';
import { ImageMaskDirective } from '../core/animations/media.directives';
import { CLINIC } from '../core/data/site-content';
import { ADDRESS, MAPS_EMBED_URL, MAPS_URL, WAZE_URL } from '../core/data/location';
import { WhatsappButtonComponent } from '../shared/whatsapp-button.component';
import { IconComponent } from '../shared/icon.component';

/**
 * Localização: mapa estilizado (o mapa interativo do Google só carrega se o visitante pedir) e um card
 * de informações. Cada dado ausente some sozinho; o card sempre tem endereço, como chegar, WhatsApp e foto.
 */
@Component({
  selector: 'app-location',
  imports: [NgOptimizedImage, RevealDirective, SplitTextDirective, ImageMaskDirective, WhatsappButtonComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './location.section.html',
  styleUrl: './location.section.scss',
})
export class LocationSection {
  protected readonly clinic = CLINIC;
  protected readonly address = ADDRESS;
  protected readonly mapsUrl = MAPS_URL;
  protected readonly wazeUrl = WAZE_URL;
  protected readonly embed = inject(DomSanitizer).bypassSecurityTrustResourceUrl(MAPS_EMBED_URL);
  protected readonly showMap = signal(false);
}
