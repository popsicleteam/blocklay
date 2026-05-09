import { createContext } from 'preact';
import { useContext } from 'preact/hooks';
import { signal, effect } from '@preact/signals';
import { IntlProvider } from 'preact-i18n';

import { createDefinition } from './definition' with { type: 'macro' };
import { unifiedLanguages } from './unified-languages';

const definition = createDefinition();

const messages = signal(definition.messages);

const language = signal(
  localStorage['ui.language'] ?? unifiedLanguages[navigator.language] ?? navigator.language.toLowerCase(),
);

const LocaleContext = createContext();

export const useLocale = () => useContext(LocaleContext);

export const LocaleProvider = ({ children }) => (
  <LocaleContext.Provider
    value={{
      messages,
      language,
      languages: definition.languages,
    }}
  >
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
