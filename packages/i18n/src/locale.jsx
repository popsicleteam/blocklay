import { createContext } from 'preact';
import { useContext, useEffect } from 'preact/hooks';
import { signal, effect } from '@preact/signals';
import { IntlProvider } from 'preact-i18n';

import { createDefinition } from './definition' with { type: 'macro' };
import { unifiedLanguages } from './unified-languages';

const definition = createDefinition();

const messages = signal(definition.messages);

const language = signal(
  localStorage['ui.language'] ?? unifiedLanguages[navigator.language] ?? navigator.language.toLowerCase(),
);

const locale = {
  messages,
  language,
  languages: definition.languages,
};

const LocaleContext = createContext(locale);

export const useLocale = () => useContext(LocaleContext);

export const useLocaleEffect = (callback) => useEffect(callback, [language.value]);

export const LocaleProvider = ({ children }) => (
  <LocaleContext.Provider value={locale}>
    <IntlProvider
      scope={language.value}
      definition={messages.value}
    >
      {children}
    </IntlProvider>
  </LocaleContext.Provider>
);

effect(() => {
  localStorage['ui.language'] = language.value;
  document.documentElement.lang = language.value;
});
