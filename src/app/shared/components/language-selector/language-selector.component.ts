import { AsyncPipe, NgFor } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { map, startWith } from 'rxjs';

export const languageKey = 'e-school:language';

export const LANGUAGES = [
  { code: 'uk', label: 'UA', name: 'Українська' },
  { code: 'en', label: 'EN', name: 'English' },
] as const;

type LanguageCode = (typeof LANGUAGES)[number]['code'];

const isSupported = (code: string | null | undefined): code is LanguageCode =>
  LANGUAGES.some((language) => language.code === code);

/** Saved choice, then browser language if we support it, otherwise Ukrainian. */
export const getDefaultLanguage = (translate: TranslateService): string => {
  let saved: string | null = null;

  try {
    saved = localStorage.getItem(languageKey);
  } catch {
    // storage can be unavailable (private mode): fall back to the browser
  }

  if (isSupported(saved)) {
    return saved;
  }

  const browser = translate.getBrowserLang();

  return isSupported(browser) ? browser : 'uk';
};

/** Switch the UI language, remember it and tell the browser and screen readers. */
export const applyLanguage = (
  translate: TranslateService,
  language: string,
): void => {
  translate.use(language);
  document.documentElement.lang = language;

  try {
    localStorage.setItem(languageKey, language);
  } catch {
    // not critical: the choice just will not persist
  }
};

@Component({
  selector: 'app-language-selector',
  templateUrl: './language-selector.component.html',
  styleUrls: ['./language-selector.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [AsyncPipe, NgFor],
})
export class LanguageSelectorComponent {
  private translate = inject(TranslateService);

  readonly languages = LANGUAGES;

  /** Follows the service, so several selectors on the page stay in sync. */
  readonly current$ = this.translate.onLangChange.pipe(
    map((event) => event.lang),
    startWith(this.translate.currentLang || getDefaultLanguage(this.translate)),
  );

  onChangeLanguage(language: string, e: MouseEvent): void {
    e.stopPropagation();
    applyLanguage(this.translate, language);
  }
}
